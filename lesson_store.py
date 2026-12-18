"""離線教學紀錄。每次匯入一份 JSON，外部證據用相對資料根的路徑。"""
import argparse
import hashlib
import json
import re
import shutil
import tempfile
import zipfile
from pathlib import Path


def require(ok):
    if not ok:
        raise ValueError("資料、版本順序、路徑或雜湊不符")


def digest(data):
    return hashlib.sha256(data).hexdigest()


def encode(obj):
    return (json.dumps(obj, ensure_ascii=False, sort_keys=True, indent=2) + "\n").encode()


def safe(root, name):
    require(isinstance(name, str) and name and "\\" not in name and ":" not in name)
    p = root
    for component in name.split("/"):
        require(component not in ("", ".", "..") and component == component.rstrip(" ."))
        p = p / component
        require(not p.is_symlink() and not getattr(p, "is_junction", lambda: False)())
    require(p.resolve().is_relative_to(root.resolve()))
    return p


def validate(root, batch, seen, files):
    require(batch["schema"] == 1 and batch["records"])
    for name, expected in batch["files"].items():
        require(not name.lower().startswith("ledger/"))
        require(digest(safe(root, name).read_bytes()) == expected)
        files.add(name)
    for row in batch["records"]:
        key = row["id"]
        require(re.fullmatch("[a-z0-9_-]+", key) and key not in seen)
        for field in ("role", "scope", "status", "source", "text"):
            require(isinstance(row[field], str) and row[field].strip())
        require(row["training"] is False and type(row["retrieve"]) is bool)
        require(not row["retrieve"] or
                (row["role"] == "decision" and row["status"] == "confirmed"))
        require(row["evidence"] and set(row["evidence"]) <= files)
        require(set(row["refs"]) <= seen.keys())
        prev = row["replaces"]
        require(type(row["version"]) is int)
        if prev:
            require(prev in seen and seen[prev]["role"] == row["role"])
            require(all(v["replaces"] != prev for v in seen.values()))
            require(row["version"] == seen[prev]["version"] + 1)
        else:
            require(prev is None and row["version"] == 1)
        seen[key] = row


def rebuild(root, incoming=None):
    ledger = root / "ledger"
    ledger.mkdir(parents=True, exist_ok=True)
    seen, files, head = {}, set(), ""
    entries = sorted(ledger.iterdir())
    for i, p in enumerate(entries, 1):
        require(p.is_file() and not p.is_symlink())
        data = p.read_bytes()
        batch = json.loads(data)
        require(p.name == f"{i:06}-{digest(data)}.json" and batch["parent"] == head)
        validate(root, batch, seen, files)
        head = digest(data)
    if incoming is not None:
        batch = json.loads(incoming.read_bytes())
        require(set(batch) == {"schema", "records", "files"})
        for p in entries:
            prior = json.loads(p.read_bytes())
            prior.pop("parent")
            if encode(batch) == encode(prior):
                break
        else:
            validate(root, batch, seen, files)
            data = encode(dict(batch, parent=head))
            head = digest(data)
            p = ledger / f"{len(entries)+1:06}-{head}.json"
            with p.open("xb") as stream:
                stream.write(data)
    require(head)
    old = {r["replaces"] for r in seen.values()}
    rows = [r for k, r in seen.items() if k not in old and r["retrieve"]]
    return files, {"schema": 1, "head": head, "records": rows}


def process(root, source=None, check=False):
    files, index = rebuild(root, source)
    target = root / "index.json"
    if check:
        require(target.read_bytes() == encode(index))
    else:
        with tempfile.NamedTemporaryFile(dir=root, delete=False) as tmp:
            tmp.write(encode(index))
        Path(tmp.name).replace(target)
    return files, index


def snapshot(root, path):
    files, index = process(root, check=True)
    with zipfile.ZipFile(path, "x", zipfile.ZIP_DEFLATED) as z:
        for name in sorted(files):
            z.write(safe(root, name), name)
        for p in sorted((root / "ledger").iterdir()):
            z.write(p, "ledger/" + p.name)
    with Path(str(path) + ".sha256").open("x", encoding="ascii") as f:
        f.write(digest(path.read_bytes()) + "\n")
    return index["head"]


def restore(root, path):
    require(not root.exists())
    require(digest(path.read_bytes()) == Path(str(path)+".sha256").read_text().strip())
    with tempfile.TemporaryDirectory(dir=root.parent) as tmp:
        dest = Path(tmp) / "unpacked"
        with zipfile.ZipFile(path) as z:
            for item in z.infolist():
                p = safe(dest, item.filename)
                p.parent.mkdir(parents=True, exist_ok=True)
                with z.open(item) as src, p.open("xb") as out:
                    shutil.copyfileobj(src, out)
        files, index = process(dest)
        require(set(z.namelist()) == files | {"ledger/" + p.name for p in (dest/"ledger").iterdir()})
        dest.rename(root)
        return index["head"]


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("action", choices=["import", "check", "rebuild", "snapshot", "restore"])
    parser.add_argument("root", type=Path)
    parser.add_argument("file", type=Path, nargs="?")
    a = parser.parse_args()
    if a.action in ("snapshot", "restore"):
        print((snapshot if a.action == "snapshot" else restore)(a.root, a.file))
    else:
        if a.action == "import":
            require(a.file is not None)
        _, index = process(a.root, a.file if a.action == "import" else None, a.action == "check")
        print(index["head"], len(index["records"]))
