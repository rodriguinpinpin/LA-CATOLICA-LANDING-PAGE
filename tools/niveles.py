"""Genera kinder.html, primaria.html y secundaria.html desde una sola plantilla.

Uso:  python tools/niveles.py && python tools/build.py
El perfil del estudiante y el plan curricular se dibujan en el navegador desde js/data.js.
"""
import pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent / "sitio"

LEVELS = [
    dict(key="kinder", name="Inicial", fit="3.70", n="01", img="fotos/k-bloques.webp", w=1800, h=1350,
         alt="Niñas y niños de Inicial armando bloques en su mesa",
         tagline="Curiosos e inquisitivos",
         lead="Para niñas y niños de 3, 4 y 5 años. Aprenden jugando, explorando y con el acompañamiento cercano de docentes y familias.",
         grades="3, 4 y 5 años", schedule="8:15 a.m. – 1:00 p.m.", hours="25 horas semanales",
         traits=8, price=500, size="14 a 18 niños por aula", sedes=True,
         how="El juego es el centro del aprendizaje: actividades permanentes, juego libre en sectores, proyectos y psicomotricidad, con material concreto para ganar autonomía.", sticker="Exploramos jugando", form="Inicial"),
    dict(key="primaria", name="Primaria", fit="4.81", n="02", img="fotos/p-8071.webp", w=1800, h=1292,
         alt="Dos estudiantes de Primaria con su tangram en la tiendita del aula",
         tagline="Aprendices autónomos y reflexivos",
         lead="De 1.º a 6.º grado. Bases sólidas en matemática, comunicación, ciencias, inglés y programación, con formación en fe y valores.",
         grades="1.º a 6.º grado", schedule="8:00 a.m. – 1:40 p.m.", hours="36 a 37 horas semanales",
         traits=10, price=520, size="24 estudiantes por aula", sedes=False,
         how="Parten de la vivencia y del material concreto para llegar a la representación gráfica y simbólica, con hábitos de estudio y laboratorio STEAM desde 4.º grado.", sticker="Hábitos de estudio", form="Primaria"),
    dict(key="secundaria", name="Secundaria", fit="6.22", n="03", img="fotos/s-lab-quimica.webp", w=1800, h=1350,
         alt="Estudiantes de Secundaria con la tabla periódica en el laboratorio de química",
         tagline="Pensadores críticos y analíticos",
         lead="De 1.º a 5.º año. Pensamiento científico, inglés, emprendimiento y tecnología, con formación en fe y servicio.",
         grades="1.º a 5.º año", schedule="7:15 a.m. – 1:40 p.m.", hours="41 horas semanales",
         traits=10, price=540, size="24 estudiantes por aula", sedes=False,
         how="Pensamiento crítico, argumentación, investigación y proyectos de emprendimiento, con mayor exigencia académica y su proyecto de vida.", sticker="Pensamiento científico", form="Secundaria"),
]

WAVE = ('<svg class="wave" viewBox="0 0 1440 140" preserveAspectRatio="none" aria-hidden="true" focusable="false">'
        '<path d="M0 56 C 380 -14, 900 36, 1440 76 L1440 140 L0 140 Z" fill="#F1B300"/>'
        '<path d="M0 82 C 380 12, 900 62, 1440 100 L1440 140 L0 140 Z" fill="#DE0612"/>'
        '<path d="M0 92 C 380 30, 900 76, 1440 122 L1440 140 L0 140 Z" fill="#FFFFFF"/></svg>')


def lvl_card(o):
    return f'''        <a class="lvl" href="{o["key"]}.html" data-cursor="Ver" data-reveal>
          <span class="lvl__img" data-rotate="{o["key"]}"><img src="assets/img/{o["img"]}" alt="" loading="lazy" decoding="async"></span>
          <span class="lvl__n">{o["n"]}</span><span class="lvl__tag">{o["schedule"]}</span>
          <h3>{o["name"]}</h3>
          <span class="lvl__meta"><span><i class="ph-fill ph-student" aria-hidden="true"></i>{o["grades"]}</span><span><i class="ph-fill ph-books" aria-hidden="true"></i>{o["hours"]}</span></span>
          <span class="lvl__go">Conocer {o["name"]} <i class="ph-fill ph-arrow-right" aria-hidden="true"></i></span>
        </a>'''


