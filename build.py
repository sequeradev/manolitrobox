"""Rebuilds index.html from src/: python3 build.py"""
from pathlib import Path
src = Path(__file__).parent / "src"
page = (src / "shell.html").read_text()
state = (src / "state.js").read_text().replace(
    "const NC=7,row=document.getElementById('row'),stage=document.getElementById('stage');", "const NC=7;")
page = page.replace("/*AUDIO*/", (src / "audio.js").read_text()).replace("/*STATE*/", state).replace("const stage=document.body;\n", "")
(Path(__file__).parent / "index.html").write_text(page)
