"""Revisión del portafolio antes de publicar.

Sirve la carpeta en local, abre el sitio con Edge (Playwright) en escritorio y móvil,
tema oscuro y claro, y con movimiento reducido. Revisa errores de consola, imágenes rotas,
scroll lateral, contraste WCAG del texto y foco visible con teclado. Guarda capturas al
0/25/50/75/100 % del scroll. Revisa además que Proyectos quepa al llegar desde el menú, en los
cuatro idiomas, en una laptop de 1366×720 y en un celular de 390×664 (iPhone con Safari).

Uso:  python tools/qa.py            (sale con código 1 si hay problemas)
      python tools/qa.py --offline  (bloquea CDN y fuentes externas: sirve sin red o con un CDN caído)
Requiere: pip install playwright  (usa el Edge instalado, no descarga Chromium)
"""
import functools
import http.server
import sys
import tempfile
import threading
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
OUT = Path(tempfile.gettempdir()) / "portafolio-qa"
VIEWPORTS = {"desktop": (1440, 900), "mobile": (390, 844)}
RUNS = [(vp, theme, "no-preference") for vp in VIEWPORTS for theme in ("dark", "light")]
RUNS += [(vp, "dark", "reduce") for vp in VIEWPORTS]
OFFLINE = "--offline" in sys.argv


def local_only(ctx):
    """Con --offline, aborta todo lo que no sea el servidor local (no cuenta como error de red)."""
    if OFFLINE:
        ctx.route(lambda u: not u.startswith("http://127.0.0.1"), lambda r: r.abort())

# Contraste: compone fondos semitransparentes de los ancestros hasta uno opaco.
CONTRAST_JS = """() => {
  const rgba = (s) => { const m = s.match(/[\\d.]+/g) || [0, 0, 0, 0]; return [+m[0], +m[1], +m[2], m[3] === undefined ? 1 : +m[3]]; };
  const over = (top, bot) => { const a = top[3]; return [0, 1, 2].map((i) => top[i] * a + bot[i] * (1 - a)).concat(1); };
  const lum = (c) => { const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
    return 0.2126 * f(c[0]) + 0.7152 * f(c[1]) + 0.0722 * f(c[2]); };
  const bgOf = (el) => { const layers = [];
    for (let e = el; e; e = e.parentElement) { const c = rgba(getComputedStyle(e).backgroundColor); if (c[3] > 0) { layers.push(c); if (c[3] >= 1) break; } }
    let bg = [255, 255, 255, 1]; for (let i = layers.length - 1; i >= 0; i--) bg = over(layers[i], bg); return bg; };
  const bad = [], seen = new Set();
  for (const el of document.querySelectorAll('body *')) {
    if (el.closest('svg, canvas, #intro, [aria-hidden="true"], .project-overlay')) continue;
    const own = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
    if (!own) continue;
    const cs = getComputedStyle(el), r = el.getBoundingClientRect();
    if (cs.visibility === 'hidden' || +cs.opacity === 0 || r.width === 0 || r.height === 0) continue;
    const bg = bgOf(el), fg = over(rgba(cs.color), bg);
    const [a, b] = [lum(fg), lum(bg)].sort((x, y) => y - x), ratio = (a + 0.05) / (b + 0.05);
    const size = parseFloat(cs.fontSize), big = size >= 24 || (size >= 18.66 && +cs.fontWeight >= 700);
    const need = big ? 3 : 4.5, text = el.textContent.trim().slice(0, 40);
    if (ratio < need && !seen.has(text)) { seen.add(text); bad.push(`${ratio.toFixed(2)} < ${need}  "${text}"`); }
  }
  return bad;
}"""

FOCUS_JS = """() => { const e = document.activeElement; if (!e || e === document.body) return null;
  const cs = getComputedStyle(e), ok = (cs.outlineStyle !== 'none' && parseFloat(cs.outlineWidth) > 0) || cs.boxShadow !== 'none';
  return ok ? '' : (e.getAttribute('aria-label') || e.textContent.trim().slice(0, 40) || e.tagName); }"""


# Proyectos cabe en la pantalla al llegar desde el menú (Roberto, 2026-12-10): la tarjeta central no se corta abajo.
# Si falla, sube en style.css los px de --card-img: 615 en escritorio (bloque del 90 %) o 547 en celular (bloque de «Ver más»).
FIT_SIZES = [(1366, 720, False), (390, 664, True)]
FIT_JS = """() => { const sec = document.querySelector('#proyectos'), bad = [];
  for (const l of ['es', 'en', 'de', 'fr']) {
    document.querySelector(`[data-lang="${l}"]`).click(); sec.scrollIntoView({behavior: 'instant'});
    const b = document.querySelector('.projects-grid > .project-card:not(.is-ghost)').getBoundingClientRect().bottom;
    if (b > innerHeight) bad.push(`Proyectos no cabe (${l}): la tarjeta llega a ${Math.round(b)}px de ${innerHeight}`);
    const t = sec.querySelector('.section-title').getBoundingClientRect().top, h = document.querySelector('#site-header').getBoundingClientRect().bottom;
    if (t < h) bad.push(`Proyectos (${l}): el título queda bajo la cabecera (${Math.round(t)}px < ${Math.round(h)}px)`);
  }
  return bad; }"""


