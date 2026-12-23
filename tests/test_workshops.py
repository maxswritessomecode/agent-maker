"""Exercise both public workshops in the existing unittest job."""
from pathlib import Path
from shutil import copytree, which
from subprocess import run
from tempfile import TemporaryDirectory
from unittest import TestCase, skipUnless
from xml.etree import ElementTree
from zipfile import ZipFile

EXAMPLES = Path(__file__).resolve().parents[1] / "examples"
LAB = EXAMPLES / "small-business-ai-lab"


class WorkshopTests(TestCase):
    @skipUnless(which("node"), "The queue importer needs Node")
    def test_workbook_round_trip(self):
        with ZipFile(LAB / "site/print-queue.xlsx") as book:
            self.assertFalse(any("externalLinks" in path or "vbaProject" in path for path in book.namelist()))
            examples = ElementTree.fromstring(book.read("xl/worksheets/sheet2.xml"))
        cells = {c.attrib["r"]: c.findtext("{*}v") or "" for c in examples.iterfind(".//{*}c")}
        paste = "\n".join("\t".join(cells[f"{col}{n}"] for col in "BCDEFGHIJK") for n in range(7, 11))
        check = """
            import {readFileSync} from 'node:fs';
            import assert from 'node:assert/strict';
            import {parse, review, handoff, revised} from './site/jobs.mjs';
            const rows = parse(readFileSync(0,'utf8'));
            assert.deepEqual(rows.map(r=>review(r).state),['Hold','Hold','Review','Hold']);
            assert.deepEqual(rows[0],{...revised[0],checked:false});
            assert.match(handoff(rows),/10:06 — Please swap in the new sponsor logo/);
        """
        run(["node", "--input-type=module", "-e", check], cwd=LAB, input=paste, text=True, check=True)

    def test_classroom_downloads(self):
        with ZipFile(LAB / "site/workshops.zip") as kit:
            for name in ("teach", "host", "bake", "change", "flowers", "coffee", "pottery", "groom"):
                with self.subTest(lesson=name):
                    text = kit.read(f"AI with Martin/{name}.txt")
                    self.assertEqual(text, (LAB / f"site/{name}.txt").read_bytes())
            for page in (name for name in kit.namelist() if name.endswith(".html")):
                self.assertNotIn(b"traffic.js", kit.read(page))

    @skipUnless(which("node") and which("python3"), "Workshop builds require Node and Python 3")
    def test_examples_and_published_outputs(self):
        run(["node", "--test", "check.cjs"], cwd=EXAMPLES / "customer-reply", check=True)
        run(["node", "check.mjs"], cwd=LAB, check=True)
        # Rebuild in isolation. A stale handout or site must fail without editing the checkout.
        with TemporaryDirectory() as tmp:
            scratch = Path(tmp) / "lab"
            scratch.mkdir()
            for item in LAB.iterdir():
                if item.suffix in {".mjs", ".py"}:
                    (scratch / item.name).write_bytes(item.read_bytes())
            copytree(LAB / "site", scratch / "site")
            for script in ("exports.mjs", "build-workshops.mjs", "build-basics.mjs"):
                run(["node", script], cwd=scratch, check=True)
            for page in (scratch / "site").iterdir():
                with self.subTest(output=page.name):
                    published = LAB / "site" / page.name
                    if page.suffix == ".zip":
                        # Compression varies by platform. Compare the content of every file.
                        with ZipFile(published) as actual, ZipFile(page) as expected:
                            self.assertCountEqual(actual.namelist(), expected.namelist())
                            for entry in expected.namelist():
                                self.assertTrue(actual.read(entry) == expected.read(entry), entry)
                    elif page.is_file():
                        self.assertTrue(published.read_bytes() == page.read_bytes(), page.name)
