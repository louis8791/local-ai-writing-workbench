"""所有材料均為合成測試資料。"""
from pathlib import Path
from tempfile import TemporaryDirectory
import unittest

from lesson_store import digest, encode, process, restore, snapshot


class TestStore(unittest.TestCase):
    def test_cycle(self):
        with TemporaryDirectory() as temp:
            t = Path(temp)
            src = t / "source"
            src.mkdir()
            evidence = src / "note.txt"
            evidence.write_bytes(b"synthetic\n")
            row = dict(id="r1", role="decision", scope="合成測試", version=1,
                       status="confirmed", source="synthetic", text="先交代顏色",
                       replaces=None, refs=[], evidence=["note.txt"],
                       training=False, retrieve=True)
            batch = t / "batch.json"

            def put(item):
                batch.write_bytes(encode(dict(schema=1, records=[item],
                                             files={"note.txt": digest(evidence.read_bytes())})))
                return process(src, batch)[1]

            self.assertEqual(put(row), put(row))
            with self.assertRaises(ValueError):
                put(dict(row, text="衝突"))
            with self.assertRaises(ValueError):
                put(dict(row, id="demo", role="example"))
            r2 = dict(row, id="r2", version=2, replaces="r1", text="先交代尺寸")
            self.assertEqual(put(r2)["records"], [r2])
            self.assertEqual(put(dict(row, id="n", role="note", retrieve=False))["records"], [r2])
            with self.assertRaises(ValueError):
                put(dict(r2, id="fork"))
            put(row)
            archive = t / "test.zip"
            self.assertEqual(snapshot(src, archive), restore(t / "copy", archive))
            self.assertEqual(process(src)[1], process(t / "copy")[1])
            with self.assertRaises(ValueError):
                restore(src, archive)
            evidence.write_bytes(b"changed")
            with self.assertRaises(ValueError):
                process(src, check=True)
            archive.write_bytes(b"changed")
            with self.assertRaises(ValueError):
                restore(t / "bad", archive)

    def test_path(self):
        from lesson_store import safe
        for name in ("../a", "/absolute", "a\\b", "a:stream", "a/../b"):
            with self.assertRaises(ValueError):
                safe(Path("."), name)


if __name__ == "__main__":
    unittest.main()
