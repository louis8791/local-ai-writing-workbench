"""Synthetic integration test using the local model. Pass the model directory."""
from pathlib import Path
import sys
from tempfile import TemporaryDirectory
import unittest

from lesson_retrieve import Encoder, retrieve, process, encode, digest

model = Path(__file__).resolve().parent.parent / "models" / "bge-small-zh-v1.5"

class RetrievalTest(unittest.TestCase):
    def test_revisions(self):
        enc = Encoder(model)
        with TemporaryDirectory() as temp:
            t = Path(temp)
            root, db = t / "source", t / "db"
            root.mkdir()
            evidence = root / "e.txt"
            evidence.write_bytes(b"synthetic\n")
            batch = t / "batch.json"

            def append(version, text, active=True):
                row = dict(id=f"k{version}", role="decision", status="confirmed",
                           scope="合成配色", source="fixture", text=text,
                           training=False, retrieve=active, evidence=["e.txt"], refs=[],
                           version=version, replaces=f"k{version-1}" if version>1 else None)
                batch.write_bytes(encode(dict(schema=1, files={"e.txt": digest(evidence.read_bytes())},
                                              records=[row])))
                return process(root, batch)[1]["head"]

            def query(head):
                return retrieve(root, db, enc, "要選什麼顏色", expected=head)["hits"]

            a = append(1, "建議橙色")
            retrieve(root, db, enc, expected=a)
            self.assertEqual(query(a)[0]["id"], "k1")
            b = append(2, "建議綠色")
            for head in (a, b):
                with self.assertRaises(ValueError):
                    query(head)
            retrieve(root, db, enc, expected=b)
            self.assertEqual([h["id"] for h in query(b)], ["k2"])
            c = append(3, "撤回", False)
            with self.assertRaises(ValueError):
                query(c)
            retrieve(root, db, enc, expected=c)
            self.assertEqual(query(c), [])
            (root / "index.json").write_bytes(b"{}")
            with self.assertRaises(ValueError):
                query(c)


if __name__ == "__main__":
    model = Path(sys.argv.pop())
    unittest.main()
