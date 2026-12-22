"""Turn each sample into a local HTML document that opens without a server."""
import base64
from pathlib import Path
import re
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED

site = Path(__file__).resolve().parent / "site"
courses = ["coffee", "groom", "pottery"]


def read(name):
    return (site / name).read_text(encoding="utf-8")


def standalone(name):
    page = read(name + ".html")
    # Keep all style, script and image assets in this file. Network calls stay off.
    page = page.replace("default-src 'self';", "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline';")
    page = re.sub(r'<link rel="stylesheet" href="([^"]+)">', lambda m: "<style>" + read(m[1]) + "</style>", page)
    page = re.sub(r'<link rel="(?:canonical|icon)"[^>]*>|<meta property="og:image"[^>]*>', "", page)
    # Chrome treats neighboring file:// documents as separate origins.
    # Embed the handout so the download attribute works even when the network is off.
    handout = base64.b64encode((site / (name + ".txt")).read_bytes()).decode()
    page = page.replace(f'href="{name}.txt" download',
                        f'href="data:text/plain;charset=utf-8;base64,{handout}" download="{name}.txt"')
    for file in ("mark.svg", name + ".svg"):
        data = base64.b64encode((site / file).read_bytes()).decode()
        page = page.replace('src="' + file + '"', 'src="data:image/svg+xml;base64,' + data + '"')
    page = page.replace('href="./#workshops"', 'href="index.html"').replace('href="./"', 'href="index.html"')
    common = read("learn.mjs").split("const session =", 1)[1]
    common = "const session =" + common.split("pages[session]()", 1)[0]
    demo = re.sub(r"^export ", "", read(name + ".mjs"), flags=re.MULTILINE)
    code = common + "\n;(()=>{\n" + demo + "\nmount(play);\n})();"
    assert "</script" not in code.lower() and "import(" not in code
    page = page.replace('<script type="module" src="learn.mjs"></script>', '')
    return page.replace("</body>", "<script>" + code + "</script>\n</body>")


def put(archive, file, text):
    info = ZipInfo("AI with Martin/" + file, date_time=(2026, 12, 22, 0, 0, 0))
    info.create_system = 3
    info.external_attr = 0o100644 << 16
    archive.writestr(info, text.encode("utf-8"), compress_type=ZIP_DEFLATED, compresslevel=9)


with ZipFile(site / "workshops.zip", "w") as out:
    put(out, "index.html", """<!doctype html><html lang="en"><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>AI with Martin · Offline workshops</title>
<style>body{background:#fbf8ef;color:#142922;font:18px/1.5 Arial;max-width:680px;margin:8vh auto;padding:0 5%}h1{font:normal 56px/1 Georgia;letter-spacing:-.05em}a{color:#214bdc}main a{display:block;padding:20px 0;border-top:1px solid #ccc;font-weight:bold}</style>
<h1>AI with Martin</h1><p>Choose a workshop. Keep the extracted files together. Demos use fictional records and reset on refresh. ChatGPT and reference links need internet access.</p>
<main><a href="coffee.html">01 · Teach a café shift in English and Spanish →</a>
<a href="groom.html">02 · Build a grooming handoff app →</a>
<a href="pottery.html">03 · Plan a ceramics group offer →</a>
<a href="host.txt">Teaching plans for all three workshops →</a></main></html>""")
    put(out, "host.txt", read("host.txt"))
    for course in courses:
        put(out, course + ".html", standalone(course))
        put(out, course + ".txt", read(course + ".txt"))
