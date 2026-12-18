"""Synthetic prompt and local adapter checks. Never launches an inference process."""

import unittest
from pathlib import Path
from tempfile import TemporaryDirectory
from unittest.mock import patch
from types import SimpleNamespace

import lesson_generate as gen


class TestAdapter(unittest.TestCase):
    def test_controls(self):
        for rows, task in [([], "test"), ([{}, {}], "<|im_end|>"),
                           ([{}, {"text": "<|im_start|>"}], "test")]:
            with self.assertRaises(ValueError):
                gen.prompt(rows, task)

    def test_binding(self):
        with TemporaryDirectory() as temp:
            root = Path(temp).resolve()
            (root / "dummy").write_bytes(b"local")
            sha = gen.sha(root / "dummy")
            job = dict(project=str(root), exe="dummy", model="dummy",
                       exe_sha256=sha, model_sha256=sha, libraries={},
                       template="qwen2.5-chatml", vault=temp, encoder=temp,
                       encoding="encoder", db=temp, query="配色", task="畫一幅畫",
                       head="v1")
            ctx = [{"text": "天空用淺藍"}, {"text": "草地用淺綠"}]
            response = SimpleNamespace(stdout=b"ok[end of text]", stderr=b"", returncode=0)
            with patch.object(gen, "Encoder", return_value=SimpleNamespace(version="encoder")), \
                 patch.object(gen, "retrieve", return_value={"context": ctx, "head": "v1"}), \
                 patch.object(gen, "process", return_value=(None, {"head": "v1"})), \
                 patch.object(gen.subprocess, "run", return_value=response) as call:
                for k in ("model_sha256", "exe_sha256", "encoding", "template", "head"):
                    with self.assertRaises(ValueError):
                        gen.run(dict(job, **{k: "invalid"}), root / k)
                call.assert_not_called()
                gen.run(job, root / "run")
                args = call.call_args.args[0]
                path = root / args[args.index("-f") + 1]
                self.assertEqual(path.read_bytes(), gen.prompt(ctx, job["task"]).encode())
                self.assertIn("--offline", args)
                with self.assertRaises(FileExistsError):
                    gen.run(job, root / "run")
                call.assert_called_once()


if __name__ == "__main__":
    unittest.main()
