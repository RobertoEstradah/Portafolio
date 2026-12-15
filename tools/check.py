"""Chequeo estático del portafolio en menos de un segundo (reemplaza al agente deploy-validator).

Revisa: rutas locales (con mayúsculas exactas, como GitHub Pages), anclas #id, ids duplicados,
<a> dentro de <a>, <img> sin alt, loading="lazy" en SVG locales (cuelga tools/qa.py), claves
data-i18n que faltan en algún idioma o sobran, sintaxis de scripts.js (node --check), hash de
cache-busting, guiones largos, archivos de más de 1 MB, assets sin usar y archivos que usa la página pero no están en git.

Uso:  python tools/check.py      (sale con código 1 si hay errores; los avisos no fallan)
"""
import re
import subprocess
import sys
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlparse

ROOT = Path(__file__).resolve().parent.parent
HTML = (ROOT / "index.html").read_text(encoding="utf-8")
JS = (ROOT / "scripts.js").read_text(encoding="utf-8")
CSS = (ROOT / "style.css").read_text(encoding="utf-8")
LANGS = ("es", "en", "de", "fr")
errors, warnings = [], []


class Scan(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids, self.refs, self.anchors, self.keys, self.a_depth, self.idrefs = {}, [], [], set(), 0, []

    def handle_starttag(self, tag, attrs):
        a, line = dict(attrs), self.getpos()[0]
        if "id" in a:
            if a["id"] in self.ids:
                errors.append(f"index.html:{line} id duplicado «{a['id']}» (primero en la línea {self.ids[a['id']]})")
            self.ids.setdefault(a["id"], line)
        for attr in ("src", "href", "poster"):
            v = a.get(attr)
            if not v:
                continue
            if v.startswith("#") and len(v) > 1:
                self.anchors.append((line, v[1:]))
            elif not urlparse(v).scheme and not v.startswith(("//", "#")):
                self.refs.append((line, v))
        self.keys |= {v for k, v in a.items() if k.startswith("data-i18n") and v}
        for attr in ("aria-labelledby", "aria-describedby", "aria-controls", "for"):
            self.idrefs += [(line, attr, i) for i in (a.get(attr) or "").split()]
        if tag == "a":
            if self.a_depth:
                errors.append(f"index.html:{line} <a> dentro de otro <a>")
            self.a_depth += 1
        if tag == "img":
            if "alt" not in a:
                errors.append(f"index.html:{line} <img> sin alt")
            if a.get("loading") == "lazy" and (a.get("src") or "").endswith(".svg") and not urlparse(a["src"]).scheme:
                errors.append(f"index.html:{line} loading=\"lazy\" en un SVG local (cuelga tools/qa.py)")

    def handle_endtag(self, tag):
        if tag == "a" and self.a_depth:
            self.a_depth -= 1


scan = Scan()
scan.feed(HTML)


def exists_exact(rel):
    """Existe con las mayúsculas exactas (Windows no distingue, GitHub Pages sí)."""
    p = ROOT
    for part in Path(rel).parts:
        if part in (".", ""):
            continue
        if not p.is_dir() or part not in {c.name for c in p.iterdir()}:
            return False
        p = p / part
    return True


for line, ref in scan.refs:
    path = unquote(ref.split("?")[0].split("#")[0])
    if path and not exists_exact(path):
        errors.append(f"index.html:{line} no existe «{path}» (revisa mayúsculas)")
for line, anchor in scan.anchors:
    if anchor not in scan.ids:
        errors.append(f"index.html:{line} ancla #{anchor} sin elemento con ese id")
for line, attr, ref in scan.idrefs:
    if ref not in scan.ids:
        errors.append(f"index.html:{line} {attr}=\"{ref}\" apunta a un id que no existe")

# Traducciones: un bloque por idioma dentro de `translations` (varias claves por línea).
blocks = {}
for lang in LANGS:
    m = re.search(rf"^\s*{lang}\s*:\s*\{{(.*?)^\s*\}},?\s*$", JS, re.S | re.M)
    if not m:
        errors.append(f"scripts.js: no encuentro el bloque de idioma «{lang}»")
        continue
    blocks[lang] = set(re.findall(r'"([^"]+)"\s*:', m.group(1)))
for lang, keys in blocks.items():
    for k in sorted(scan.keys - keys):
        errors.append(f"scripts.js: falta «{k}» en {lang}")
if blocks:
    union = set().union(*blocks.values())
    for lang, keys in blocks.items():
        for k in sorted(union - keys - scan.keys):
            errors.append(f"scripts.js: «{k}» está en otro idioma pero falta en {lang}")
    # Sin uso: no está en el HTML y en scripts.js solo aparece en sus definiciones (una por idioma).
    # ponytail: no ve claves armadas con plantillas (`proj.${k}`); por eso es aviso y no error.
    for k in sorted(blocks.get("es", set()) - scan.keys):
        if len(re.findall(rf"""["'`]{re.escape(k)}["'`]""", JS)) <= len(blocks):
            warnings.append(f"scripts.js: «{k}» no se usa en index.html ni en el código")

try:
    r = subprocess.run(["node", "--check", str(ROOT / "scripts.js")], capture_output=True, text=True)
    if r.returncode:
        errors.append("scripts.js: node --check falla\n    " + r.stderr.strip().replace("\n", "\n    "))
except FileNotFoundError:
    warnings.append("node no está instalado: no revisé la sintaxis de scripts.js")

sys.path.insert(0, str(Path(__file__).parent))
from bust import stale  # noqa: E402
if stale():
    errors.append("cache-busting: el ?v= no coincide con style.css/scripts.js; corre python tools/bust.py")

# «+31 más» de Skills = herramientas de la lista menos los logos del botón
pills = len(re.findall(r'class="skill-pill-name"', HTML))
boton = re.search(r'class="skills-all">\s*<summary>(.*?)</summary>', HTML, re.S).group(1)
logos = boton.count("<img")
n = int(re.search(r'class="skills-n">\+(\d+)<', boton).group(1))
if n != pills - logos:
    errors.append(f"Skills dice +{n} más, pero son {pills - logos} ({pills} herramientas - {logos} logos)")

# URL por sección: cada carpeta/index.html redirige a ../#id; ese id existe y RUTAS (scripts.js) lo manda a la misma carpeta
for stub in ROOT.glob("*/index.html"):
    m = re.search(r'location\.replace\("\.\./".*#(\w+)"', stub.read_text(encoding="utf-8"))
    if not m:
        continue
    d, sid = stub.parent.name, m.group(1)
    if sid not in scan.ids:
        errors.append(f"{d}/index.html redirige a #{sid}, que no existe en index.html")
    if f'{sid}: "{d}"' not in JS:
        errors.append(f'{d}/index.html: falta {sid}: "{d}" en RUTAS de scripts.js')

# Sin guiones largos (Roberto, 2026-12-15): en fechas y rangos va «-»; en frases, coma, dos puntos o punto
for f in ("index.html", "scripts.js", "style.css", "README.md"):
    for n, line in enumerate((ROOT / f).read_text(encoding="utf-8").splitlines(), 1):
        if re.search(r"[\u2012-\u2015]|&[mn]dash;", line):
            errors.append(f"{f}:{n} guion largo; usa «-», coma o dos puntos")

tracked = subprocess.run(["git", "ls-files"], cwd=ROOT, capture_output=True, text=True).stdout.split("\n")
SRC = HTML + JS + CSS
for f in tracked:
    if not f or not (ROOT / f).is_file():
        continue
    if (ROOT / f).stat().st_size > 1_000_000:
        warnings.append(f"{f} pesa {(ROOT / f).stat().st_size / 1e6:.1f} MB")
    # Asset que nadie usa. Aviso, porque un nombre armado en JS (p. ej. el CV por idioma) no se ve completo.
    name = Path(f).name.replace("-en.", ".")   # applyLang arma la versión -en del video y su póster
    if f.startswith(("assets/", "documents/")) and name not in SRC and Path(f).stem.split(" - CV")[0] not in SRC:
        warnings.append(f"{f} no se usa en index.html, style.css ni scripts.js")
untracked = subprocess.run(["git", "ls-files", "--others", "--exclude-standard", "assets", "documents"],
                           cwd=ROOT, capture_output=True, text=True).stdout.split()
used = {unquote(r.split("?")[0]) for _, r in scan.refs}
for f in untracked:
    if f in used:
        errors.append(f"{f} lo usa index.html pero no está en git (saldría roto en GitHub Pages)")

for e in errors:
    print("ERR " + e)
for w in warnings:
    print("AVISO " + w)
print("OK  chequeo estático" if not errors else f"\n{len(errors)} errores")
sys.exit(1 if errors else 0)
