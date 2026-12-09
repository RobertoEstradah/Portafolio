"""Cache-busting: pone ?v=<hash del contenido> en los enlaces a style.css y scripts.js de index.html.

GitHub Pages manda Cache-Control: max-age=600, así que sin esto el navegador puede juntar el HTML nuevo
con el CSS/JS viejo durante 10 minutos (le pasó a Roberto el 2026-12-08 con el carrusel).

Uso:  python tools/bust.py    (antes de cada commit que toque style.css o scripts.js; qa.py avisa si falta)
"""
import hashlib
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
ASSETS = ("style.css", "scripts.js")


def versioned(html):
    for name in ASSETS:
        v = hashlib.sha1((ROOT / name).read_bytes()).hexdigest()[:8]
        html, n = re.subn(rf'"{re.escape(name)}(\?v=\w+)?"', f'"{name}?v={v}"', html)
        assert n == 1, name
    return html


def stale():
    html = (ROOT / "index.html").read_text(encoding="utf-8")
    return versioned(html) != html


if __name__ == "__main__":
    index = ROOT / "index.html"
    html = index.read_text(encoding="utf-8")
    index.write_text(versioned(html), encoding="utf-8", newline="")
    print("ok" if not stale() else "falló")