# Cómo aprenden en cada nivel (texto del colegio).
LEARN = {
    "kinder": dict(eyebrow="Propuesta pedagógica", title="Así aprenden en <em>Inicial</em>", items=[
        ("puzzle-piece", "Aprender jugando", "Con el juego y proyectos reales, los niños exploran, preguntan y experimentan: ganan curiosidad, autonomía y ganas de aprender."),
        ("translate", "Bilingüismo con sentido", "Inmersión gradual y contextual en inglés y español, con experiencias reales de comunicación."),
        ("users-three", "Aprender juntos", "En pequeños grupos colaboran en proyectos y juegos, asumen roles y resuelven problemas con diálogo y creatividad."),
        ("hands-praying", "Valores y fe", "Viven los valores cada día y crecen en su espiritualidad, guiados por la identidad cristiana del colegio."),
        ("shapes", "Desarrollo integral", "Comunicación, ciencia, arte y psicomotricidad en espacios de exploración que fortalecen sus emociones, su autoestima y sus valores, junto a las familias."),
    ]),
    "primaria": dict(eyebrow="¿Cómo aprendemos?", title="Así aprenden en <em>Primaria</em>", items=[
        ("compass", "Aprendizaje por proyectos y exploración", "En 1.º y 2.º grado resuelven problemas reales integrando Comunicación, Matemática, Ciencia, Arte y más. De 3.º a 6.º fortalecen su investigación, curiosidad y creatividad."),
        ("hand-heart", "Formación integral y valores", "Integramos áreas y valores que fortalecen la convivencia, la responsabilidad y el compromiso con la comunidad."),
        ("translate", "Bilingüismo contextual", "Inglés con enfoque en ciencia, arte y tecnología, con las metodologías CLIL y Storytelling para un aprendizaje activo."),
        ("users-three", "Aprendizaje colaborativo", "Trabajan en equipo y comparten responsabilidades: fortalecen su autonomía, la empatía y el pensamiento crítico."),
        ("heart", "Educación socioemocional y espíritu", "Educación emocional y formación cristiana, con mindfulness, reflexión y servicio a la comunidad."),
    ]),
    "secundaria": dict(eyebrow="¿Cómo aprendemos?", title="Así aprenden en <em>Secundaria</em>", items=[
        ("brain", "Aprendizaje con pensamiento crítico", "Desarrollan el pensamiento analítico y lógico para resolver problemas y tomar decisiones fundamentadas."),
        ("smiley", "Autoconocimiento y autogestión", "Promovemos la autoconciencia, la gestión de las emociones y el bienestar integral como base del aprendizaje."),
        ("laptop", "Competencias digitales avanzadas", "Uso creativo y ético de la tecnología para fortalecer la alfabetización digital y prepararse para un mundo global."),
        ("users-three", "Liderazgo y trabajo colaborativo", "Desarrollan liderazgo y cooperación desde la inclusión, el respeto y la convivencia escolar."),
        ("graduation-cap", "Formación integral para la universidad", "Potenciamos sus habilidades académicas y vocacionales para un ingreso universitario exitoso."),
    ]),
}


def learn(L):
    d = LEARN.get(L["key"])
    if not d:
        return ""
    cards = "\n".join(
        f'''        <li class="why__card" data-reveal>
          <span class="why__icon"><i class="ph-fill ph-{i}" aria-hidden="true"></i></span>
          <h3>{t}</h3>
          <p>{x}</p>
        </li>''' for i, t, x in d["items"])
    return f'''  <section class="sec sec--soft why" id="aprendizaje" aria-labelledby="t-aprende">
    <div class="container">
      <div class="sec-head">
        <p class="eyebrow" data-reveal>{d["eyebrow"]}</p>
        <h2 class="h-sec" id="t-aprende" data-split>{d["title"]}</h2>
      </div>
      <ul class="why__grid why__grid--5" data-stagger>
{cards}
      </ul>
    </div>
  </section>

'''


CURRENT = ' aria-current="page"'

SEDES = '''<div class="sedes" data-stagger>
        <p class="sedes__t" data-reveal>Inicial funciona en dos sedes</p>
        <a class="sedes__card" href="https://www.google.com/maps/search/?api=1&amp;query=Jr.+Tarapac%C3%A1+634%2C+Cajamarca%2C+Per%C3%BA" target="_blank" rel="noopener" data-reveal><i class="ph-fill ph-map-pin" aria-hidden="true"></i><b>Sede principal</b><span>Jr. Tarapacá 634</span><i class="ph-fill ph-arrow-up-right sedes__go" aria-hidden="true"></i></a>
        <a class="sedes__card" href="https://www.google.com/maps/search/?api=1&amp;query=Pasaje+San+Mart%C3%ADn%2C+Cajamarca%2C+Per%C3%BA" target="_blank" rel="noopener" data-reveal><i class="ph-fill ph-map-pin" aria-hidden="true"></i><b>Católica Kids</b><span>Pasaje San Martín</span><i class="ph-fill ph-arrow-up-right sedes__go" aria-hidden="true"></i></a>
      </div>'''



