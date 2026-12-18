"""Local-only retrieval. The database directory belongs to this tool alone."""
import argparse
import hashlib
import json
import os
from pathlib import Path
from contextlib import closing

os.environ["HF_HUB_OFFLINE"] = "1"
os.environ["HF_HUB_DISABLE_TELEMETRY"] = "1"
import numpy as np
import onnxruntime as ort
from tokenizers import Tokenizer
from qdrant_client import QdrantClient, models
from lesson_store import digest, encode, process, require

COLLECTION = "approved_lessons_v1"
PREFIX = "为这个句子生成表示以用于检索相关文章："


class Encoder:
    def __init__(self, model):
        manifest = Path(__file__).with_name("lesson_embedding.json").read_bytes()
        meta = json.loads(manifest)
        raw = (model / "tokenizer.json").read_bytes()
        blob = b"blob %d\0" % len(raw) + raw
        require("git-blob-sha1:" + hashlib.sha1(blob).hexdigest() == meta["tokenizer.json"])
        weights = (model / "model_optimized.onnx").read_bytes()
        require("sha256:" + digest(weights) == meta["model_optimized.onnx"])
        self.version = digest(encode(meta) + Path(__file__).read_text("utf8").encode())
        self.tokenizer = Tokenizer.from_str(raw.decode())
        settings = ort.SessionOptions()
        settings.intra_op_num_threads = 3
        ort.disable_telemetry_events()
        self.session = ort.InferenceSession(weights, settings, providers=["CPUExecutionProvider"])

    def vector(self, text):
        t = self.tokenizer.encode(text)
        require(2 < len(t.ids) <= 512)
        values = dict(input_ids=t.ids, attention_mask=t.attention_mask, token_type_ids=t.type_ids)
        feeds = {k: np.asarray([v], dtype=np.int64) for k, v in values.items()}
        v = self.session.run(["last_hidden_state"], feeds)[0][0, 0]
        require(v.shape == (512,) and np.isfinite(v).all() and np.linalg.norm(v) > 0)
        return (v / np.linalg.norm(v)).tolist()


def retrieve(root, db, encoder, query=None, limit=2, expected=None):
    _, index = process(root, check=True)
    require(expected is None or expected == index["head"])
    rows = index["records"]
    state = dict(head=index["head"], encoding=encoder.version, index=digest(encode(index)))
    marker = db / "lesson-state.json"
    require(1 <= limit <= 10)
    if query is None:
        require(not db.exists() or marker.is_file() or not any(db.iterdir()))
        vectors = [encoder.vector(r["scope"] + "\n" + r["text"]) for r in rows]
        db.mkdir(parents=True, exist_ok=True)
        marker.write_bytes(encode({"building": True}))
    else:
        require(query.strip() and marker.read_bytes() == encode(state))
    with closing(QdrantClient(path=str(db))) as client:
        if query is None:
            if client.collection_exists(COLLECTION):
                while True:
                    points, _ = client.scroll(COLLECTION, limit=128, with_payload=False)
                    if not points:
                        break
                    client.delete(COLLECTION, points_selector=[p.id for p in points], wait=True)
            else:
                client.create_collection(COLLECTION, vectors_config=models.VectorParams(
                    size=512, distance=models.Distance.COSINE))
            if rows:
                client.upsert(COLLECTION, points=[
                    models.PointStruct(id=i, vector=v, payload={"id": r["id"], "head": state["head"]})
                    for i, (r, v) in enumerate(zip(rows, vectors))], wait=True)
            require(client.count(COLLECTION, exact=True).count == len(rows))
            marker.write_bytes(encode(state))
            return dict(**state, count=len(rows))
        require(client.count(COLLECTION, exact=True).count == len(rows))
        points = client.query_points(COLLECTION, query=encoder.vector(PREFIX + query),
                                     limit=limit, with_payload=True).points
        hits = []
        for point in points:
            row = rows[point.id]
            require(point.payload == {"id": row["id"], "head": state["head"]})
            hits.append(dict(id=row["id"], score=point.score, version=row["version"],
                             source=row["source"], refs=row["refs"], evidence=row["evidence"],
                             scope=row["scope"], text=row["text"]))
        require(process(root, check=True)[1] == index)
        return dict(**state, query=query, hits=hits,
                    context=[{k: h[k] for k in ("id", "scope", "text")} for h in hits])


if __name__ == "__main__":
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("action", choices=["build", "query"])
    for field in ("root", "db", "model"):
        p.add_argument(field, type=Path)
    p.add_argument("--head", required=True)
    p.add_argument("--text")
    p.add_argument("--limit", type=int, default=2)
    args = p.parse_args()
    require((args.action == "query") == (args.text is not None))
    result = retrieve(args.root, args.db, Encoder(args.model), args.text, args.limit, args.head)
    print(encode(result).decode())
