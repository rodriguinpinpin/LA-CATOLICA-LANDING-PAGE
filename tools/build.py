"""Inserta los parciales compartidos (head, header, footer) en cada página del sitio.

Uso:  python tools/build.py
Cada página marca dónde va cada parcial con:
    <!-- @include header --> ... <!-- @end header -->
Lo que haya entre las marcas se reemplaza por sitio/_parciales/<nombre>.html.
Las páginas siguen abriéndose con doble clic; solo hay que correr esto tras editar un parcial.
"""
import hashlib
import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parent.parent / "sitio"
PARTS = {p.stem: p.read_text(encoding="utf-8") for p in (ROOT / "_parciales").glob("*.html")}
PATTERN = re.compile(r"(<!-- @include (\w+) -->)(.*?)(\s*<!-- @end \2 -->)", re.S)


def fill(match):
    start, name, _old, end = match.groups()
    if name not in PARTS:
        raise SystemExit(f"Parcial desconocido: {name}")
    return f"{start}\n{PARTS[name].rstrip()}{end}"


for page in sorted(ROOT.glob("*.html")):
    text = page.read_text(encoding="utf-8")
    new, count = PATTERN.subn(fill, text)
    if new != text:
        page.write_text(new, encoding="utf-8")
    print(f"{page.name}: {count} parciales")


# ---------- Íconos: css/icons.css solo con los íconos Phosphor (fill) que usa el sitio ----------
# El CSS completo de Phosphor 2.1.1 vive en tools/vendor/phosphor-fill.css y la fuente en sitio/fonts/.
# Se buscan clases ph-… en las páginas, los parciales y el JS, y los nombres sueltos `i: '…'` de js/data.js.
VENDOR = pathlib.Path(__file__).resolve().parent / "vendor" / "phosphor-fill.css"
RULE = re.compile(r"\.ph-fill\.ph-([a-z0-9-]+):before \{\s*content: (\"[^\"]+\");\s*\}")
catalog = dict(RULE.findall(VENDOR.read_text(encoding="utf-8")))
sources = list(ROOT.glob("*.html")) + list((ROOT / "_parciales").glob("*.html")) + list((ROOT / "js").glob("*.js"))
used = set()
for f in sources:
    text = f.read_text(encoding="utf-8")
    used.update(re.findall(r"\bph-([a-z0-9-]+)", text))
    if f.name == "data.js":
        used.update(re.findall(r"\bi: '([a-z0-9-]+)'", text))
icons = sorted(n for n in used if n in catalog)
css = [
    "/* Generado por tools/build.py: solo los íconos Phosphor (fill) que usa el sitio. No editar a mano. */",
    '@font-face { font-family: "Phosphor-Fill"; src: url(../fonts/phosphor-fill.woff2) format("woff2"); font-weight: normal; font-style: normal; font-display: block; }',
    '.ph-fill { font-family: "Phosphor-Fill" !important; speak: never; font-style: normal; font-weight: normal; font-variant: normal; text-transform: none; line-height: 1; letter-spacing: 0; -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; }',
]
css += [f".ph-fill.ph-{n}:before {{ content: {catalog[n]}; }}" for n in icons]
(ROOT / "css" / "icons.css").write_text("\n".join(css) + "\n", encoding="utf-8")
print(f"icons.css: {len(icons)} íconos")


# ---------- Versiones: ?v= de cada CSS/JS local = huella de su contenido ----------
# Vercel guarda css/ y js/ en caché por un año (sitio/vercel.json); al cambiar un archivo cambia su ?v=
# y el navegador descarga la versión nueva. No hace falta subir los números a mano.
ASSET = re.compile(r'((?:css|js)/[\w.-]+\.(?:css|js))\?v=[\w]+')
def stamp(match):
    path = ROOT / match.group(1)
    return f"{match.group(1)}?v={hashlib.md5(path.read_bytes()).hexdigest()[:8]}" if path.exists() else match.group(0)
for f in sorted(ROOT.glob("*.html")) + sorted((ROOT / "_parciales").glob("*.html")):
    text = f.read_text(encoding="utf-8")
    new = ASSET.sub(stamp, text)
    if new != text:
        f.write_text(new, encoding="utf-8")
print("versiones de css/js actualizadas")