def page(L):
    others = "\n".join(lvl_card(o) for o in LEVELS if o["key"] != L["key"])
    switch = "".join(
        f'<a href="{o["key"]}.html"{CURRENT if o["key"] == L["key"] else ""}>{o["name"]}</a>' for o in LEVELS)
    return f'''<!doctype html>
<html lang="es-PE">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{L["name"]} · “La Católica” Institución Educativa Privada</title>
  <meta name="description" content="{L["name"]} en el colegio “La Católica”: {L["grades"]}, horario {L["schedule"]}, perfil del estudiante y plan curricular.">
  <meta property="og:title" content="{L["name"]} · “La Católica”">
  <meta property="og:description" content="{L["tagline"]}. {L["grades"]}.">
<!-- @include head -->
<!-- @end head -->
</head>
<body data-page="{L["key"]}" data-level="{L["key"]}" id="top">
<!-- @include header -->
<!-- @end header -->

<main id="contenido">
  <section class="phero on-dark" aria-labelledby="t-hero">
    <span class="shape shape--soft" aria-hidden="true"></span>
    <span class="shape shape--ring shape-float" data-speed="0.15" aria-hidden="true"></span>
    <span class="shape shape--dot shape-float" data-speed="-0.2" aria-hidden="true"></span>
    <p class="ghost ghost--bottom" data-speed="0.3" data-axis="x" aria-hidden="true">{L["name"]}</p>
    <div class="container phero__grid">
      <div>
        <nav class="crumbs" aria-label="Ruta"><a href="index.html">Inicio</a><span aria-hidden="true">/</span><a href="index.html#niveles">Niveles</a><span aria-hidden="true">/</span><span aria-current="page">{L["name"]}</span></nav>
        <p class="eyebrow eyebrow--gold" data-reveal>Nivel {L["n"]}</p>
        <h1 class="lv-hero__name" id="t-hero" style="--fit:{L["fit"]}" data-split>{L["name"]}</h1>
        <p class="lv-hero__tagline" data-reveal>{L["tagline"]}</p>
        <p class="lead" data-reveal>{L["lead"]}</p>
        <div class="phero__chips" data-stagger>
          <span class="chip" data-reveal><i class="ph-fill ph-clock" aria-hidden="true"></i>{L["schedule"]}</span>
          <span class="chip" data-reveal><i class="ph-fill ph-student" aria-hidden="true"></i>{L["grades"]}</span>
          <span class="chip" data-reveal><i class="ph-fill ph-books" aria-hidden="true"></i>{L["hours"]}</span>
        </div>
        <div class="hs__ctas" data-reveal>
          <a class="btn btn--gold btn--xl btn--shine magnetic" href="admision.html?nivel={L["form"]}#solicitar">Solicitar vacante en {L["name"]} <i class="ph-fill ph-arrow-right" aria-hidden="true"></i></a>
          <a class="btn btn--ghost magnetic" href="#perfil">Ver el perfil</a>
        </div>
        <nav class="lv-switch" aria-label="Otros niveles" data-reveal>{switch}</nav>
      </div>
      <div class="phero__media">
        <figure class="phero__photo" data-reveal="clip" data-rotate="{L["key"]}"><img src="assets/img/{L["img"]}" alt="{L["alt"]}" width="{L["w"]}" height="{L["h"]}" fetchpriority="high"></figure>
        <p class="phero__sticker" data-reveal="scale"><i class="ph-fill ph-sparkle" aria-hidden="true"></i>{L["sticker"]}</p>
      </div>
    </div>
    {WAVE}
  </section>

{learn(L)}  <section class="sec" id="perfil" aria-labelledby="t-perfil">
    <p class="ghost ghost--top" data-speed="0.25" data-axis="x" aria-hidden="true">Perfil</p>
    <div class="container">
      <div class="sec-head">
        <p class="eyebrow" data-reveal>Perfil del estudiante</p>
        <h2 class="h-sec" id="t-perfil" data-split>{L["traits"]} rasgos que <em>acompañamos</em></h2>
        <p class="lead" data-reveal><span class="only-wheel">Seleccione cada segmento de la rueda</span><span class="only-acc">Toque cada rasgo</span> para conocer cómo crecen nuestros estudiantes de {L["name"]}.</p>
      </div>
      <div class="profile" id="perfil-render" data-reveal="fade"></div>
    </div>
  </section>

  <section class="sec sec--soft" id="plan" aria-labelledby="t-plan">
    <div class="container">
      <div class="sec-head">
        <p class="eyebrow" data-reveal>Plan curricular</p>
        <h2 class="h-sec" id="t-plan" data-split>Áreas y horas <em>semanales</em></h2>
      </div>
      <div id="plan-render" data-reveal></div>
    </div>
  </section>

  <section class="sec sec--grad on-dark" id="jornada" aria-labelledby="t-jornada">
    <p class="ghost ghost--bottom" data-speed="-0.3" data-axis="x" aria-hidden="true">Jornada</p>
    <div class="container">
      <div class="sec-head">
        <p class="eyebrow eyebrow--gold" data-reveal>Un año en {L["name"]}</p>
        <h2 class="h-sec" id="t-jornada" data-split>Jornada escolar en <em>{L["name"]}</em></h2>
        <p class="lead" data-reveal>{L["how"]}</p>
      </div>
      <div class="day day--4" data-stagger>
        <div class="day-card" data-reveal><i class="ph-fill ph-clock" aria-hidden="true"></i><small>Horario de clases</small><b>{L["schedule"]}</b></div>
        <div class="day-card" data-reveal><i class="ph-fill ph-users-three" aria-hidden="true"></i><small>Tamaño del aula</small><b>{L["size"]}</b></div>
        <div class="day-card" data-reveal><i class="ph-fill ph-calendar-plus" aria-hidden="true"></i><small>Inicio de clases</small><b>8 de marzo de 2027</b></div>
        <div class="day-card" data-reveal><i class="ph-fill ph-confetti" aria-hidden="true"></i><small>Último día de clases</small><b>17 de diciembre de 2027</b></div>
      </div>
      {SEDES if L["sedes"] else ""}
      <a class="link-arrow" href="admision.html#calendario" style="margin-top:32px" data-reveal>Ver el calendario académico completo <i class="ph-fill ph-arrow-right" aria-hidden="true"></i></a>
    </div>
  </section>

  <section class="sec" id="inversion" aria-labelledby="t-inv">
    <div class="container split-2">
      <div>
        <p class="eyebrow" data-reveal>Inversión educativa</p>
        <h2 class="h-sec" id="t-inv" data-split>Inversión en <em>{L["name"]}</em></h2>
        <ul class="incl incl--lg" data-reveal>
          <li><i class="ph-fill ph-check-circle" aria-hidden="true"></i>Incluye la entrega del material educativo (libros).</li>
          <li><i class="ph-fill ph-x-circle" aria-hidden="true"></i>No incluye el libro de inglés.</li>
          <li><i class="ph-fill ph-check-circle" aria-hidden="true"></i>10 pensiones: de marzo a diciembre, sin cobros adelantados.</li>
        </ul>
        <a class="link-arrow" href="admision.html#requisitos" style="margin-top:20px" data-reveal>Ver requisitos de matrícula <i class="ph-fill ph-arrow-right" aria-hidden="true"></i></a>
      </div>
      <div class="price-duo" data-stagger>
        <div class="price-tile" data-reveal="scale"><span>Matrícula</span><b><small>S/</small><span data-count="{L["price"]}">{L["price"]}</span></b></div>
        <div class="price-tile" data-reveal="scale"><span>Pensión mensual</span><b><small>S/</small><span data-count="{L["price"]}">{L["price"]}</span></b></div>
      </div>
    </div>
  </section>

  <section class="sec sec--soft" aria-labelledby="t-otros">
    <div class="container">
      <div class="sec-head">
        <p class="eyebrow" data-reveal>Sigan explorando</p>
        <h2 class="h-sec" id="t-otros" data-split>Conozca otros <em>niveles</em></h2>
      </div>
      <div class="others on-dark" data-stagger>
{others}
      </div>
    </div>
  </section>
  <section class="sec adm-close on-dark" aria-labelledby="t-reserva">
    <div class="container adm-close__inner">
      <p class="eyebrow eyebrow--gold" data-reveal><span class="pulse-dot" aria-hidden="true"></span> Admisión 2027</p>
      <h2 class="h-sec" id="t-reserva" data-split>Reserve la vacante de su hijo en <em data-underline>{L["name"]}</em></h2>
      <p class="adm-close__seats" data-reveal><b data-seats="{L["form"]}"></b> vacantes disponibles para 2027. Solicitudes desde el 1 de enero.</p>
      <div class="adm-close__ctas" data-reveal="pop">
        <a class="btn btn--gold btn--xl btn--shine magnetic" href="admision.html?nivel={L["form"]}#solicitar">Solicitar vacante en {L["name"]} <i class="ph-fill ph-arrow-right" aria-hidden="true"></i></a>
        <a class="adm-close__wa" href="https://wa.me/51944795791?text=Hola%2C%20deseo%20informaci%C3%B3n%20sobre%20{L["form"]}%202027." target="_blank" rel="noopener"><i class="ph-fill ph-whatsapp-logo" aria-hidden="true"></i>Consultar por WhatsApp</a>
      </div>
    </div>
  </section>
</main>

<!-- @include footer -->
<!-- @end footer -->
<!-- @include popup -->
<!-- @end popup -->
</body>
</html>
'''


for L in LEVELS:
    (ROOT / f'{L["key"]}.html').write_text(page(L), encoding="utf-8")
    print("ok", L["key"])
