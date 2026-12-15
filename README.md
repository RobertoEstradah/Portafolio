# Portafolio de Roberto Estrada

Sitio personal de Roberto Estrada, Data Engineer & MLOps con formación en física. Es un sitio estático hecho solo con HTML, CSS y JavaScript, sin framework ni build.

**En vivo:** https://robertoestradah.github.io/Portafolio/

## Características

- Una sola página: Inicio, Proyectos, Sobre mí, Experiencia, Skills, Formación y Contacto
- 4 idiomas: español (por defecto), inglés, alemán y francés
- Tema oscuro/claro que se guarda en `localStorage`
- Intro de ~4 s en canvas (primera visita) y señal animada del pipeline en el hero
- Métricas que cuentan al entrar en pantalla y revelado de imágenes ligado al scroll
- Con `prefers-reduced-motion` todo pasa a una versión suave
- Formulario de contacto que envía a [Formspree](https://formspree.io)
- CV descargable en PDF

## Ejecutar en local

```bash
python -m http.server 8080
```

Después abre http://localhost:8080. También puedes abrir `index.html` directamente en el navegador.

## Estructura

```
index.html   # todo el contenido de la página
style.css    # estilos; variables de diseño en :root
scripts.js   # tema, i18n, intro, señal, animaciones
assets/      # imágenes de proyectos, íconos, fotos
documents/   # CV en PDF
DESIGN.md    # sistema visual: paleta, tipografía, motion y reglas
tools/qa.py  # revisión antes de publicar (Playwright + Edge)
```

## Revisar antes de publicar

```bash
pip install playwright
python tools/qa.py
```

Abre el sitio en escritorio y móvil, tema oscuro y claro, y con movimiento reducido. Revisa errores de consola, imágenes rotas, scroll lateral, contraste WCAG y foco con teclado, y guarda capturas en la carpeta temporal del sistema (`portafolio-qa`).

## Editar contenido

- **Proyecto nuevo:** agrega un `<article class="project-card">` en `#proyectos` y sus traducciones en `scripts.js`.
- **Texto traducible:** agrega la clave a los 4 idiomas en el objeto `translations` de `scripts.js` y usa `data-i18n="clave"` en el HTML.
- **CV:** hay uno por idioma, `documents/Roberto Hernandez Estrada - CV General {ES,EN,DE,FR}.pdf` (fuente LaTeX en `perfil_roberto/cv-general/`); el botón descarga el del idioma activo. Reemplázalos con el mismo nombre.

## Contacto

[LinkedIn](https://www.linkedin.com/in/roberto-estradah/) · [GitHub](https://github.com/RobertoEstradah)
