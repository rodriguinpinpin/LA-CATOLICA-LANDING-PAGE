"""Inserta los parciales compartidos (head, header, footer) en cada página del sitio.

Uso:  python tools/build.py
Cada página marca dónde va cada parcial con:
    <!-- @include header --> ... <!-- @end header -->
Lo que haya entre las marcas se reemplaza por sitio/_parciales/<nombre>.html.
Las páginas siguen abriéndose con doble clic; solo hay que correr esto tras editar un parcial.
"""
import pathlib
import re
from urllib.parse import quote

ROOT = pathlib.Path(__file__).resolve().parent.parent / "sitio"
PARTS = {p.stem: p.read_text(encoding="utf-8") for p in (ROOT / "_parciales").glob("*.html")}
PATTERN = re.compile(r"(<!-- @include (\w+) -->)(.*?)(\s*<!-- @end \2 -->)", re.S)


# Mensaje de WhatsApp según lo que el padre está leyendo. Los parciales usan {{WA_TEXT}} y aquí se reemplaza por página.
WA_TEXT = {
    "index.html": "Hola, deseo información sobre la admisión 2027 en “La Católica”.",
    "nosotros.html": "Hola, conocí la identidad de “La Católica” y deseo información sobre la admisión 2027.",
    "kinder.html": "Hola, deseo información de vacantes para Kinder en “La Católica”.",
    "primaria.html": "Hola, deseo información de vacantes para Primaria en “La Católica”.",
    "secundaria.html": "Hola, deseo información de vacantes para Secundaria en “La Católica”.",
    "propuesta.html": "Hola, leí la propuesta educativa de “La Católica” y deseo información sobre la admisión 2027.",
    "admision.html": "Hola, tengo una consulta sobre el proceso de admisión 2027 en “La Católica”.",
}
WA_DEFAULT = WA_TEXT["index.html"]


def filler(page_name):
    wa = quote(WA_TEXT.get(page_name, WA_DEFAULT), safe="")

    def fill(match):
        start, name, _old, end = match.groups()
        if name not in PARTS:
            raise SystemExit(f"Parcial desconocido: {name}")
        return f"{start}\n{PARTS[name].rstrip().replace('{{WA_TEXT}}', wa)}{end}"
    return fill


for page in sorted(ROOT.glob("*.html")):
    text = page.read_text(encoding="utf-8")
    new, count = PATTERN.subn(filler(page.name), text)
    if new != text:
        page.write_text(new, encoding="utf-8")
    print(f"{page.name}: {count} parciales")
