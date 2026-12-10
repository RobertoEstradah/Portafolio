document.addEventListener("DOMContentLoaded", () => {

  const themeToggle = document.getElementById("theme-toggle");
  const root = document.documentElement;

  function toggleTheme() {
    const current = root.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleTheme();
    });
  }

  const translations = {
    es: {
      "nav.home": "Inicio", "nav.about": "Sobre mí", "nav.experience": "Experiencia",
      "nav.skills": "Skills", "nav.certs": "Certificaciones", "nav.projects": "Proyectos", "nav.contact": "Contacto",
      "hero.badge": "Data Engineer | MLOps | Technology Mentor", "hero.greeting": "Hola, soy",
      "hero.role": "Físico de formación: construyo pipelines y llevo modelos a producción.",
      "hero.cv": "Descargar CV", "hero.contact": "Contáctame", "hero.projects": "Ver proyectos", "video.open": "Ver video · 37 s", "video.title": "Video de presentación: mis proyectos en 37 segundos", "video.close": "Cerrar video", "stack.pause": "Pausar la cinta de tecnologías",
      "about.label": "Conoce más", "about.title.pre": "Sobre", "about.title.em": "mí",
      "about.hello": "Hola, soy Roberto.", "about.lead": "Soy físico de formación y hoy trabajo en ingeniería de datos y MLOps: construyo pipelines con PySpark y SQL y llevo modelos a producción con FastAPI, Docker y CI. Del laboratorio traigo un hábito: medir antes de afirmar.",
      "about.body": "También enseño programación y matemáticas en Algonova, de Scratch y Python a Lua en Roblox Studio. Si no puedo explicarle una decisión técnica a alguien que apenas empieza, es que todavía no la entiendo.",
      "about.edu.title": "Educación e idiomas", "about.edu.degrees": "Títulos", "about.edu.msc": "Maestría en Ciencias Computacionales", "about.edu.mscMeta": "2025 – en curso", "about.edu.mscNote": "Deep learning y visión artificial · tesis sobre PINNs para simular speckle óptico", "about.edu.bscNote": "Cartel como primer autor en el Congreso Nacional de Física 2023", "about.edu.bsc": "Licenciatura en Física", "about.edu.langs": "Idiomas", "about.edu.es": "Español", "about.edu.esLvl": "Nativo", "about.edu.en": "Inglés",
      "about.log.title": "Bitácora: tres errores que encontré midiendo",
      "about.log.sub": "Sistema de scoring crediticio, 307,511 solicitudes",
      "about.log.link": "Ver el repositorio",
      "about.log1.title": "Un AUC alto no garantiza probabilidades confiables",
      "about.log1.desc": "Con class_weight=\"balanced\", el Brier score era peor que predecir siempre la tasa base (0.0742). Lo quité y la calibración quedó excelente sin perder poder predictivo.",
      "about.log2.title": "17 tests en verde no bastaban",
      "about.log2.desc": "Probé el modelo desde mi propia interfaz, como lo haría un usuario, y apareció un error de producción: la API recibía None donde pandas esperaba NaN.",
      "about.log3.title": "SQL no es pandas",
      "about.log3.desc": "Reescribí las agregaciones en DuckDB con un test de equivalencia, y el test expuso una diferencia real: SUM() sobre un grupo de puros nulos da 0 en pandas y NULL en SQL.",
      "skills.label": "Habilidades obtenidas", "skills.title.pre": "Stack",
      "skills.cat.languages": "Lenguajes de Programación",
      "skills.cat.ml": "Machine Learning & IA",
      "skills.cat.data": "Análisis de Datos",
      "skills.cat.cloud": "Cloud & Big Data",
      "skills.cat.tools": "MLOps & Dev",
      "skills.soft.title": "Soft Skills",
      "skills.soft.s1": "Responsabilidad", "skills.soft.s2": "Pragmatismo",
      "skills.soft.s3": "Comunicación efectiva", "skills.soft.s4": "Trabajo en equipo",
      "skills.soft.s5": "Resolución de problemas", "skills.soft.s6": "Adaptabilidad",
      "skills.soft.s7": "Aprendizaje continuo", "skills.soft.s8": "Pensamiento crítico",
      "skills.soft.s9": "Pensamiento analítico",
      "exp.label": "Trayectoria profesional", "exp.title.pre": "Experiencia", "exp.title.em": "Profesional",
      "certs.label": "En continuo progreso", "certs.title.pre": "Formación y", "certs.title.em": "certificaciones",
      "projects.label": "Trabajo selecto", "projects.title.pre": "Proyectos", "projects.title.em": "destacados",
      "projects.lead": "Pipelines de datos, modelos en producción y física computacional aplicada a problemas reales.",
      "contact.label": "¿Hablamos?", "contact.title.pre": "Ponte en", "contact.title.em": "contacto",
      "contact.lead": "¿Tienes un proyecto o una vacante en mente? Hablemos. Escríbeme aquí o por cualquiera de estos medios.",
      "contact.place": "Cunduacán, Tabasco, México", "contact.map": "Mapa de Cunduacán, Tabasco",
      "contact.form.name": "Nombre", "contact.form.namePh": "Tu nombre",
      "contact.form.email": "Email", "contact.form.emailPh": "tu@email.com",
      "contact.form.message": "Mensaje", "contact.form.messagePh": "¿Qué rol o vacante tienes en mente?",
      "contact.form.send": "Enviar mensaje", "contact.find": "Encuéntrame en", "contact.email": "Correo",
      "contact.cvAsk": "¿Prefieres el CV directo?",
      "proj.live": "Ver en vivo →",
      "proj.gh": "Ver en GitHub →",
      "proj.view": "Ver proyecto",
      "proj.code": "Ver código",
      "proj.scoring.title": "Sistema de Scoring Crediticio con Explicabilidad",
      "proj.scoring.desc": "Sistema end-to-end de riesgo crediticio (Kaggle Home Credit, 307K solicitudes) con LightGBM, calibración de probabilidades y explicabilidad SHAP; decisión de negocio optimizada por matriz de costos FN/FP. Servido con FastAPI, Docker y CI en GitHub Actions.",
      "proj.flights.title": "Pipeline de 2.7 M de vuelos con PySpark",
      "proj.flights.desc": "Procesamiento con Spark de 2,702,218 registros de vuelos: auditoría de esquema, nulos y duplicados (5,561 filas eliminadas), datos por etapas (crudo → limpio y etiquetado) y un pipeline de Spark ML que entrena con 2.16 M de filas para predecir retrasos de más de 15 minutos.",
      "pipe.raw": "Vuelos crudos",
      "pipe.quality": "Calidad",
      "pipe.dups": "−5,561 dupl.",
      "bars.cap": "En test (539,176 filas): modelo base (gris) → con validación cruzada (color)",
      "speckle.cap": "Speckle en vivo: interferencia de 24 ondas con fase aleatoria, calculada en tu navegador con WebGL.",
      "proj.carousel": "Proyectos",
      "proj.prev": "Proyecto anterior",
      "proj.next": "Proyecto siguiente",
      "proj.viewLabel": "Vista de proyectos", "proj.viewCarousel": "Carrusel", "proj.viewGrid": "Cuadrícula",
      "proj.pinn.title": "PINNs para la ecuación de Helmholtz",
      "proj.pinn.desc": "Tesis de maestría (en curso): PINN tipo SIREN en PyTorch que resuelve la ecuación de Helmholtz en 1D y 2D. Error L2 relativo medio de 0.0009% a 0.02% frente a la solución analítica (criterio: < 5%), con cinco semillas por caso y 370 corridas de ablación. La propagación de speckle se publicará después.",
      "proj.churn.title": "Predictor de Rotación de Personal",
      "proj.churn.desc": "App web que estima el riesgo de renuncia de cada empleado en los próximos 90 días con XGBoost y 10,000 simulaciones Monte Carlo por persona. Panel multiempresa con importación desde CSV.",
      "proj.hiper.title": "Riesgo de hipertensión con datos de la ENSANUT",
      "proj.hiper.desc": "Proyecto de Estadística Computacional (maestría) con 4,363 personas de la ENSANUT: limpieza, bootstrapping, PCA y selección de variables con cinco métodos. Compara cuatro modelos con validación cruzada de 5 folds; Random Forest llega a un ROC AUC de 0.909 con solo IMC, peso y cintura.",
      "exp.1.period": "Mayo 2026 – Actualidad",
      "exp.current": "Actual",
      "exp.1.company": "Algonova (by Algorithmics) · Remoto · Tiempo parcial",
      "exp.1.b1": "Diseño e imparto clases de programación (Scratch, Python, Roblox/Lua) y matemáticas para estudiantes jóvenes con metodologías internacionales.",
      "exp.1.b2": "Desarrollo material didáctico y proyectos prácticos que fomentan lógica computacional, creatividad y pensamiento algorítmico.",
      "exp.2.period": "Octubre 2025",
      "exp.2.role": "Apoyo en Investigación · Asistente Académico",
      "exp.2.company": "Congreso Nacional de Física LXVIII · Sociedad Mexicana de Física · Toluca, Estado de México",
      "exp.2.b1": "Participación en sesiones plenarias y simposios especializados en óptica computacional y materiales avanzados.",
      "exp.2.b2": "Actualización académica en tendencias actuales de la física experimental y teórica en México.",
      "exp.3.period": "Agosto 2022 – Diciembre 2024",
      "exp.3.role": "Instructor · Asesor Técnico",
      "exp.3.company": "Tutorías de Ciencias Exactas, Matemáticas y Computacionales · Cunduacán, Tabasco",
      "exp.3.b1": "Instrucción personalizada en algoritmos y estructuras de datos con Python para resolución de problemas de ingeniería.",
      "exp.3.b2": "Asesoría en librerías científicas (NumPy, Pandas, Matplotlib) para análisis y visualización de fenómenos físicos.",
      "exp.4.period": "Octubre 2023",
      "exp.4.role": "Investigador · Análisis de Datos",
      "exp.4.company": "Congreso Nacional de Física LXVI · Sociedad Mexicana de Física · Morelia, Michoacán",
      "exp.4.b1": "Investigación sobre generación de sonido mediante efecto termoacústico empleando sensores de temperatura y sonido.",
      "exp.4.b2": "Análisis de datos de sensores para predicción de anomalías. Constancia SMF ID LXVI-007129, área estado sólido.",
      "exp.5.period": "Octubre 2022",
      "exp.5.role": "Soporte en Análisis y Visualización de Datos",
      "exp.5.company": "Semana de Divulgación Científica · UJAT · Cunduacán, Tabasco",
      "exp.5.b1": "Desarrollo de scripts en Python para análisis de datos y generación de reportes automatizados.",
      "exp.5.b2": "Análisis y comparación de colores mediante visualizaciones con Matplotlib y Seaborn.",
      "skills.config": "Ver mi perfil como config",
      "skills.copy": "Copiar",
      "skills.copied": "Copiado",
      "skills.title.em": "por etapa del pipeline",
      "skills.all": "Ver todas las herramientas",
      "certs.more": "Ver todas las certificaciones",
      "certs.smf.2026": "Cartel en el LXIX Congreso Nacional de Física · Ensenada, oct. 2026",
      "certs.smf.2025": "Participación en el LXVIII Congreso Nacional de Física · Toluca, oct. 2025",
      "certs.smf.2023": "Cartel en el LXVI Congreso Nacional de Física · Morelia, oct. 2023",
      "proj.m.auc": "AUC holdout",
      "proj.m.threshold": "Umbral por costo",
      "proj.m.rows": "Solicitudes",
      "proj.coldstart": "El demo corre en Render: la primera carga tarda cerca de un minuto.",
      "contact.form.sending": "Enviando…",
      "contact.form.ok": "Mensaje enviado. Te respondo pronto.",
      "contact.form.error": "No se pudo enviar. Escríbeme por LinkedIn o intenta de nuevo.",
      "intro.skip": "Saltar intro",
      "intro.avail": "Disponible · presencial / híbrido"
    },
    en: {
      "nav.home": "Home", "nav.about": "About", "nav.experience": "Experience",
      "nav.skills": "Skills", "nav.certs": "Certifications", "nav.projects": "Projects", "nav.contact": "Contact",
      "hero.badge": "Data Engineer | MLOps | Technology Mentor", "hero.greeting": "Hi, I'm",
      "hero.role": "Physicist by training: I build pipelines and take models to production.",
      "hero.cv": "Download CV", "hero.contact": "Contact me", "hero.projects": "View projects", "video.open": "Video in Spanish · 37 s", "video.title": "Intro video: my projects in 37 seconds (in Spanish)", "video.close": "Close video", "stack.pause": "Pause the tech strip",
      "about.label": "Get to know me", "about.title.pre": "About", "about.title.em": "me",
      "about.hello": "Hi, I'm Roberto.", "about.lead": "I'm a physicist by training and today I work in data engineering and MLOps: I build pipelines with PySpark and SQL and take models to production with FastAPI, Docker and CI. From the lab I kept one habit: measure before you claim.",
      "about.body": "I also teach programming and math at Algonova, from Scratch and Python to Lua in Roblox Studio. If I can't explain a technical decision to someone who's just starting, I don't understand it yet.",
      "about.edu.title": "Education and languages", "about.edu.degrees": "Degrees", "about.edu.msc": "M.Sc. in Computer Science", "about.edu.mscMeta": "2025 – present", "about.edu.mscNote": "Deep learning and computer vision · thesis on PINNs to simulate optical speckle", "about.edu.bscNote": "First-author poster at the 2023 Mexican National Physics Congress", "about.edu.bsc": "B.Sc. in Physics", "about.edu.langs": "Languages", "about.edu.es": "Spanish", "about.edu.esLvl": "Native", "about.edu.en": "English",
      "about.log.title": "Lab log: three bugs I found by measuring",
      "about.log.sub": "Credit scoring system, 307,511 applications",
      "about.log.link": "View the repository",
      "about.log1.title": "A high AUC doesn't mean trustworthy probabilities",
      "about.log1.desc": "With class_weight=\"balanced\", the Brier score was worse than always predicting the base rate (0.0742). I removed it and calibration became excellent without losing predictive power.",
      "about.log2.title": "17 green tests weren't enough",
      "about.log2.desc": "I tried the model from my own interface, the way a user would, and a production bug showed up: the API received None where pandas expected NaN.",
      "about.log3.title": "SQL is not pandas",
      "about.log3.desc": "I rewrote the aggregations in DuckDB with an equivalence test, and it exposed a real difference: SUM() over an all-null group returns 0 in pandas and NULL in SQL.",
      "skills.label": "Acquired skills", "skills.title.pre": "Stack",
      "skills.cat.languages": "Programming Languages",
      "skills.cat.ml": "Machine Learning & AI",
      "skills.cat.data": "Data Analysis",
      "skills.cat.cloud": "Cloud & Big Data",
      "skills.cat.tools": "MLOps & Dev",
      "skills.soft.title": "Soft Skills",
      "skills.soft.s1": "Responsibility", "skills.soft.s2": "Pragmatism",
      "skills.soft.s3": "Effective communication", "skills.soft.s4": "Teamwork",
      "skills.soft.s5": "Problem solving", "skills.soft.s6": "Adaptability",
      "skills.soft.s7": "Continuous learning", "skills.soft.s8": "Critical thinking",
      "skills.soft.s9": "Analytical thinking",
      "exp.label": "Professional journey", "exp.title.pre": "Professional", "exp.title.em": "Experience",
      "certs.label": "Continuous progress", "certs.title.pre": "Education &", "certs.title.em": "certifications",
      "projects.label": "Selected work", "projects.title.pre": "Featured", "projects.title.em": "projects",
      "projects.lead": "Data pipelines, production models and computational physics applied to real problems.",
      "contact.label": "Let's talk?", "contact.title.pre": "Get in", "contact.title.em": "touch",
      "contact.lead": "Have a project or a role in mind? Let's talk. Write to me here or through any of these channels.",
      "contact.place": "Cunduacán, Tabasco, Mexico", "contact.map": "Map of Cunduacán, Tabasco",
      "contact.form.name": "Name", "contact.form.namePh": "Your name",
      "contact.form.email": "Email", "contact.form.emailPh": "you@email.com",
      "contact.form.message": "Message", "contact.form.messagePh": "What role or opening do you have in mind?",
      "contact.form.send": "Send message", "contact.find": "Find me on", "contact.email": "Email",
      "contact.cvAsk": "Prefer the CV directly?",
      "proj.live": "Live demo →",
      "proj.gh": "View on GitHub →",
      "proj.view": "View project",
      "proj.code": "View code",
      "proj.scoring.title": "Credit Scoring System with Explainability",
      "proj.scoring.desc": "End-to-end credit risk system (Kaggle Home Credit, 307K applications) with LightGBM, probability calibration and SHAP explainability; the business decision is optimized with an FN/FP cost matrix. Served with FastAPI, Docker and CI on GitHub Actions.",
      "proj.flights.title": "2.7M-flight pipeline with PySpark",
      "proj.flights.desc": "Spark processing of 2,702,218 flight records: schema, null and duplicate audits (5,561 rows removed), staged data (raw → cleaned and labeled) and a Spark ML pipeline that trains on 2.16M rows to predict delays over 15 minutes.",
      "pipe.raw": "Raw flights",
      "pipe.quality": "Quality",
      "pipe.dups": "−5,561 dups",
      "bars.cap": "On test (539,176 rows): base model (grey) → with cross-validation (colour)",
      "speckle.cap": "Live speckle: interference of 24 waves with random phase, computed in your browser with WebGL.",
      "proj.carousel": "Projects",
      "proj.prev": "Previous project",
      "proj.next": "Next project",
      "proj.viewLabel": "Project view", "proj.viewCarousel": "Carousel", "proj.viewGrid": "Grid",
      "proj.pinn.title": "PINNs for the Helmholtz Equation",
      "proj.pinn.desc": "Master's thesis (in progress): a SIREN-type PINN in PyTorch that solves the Helmholtz equation in 1D and 2D. Mean relative L2 error of 0.0009% to 0.02% against the analytical solution (criterion: < 5%), with five seeds per case and 370 ablation runs. Speckle propagation will be published later.",
      "proj.churn.title": "Employee Attrition Predictor",
      "proj.churn.desc": "Web app that estimates each employee's risk of quitting within 90 days with XGBoost and 10,000 Monte Carlo simulations per person. Multi-company dashboard with CSV import.",
      "proj.hiper.title": "Hypertension Risk from ENSANUT Data",
      "proj.hiper.desc": "Computational statistics project (master's) with 4,363 people from ENSANUT, Mexico's national health survey: cleaning, bootstrapping, PCA and feature selection with five methods. Compares four models with 5-fold cross-validation; Random Forest reaches a ROC AUC of 0.909 using only BMI, weight and waist size.",
      "exp.1.period": "May 2026 – Present",
      "exp.current": "Current",
      "exp.1.company": "Algonova (by Algorithmics) · Remote · Part-time",
      "exp.1.b1": "I design and teach programming (Scratch, Python, Roblox/Lua) and math classes for young students using international methodologies.",
      "exp.1.b2": "I build teaching materials and hands-on projects that develop computational logic, creativity and algorithmic thinking.",
      "exp.2.period": "October 2025",
      "exp.2.role": "Research Support · Academic Assistant",
      "exp.2.company": "68th National Physics Congress · Mexican Physical Society · Toluca, State of Mexico",
      "exp.2.b1": "Took part in plenary sessions and specialized symposia on computational optics and advanced materials.",
      "exp.2.b2": "Kept up to date with current trends in experimental and theoretical physics in Mexico.",
      "exp.3.period": "August 2022 – December 2024",
      "exp.3.role": "Instructor · Technical Advisor",
      "exp.3.company": "Tutoring in Exact Sciences, Mathematics and Computing · Cunduacán, Tabasco",
      "exp.3.b1": "One-on-one instruction in algorithms and data structures with Python for solving engineering problems.",
      "exp.3.b2": "Guidance on scientific libraries (NumPy, Pandas, Matplotlib) for analyzing and visualizing physical phenomena.",
      "exp.4.period": "October 2023",
      "exp.4.role": "Researcher · Data Analysis",
      "exp.4.company": "66th National Physics Congress · Mexican Physical Society · Morelia, Michoacán",
      "exp.4.b1": "Research on sound generation through the thermoacoustic effect using temperature and sound sensors.",
      "exp.4.b2": "Sensor data analysis for anomaly prediction. SMF certificate ID LXVI-007129, solid-state area.",
      "exp.5.period": "October 2022",
      "exp.5.role": "Data Analysis & Visualization Support",
      "exp.5.company": "Science Outreach Week · UJAT · Cunduacán, Tabasco",
      "exp.5.b1": "Built Python scripts for data analysis and automated report generation.",
      "exp.5.b2": "Color analysis and comparison through Matplotlib and Seaborn visualizations.",
      "skills.config": "View my profile as config",
      "skills.copy": "Copy",
      "skills.copied": "Copied",
      "skills.title.em": "by pipeline stage",
      "skills.all": "View all tools",
      "certs.more": "View all certifications",
      "certs.smf.2026": "Poster, LXIX National Physics Congress · Ensenada, Oct 2026",
      "certs.smf.2025": "Participant, LXVIII National Physics Congress · Toluca, Oct 2025",
      "certs.smf.2023": "Poster, LXVI National Physics Congress · Morelia, Oct 2023",
      "proj.m.auc": "Holdout AUC",
      "proj.m.threshold": "Cost-based threshold",
      "proj.m.rows": "Applications",
      "proj.coldstart": "The demo runs on Render: the first load takes about a minute.",
      "contact.form.sending": "Sending…",
      "contact.form.ok": "Message sent. I'll reply soon.",
      "contact.form.error": "Couldn't send. Message me on LinkedIn or try again.",
      "intro.skip": "Skip intro",
      "intro.avail": "Available · on-site / hybrid"
    },
    de: {
      "nav.home": "Start", "nav.about": "Über mich", "nav.experience": "Erfahrung",
      "nav.skills": "Skills", "nav.certs": "Zertifikate", "nav.projects": "Projekte", "nav.contact": "Kontakt",
      "hero.badge": "Data Engineer | MLOps | Technology Mentor", "hero.greeting": "Hallo, ich bin",
      "hero.role": "Physiker von Haus aus: Ich baue Pipelines und bringe Modelle in Produktion.",
      "hero.cv": "Lebenslauf herunterladen", "hero.contact": "Kontakt aufnehmen", "hero.projects": "Projekte ansehen", "video.open": "Video auf Spanisch · 37 s", "video.title": "Vorstellungsvideo: meine Projekte in 37 Sekunden (auf Spanisch)", "video.close": "Video schließen", "stack.pause": "Technologie-Laufband anhalten",
      "about.label": "Lerne mich kennen", "about.title.pre": "Über", "about.title.em": "mich",
      "about.hello": "Hallo, ich bin Roberto.", "about.lead": "Ich bin Physiker von Haus aus und arbeite heute in Data Engineering und MLOps: Ich baue Pipelines mit PySpark und SQL und bringe Modelle mit FastAPI, Docker und CI in Produktion. Aus dem Labor habe ich eine Gewohnheit mitgenommen: erst messen, dann behaupten.",
      "about.body": "Außerdem unterrichte ich Programmieren und Mathematik bei Algonova, von Scratch und Python bis Lua in Roblox Studio. Wenn ich eine technische Entscheidung jemandem, der gerade anfängt, nicht erklären kann, habe ich sie selbst noch nicht verstanden.",
      "about.edu.title": "Ausbildung und Sprachen", "about.edu.degrees": "Abschlüsse", "about.edu.msc": "M.Sc. Informatik", "about.edu.mscMeta": "2025 – heute", "about.edu.mscNote": "Deep Learning und Computer Vision · Abschlussarbeit über PINNs zur Simulation optischer Speckle-Muster", "about.edu.bscNote": "Poster als Erstautor auf dem Nationalen Physikkongress Mexikos 2023", "about.edu.bsc": "B.Sc. Physik", "about.edu.langs": "Sprachen", "about.edu.es": "Spanisch", "about.edu.esLvl": "Muttersprache", "about.edu.en": "Englisch",
      "about.log.title": "Laborbuch: drei Fehler, die ich durch Messen gefunden habe",
      "about.log.sub": "Kredit-Scoring-System, 307.511 Anträge",
      "about.log.link": "Zum Repository",
      "about.log1.title": "Eine hohe AUC heißt nicht, dass die Wahrscheinlichkeiten stimmen",
      "about.log1.desc": "Mit class_weight=\"balanced\" war der Brier-Score schlechter, als immer die Basisrate (0,0742) vorherzusagen. Ich habe es entfernt, und die Kalibrierung wurde ausgezeichnet, ohne Vorhersagekraft zu verlieren.",
      "about.log2.title": "17 grüne Tests reichten nicht",
      "about.log2.desc": "Ich habe das Modell über meine eigene Oberfläche getestet, wie es ein Nutzer tun würde, und dabei kam ein Produktionsfehler zum Vorschein: Die API erhielt None, wo pandas NaN erwartete.",
      "about.log3.title": "SQL ist nicht pandas",
      "about.log3.desc": "Ich habe die Aggregationen in DuckDB neu geschrieben und mit einem Äquivalenztest abgesichert. Der Test zeigte einen echten Unterschied: SUM() über eine Gruppe, die nur NULL-Werte enthält, ergibt in pandas 0 und in SQL NULL.",
      "skills.label": "Erworbene Fähigkeiten", "skills.title.pre": "Stack",
      "skills.cat.languages": "Programmiersprachen",
      "skills.cat.ml": "Maschinelles Lernen & KI",
      "skills.cat.data": "Datenanalyse",
      "skills.cat.cloud": "Cloud & Big Data",
      "skills.cat.tools": "MLOps & Dev",
      "skills.soft.title": "Soft Skills",
      "skills.soft.s1": "Verantwortung", "skills.soft.s2": "Pragmatismus",
      "skills.soft.s3": "Effektive Kommunikation", "skills.soft.s4": "Teamarbeit",
      "skills.soft.s5": "Problemlösung", "skills.soft.s6": "Anpassungsfähigkeit",
      "skills.soft.s7": "Kontinuierliches Lernen", "skills.soft.s8": "Kritisches Denken",
      "skills.soft.s9": "Analytisches Denken",
      "exp.label": "Beruflicher Werdegang", "exp.title.pre": "Berufliche", "exp.title.em": "Erfahrung",
      "certs.label": "Kontinuierlicher Fortschritt", "certs.title.pre": "Ausbildung &", "certs.title.em": "Zertifikate",
      "projects.label": "Ausgewählte Arbeit", "projects.title.pre": "Ausgewählte", "projects.title.em": "Projekte",
      "projects.lead": "Datenpipelines, Modelle in Produktion und Computerphysik für reale Probleme.",
      "contact.label": "Reden wir?", "contact.title.pre": "Kontakt", "contact.title.em": "aufnehmen",
      "contact.lead": "Haben Sie ein Projekt oder eine Stelle im Sinn? Lassen Sie uns sprechen. Schreiben Sie mir hier oder über einen dieser Kanäle.",
      "contact.place": "Cunduacán, Tabasco, Mexiko", "contact.map": "Karte von Cunduacán, Tabasco",
      "contact.form.name": "Name", "contact.form.namePh": "Ihr Name",
      "contact.form.email": "E-Mail", "contact.form.emailPh": "sie@email.de",
      "contact.form.message": "Nachricht", "contact.form.messagePh": "An welche Rolle oder Stelle denkst du?",
      "contact.form.send": "Nachricht senden", "contact.find": "Finden Sie mich auf", "contact.email": "E-Mail",
      "contact.cvAsk": "Bevorzugen Sie den Lebenslauf direkt?",
      "proj.live": "Live-Demo →",
      "proj.gh": "Auf GitHub ansehen →",
      "proj.view": "Projekt ansehen",
      "proj.code": "Code ansehen",
      "proj.scoring.title": "Kredit-Scoring-System mit Erklärbarkeit",
      "proj.scoring.desc": "End-to-End-Kreditrisikosystem (Kaggle Home Credit, 307K Anträge) mit LightGBM, Wahrscheinlichkeitskalibrierung und SHAP-Erklärbarkeit; die Geschäftsentscheidung wird über eine FN/FP-Kostenmatrix optimiert. Bereitgestellt mit FastAPI, Docker und CI in GitHub Actions.",
      "proj.flights.title": "Pipeline für 2,7 Mio. Flüge mit PySpark",
      "proj.flights.desc": "Spark-Verarbeitung von 2.702.218 Flugdatensätzen: Prüfung von Schema, Nullwerten und Duplikaten (5.561 Zeilen entfernt), gestufte Daten (roh → bereinigt und gelabelt) und eine Spark-ML-Pipeline, die mit 2,16 Mio. Zeilen Verspätungen über 15 Minuten vorhersagt.",
      "pipe.raw": "Rohdaten",
      "pipe.quality": "Qualität",
      "pipe.dups": "−5.561 Dupl.",
      "bars.cap": "Im Test (539.176 Zeilen): Basismodell (grau) → mit Kreuzvalidierung (farbig)",
      "speckle.cap": "Live-Speckle: Interferenz von 24 Wellen mit zufälliger Phase, in deinem Browser mit WebGL berechnet.",
      "proj.carousel": "Projekte",
      "proj.prev": "Vorheriges Projekt",
      "proj.next": "Nächstes Projekt",
      "proj.viewLabel": "Projektansicht", "proj.viewCarousel": "Karussell", "proj.viewGrid": "Raster",
      "proj.pinn.title": "PINNs für die Helmholtz-Gleichung",
      "proj.pinn.desc": "Masterarbeit (laufend): ein SIREN-artiges PINN in PyTorch, das die Helmholtz-Gleichung in 1D und 2D löst. Mittlerer relativer L2-Fehler von 0,0009 % bis 0,02 % gegenüber der analytischen Lösung (Kriterium: < 5 %), mit fünf Seeds pro Fall und 370 Ablationsläufen. Die Speckle-Ausbreitung wird später veröffentlicht.",
      "proj.churn.title": "Vorhersage der Mitarbeiterfluktuation",
      "proj.churn.desc": "Web-App, die das Kündigungsrisiko jedes Mitarbeiters für die nächsten 90 Tage mit XGBoost und 10.000 Monte-Carlo-Simulationen pro Person schätzt. Dashboard für mehrere Unternehmen mit CSV-Import.",
      "proj.hiper.title": "Bluthochdruckrisiko mit ENSANUT-Daten",
      "proj.hiper.desc": "Projekt in computergestützter Statistik (Master) mit 4.363 Personen aus der ENSANUT, Mexikos nationaler Gesundheitsumfrage: Bereinigung, Bootstrapping, PCA und Feature-Auswahl mit fünf Methoden. Vergleicht vier Modelle mit 5-facher Kreuzvalidierung; Random Forest erreicht eine ROC-AUC von 0,909 nur mit BMI, Gewicht und Taillenumfang.",
      "exp.1.period": "Mai 2026 – heute",
      "exp.current": "Aktuell",
      "exp.1.company": "Algonova (by Algorithmics) · Remote · Teilzeit",
      "exp.1.b1": "Ich konzipiere und unterrichte Programmier- (Scratch, Python, Roblox/Lua) und Mathematikkurse für junge Lernende nach internationalen Methoden.",
      "exp.1.b2": "Ich erstelle Lehrmaterial und Praxisprojekte, die logisches Denken, Kreativität und algorithmisches Denken fördern.",
      "exp.2.period": "Oktober 2025",
      "exp.2.role": "Forschungsunterstützung · Akademische Assistenz",
      "exp.2.company": "68. Nationaler Physikkongress · Mexikanische Physikalische Gesellschaft · Toluca, Bundesstaat Mexiko",
      "exp.2.b1": "Teilnahme an Plenarsitzungen und Fachsymposien zu computergestützter Optik und fortgeschrittenen Materialien.",
      "exp.2.b2": "Weiterbildung zu aktuellen Trends der experimentellen und theoretischen Physik in Mexiko.",
      "exp.3.period": "August 2022 – Dezember 2024",
      "exp.3.role": "Dozent · Technischer Berater",
      "exp.3.company": "Nachhilfe in exakten Wissenschaften, Mathematik und Informatik · Cunduacán, Tabasco",
      "exp.3.b1": "Einzelunterricht in Algorithmen und Datenstrukturen mit Python zur Lösung technischer Probleme.",
      "exp.3.b2": "Beratung zu wissenschaftlichen Bibliotheken (NumPy, Pandas, Matplotlib) für die Analyse und Visualisierung physikalischer Phänomene.",
      "exp.4.period": "Oktober 2023",
      "exp.4.role": "Forscher · Datenanalyse",
      "exp.4.company": "66. Nationaler Physikkongress · Mexikanische Physikalische Gesellschaft · Morelia, Michoacán",
      "exp.4.b1": "Forschung zur Schallerzeugung durch den thermoakustischen Effekt mit Temperatur- und Schallsensoren.",
      "exp.4.b2": "Analyse von Sensordaten zur Anomalievorhersage. SMF-Bescheinigung ID LXVI-007129, Bereich Festkörperphysik.",
      "exp.5.period": "Oktober 2022",
      "exp.5.role": "Unterstützung bei Datenanalyse und -visualisierung",
      "exp.5.company": "Woche der Wissenschaftskommunikation · UJAT · Cunduacán, Tabasco",
      "exp.5.b1": "Entwicklung von Python-Skripten für Datenanalyse und automatisierte Berichte.",
      "exp.5.b2": "Analyse und Vergleich von Farben mit Visualisierungen in Matplotlib und Seaborn.",
      "skills.config": "Mein Profil als Config ansehen",
      "skills.copy": "Kopieren",
      "skills.copied": "Kopiert",
      "skills.title.em": "nach Pipeline-Stufe",
      "skills.all": "Alle Werkzeuge ansehen",
      "certs.more": "Alle Zertifikate ansehen",
      "certs.smf.2026": "Poster, LXIX. Nationaler Physikkongress · Ensenada, Okt. 2026",
      "certs.smf.2025": "Teilnahme, LXVIII. Nationaler Physikkongress · Toluca, Okt. 2025",
      "certs.smf.2023": "Poster, LXVI. Nationaler Physikkongress · Morelia, Okt. 2023",
      "proj.m.auc": "Holdout-AUC",
      "proj.m.threshold": "Kostenbasierte Schwelle",
      "proj.m.rows": "Anträge",
      "proj.coldstart": "Die Demo läuft auf Render: der erste Aufruf dauert etwa eine Minute.",
      "contact.form.sending": "Wird gesendet…",
      "contact.form.ok": "Nachricht gesendet. Ich melde mich bald.",
      "contact.form.error": "Senden fehlgeschlagen. Schreib mir auf LinkedIn oder versuch es erneut.",
      "intro.skip": "Intro überspringen",
      "intro.avail": "Verfügbar · vor Ort / hybrid"
    },
    fr: {
      "nav.home": "Accueil", "nav.about": "À propos", "nav.experience": "Expérience",
      "nav.skills": "Compétences", "nav.certs": "Certifications", "nav.projects": "Projets", "nav.contact": "Contact",
      "hero.badge": "Data Engineer | MLOps | Technology Mentor", "hero.greeting": "Bonjour, je suis",
      "hero.role": "Physicien de formation : je construis des pipelines et je mets des modèles en production.",
      "hero.cv": "Télécharger CV", "hero.contact": "Me contacter", "hero.projects": "Voir les projets", "video.open": "Vidéo en espagnol · 37 s", "video.title": "Vidéo de présentation : mes projets en 37 secondes (en espagnol)", "video.close": "Fermer la vidéo", "stack.pause": "Mettre en pause le bandeau technologique",
      "about.label": "Apprenez à me connaître", "about.title.pre": "À propos de", "about.title.em": "moi",
      "about.hello": "Bonjour, je suis Roberto.", "about.lead": "Je suis physicien de formation et je travaille aujourd'hui en data engineering et MLOps : je construis des pipelines avec PySpark et SQL et je mets des modèles en production avec FastAPI, Docker et CI. Du labo, j'ai gardé une habitude : mesurer avant d'affirmer.",
      "about.body": "J'enseigne aussi la programmation et les maths chez Algonova, de Scratch et Python jusqu'à Lua dans Roblox Studio. Si je ne peux pas expliquer une décision technique à quelqu'un qui débute, c'est que je ne la comprends pas encore.",
      "about.edu.title": "Formation et langues", "about.edu.degrees": "Diplômes", "about.edu.msc": "Master en informatique", "about.edu.mscMeta": "2025 – en cours", "about.edu.mscNote": "Deep learning et vision par ordinateur · mémoire sur les PINNs pour simuler le speckle optique", "about.edu.bscNote": "Poster en premier auteur au Congrès national de physique du Mexique 2023", "about.edu.bsc": "Licence de physique", "about.edu.langs": "Langues", "about.edu.es": "Espagnol", "about.edu.esLvl": "Natif", "about.edu.en": "Anglais",
      "about.log.title": "Carnet de labo : trois bugs trouvés en mesurant",
      "about.log.sub": "Système de scoring de crédit, 307 511 demandes",
      "about.log.link": "Voir le dépôt",
      "about.log1.title": "Une AUC élevée ne garantit pas des probabilités fiables",
      "about.log1.desc": "Avec class_weight=\"balanced\", le score de Brier était pire que de toujours prédire le taux de base (0,0742). Je l'ai retiré et la calibration est devenue excellente sans perte de pouvoir prédictif.",
      "about.log2.title": "17 tests au vert ne suffisaient pas",
      "about.log2.desc": "J'ai testé le modèle depuis ma propre interface, comme le ferait un utilisateur, et un bug de production est apparu : l'API recevait None là où pandas attendait NaN.",
      "about.log3.title": "SQL n'est pas pandas",
      "about.log3.desc": "J'ai réécrit les agrégations dans DuckDB avec un test d'équivalence, qui a révélé une vraie différence : SUM() sur un groupe composé uniquement de valeurs NULL renvoie 0 dans pandas et NULL en SQL.",
      "skills.label": "Compétences acquises", "skills.title.pre": "Stack",
      "skills.cat.languages": "Langages de Programmation",
      "skills.cat.ml": "Apprentissage Automatique & IA",
      "skills.cat.data": "Analyse de Données",
      "skills.cat.cloud": "Cloud & Big Data",
      "skills.cat.tools": "MLOps & Dev",
      "skills.soft.title": "Compétences humaines",
      "skills.soft.s1": "Responsabilité", "skills.soft.s2": "Pragmatisme",
      "skills.soft.s3": "Communication efficace", "skills.soft.s4": "Travail en équipe",
      "skills.soft.s5": "Résolution de problèmes", "skills.soft.s6": "Adaptabilité",
      "skills.soft.s7": "Apprentissage continu", "skills.soft.s8": "Pensée critique",
      "skills.soft.s9": "Pensée analytique",
      "exp.label": "Parcours professionnel", "exp.title.pre": "Expérience", "exp.title.em": "Professionnelle",
      "certs.label": "Progrès continu", "certs.title.pre": "Formation et", "certs.title.em": "certifications",
      "projects.label": "Travaux sélectionnés", "projects.title.pre": "Projets", "projects.title.em": "en vedette",
      "projects.lead": "Pipelines de données, modèles en production et physique computationnelle appliqués à des problèmes réels.",
      "contact.label": "On discute?", "contact.title.pre": "Prendre", "contact.title.em": "contact",
      "contact.lead": "Vous avez un projet ou un poste en tête ? Parlons-en. Écrivez-moi ici ou par l'un de ces moyens.",
      "contact.place": "Cunduacán, Tabasco, Mexique", "contact.map": "Carte de Cunduacán, Tabasco",
      "contact.form.name": "Nom", "contact.form.namePh": "Votre nom",
      "contact.form.email": "E-mail", "contact.form.emailPh": "vous@email.fr",
      "contact.form.message": "Message", "contact.form.messagePh": "À quel poste pensez-vous ?",
      "contact.form.send": "Envoyer le message", "contact.find": "Retrouvez-moi sur", "contact.email": "E-mail",
      "contact.cvAsk": "Préférez-vous le CV directement?",
      "proj.live": "Démo en ligne →",
      "proj.gh": "Voir sur GitHub →",
      "proj.view": "Voir le projet",
      "proj.code": "Voir le code",
      "proj.scoring.title": "Système de scoring de crédit explicable",
      "proj.scoring.desc": "Système de risque de crédit de bout en bout (Kaggle Home Credit, 307K demandes) avec LightGBM, calibration des probabilités et explicabilité SHAP ; décision métier optimisée par une matrice de coûts FN/FP. Servi avec FastAPI, Docker et CI sur GitHub Actions.",
      "proj.flights.title": "Pipeline de 2,7 M de vols avec PySpark",
      "proj.flights.desc": "Traitement Spark de 2 702 218 enregistrements de vols : audit du schéma, des valeurs nulles et des doublons (5 561 lignes supprimées), données par étapes (brut → nettoyé et étiqueté) et un pipeline Spark ML entraîné sur 2,16 M de lignes pour prédire les retards de plus de 15 minutes.",
      "pipe.raw": "Vols bruts",
      "pipe.quality": "Qualité",
      "pipe.dups": "−5 561 doublons",
      "bars.cap": "En test (539 176 lignes) : modèle de base (gris) → avec validation croisée (couleur)",
      "speckle.cap": "Speckle en direct : interférence de 24 ondes à phase aléatoire, calculée dans votre navigateur avec WebGL.",
      "proj.carousel": "Projets",
      "proj.prev": "Projet précédent",
      "proj.next": "Projet suivant",
      "proj.viewLabel": "Affichage des projets", "proj.viewCarousel": "Carrousel", "proj.viewGrid": "Grille",
      "proj.pinn.title": "PINNs pour l'équation de Helmholtz",
      "proj.pinn.desc": "Mémoire de master (en cours) : un PINN de type SIREN en PyTorch qui résout l'équation de Helmholtz en 1D et 2D. Erreur L2 relative moyenne de 0,0009 % à 0,02 % par rapport à la solution analytique (critère : < 5 %), avec cinq graines par cas et 370 exécutions d'ablation. La propagation du speckle sera publiée plus tard.",
      "proj.churn.title": "Prédicteur de rotation du personnel",
      "proj.churn.desc": "Application web qui estime le risque de départ de chaque employé sous 90 jours avec XGBoost et 10 000 simulations Monte-Carlo par personne. Tableau de bord multi-entreprise avec import CSV.",
      "proj.hiper.title": "Risque d'hypertension à partir de l'ENSANUT",
      "proj.hiper.desc": "Projet de statistique computationnelle (master) sur 4 363 personnes de l'ENSANUT, l'enquête nationale de santé du Mexique : nettoyage, bootstrap, ACP et sélection de variables par cinq méthodes. Compare quatre modèles en validation croisée à 5 plis ; la forêt aléatoire atteint une ROC AUC de 0,909 avec seulement l'IMC, le poids et le tour de taille.",
      "exp.1.period": "Mai 2026 – aujourd'hui",
      "exp.current": "Actuel",
      "exp.1.company": "Algonova (by Algorithmics) · À distance · Temps partiel",
      "exp.1.b1": "Je conçois et donne des cours de programmation (Scratch, Python, Roblox/Lua) et de mathématiques pour de jeunes élèves selon des méthodes internationales.",
      "exp.1.b2": "Je crée du matériel pédagogique et des projets pratiques qui développent la logique computationnelle, la créativité et la pensée algorithmique.",
      "exp.2.period": "Octobre 2025",
      "exp.2.role": "Appui à la recherche · Assistant académique",
      "exp.2.company": "68e Congrès national de physique · Société mexicaine de physique · Toluca, État de Mexico",
      "exp.2.b1": "Participation aux séances plénières et aux symposiums spécialisés en optique computationnelle et matériaux avancés.",
      "exp.2.b2": "Mise à jour sur les tendances actuelles de la physique expérimentale et théorique au Mexique.",
      "exp.3.period": "Août 2022 – Décembre 2024",
      "exp.3.role": "Formateur · Conseiller technique",
      "exp.3.company": "Tutorat en sciences exactes, mathématiques et informatique · Cunduacán, Tabasco",
      "exp.3.b1": "Enseignement individuel des algorithmes et structures de données en Python pour résoudre des problèmes d'ingénierie.",
      "exp.3.b2": "Accompagnement sur les bibliothèques scientifiques (NumPy, Pandas, Matplotlib) pour analyser et visualiser des phénomènes physiques.",
      "exp.4.period": "Octobre 2023",
      "exp.4.role": "Chercheur · Analyse de données",
      "exp.4.company": "66e Congrès national de physique · Société mexicaine de physique · Morelia, Michoacán",
      "exp.4.b1": "Recherche sur la génération de son par effet thermoacoustique à l'aide de capteurs de température et de son.",
      "exp.4.b2": "Analyse de données de capteurs pour la prédiction d'anomalies. Attestation SMF ID LXVI-007129, domaine état solide.",
      "exp.5.period": "Octobre 2022",
      "exp.5.role": "Appui en analyse et visualisation de données",
      "exp.5.company": "Semaine de vulgarisation scientifique · UJAT · Cunduacán, Tabasco",
      "exp.5.b1": "Développement de scripts Python pour l'analyse de données et la génération automatisée de rapports.",
      "exp.5.b2": "Analyse et comparaison de couleurs avec des visualisations Matplotlib et Seaborn.",
      "skills.config": "Voir mon profil en config",
      "skills.copy": "Copier",
      "skills.copied": "Copié",
      "skills.title.em": "par étape du pipeline",
      "skills.all": "Voir tous les outils",
      "certs.more": "Voir toutes les certifications",
      "certs.smf.2026": "Poster au LXIXe Congrès national de physique · Ensenada, oct. 2026",
      "certs.smf.2025": "Participation au LXVIIIe Congrès national de physique · Toluca, oct. 2025",
      "certs.smf.2023": "Poster au LXVIe Congrès national de physique · Morelia, oct. 2023",
      "proj.m.auc": "AUC holdout",
      "proj.m.threshold": "Seuil par coût",
      "proj.m.rows": "Demandes",
      "proj.coldstart": "La démo tourne sur Render : le premier chargement prend environ une minute.",
      "contact.form.sending": "Envoi…",
      "contact.form.ok": "Message envoyé. Je réponds bientôt.",
      "contact.form.error": "Échec de l'envoi. Écrivez-moi sur LinkedIn ou réessayez.",
      "intro.skip": "Passer l'intro",
      "intro.avail": "Disponible · sur site / hybride"
    }
  };

  const langLabels = { es: "ES", en: "EN", de: "DE", fr: "FR" };

  function applyLang(lang) {
    const t = translations[lang] || translations.es;
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const key = el.getAttribute("data-i18n");
      if (t[key] !== undefined) el.textContent = t[key];
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(el => {
      const key = el.getAttribute("data-i18n-aria");
      if (t[key] !== undefined) el.setAttribute("aria-label", t[key]);
      if (t[key] !== undefined && el.hasAttribute("title")) el.title = t[key];   // botones solo con ícono: el tooltip también se traduce
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (t[key] !== undefined) el.setAttribute("placeholder", t[key]);
    });
    const langCurrent = document.getElementById("lang-current");
    if (langCurrent) langCurrent.textContent = langLabels[lang] || lang.toUpperCase();
    document.querySelectorAll("#lang-dropdown [data-lang]").forEach(li => {
      li.classList.toggle("active", li.getAttribute("data-lang") === lang);
    });
    document.documentElement.setAttribute("lang", lang);
    localStorage.setItem("lang", lang);
    // Actualiza aria-label del botón de idioma para lectores de pantalla
    const langBtn = document.getElementById("lang-btn");
    if (langBtn) {
      langBtn.setAttribute("aria-label", `Idioma: ${langLabels[lang] || lang.toUpperCase()}. Cambiar idioma`);
    }
  }

  // Language dropdown toggle
  const langSelector = document.getElementById("lang-selector");
  const langBtn      = document.getElementById("lang-btn");
  const langDropdown = document.getElementById("lang-dropdown");

  if (langBtn && langDropdown && langSelector) {
    langBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const open = langSelector.classList.toggle("open");
      langBtn.setAttribute("aria-expanded", open);
    });
    langDropdown.querySelectorAll("[data-lang]").forEach(li => {
      li.addEventListener("click", (e) => {
        e.stopPropagation();
        applyLang(li.getAttribute("data-lang"));
        langSelector.classList.remove("open");
        langBtn.setAttribute("aria-expanded", "false");
      });
    });
    document.addEventListener("click", (e) => {
      if (!langSelector.contains(e.target)) {
        langSelector.classList.remove("open");
        langBtn.setAttribute("aria-expanded", "false");
      }
    });
    langSelector.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && langSelector.classList.contains("open")) {
        langSelector.classList.remove("open");
        langBtn.setAttribute("aria-expanded", "false");
        langBtn.focus();
      }
    });
  }

  // Apply saved or default language
  const savedLang = localStorage.getItem("lang") || "es";
  applyLang(savedLang);



  const header   = document.getElementById("site-header");
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  function onScroll() {
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 20);

    // Active nav link
    let current = "";
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
    });
    navLinks.forEach(a => {
      const href = a.getAttribute("href")?.replace("#", "");
      a.classList.toggle("active", href === current);
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const toggleBtn = document.getElementById("menu-toggle");
  const nav       = document.getElementById("main-nav");

  if (toggleBtn && nav) {
    toggleBtn.addEventListener("click", () => {
      const expanded = toggleBtn.getAttribute("aria-expanded") === "true";
      toggleBtn.setAttribute("aria-expanded", !expanded);
      nav.classList.toggle("show");
    });

    document.querySelectorAll("#main-nav a").forEach(link => {
      link.addEventListener("click", () => {
        nav.classList.remove("show");
        toggleBtn.setAttribute("aria-expanded", "false");
      });
    });

    // Close on click outside (exclude theme toggle)
    document.addEventListener("click", e => {
      if (
        !nav.contains(e.target) &&
        !toggleBtn.contains(e.target) &&
        !e.target.closest("#theme-toggle")
      ) {
        nav.classList.remove("show");
        toggleBtn.setAttribute("aria-expanded", "false");
      }
    });
  }


  // Formulario: envío sin salir de la página
  const form = document.querySelector(".contact-form");
  const formStatus = document.getElementById("form-status");
  if (form && formStatus) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const t = translations[document.documentElement.lang] || translations.es;
      const btn = form.querySelector('[type="submit"]');
      const setState = (s) => { formStatus.dataset.state = s; if (btn) btn.dataset.state = s; };
      setState("sending"); formStatus.textContent = t["contact.form.sending"];
      if (btn) btn.disabled = true;
      try {
        const res = await fetch(form.action, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
        if (!res.ok) throw new Error(res.status);
        form.reset(); setState("ok"); formStatus.textContent = t["contact.form.ok"];
      } catch (err) {
        setState("error"); formStatus.textContent = t["contact.form.error"];
      } finally {
        if (btn) { btn.disabled = false; setTimeout(() => { if (btn.dataset.state !== "sending") delete btn.dataset.state; }, 2500); }
      }
    });
  }

  // Copiar el perfil como config
  const copyBtn = document.querySelector(".copy-config");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const lang = localStorage.getItem("lang") || "es";
      const t = translations[lang] || translations.es;
      try {
        await navigator.clipboard.writeText(document.querySelector(".profile-config code").innerText);
        const swap = (txt, done) => {
          copyBtn.classList.add("swap");
          setTimeout(() => { copyBtn.textContent = txt; copyBtn.classList.toggle("done", done); copyBtn.classList.remove("swap"); }, 120);
        };
        swap("✓ " + t["skills.copied"], true);
        clearTimeout(copyBtn._t);
        copyBtn._t = setTimeout(() => swap(t["skills.copy"], false), 1600);
      } catch (e) { /* sin permiso de portapapeles: el texto sigue seleccionable */ }
    });
  }

  // Descargar CV: la flecha se vuelve check un momento
  document.querySelectorAll(".cv-dl").forEach(a => a.addEventListener("click", () => {
    a.classList.add("done"); clearTimeout(a._t);
    a._t = setTimeout(() => a.classList.remove("done"), 2000);
  }));

  // Video de presentación: solo se abre con el botón del hero (Roberto, 2026-12-09). Escape y foco los da el <dialog>;
  // también se cierra con la ×, con un clic fuera del video (el clic en ::backdrop llega al <dialog>) y al terminar.
  const vd = document.getElementById("video-dialog");
  if (vd) {
    const vid = vd.querySelector("video");
    document.querySelector(".video-open").addEventListener("click", () => { vd.showModal(); vid.play().catch(() => {}); });
    vd.querySelector(".video-close").addEventListener("click", () => vd.close());
    vd.addEventListener("click", e => { if (e.target === vd) vd.close(); });
    vd.addEventListener("close", () => vid.pause());
    vid.addEventListener("ended", () => vd.close());
  }

  // Hero: malla 3D de puntos que ondula (WebGL, sin librerías; Roberto pidió algo interactivo en el inicio, 2026-12-08).
  // El puntero deja caer ondas que se cruzan, un clic o un toque suelta una más fuerte y la cámara se inclina un poco
  // hacia el puntero. Sin interacción cae una onda sola cada pocos segundos. Se pausa fuera de pantalla; con
  // reduced-motion va más lenta, sin ondas al mover ni cámara que siga al puntero (los clics sí responden).
  (() => {
    const cv = document.getElementById("hero-field"), hero = document.getElementById("home");
    const gl = cv && cv.getContext("webgl", { premultipliedAlpha: false });
    if (!gl || !hero) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches, RN = 10;
    const prog = gl.createProgram();
    const shader = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(prog, s); };
    shader(gl.VERTEX_SHADER, `
      attribute vec2 a; uniform mat4 m; uniform float t, ps, fade, hx, gain; uniform vec4 rp[${RN}]; varying float v;
      void main() {
        float y = 0.16 * sin(0.5 * a.x + 0.6 * t) * cos(0.4 * a.y + 0.45 * t) + 0.07 * sin(1.2 * a.x - 0.8 * t + 0.7 * a.y);
        for (int i = 0; i < ${RN}; i++) {           // onda i: centro (x, z), instante en que cayó y amplitud
          float age = t - rp[i].z, r = distance(a, rp[i].xy), f = 2.4 * age - r;
          if (age > 0.0 && age < 9.0) y += rp[i].w * sin(2.6 * f) * smoothstep(0.0, 0.8, f) * exp(-0.5 * age) / (1.0 + 0.35 * r);
        }
        vec4 c = m * vec4(a.x, y, a.y, 1.0);
        gl_Position = c;
        gl_PointSize = max(1.0, ps * (1.0 + 0.8 * y) / c.w);
        v = gain * fade * (1.0 - smoothstep(7.0, 24.0, c.w)) * (1.0 - smoothstep(0.7, 1.0, abs(a.x) / hx)) * (0.5 + 1.2 * clamp(y, 0.0, 0.45));
      }`);
    shader(gl.FRAGMENT_SHADER, `
      precision mediump float; uniform vec3 col; varying float v;
      void main() { vec2 d = gl_PointCoord - 0.5; if (dot(d, d) > 0.25) discard; gl_FragColor = vec4(col, v); }`);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);
    const U = {}; ["m", "t", "ps", "fade", "hx", "gain", "rp", "col"].forEach((k) => { U[k] = gl.getUniformLocation(prog, k); });
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    const loc = gl.getAttribLocation(prog, "a");
    gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

    // Cámara: perspectiva de 50° mirando la malla desde arriba; matrices en orden de columnas, como las pide WebGL.
    const sub = (p, q) => [p[0] - q[0], p[1] - q[1], p[2] - q[2]], dot = (p, q) => p[0] * q[0] + p[1] * q[1] + p[2] * q[2];
    const cross = (p, q) => [p[1] * q[2] - p[2] * q[1], p[2] * q[0] - p[0] * q[2], p[0] * q[1] - p[1] * q[0]];
    const unit = (p) => { const l = Math.hypot(...p); return p.map((c) => c / l); };
    const TAN = Math.tan((50 * Math.PI) / 360);
    let W = 1, H = 1, n = 0, hx = 16, eye = [0, 0, 0], bx = [1, 0, 0], by = [0, 1, 0], bz = [0, 0, 1];
    const matrix = (cx, cy) => {
      eye = [cx, 3.4 + cy, 6.5];
      bz = unit(sub(eye, [cx * 0.4, 0, -6])); bx = unit(cross([0, 1, 0], bz)); by = cross(bz, bx);
      const asp = W / H, near = 0.1, far = 60, k = 1 / TAN;
      const P = [k / asp, 0, 0, 0, 0, k, 0, 0, 0, 0, (far + near) / (near - far), -1, 0, 0, (2 * far * near) / (near - far), 0];
      const V = [bx[0], by[0], bz[0], 0, bx[1], by[1], bz[1], 0, bx[2], by[2], bz[2], 0, -dot(bx, eye), -dot(by, eye), -dot(bz, eye), 1];
      const M = new Float32Array(16);
      for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) for (let q = 0; q < 4; q++) M[c * 4 + r] += P[q * 4 + r] * V[c * 4 + q];
      return M;
    };
    // Del puntero al punto de la malla (plano y = 0) que tiene debajo; null si apunta por encima del horizonte.
    const hit = (e) => {
      const r = cv.getBoundingClientRect(), nx = ((e.clientX - r.left) / r.width) * 2 - 1, ny = 1 - ((e.clientY - r.top) / r.height) * 2;
      const d = [0, 1, 2].map((i) => -bz[i] + nx * TAN * (W / H) * bx[i] + ny * TAN * by[i]);
      return d[1] < -0.01 ? [eye[0] - (eye[1] / d[1]) * d[0], eye[2] - (eye[1] / d[1]) * d[2], nx, ny] : null;
    };

    const size = () => {
      const r = cv.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 2);
      W = r.width || 1; H = r.height || 1; cv.width = W * dpr; cv.height = H * dpr; gl.viewport(0, 0, cv.width, cv.height);
      hx = Math.min(16, Math.max(6, (9 * W) / H));   // ancho de la malla según la pantalla: 16 en 16:9, 6 en un móvil vertical
      const cols = 160, rows = 110, pts = new Float32Array(cols * rows * 2);
      for (let j = 0, k = 0; j < rows; j++) for (let i = 0; i < cols; i++) { pts[k++] = -hx + (2 * hx * i) / (cols - 1); pts[k++] = 3 - (23 * j) / (rows - 1); }
      gl.bufferData(gl.ARRAY_BUFFER, pts, gl.STATIC_DRAW); n = cols * rows;
      gl.uniform1f(U.ps, 19 * dpr); gl.uniform1f(U.hx, hx);
    };
    const color = () => {   // la tinta del tema (graphite-50 o stone-900) con una opacidad que no compita con el texto
      gl.uniform3fv(U.col, getComputedStyle(document.documentElement).getPropertyValue("--accent-rgb").split(",").map((c) => c / 255));
      gl.uniform1f(U.gain, document.documentElement.dataset.theme === "light" ? 0.85 : 1.15);
    };

    const rp = new Float32Array(RN * 4).fill(-99);
    let t = 0, ri = 0, fade = 0, cx = 0, cy = 0, tcx = 0, tcy = 0, last = null, lastIn = -9, lastIdle = 0, running = false, visible = true;
    const drop = (x, z, amp) => { rp.set([x, z, t, amp], ri * 4); ri = (ri + 1) % RN; };
    const frame = () => {
      if (!document.documentElement.classList.contains("intro")) fade += (1 - fade) * 0.03;
      if (!reduce && t - lastIn > 3.5 && t - lastIdle > 2.8) { lastIdle = t; drop((Math.random() - 0.5) * hx, -2 - Math.random() * 9, 0.35); }
      cx += (tcx - cx) * 0.05; cy += (tcy - cy) * 0.05;
      gl.uniformMatrix4fv(U.m, false, matrix(cx, cy));
      gl.uniform1f(U.t, t); gl.uniform1f(U.fade, fade); gl.uniform4fv(U.rp, rp);
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.POINTS, 0, n);
    };
    const loop = () => {
      if (!visible || document.hidden) { running = false; return; }
      t += reduce ? 0.006 : 0.016; frame(); requestAnimationFrame(loop);
    };
    const start = () => { if (!running) { running = true; requestAnimationFrame(loop); } };

    hero.addEventListener("pointermove", (e) => {
      const h = hit(e);
      if (reduce || !h) return;
      tcx = h[2] * 1.2; tcy = h[3] * 0.5; lastIn = t;
      if (!last || (Math.hypot(h[0] - last[0], h[1] - last[1]) > 1.2 && t - last[2] > 0.12)) { drop(h[0], h[1], 0.22); last = [h[0], h[1], t]; }
    });
    hero.addEventListener("pointerdown", (e) => { const h = hit(e); if (h) { drop(h[0], h[1], 0.6); lastIn = t; } });
    hero.addEventListener("pointerleave", () => { tcx = 0; tcy = 0; });

    size(); color(); drop(0, -4, 0.45);
    new ResizeObserver(size).observe(cv);
    new MutationObserver(color).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) start(); }).observe(cv);
    document.addEventListener("visibilitychange", start);
    start();
  })();

  // Métricas del caso destacado: cuentan hasta su valor real al entrar en pantalla (una vez).
  const dds = document.querySelectorAll(".proj-metrics dd");
  if (dds.length) {   // cambia el número, no mueve nada: también con reduced-motion
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      const el = e.target, txt = el.textContent.trim(), num = parseFloat(txt.replace(/,/g, ""));
      const dec = (txt.split(".")[1] || "").length, comma = txt.includes(","), t0 = performance.now();
      const fmt = (v) => comma ? Math.round(v).toLocaleString("en-US") : v.toFixed(dec);
      const step = (now) => {
        const k = Math.min(1, (now - t0) / 1400), v = num * (1 - Math.pow(2, -10 * k));
        el.textContent = k < 1 ? fmt(v) : txt;
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }), { threshold: 0.6 });
    dds.forEach((d) => io.observe(d));
  }


  // Intro: reel de ~4 s en cuatro cortes (datos → stack → física → título) dibujado en canvas.
  // Se activa desde el <head> (1ª visita de la sesión, sin hash). Con reduced-motion las bandas casi no se desplazan.
  // Cualquier clic o tecla la salta.
  const intro = document.getElementById("intro");
  if (intro && document.documentElement.classList.contains("intro")) {
    try { sessionStorage.setItem("introSeen", "1"); } catch (e) {}
    const cv = intro.querySelector("canvas"), c = cv.getContext("2d");
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const T = translations[localStorage.getItem("lang") || "es"] || translations.es;
    const BG = "#1F1E1C", BG2 = "#262523", FG = "#F8F7F4", MU = "#A3A19F", AC = "#F8F7F4", LN = "#3B3A38";
    const CUTS = [0, 800, 1600, 2500, 3900];   // inicio de cada escena y fin del reel (ms)
    const rnd = Array.from({ length: 512 }, () => Math.random());
    const eo = (k) => 1 - Math.pow(2, -10 * Math.min(1, Math.max(0, k)));   // ease-out expo
    const mono = (s) => `500 ${s}px "IBM Plex Mono", ui-monospace, monospace`;
    const sans = (s) => `700 ${s}px "Schibsted Grotesk", system-ui, sans-serif`;
    let W = 0, H = 0, t0 = 0, ended = false;
    const size = () => {
      const d = Math.min(devicePixelRatio || 1, 2);
      W = innerWidth; H = innerHeight; cv.width = W * d; cv.height = H * d; c.setTransform(d, 0, 0, d, 0, 0);
    };
    size(); addEventListener("resize", size);
    document.fonts && document.fonts.load(sans(40)) && document.fonts.load(mono(12));

    const hud = (scene, ms) => {
      const m = Math.max(18, Math.min(W, H) * 0.045), L = 14, p = m * 0.45, sh = Math.max(72, m * 2.2);
      c.fillStyle = BG; c.fillRect(0, 0, W, sh); c.fillRect(0, H - sh, W, sh);   // marco tipo letterbox
      c.fillStyle = LN; c.fillRect(0, sh, W, 1); c.fillRect(0, H - sh, W, 1);
      c.font = mono(11); c.fillStyle = MU; c.textBaseline = "alphabetic";
      c.textAlign = "left"; c.fillText(W > 520 ? "ROBERTO ESTRADA · SHOWREEL 2026" : "R.E. · 2026", m, m + 6);
      c.textAlign = "right"; c.fillText(`0${scene} / 04`, W - m, m + 6);
      c.textAlign = "left"; c.fillText(`FRAME ${String(Math.floor(ms / 16.67)).padStart(3, "0")}`, m, H - m);
      c.strokeStyle = LN; c.lineWidth = 1;
      [[p, p, 1, 1], [W - p, p, -1, 1], [p, H - p, 1, -1], [W - p, H - p, -1, -1]].forEach(([x, y, sx, sy]) => {
        c.beginPath(); c.moveTo(x + sx * L, y); c.lineTo(x, y); c.lineTo(x, y + sy * L); c.stroke();
      });
    };

    // 1 · Datos: cuadrícula que se enciende desde el centro; las celdas cian cambian como un flujo
    const scene1 = (k) => {
      const cell = Math.max(24, Math.min(W, H) / 14), cols = Math.ceil(W / cell) + 1, rows = Math.ceil(H / cell) + 1;
      const ox = (W - cols * cell) / 2, oy = (H - rows * cell) / 2, cx = cols / 2, cy = rows / 2, md = Math.hypot(cx, cy);
      const tick = Math.floor(k * 14);
      for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
        const a = eo((k * 1.7 - (Math.hypot(i - cx, j - cy) / md) * 0.9) * 2.5);
        if (a <= 0) continue;
        const q = rnd[(i * 37 + j * 101 + tick * 13) % 512], s = cell * 0.62 * (0.5 + 0.5 * a);
        c.globalAlpha = a;
        c.fillStyle = q > 0.9 ? AC : q > 0.85 ? FG : "#333230";
        c.beginPath(); c.roundRect(ox + i * cell + (cell - s) / 2, oy + j * cell + (cell - s) / 2, s, s, s * 0.22); c.fill();
      }
      c.globalAlpha = 1;
    };

    // 2 · Stack: bandas de texto en direcciones alternas; la central lleva el rol
    const STACK = "PYTHON · PYSPARK · SQL · FASTAPI · DOCKER · MLFLOW · AZURE · GCP · ";
    const scene2 = (k) => {
      const n = 7, bh = H / n, fs = Math.min(bh * 0.6, 90);
      c.font = sans(fs); c.textBaseline = "middle"; c.textAlign = "left";
      for (let j = 0; j < n; j++) {
        const mid = j === 3, y = j * bh, txt = mid ? "DATA ENGINEER & MLOPS · " : STACK;
        const grow = mid ? eo(k * 3) : 1, hh = bh * grow;
        c.fillStyle = mid ? AC : j % 2 ? BG2 : BG; c.fillRect(0, y + (bh - hh) / 2, W, hh);
        if (mid && grow < 0.6) continue;
        const w = c.measureText(txt).width, dir = j % 2 ? 1 : -1;
        let x = (((dir * k * W * (calm ? 0.06 : 0.5) + j * 173) % w) + w) % w - w;
        c.save(); c.beginPath(); c.rect(0, y, W, bh); c.clip();
        for (; x < W; x += w) {
          if (mid) { c.fillStyle = BG; c.fillText(txt, x, y + bh / 2); }
          else if (j % 2) { c.strokeStyle = MU; c.lineWidth = 1.2; c.strokeText(txt, x, y + bh / 2); }
          else { c.fillStyle = FG; c.fillText(txt, x, y + bh / 2); }
        }
        c.restore();
      }
    };

    // 3 · Física: tiro con rebote (g = 9.81, e = 0.72) integrado paso a paso, con su traza y lecturas
    const scene3 = (k) => {
      const g = 9.81, e = 0.72, vx = 1.5, ts = k * 1.7, dt = 1 / 240;
      const x0 = W * 0.1, fy = H * 0.74, sx = (W * 0.78) / (vx * 1.7), sy = (H * 0.46) / 2.2;
      c.strokeStyle = LN; c.lineWidth = 1;
      for (let i = 0; i <= 8; i++) { const gx = x0 + (W * 0.78) * (i / 8); c.beginPath(); c.moveTo(gx, fy - H * 0.5); c.lineTo(gx, fy); c.stroke(); }
      c.strokeStyle = MU; c.beginPath(); c.moveTo(x0 - 10, fy); c.lineTo(W * 0.9, fy); c.stroke();
      let x = 0, y = 2.2, vy = 0;
      c.strokeStyle = AC; c.lineWidth = 1.6; c.beginPath(); c.moveTo(x0, fy - y * sy);
      for (let s = 0; s < ts; s += dt) {
        vy -= g * dt; y += vy * dt; x += vx * dt;
        if (y < 0) { y = 0; vy = -vy * e; }
        c.lineTo(x0 + x * sx, fy - y * sy);
      }
      c.stroke();
      const bx = x0 + x * sx, by = fy - y * sy;
      c.fillStyle = AC; c.beginPath(); c.arc(bx, by, Math.max(7, H * 0.014), 0, 6.283); c.fill();
      c.font = mono(Math.max(11, Math.min(14, W * 0.018))); c.fillStyle = FG; c.textAlign = "left"; c.textBaseline = "alphabetic";
      const ly = fy + Math.max(28, H * 0.06);
      c.fillText(`t = ${ts.toFixed(2)} s`, x0, ly);
      c.fillStyle = MU;
      c.fillText(`y = ${y.toFixed(2)} m   v = ${vy.toFixed(2)} m/s`, x0, ly + 20);
      c.fillText("g = 9.81 m/s²   e = 0.72", x0, ly + 40);
    };

    // 4 · Título: el nombre sube detrás de una máscara; regla y etiquetas entran después
    // 4 · Título: el nombre es un clon del <h1> del hero (ver startFly); aquí solo regla y etiquetas bajo él
    const scene4 = (k) => {
      if (!flyRect) return;
      const x0 = flyRect.x, rw = flyRect.w, ry = flyRect.y + flyRect.h + Math.max(12, H * 0.025);
      c.fillStyle = LN; c.fillRect(x0, ry, rw * eo((k - 0.2) * 2.5), 1);
      const a = eo((k - 0.3) * 3), fsm = Math.max(11, Math.min(14, W * 0.016));
      c.globalAlpha = a; c.font = mono(fsm); c.textBaseline = "top";
      c.fillStyle = FG; c.textAlign = "left"; c.fillText("DATA ENGINEER & MLOPS", x0, ry + 14);
      if (rw >= 420) { c.fillStyle = MU; c.textAlign = "right"; c.fillText("TABASCO, MX · 2026", x0 + rw, ry + 14); }
      c.textAlign = "left"; c.fillStyle = AC; c.beginPath(); c.arc(x0 + 4, ry + 24 + fsm * 1.6, 4, 0, 6.283); c.fill();
      c.fillStyle = MU; c.fillText(T["intro.avail"], x0 + 16, ry + 18 + fsm * 1.6);
      c.globalAlpha = 1;
    };

    // Transición compartida: un clon del nombre del hero se muestra grande en la intro y al terminar
    // vuela (FLIP) a la posición exacta del <h1>, mientras la intro se desvanece detrás.
    const name = document.querySelector(".hero-name");
    let fly = null, flyRect = null;
    const startFly = () => {
      if (!name) return;
      scrollTo(0, 0);   // el navegador puede restaurar el scroll; el nombre debe aterrizar en pantalla
      const e = name.getBoundingClientRect(), rg = document.createRange();
      rg.selectNodeContents(name);
      const w = rg.getBoundingClientRect().width, h = e.height;
      const s = Math.min((W * 0.84) / w, (H * 0.42) / h);
      const tx = (W - w * s) / 2 - e.left, ty = H * 0.44 - (h * s) / 2 - e.top;
      fly = name.cloneNode(true);
      fly.setAttribute("aria-hidden", "true");
      fly.querySelectorAll("em").forEach((x) => { x.style.color = "inherit"; });   // .hero-name em fija var(--text)
      Object.assign(fly.style, {
        position: "fixed", left: e.left + "px", top: e.top + "px", width: w + 1 + "px", margin: "0",
        zIndex: "10001", color: FG, pointerEvents: "none", transformOrigin: "0 0",
        transform: `translate(${tx}px, ${ty}px) scale(${s})`,
      });
      document.body.appendChild(fly);
      fly.animate([{ clipPath: "inset(0 0 100% 0)", opacity: 0 }, { clipPath: "inset(0 0 0 0)", opacity: 1 }],
        { duration: calm ? 300 : 700, easing: "cubic-bezier(0.23, 1, 0.32, 1)" });
      flyRect = { x: e.left + tx, y: e.top + ty, w: w * s, h: h * s };
      name.style.visibility = "hidden";
    };

    const scenes = [scene1, scene2, scene3, scene4];
    const done = () => {
      document.documentElement.classList.remove("intro"); intro.remove();
      if (fly) fly.remove();
      if (name) name.style.visibility = "";
    };
    const finish = () => {
      if (ended) return; ended = true;
      if (!fly) { intro.classList.add("out"); setTimeout(done, 520); return; }   // saltada antes del título: barrida
      intro.classList.add("fade");
      if (calm) {   // reduced-motion: fundido cruzado, sin vuelo
        name.style.visibility = "";
        fly.style.transition = "opacity 0.4s ease"; fly.style.opacity = "0";
        setTimeout(done, 450); return;
      }
      fly.style.transition = "transform 0.9s cubic-bezier(0.77, 0, 0.175, 1), color 0.9s ease";
      requestAnimationFrame(() => { fly.style.transform = "none"; fly.style.color = getComputedStyle(name).color; });
      setTimeout(done, 950);
    };
    const frame = (now) => {
      if (!t0) t0 = now;
      const ms = now - t0;
      if (ms >= CUTS[4]) { finish(); return; }
      const s = CUTS.findIndex((v, i) => ms >= v && ms < CUTS[i + 1]);
      if (s === 3 && !fly) startFly();
      c.fillStyle = BG; c.fillRect(0, 0, W, H);
      scenes[s]((ms - CUTS[s]) / (CUTS[s + 1] - CUTS[s]));
      hud(s + 1, ms);
      if (!ended) requestAnimationFrame(frame);
    };
    intro.addEventListener("click", finish);
    addEventListener("keydown", finish, { once: true });
    requestAnimationFrame(frame);
  }

  // PINN: speckle en vivo. Intensidad |Σ e^{i(k·r + φ)}|² de N ondas con fase aleatoria (WebGL).
  const spk = document.querySelector(".speckle");
  const spkCanvas = spk && spk.querySelector("canvas");
  const gl = spkCanvas && spkCanvas.getContext("webgl", { antialias: false });
  if (gl) {
    const N = 24, calm = matchMedia("(prefers-reduced-motion: reduce)").matches;   // modo suave: más lento, no quieto
    const vs = "attribute vec2 p; void main(){ gl_Position = vec4(p, 0.0, 1.0); }";
    const fs = `precision highp float;
      uniform vec2 res; uniform float t; uniform vec3 c0, c1; uniform vec3 src[${N}];
      void main() {
        vec2 q = gl_FragCoord.xy / res.y;   // 1 unidad = alto del canvas
        vec2 s = vec2(0.0);
        for (int i = 0; i < ${N}; i++) {
          float ph = 55.0 * distance(q, src[i].xy) + src[i].z * (1.0 + t * 0.15) + t * (0.5 - fract(src[i].z * 7.13));
          s += vec2(cos(ph), sin(ph));
        }
        float v = 1.0 - exp(-0.5 * dot(s, s) / ${N}.0);
        gl_FragColor = vec4(mix(c0, c1, v), 1.0);
      }`;
    const sh = (type, src) => { const o = gl.createShader(type); gl.shaderSource(o, src); gl.compileShader(o); return o; };
    const prog = gl.createProgram();
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(prog);
    if (gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      gl.useProgram(prog);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      const loc = gl.getAttribLocation(prog, "p"); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
      const U = (n) => gl.getUniformLocation(prog, n);
      const src = [];   // fuentes lejanas en un anillo: ondas casi planas en todas direcciones
      for (let i = 0; i < N; i++) { const a = Math.random() * 6.283; src.push(2 + 4 * Math.cos(a), 0.5 + 4 * Math.sin(a), Math.random() * 6.283); }
      gl.uniform3fv(U("src[0]"), src);
      const hex = (h) => { h = h.trim().replace("#", ""); return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255); };
      const colors = () => { const cs = getComputedStyle(document.documentElement);
        gl.uniform3fv(U("c0"), hex(cs.getPropertyValue("--bg-card"))); gl.uniform3fv(U("c1"), hex(cs.getPropertyValue("--accent"))); };
      const size = () => { const d = Math.min(devicePixelRatio || 1, 1.5);
        spkCanvas.width = spkCanvas.clientWidth * d; spkCanvas.height = spkCanvas.clientHeight * d;
        gl.viewport(0, 0, spkCanvas.width, spkCanvas.height); gl.uniform2f(U("res"), spkCanvas.width, spkCanvas.height); };
      let t = 0, on = false, run = false;
      const draw = () => { gl.uniform1f(U("t"), t); gl.drawArrays(gl.TRIANGLES, 0, 3); };
      const loop = () => { if (!on || document.hidden) { run = false; return; } t += calm ? 0.006 : 0.016; draw(); requestAnimationFrame(loop); };
      const go = () => { if (on && !run) { run = true; requestAnimationFrame(loop); } };
      spk.hidden = false; size(); colors(); draw();
      new ResizeObserver(() => { size(); draw(); }).observe(spkCanvas);
      new MutationObserver(() => { colors(); draw(); }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
      new IntersectionObserver(([e]) => { on = e.isIntersecting; go(); }).observe(spkCanvas);
      document.addEventListener("visibilitychange", go);
    }
  }

  // Cinta de tecnologías: una copia de la lista (aria-hidden) hace el bucle sin costura (translate -50%).
  // Se pausa con el puntero encima o con el botón (WCAG 2.2.2); con reduced-motion se mueve solo con el scroll.
  // Línea de tiempo: el marcador persigue el centro de la pantalla (lerp) y se estira como gota si va rápido;
  // la tinta lo sigue más lenta y enciende cada nodo al llegar (clase .is-lit → pulso en CSS).
  const tl = document.querySelector(".exp-timeline");
  if (tl) {
    const fill = tl.querySelector(".exp-fill"), dot = tl.querySelector(".exp-dot"), cards = [...tl.querySelectorAll(".exp-card")];
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const kd = calm ? 0.35 : 0.16, kf = calm ? 0.25 : 0.08;
    let h = 0, nodes = [], goal = 0, d = 0, f = 0, raf = 0;
    const measure = () => { h = tl.offsetHeight; nodes = cards.map((c) => c.offsetTop + parseFloat(getComputedStyle(c, "::before").top) + 5); };
    const tick = () => {
      d += (goal - d) * kd; f += (goal - f) * kf;
      const done = Math.abs(goal - d) < 0.5 && Math.abs(goal - f) < 0.5;
      if (done) d = f = goal;
      const fy = Math.min(f, d), s = 1 + Math.min(Math.abs(goal - d) / 160, 0.9);
      dot.style.transform = `translateY(${d}px) scale(${1 / Math.sqrt(s)}, ${s})`;
      fill.style.transform = `scaleY(${h ? fy / h : 0})`;
      cards.forEach((c, i) => c.classList.toggle("is-lit", fy >= nodes[i]));
      raf = done ? 0 : requestAnimationFrame(tick);
    };
    const kick = () => {
      goal = Math.min(Math.max(innerHeight / 2 - tl.getBoundingClientRect().top, 0), h);
      if (!raf) raf = requestAnimationFrame(tick);
    };
    addEventListener("scroll", kick, { passive: true });
    new ResizeObserver(() => { measure(); kick(); }).observe(tl);
  }

  const strip = document.querySelector(".stack-strip");
  if (strip) {
    const list = strip.querySelector(".stack-list"), copy = list.cloneNode(true);
    copy.setAttribute("aria-hidden", "true"); copy.removeAttribute("aria-label");
    list.after(copy);
    const btn = strip.querySelector(".stack-toggle");
    btn.addEventListener("click", () => {
      const paused = btn.getAttribute("aria-pressed") !== "true";
      btn.setAttribute("aria-pressed", paused);
      strip.classList.toggle("is-paused", paused);
    });
  }

  // Proyectos: carrusel con foco y cíclico. El desplazamiento es scroll-snap nativo (táctil, trackpad, flechas);
  // el giro 3D (cover flow) es CSS ligado al scroll. Aquí van los botones, el contador, el deslizamiento y el bucle.
  // Bucle: una copia de la última tarjeta va antes de la primera y una de la primera después de la última.
  // Cuando el desplazamiento termina sobre una copia, se salta sin animación a la tarjeta real: queda en la
  // misma posición relativa, así que no se nota. Las copias son aria-hidden y no entran en el orden del Tab.
  const track = document.querySelector(".projects-grid");
  const cnav = document.querySelector(".carousel-nav");
  if (track && cnav) {
    const cards = [...track.children], n = cards.length, idx = cnav.querySelector(".carousel-i");
    const [prev, next] = cnav.querySelectorAll(".carousel-btn");
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ghost = (c) => {
      const g = c.cloneNode(true);
      g.classList.add("is-ghost");
      g.setAttribute("aria-hidden", "true");
      g.querySelectorAll("a, button, [tabindex]").forEach((el) => el.setAttribute("tabindex", "-1"));
      return g;
    };
    track.prepend(ghost(cards[n - 1]));
    track.append(ghost(cards[0]));
    const all = [...track.children];             // [copia de la última, 1…n, copia de la primera]
    const real = (i) => (i - 1 + n) % n;         // posición en `all` → índice de la tarjeta real
    cnav.querySelector(".carousel-n").textContent = n;
    const current = () => {
      const mid = track.scrollLeft + track.clientWidth / 2;
      let best = 0;
      all.forEach((c, i) => { if (Math.abs(c.offsetLeft + c.offsetWidth / 2 - mid) < Math.abs(all[best].offsetLeft + all[best].offsetWidth / 2 - mid)) best = i; });
      return best;
    };
    // Cambio de proyecto con deslizamiento propio (ease-out): el smooth nativo de scrollTo se apaga con reduced-motion
    // o con las animaciones de Windows desactivadas, y Roberto quiere ver el movimiento (2026-12-08). En modo suave es
    // más corto. Durante el deslizamiento se quita el snap (si no, cada paso se pega a una tarjeta) y se vuelve a poner al final.
    let gliding = 0;
    const stopGlide = () => { if (gliding) { cancelAnimationFrame(gliding); gliding = 0; track.style.scrollSnapType = ""; } };
    const glide = (left) => {
      stopGlide();
      const from = track.scrollLeft, d = left - from, t0 = performance.now(), dur = calm ? 380 : 560;
      track.style.scrollSnapType = "none";
      const step = (now) => {
        const k = Math.min(1, (now - t0) / dur);
        track.scrollLeft = from + d * (1 - Math.pow(1 - k, 3));
        if (k < 1) { gliding = requestAnimationFrame(step); return; }
        gliding = 0; track.style.scrollSnapType = ""; settle();
      };
      gliding = requestAnimationFrame(step);
    };
    ["wheel", "touchstart", "pointerdown"].forEach((ev) => track.addEventListener(ev, stopGlide, { passive: true }));   // el usuario manda
    let aim = 1;                                 // tarjeta hacia la que va el deslizamiento
    const go = (i, how) => {
      aim = Math.max(0, Math.min(all.length - 1, i));
      const c = all[aim];
      const left = c.offsetLeft - (track.clientWidth - c.offsetWidth) / 2;
      if (how === "instant") { stopGlide(); track.scrollTo({ left, behavior: "instant" }); } else glide(left);
    };
    const settle = () => { if (gliding) return; const i = current(); if (i === 0 || i === all.length - 1) go(real(i) + 1, "instant"); };
    const sync = () => { idx.textContent = real(current()) + 1; };
    // Clics seguidos: cada uno avanza una tarjeta desde el destino, no desde donde va la animación. Si el destino
    // es una copia, primero se pasa a la tarjeta real equivalente (misma imagen, no se nota) para poder seguir.
    const nudge = (d) => {
      if (!gliding) return go(current() + d);
      if (aim === 0 || aim === all.length - 1) {
        const r = real(aim) + 1;
        track.scrollLeft += all[r].offsetLeft - all[aim].offsetLeft;
        aim = r;
      }
      go(aim + d);
    };
    prev.addEventListener("click", () => nudge(-1));
    next.addEventListener("click", () => nudge(1));
    let raf = 0, idle = 0;
    track.addEventListener("scroll", () => {
      cancelAnimationFrame(raf); raf = requestAnimationFrame(sync);
      if (!("onscrollend" in window)) { clearTimeout(idle); idle = setTimeout(settle, 150); }   // Safari antiguo
    }, { passive: true });
    track.addEventListener("scrollend", settle);
    // Clic en una tarjeta lateral (también en una copia): primero la trae al centro (no abre el enlace)
    track.addEventListener("click", (e) => {
      if (isGrid()) return;
      const i = all.indexOf(e.target.closest(".project-card"));
      if (i >= 0 && i !== current()) { e.preventDefault(); go(i); }
    });
    // Teclado: la tarjeta que recibe el foco pasa al centro
    track.addEventListener("focusin", (e) => {
      if (isGrid()) return;
      const i = all.indexOf(e.target.closest(".project-card"));
      if (i >= 0 && e.target.matches(":focus-visible") && i !== current()) go(i);
    });
    go(1, "instant");                            // arranca centrado en el proyecto destacado
    new ResizeObserver(sync).observe(track);
    sync();

    // Vista: carrusel o cuadrícula (la de antes del carrusel). La elección se guarda en localStorage.
    // Al volver al carrusel se recupera la tarjeta que estaba al centro.
    const sec = track.closest("section"), viewBtns = [...document.querySelectorAll(".proj-view button")];
    const isGrid = () => sec.classList.contains("view-grid");
    let at = 1;
    const setView = (grid) => {
      viewBtns.forEach((b) => b.setAttribute("aria-pressed", String((b.dataset.view === "grid") === grid)));
      if (grid === isGrid()) return false;
      if (grid) at = current();
      sec.classList.toggle("view-grid", grid);
      if (!grid) go(at, "instant");
      return true;
    };
    viewBtns.forEach((b) => b.addEventListener("click", () => {
      if (!setView(b.dataset.view === "grid")) return;
      localStorage.setItem("projView", b.dataset.view);
      track.animate(calm ? { opacity: [0, 1] } : { opacity: [0, 1], translate: ["0 10px", "0 0"] },
        { duration: 280, easing: "cubic-bezier(0.23, 1, 0.32, 1)" });
    }));
    setView(localStorage.getItem("projView") === "grid");
  }

});