def fits(browser, url, w=1366, h=720, mobile=False):
    ctx = browser.new_context(viewport={"width": w, "height": h}, is_mobile=mobile, has_touch=mobile)
    ctx.add_init_script("try { sessionStorage.setItem('introSeen','1'); } catch (e) {}")
    local_only(ctx)
    page = ctx.new_page()
    page.goto(url + "#proyectos", wait_until="networkidle")
    bad = page.evaluate(FIT_JS)
    ctx.close()
    return bad


def serve():
    class Quiet(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a):
            pass
    handler = functools.partial(Quiet, directory=str(ROOT))
    class Server(http.server.ThreadingHTTPServer):
        request_queue_size = 64   # Edge abre muchas conexiones a la vez; con un hilo y cola de 5, Windows rechaza algunas
    srv = Server(("127.0.0.1", 0), handler)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv, f"http://127.0.0.1:{srv.server_address[1]}/"


def check(browser, url, vp, theme, motion):
    w, h = VIEWPORTS[vp]
    ctx = browser.new_context(viewport={"width": w, "height": h}, reduced_motion=motion, is_mobile=vp == "mobile", has_touch=vp == "mobile")
    ctx.add_init_script(f"try {{ sessionStorage.setItem('introSeen','1'); localStorage.setItem('theme','{theme}'); }} catch (e) {{}}")
    local_only(ctx)
    page = ctx.new_page()
    issues, tag = [], f"{vp}-{theme}-{motion}"
    page.on("console", lambda m: m.type == "error" and not (OFFLINE and "ERR_FAILED" in m.text) and issues.append(f"consola: {m.text[:160]}"))
    page.on("pageerror", lambda e: issues.append(f"JS: {e}"))
    page.on("requestfailed", lambda r: (not OFFLINE or r.url.startswith("http://127.0.0.1")) and issues.append(f"red: {r.url[:120]}"))
    page.goto(url, wait_until="networkidle")
    total = page.evaluate("document.documentElement.scrollHeight - innerHeight")
    for p in (0, 25, 50, 75, 100):   # recorre la página: dispara lazy-load y animaciones de scroll
        page.evaluate(f"scrollTo({{top: {total * p // 100}, behavior: 'instant'}})")
        page.wait_for_timeout(500)
        page.screenshot(path=str(OUT / f"{tag}-{p:03d}.png"))
    page.wait_for_load_state("networkidle")
    for src in page.evaluate("[...document.images].filter(i => i.complete && !i.naturalWidth).map(i => i.src)"):
        if OFFLINE and not src.startswith("http://127.0.0.1"):
            continue
        issues.append(f"imagen rota: {src[:120]}")
    sw = page.evaluate("document.documentElement.scrollWidth")
    if sw > w:
        issues.append(f"scroll lateral: {sw}px > {w}px")
    if motion == "no-preference":   # el contraste no depende del movimiento
        page.evaluate("scrollTo(0, 0)")
        issues += [f"contraste {c}" for c in page.evaluate(CONTRAST_JS)]
    if vp == "desktop" and motion == "no-preference":
        page.evaluate("scrollTo(0, 0)")
        for _ in range(40):
            page.keyboard.press("Tab")
            miss = page.evaluate(FOCUS_JS)
            if miss:
                issues.append(f"foco sin anillo: {miss}")
    ctx.close()
    return tag, issues


def main():
    OUT.mkdir(exist_ok=True)
    srv, url = serve()
    failed = False
    with sync_playwright() as p:
        browser = p.chromium.launch(channel="msedge")
        for run in RUNS:
            tag, issues = check(browser, url, *run)
            issues = list(dict.fromkeys(issues))
            failed |= bool(issues)
            print(f"{'OK ' if not issues else 'ERR'} {tag}")
            for i in issues:
                print("    " + i)
        for w, h, mobile in FIT_SIZES:
            bad = fits(browser, url, w, h, mobile)
            failed |= bool(bad)
            print(f"{'OK ' if not bad else 'ERR'} proyectos-cabe-{w}x{h}")
            for i in bad:
                print("    " + i)
        browser.close()
    srv.shutdown()
    from bust import stale
    if stale():
        failed = True
        print("ERR cache-busting: el ?v= de style.css/scripts.js en index.html no coincide; corre python tools/bust.py")
    print(f"\nCapturas: {OUT}")
    sys.exit(1 if failed else 0)


if __name__ == "__main__":
    main()
