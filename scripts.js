document.addEventListener("DOMContentLoaded", () => {
  // localStorage lanza SecurityError con cookies bloqueadas: sin esto se cae toda la inicialización
  const ls = {
    get: (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* sin almacenamiento: no se recuerda */ } },
  };

  const themeToggle = document.getElementById("theme-toggle");
  const root = document.documentElement;

  function toggleTheme() {
    const current = root.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    ls.set("theme", next);
    themeToggle.setAttribute("aria-pressed", next === "dark");
  }

  if (themeToggle) {
    themeToggle.setAttribute("aria-pressed", root.getAttribute("data-theme") === "dark");
    themeToggle.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleTheme();
    });
  }

  const translations = {
    es: {
      "lang.aria": "Idioma: {l}. Cambiar idioma", "nav.home": "Inicio", "nav.about": "Sobre mí", "nav.experience": "Experiencia",
      "nav.skills": "Skills", "nav.certs": "Certificaciones", "nav.projects": "Proyectos", "nav.contact": "Contacto",
      "hero.badge": "Data Engineer | MLOps | Technology Mentor",
      "hero.role": "Ingeniería de datos y machine learning con formación en física: soluciones medibles, confiables y listas para producción.",
      "hero.cv": "Descargar CV", "hero.contact": "Contáctame", "hero.projects": "Ver proyectos", "video.open": "Ver video · 37 s", "video.sound": "Ver con sonido", "cube.video": "Video · 37 s", "video.title": "Video de presentación: mis proyectos en 37 segundos", "video.close": "Cerrar video", "cube.aria": "Proyectos en un cubo 3D: arrastra para girar", "cube.scoring": "Scoring crediticio", "cube.flights": "Vuelos con PySpark", "cube.records": "registros procesados", "cube.l2": "error L2 relativo medio", "cube.hiper": "Hipertensión · ENSANUT", "cube.churn": "Rotación de personal", "cube.sims": "simulaciones por persona", "stack.pause": "Pausar la cinta de tecnologías",
      "about.title.pre": "Sobre", "about.title.em": "mí",
      "about.hello": "Hola, soy Roberto.", "about.lead": "Soy físico de formación y me dedico a la ingeniería de datos y MLOps. Construyo pipelines con PySpark y SQL, y publico modelos como API con FastAPI, Docker y CI. Del laboratorio traigo un hábito: medir antes de afirmar.",
      "about.seek": "Busco un puesto de Data Engineer o MLOps, remoto, híbrido o presencial.", "about.body": "Curso la maestría en Ciencias de la Computación, con una tesis sobre redes neuronales que resuelven ecuaciones de la física (PINNs). También enseño programación y matemáticas en Algonova: si no puedo explicarle una decisión técnica a alguien que apenas empieza, es que todavía no la entiendo.",
      "about.edu.title": "Educación e idiomas", "about.edu.degrees": "Títulos", "about.edu.msc": "Maestría en Ciencias de la Computación", "about.edu.mscMeta": "2025 - en curso", "about.edu.mscNote": "Deep learning y visión artificial · tesis sobre PINNs para simular speckle óptico", "about.edu.bscNote": "Cartel como autor en el Congreso Nacional de Física 2023", "about.edu.bsc": "Licenciatura en Física", "about.edu.langs": "Idiomas", "about.edu.es": "Español", "about.edu.esLvl": "Nativo", "about.edu.en": "Inglés",
      "about.work.title": "Cómo trabajo",
      "about.work.sub": "Tres hábitos, cada uno con un error real que me ayudó a encontrar.",
      "about.work.1t": "Compruebo el resultado de dos formas",
      "about.work.1d": "Mi calculadora de funciones daba la mitad del resultado correcto en algunos casos. Lo noté porque resuelve cada problema por dos caminos distintos y compara las respuestas.",
      "about.work.2t": "Lo pruebo como lo haría otra persona",
      "about.work.2d": "Mi sistema para evaluar solicitudes de crédito pasaba 17 pruebas automáticas, pero fallaba si dejabas un campo vacío. Lo vi al llenar el formulario yo mismo.",
      "about.work.3t": "Reviso que los números digan la verdad",
      "about.work.3d": "Ese mismo sistema exageraba el riesgo de que alguien no pagara, entre 10 y 30 puntos de más. Lo corregí, y ahora lo que predice se acerca mucho a lo que pasó en realidad.",
      "skills.title.pre": "Stack",
      "skills.cat.languages": "Lenguajes de Programación",
      "skills.cat.ml": "Machine Learning & IA",
      "skills.cat.data": "Análisis de Datos",
      "skills.cat.cloud": "Cloud & Big Data",
      "skills.cat.tools": "MLOps & Dev",
      "exp.title.pre": "Experiencia", "exp.title.em": "profesional",
      "certs.title.pre": "Formación y", "certs.title.em": "certificaciones",
      "projects.title.pre": "Proyectos", "projects.title.em": "destacados",
      "projects.lead": "Pipelines de datos, modelos en producción y física computacional aplicada a problemas reales.",
      "contact.title.pre": "Ponte en", "contact.title.em": "contacto",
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
      "exp.poster": "Ver cartel en Zenodo",
      "proj.more": "Ver más", "proj.less": "Ver menos",
      "proj.scoring.title": "Sistema de Scoring Crediticio con Explicabilidad",
      "proj.scoring.desc": "Sistema end-to-end de riesgo crediticio (Kaggle Home Credit, 307K solicitudes) con LightGBM, calibración de probabilidades y explicabilidad SHAP; decisión de negocio optimizada por matriz de costos FN/FP. Servido con FastAPI, Docker y CI en GitHub Actions.",
      "proj.flights.title": "Pipeline de 2.7 M de vuelos con PySpark",
      "proj.flights.desc": "Procesamiento con Spark de 2,702,218 registros de vuelos: auditoría de esquema, nulos y duplicados (5,561 filas eliminadas). Datos por etapas (crudo → limpio y etiquetado). Un pipeline de Spark ML entrena con 2.16 M de filas para predecir retrasos de más de 15 minutos.",
      "pipe.raw": "Vuelos crudos",
      "pipe.quality": "Calidad",
      "pipe.dups": "−5,561 dupl.",
      "bars.cap": "En el conjunto de prueba (539,176 filas): modelo base (gris) → con validación cruzada (color)",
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
      "proj.diabetes.title": "Predicción de diabetes",
      "proj.diabetes.desc": "Clasificación con varios algoritmos de machine learning para predecir diabetes.",
      "proj.vivienda.title": "Precio de vivienda con red neuronal",
      "proj.vivienda.desc": "Red neuronal que estima el precio de una casa a partir de ubicación, tamaño y número de cuartos.",
      "proj.knn.title": "Evaluación de crédito con k-NN",
      "proj.knn.desc": "Clasificador k-NN que predice si un cliente pagará su préstamo según su edad y el monto del crédito.",
      "proj.calc.title": "Escorzo: calculadora de funciones",
      "proj.calc.desc": "Deriva, integra y grafica funciones de 1 a 3 variables. El mismo código Python del repositorio corre en el navegador con Pyodide (SymPy y SciPy), sin servidor, y compara cada derivada numérica con la exacta.",
      "a11y.newtab": "(abre en nueva pestaña)",
      "proj.scoring.alt": "Interfaz del demo: solicitud de crédito con probabilidad de impago de 0.7% y decisión de aprobar",
      "proj.pinn.alt": "Mapa del error de intensidad de la PINN frente a la solución analítica en 2D (semilla 42, escala logarítmica)",
      "proj.churn.alt": "Pantalla de inicio del demo Churn Predictor: XGBoost con simulación Monte Carlo",
      "proj.hiper.alt": "Curvas ROC de los cuatro modelos en el conjunto de prueba; Random Forest y árbol de decisión llegan a un ROC AUC de 0.909",
      "proj.mxhousing.title": "Vivienda en México: pipeline y análisis macro",
      "proj.mxhousing.desc": "Pipeline mensual en GitHub Actions que baja INPC, PIB y TIIE de la API de Banxico y el índice de vivienda del BIS, en capas bronze, silver y gold con DuckDB, carga incremental y pruebas de calidad. El análisis muestra que la vivienda subió 47 % por encima de la inflación entre 2008 y 2024; el PIB creció 29 %.",
      "proj.mxhousing.alt": "Índices 2008-2024 en México: la vivienda sube 207 % nominal y 47 % real, frente a 109 % de inflación y 29 % del PIB real",
      "proj.fintrack.title": "FinTrack: presupuesto personal",
      "proj.fintrack.desc": "App web que compara el gasto real contra un presupuesto mensual por categoría y muestra la tendencia mes a mes. Sin servidor: los datos se quedan en el navegador y se exportan o importan en CSV, con validación por fila y protección contra fórmulas de Excel. El demo abre con cuatro meses de datos de ejemplo.",
      "proj.fintrack.alt": "Resumen mensual de FinTrack: ingreso, gastado y disponible, barras de presupuesto contra gasto real por categoría y dona de distribución",
      "proj.ligamx.title": "Liga MX: predictor de partidos",
      "proj.ligamx.desc": "Pipeline semanal que baja 4,800 partidos de la Liga MX en capas bronze, silver y gold con DuckDB, y un modelo bayesiano dinámico (filtro de Kalman) que sigue la fuerza de cada equipo partido a partido. Probado con 3,472 partidos sin ver el resultado: RPS 0.211 frente a 0.213 de Dixon-Coles, 0.226 de la base y 0.207 de las casas de apuestas.",
      "proj.ligamx.alt": "Demo del predictor de la Liga MX: Cruz Azul contra Toluca, 48 % local, 24 % empate y 28 % visita, con 1.86 y 1.37 goles esperados",
      "proj.diabetes.alt": "Curva ROC de la red neuronal para predecir diabetes en el conjunto de prueba",
      "proj.vivienda.alt": "Precio de venta contra superficie habitable de las 2,930 casas del dataset Ames Housing, coloreado por calidad general",
      "proj.knn.alt": "Regiones de decisión del clasificador k-NN con k = 14 sobre edad y monto del crédito de 200 clientes",
      "proj.calc.alt": "Superficie 3D de sin(√(x² + y²)) generada por la calculadora de funciones",
      "exp.0.period": "Agosto 2025 - Actualidad",
      "exp.0.role": "Investigador · Tesis de maestría",
      "exp.0.company": "UJAT · Maestría en Ciencias de la Computación · Remoto",
      "exp.0.b1": "Entreno redes neuronales que resuelven la ecuación de las ondas de luz (Helmholtz). El objetivo es simular el patrón de manchas que deja un láser.",
      "exp.0.b2": "Error medio de 0.0009 % a 0.02 % frente a la solución exacta, comprobado con 370 corridas en PyTorch.",
      "exp.1.period": "Mayo 2026 - Actualidad",
      "exp.1.role": "Instructor de programación y matemáticas",
      "exp.1.company": "Algonova (by Algorithmics) · Remoto · Tiempo parcial",
      "exp.1.b1": "Doy clases de Python, Scratch, Roblox/Lua y matemáticas a estudiantes jóvenes.",
      "exp.1.b2": "Preparo el material y los proyectos prácticos, y los adapto al nivel de cada estudiante.",
      "exp.3.period": "Agosto 2022 - Diciembre 2024",
      "exp.3.role": "Instructor · Asesor técnico",
      "exp.3.company": "Independiente · Cunduacán, Tabasco",
      "exp.3.b1": "Enseñé algoritmos y estructuras de datos con Python, en clases personalizadas.",
      "exp.3.b2": "Asesoré en el análisis y la visualización de datos de física con NumPy, Pandas y Matplotlib.",
      "exp.2.period": "Octubre 2025",
      "exp.2.role": "Apoyo en investigación · Asistente académico",
      "exp.2.company": "Congreso Nacional de Física LXVIII · Sociedad Mexicana de Física · Toluca, Estado de México",
      "exp.2.b1": "Participación en sesiones plenarias y simposios especializados en óptica computacional y materiales avanzados.",
      "exp.2.b2": "Actualización académica en tendencias actuales de la física experimental y teórica en México.",
      "exp.4.period": "Octubre 2023",
      "exp.4.role": "Autor · Investigación experimental",
      "exp.4.company": "Congreso Nacional de Física LXVI · Sociedad Mexicana de Física · Morelia, Michoacán",
      "exp.4.b1": "Póster sobre generación de sonido por efecto termoacústico: diseño y construcción de un dispositivo de óxido de grafeno (método de Hummers) entre dos electrodos coplanares.",
      "exp.4.b2": "Medición con osciloscopios: las frecuencias acústicas fueron cerca del doble de la frecuencia de excitación. Constancia SMF ID LXVI-007129, área estado sólido.",
      "exp.5.period": "Octubre 2022",
      "exp.5.role": "Autor y ponente · Divulgación científica",
      "exp.5.company": "Semana de Divulgación Científica · UJAT · Cunduacán, Tabasco",
      "exp.5.b1": "Póster «Los colores están por todos lados» en el XXXII Foro de Física (DACB-UJAT): las teorías del color, de los experimentos de Newton a la teoría de Young-Helmholtz.",
      "exp.5.b2": "Por qué el cielo es azul y el atardecer naranja: dispersión de la luz y percepción del color en el ojo humano.",
      "exp.6.period": "Octubre 2026",
      "exp.6.role": "Autor y presentador · Tesis de maestría",
      "exp.6.company": "Congreso Nacional de Física LXIX · Sociedad Mexicana de Física · Ensenada, Baja California",
      "exp.6.b1": "Póster «Solución mesh-free de la ecuación de Helmholtz mediante redes neuronales físicamente informadas (PINN-SIREN)», en la sesión de Óptica.",
      "exp.6.b2": "La red neuronal calcula las ondas de luz sin dividir el espacio en una malla. Constancia SMF ID LXIX-014674.",
      "skills.config": "Ver mi perfil como config",
      "skills.copy": "Copiar",
      "skills.copied": "Copiado",
      "skills.title.em": "por etapa del pipeline",
      "skills.all": "más",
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
      "intro.avail": "Disponible · remoto / híbrido / presencial"
    },
    en: {
      "lang.aria": "Language: {l}. Change language", "nav.home": "Home", "nav.about": "About", "nav.experience": "Experience",
      "nav.skills": "Skills", "nav.certs": "Certifications", "nav.projects": "Projects", "nav.contact": "Contact",
      "hero.badge": "Data Engineer | MLOps | Technology Mentor",
      "hero.role": "Data engineering and machine learning with a physics background: measurable, reliable, production-ready solutions.",
      "hero.cv": "Download CV", "hero.contact": "Contact me", "hero.projects": "View projects", "video.open": "Watch video · 37 s", "video.sound": "Watch with sound", "cube.video": "Video · 37 s", "video.title": "Intro video: my projects in 37 seconds", "video.close": "Close video", "cube.aria": "Projects on a 3D cube: drag to spin", "cube.scoring": "Credit scoring", "cube.flights": "Flights with PySpark", "cube.records": "records processed", "cube.l2": "mean relative L2 error", "cube.hiper": "Hypertension · ENSANUT", "cube.churn": "Employee attrition", "cube.sims": "simulations per person", "stack.pause": "Pause the tech strip",
      "about.title.pre": "About", "about.title.em": "me",
      "about.hello": "Hi, I'm Roberto.", "about.lead": "I'm a physicist by training and I focus on data engineering and MLOps. I build pipelines with PySpark and SQL, and ship models as APIs with FastAPI, Docker and CI. From the lab I kept one habit: measure before you claim.",
      "about.seek": "I'm looking for a Data Engineer or MLOps role: remote, hybrid or on-site.", "about.body": "I'm doing a master's in Computer Science, with a thesis on neural networks that solve physics equations (PINNs). I also teach programming and math at Algonova: if I can't explain a technical decision to someone who's just starting, I don't understand it yet.",
      "about.edu.title": "Education and languages", "about.edu.degrees": "Degrees", "about.edu.msc": "M.Sc. in Computer Science", "about.edu.mscMeta": "2025 - present", "about.edu.mscNote": "Deep learning and computer vision · thesis on PINNs to simulate optical speckle", "about.edu.bscNote": "Poster author at the 2023 Mexican National Physics Congress", "about.edu.bsc": "B.Sc. in Physics", "about.edu.langs": "Languages", "about.edu.es": "Spanish", "about.edu.esLvl": "Native", "about.edu.en": "English",
      "about.work.title": "How I work",
      "about.work.sub": "Three habits, each with a real mistake it helped me find.",
      "about.work.1t": "I check the result two ways",
      "about.work.1d": "My function calculator was giving half the correct result in some cases. I noticed because it solves each problem by two different routes and compares the answers.",
      "about.work.2t": "I test it the way someone else would",
      "about.work.2d": "My system for assessing credit applications passed 17 automated tests, but failed if you left a field blank. I saw it when I filled in the form myself.",
      "about.work.3t": "I make sure the numbers tell the truth",
      "about.work.3d": "That same system overstated the risk of someone not paying by 10 to 30 points. I fixed it, and its predictions are now very close to what actually happened.",
      "skills.title.pre": "Stack",
      "skills.cat.languages": "Programming Languages",
      "skills.cat.ml": "Machine Learning & AI",
      "skills.cat.data": "Data Analysis",
      "skills.cat.cloud": "Cloud & Big Data",
      "skills.cat.tools": "MLOps & Dev",
      "exp.title.pre": "Professional", "exp.title.em": "Experience",
      "certs.title.pre": "Education &", "certs.title.em": "certifications",
      "projects.title.pre": "Featured", "projects.title.em": "projects",
      "projects.lead": "Data pipelines, production models and computational physics applied to real problems.",
      "contact.title.pre": "Get in", "contact.title.em": "touch",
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
      "exp.poster": "View poster on Zenodo",
      "proj.more": "Read more", "proj.less": "Show less",
      "proj.scoring.title": "Credit Scoring System with Explainability",
      "proj.scoring.desc": "End-to-end credit risk system (Kaggle Home Credit, 307K applications) with LightGBM, probability calibration and SHAP explainability; the business decision is optimized with an FN/FP cost matrix. Served with FastAPI, Docker and CI on GitHub Actions.",
      "proj.flights.title": "2.7M-flight pipeline with PySpark",
      "proj.flights.desc": "Spark processing of 2,702,218 flight records: schema, null and duplicate audits (5,561 rows removed), staged data (raw → cleaned and labeled) and a Spark ML pipeline that trains on 2.16M rows to predict delays over 15 minutes.",
      "pipe.raw": "Raw flights",
      "pipe.quality": "Quality",
      "pipe.dups": "−5,561 dups",
      "bars.cap": "On the test set (539,176 rows): base model (gray) → with cross-validation (color)",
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
      "proj.diabetes.title": "Diabetes prediction",
      "proj.diabetes.desc": "Classification with several machine learning algorithms to predict diabetes.",
      "proj.vivienda.title": "House prices with a neural network",
      "proj.vivienda.desc": "Neural network that estimates a house's price from location, size and number of rooms.",
      "proj.knn.title": "Credit evaluation with k-NN",
      "proj.knn.desc": "k-NN classifier that predicts whether a customer will repay a loan from their age and credit amount.",
      "proj.calc.title": "Escorzo: function calculator",
      "proj.calc.desc": "Differentiates, integrates and plots functions of 1 to 3 variables. The same Python code from the repository runs in the browser with Pyodide (SymPy and SciPy), with no server, and checks each numerical derivative against the exact one.",
      "a11y.newtab": "(opens in a new tab)",
      "proj.scoring.alt": "Demo interface: a credit application with a 0.7% probability of default and an approve decision",
      "proj.pinn.alt": "Map of the PINN intensity error against the analytical solution in 2D (seed 42, log scale)",
      "proj.churn.alt": "Home screen of the Churn Predictor demo: XGBoost with Monte Carlo simulation",
      "proj.hiper.alt": "ROC curves of the four models on the test set; Random Forest and the decision tree reach a ROC AUC of 0.909",
      "proj.mxhousing.title": "Mexico Housing Prices: Data Pipeline and Macro Analysis",
      "proj.mxhousing.desc": "Monthly GitHub Actions pipeline that pulls CPI, GDP and the TIIE interest rate from Banxico's API and the BIS house price index, through bronze, silver and gold layers with DuckDB, incremental loads and data quality checks. The analysis shows Mexican house prices rose 47% above inflation from 2008 to 2024, while GDP grew 29%.",
      "proj.mxhousing.alt": "Mexico indices 2008-2024: house prices up 207% nominal and 47% real, against 109% inflation and 29% real GDP growth",
      "proj.fintrack.title": "FinTrack: Personal Budget Tracker",
      "proj.fintrack.desc": "Web app that compares actual spending against a monthly budget per category and shows the month-by-month trend. No backend: data stays in the browser and can be exported or imported as CSV, with row-level validation and protection against Excel formula injection. The demo opens with four months of sample data.",
      "proj.fintrack.alt": "FinTrack monthly summary: income, spent and available, budget vs actual bars per category and a spending breakdown donut",
      "proj.ligamx.title": "Liga MX Match Predictor",
      "proj.ligamx.desc": "Weekly pipeline that loads 4,800 Mexican league matches through bronze, silver and gold layers with DuckDB, plus a dynamic Bayesian model (Kalman filter) that tracks each team's strength match by match. Backtested on 3,472 matches without seeing the result: RPS 0.211 versus 0.213 for Dixon-Coles, 0.226 for the baseline and 0.207 for bookmakers.",
      "proj.ligamx.alt": "Liga MX predictor demo: Cruz Azul vs Toluca, 48% home win, 24% draw and 28% away win, with 1.86 and 1.37 expected goals",
      "proj.diabetes.alt": "ROC curve of the neural network that predicts diabetes, on the test set",
      "proj.vivienda.alt": "Sale price against living area for the 2,930 houses in the Ames Housing dataset, colored by overall quality",
      "proj.knn.alt": "Decision regions of the k-NN classifier with k = 14 over age and credit amount for 200 customers",
      "proj.calc.alt": "3D surface of sin(√(x² + y²)) generated by the function calculator",
      "exp.0.period": "August 2025 - Present",
      "exp.0.role": "Researcher · Master's thesis",
      "exp.0.company": "UJAT · Master's in Computer Science · Remote",
      "exp.0.b1": "I train neural networks that solve the equation behind light waves (Helmholtz). The goal is to simulate the speckled pattern a laser leaves.",
      "exp.0.b2": "Mean error of 0.0009% to 0.02% against the exact solution, checked across 370 runs in PyTorch.",
      "exp.1.period": "May 2026 - Present",
      "exp.1.role": "Programming and Math Instructor",
      "exp.1.company": "Algonova (by Algorithmics) · Remote · Part-time",
      "exp.1.b1": "I teach Python, Scratch, Roblox/Lua and math to young students.",
      "exp.1.b2": "I prepare the materials and hands-on projects, and adapt them to each student's level.",
      "exp.3.period": "August 2022 - December 2024",
      "exp.3.role": "Instructor · Technical Advisor",
      "exp.3.company": "Independent · Cunduacán, Tabasco",
      "exp.3.b1": "I taught algorithms and data structures with Python in one-on-one lessons.",
      "exp.3.b2": "I advised on analyzing and visualizing physics data with NumPy, Pandas and Matplotlib.",
      "exp.2.period": "October 2025",
      "exp.2.role": "Research Support · Academic Assistant",
      "exp.2.company": "68th National Physics Congress · Mexican Physical Society · Toluca, State of Mexico",
      "exp.2.b1": "Took part in plenary sessions and specialized symposia on computational optics and advanced materials.",
      "exp.2.b2": "Kept up to date with current trends in experimental and theoretical physics in Mexico.",
      "exp.4.period": "October 2023",
      "exp.4.role": "Author · Experimental research",
      "exp.4.company": "66th National Physics Congress · Mexican Physical Society · Morelia, Michoacán",
      "exp.4.b1": "Poster on sound generation through the thermoacoustic effect: design and construction of a graphene oxide device (Hummers method) between two coplanar electrodes.",
      "exp.4.b2": "Oscilloscope measurements: the acoustic frequencies were about twice the excitation frequency. SMF certificate ID LXVI-007129, solid-state area.",
      "exp.5.period": "October 2022",
      "exp.5.role": "Author & speaker · Science outreach",
      "exp.5.company": "Science Outreach Week · UJAT · Cunduacán, Tabasco",
      "exp.5.b1": "Poster “Colors are everywhere” at the 32nd Physics Forum (DACB-UJAT): theories of color, from Newton's experiments to the Young-Helmholtz theory.",
      "exp.5.b2": "Why the sky is blue and sunsets are orange: light scattering and how the human eye perceives color.",
      "exp.6.period": "October 2026",
      "exp.6.role": "Author & presenter · Master's thesis",
      "exp.6.company": "69th National Physics Congress · Mexican Physical Society · Ensenada, Baja California",
      "exp.6.b1": "Poster “Mesh-free solution of the Helmholtz equation using physics-informed neural networks (PINN-SIREN)”, in the Optics session.",
      "exp.6.b2": "The neural network computes light waves without dividing space into a mesh. SMF certificate ID LXIX-014674.",
      "skills.config": "View my profile as config",
      "skills.copy": "Copy",
      "skills.copied": "Copied",
      "skills.title.em": "by pipeline stage",
      "skills.all": "more",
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
      "intro.avail": "Available · remote / hybrid / on-site"
    },
    de: {
      "lang.aria": "Sprache: {l}. Sprache ändern", "nav.home": "Start", "nav.about": "Über mich", "nav.experience": "Erfahrung",
      "nav.skills": "Skills", "nav.certs": "Zertifikate", "nav.projects": "Projekte", "nav.contact": "Kontakt",
      "hero.badge": "Data Engineer | MLOps | Technology Mentor",
      "hero.role": "Data Engineering und Machine Learning mit physikalischem Hintergrund: messbare, zuverlässige und produktionsreife Lösungen.",
      "hero.cv": "Lebenslauf herunterladen", "hero.contact": "Kontakt aufnehmen", "hero.projects": "Projekte ansehen", "video.open": "Video auf Englisch · 37 s", "video.sound": "Mit Ton ansehen", "cube.video": "Video auf Englisch · 37 s", "video.title": "Vorstellungsvideo: meine Projekte in 37 Sekunden (auf Englisch)", "video.close": "Video schließen", "cube.aria": "Projekte auf einem 3D-Würfel: zum Drehen ziehen", "cube.scoring": "Kredit-Scoring", "cube.flights": "Flüge mit PySpark", "cube.records": "verarbeitete Datensätze", "cube.l2": "mittlerer relativer L2-Fehler", "cube.hiper": "Bluthochdruck · ENSANUT", "cube.churn": "Mitarbeiterfluktuation", "cube.sims": "Simulationen pro Person", "stack.pause": "Technologie-Laufband anhalten",
      "about.title.pre": "Über", "about.title.em": "mich",
      "about.hello": "Hallo, ich bin Roberto.", "about.lead": "Ich bin Physiker von Haus aus und widme mich Data Engineering und MLOps. Ich baue Pipelines mit PySpark und SQL und stelle Modelle mit FastAPI, Docker und CI als API bereit. Aus dem Labor habe ich eine Gewohnheit mitgenommen: erst messen, dann behaupten.",
      "about.seek": "Ich suche eine Stelle als Data Engineer oder im Bereich MLOps: remote, hybrid oder vor Ort.", "about.body": "Ich mache einen Master in Informatik; meine Abschlussarbeit behandelt neuronale Netze, die Gleichungen der Physik lösen (PINNs). Außerdem unterrichte ich Programmieren und Mathematik bei Algonova: Wenn ich eine technische Entscheidung jemandem, der gerade anfängt, nicht erklären kann, habe ich sie selbst noch nicht verstanden.",
      "about.edu.title": "Ausbildung und Sprachen", "about.edu.degrees": "Abschlüsse", "about.edu.msc": "M.Sc. Informatik", "about.edu.mscMeta": "2025 - heute", "about.edu.mscNote": "Deep Learning und Computer Vision · Abschlussarbeit über PINNs zur Simulation optischer Speckle-Muster", "about.edu.bscNote": "Poster als Autor auf dem Nationalen Physikkongress Mexikos 2023", "about.edu.bsc": "B.Sc. Physik", "about.edu.langs": "Sprachen", "about.edu.es": "Spanisch", "about.edu.esLvl": "Muttersprache", "about.edu.en": "Englisch",
      "about.work.title": "Wie ich arbeite",
      "about.work.sub": "Drei Gewohnheiten, jede mit einem echten Fehler, den ich dank ihr gefunden habe.",
      "about.work.1t": "Ich prüfe das Ergebnis auf zwei Wegen",
      "about.work.1d": "Mein Funktionsrechner lieferte in manchen Fällen nur die Hälfte des richtigen Ergebnisses. Das fiel mir auf, weil er jede Aufgabe auf zwei verschiedenen Wegen löst und die Antworten vergleicht.",
      "about.work.2t": "Ich teste es so, wie es andere benutzen",
      "about.work.2d": "Mein System zur Bewertung von Kreditanträgen bestand 17 automatische Tests, stürzte aber ab, wenn ein Feld leer blieb. Das sah ich erst, als ich das Formular selbst ausfüllte.",
      "about.work.3t": "Ich achte darauf, dass Zahlen die Wahrheit sagen",
      "about.work.3d": "Dasselbe System überschätzte das Risiko, dass jemand nicht zahlt, um 10 bis 30 Prozentpunkte. Ich habe das behoben, und die Vorhersagen liegen jetzt sehr nah an dem, was wirklich passiert ist.",
      "skills.title.pre": "Stack",
      "skills.cat.languages": "Programmiersprachen",
      "skills.cat.ml": "Machine Learning & KI",
      "skills.cat.data": "Datenanalyse",
      "skills.cat.cloud": "Cloud & Big Data",
      "skills.cat.tools": "MLOps & Dev",
      "exp.title.pre": "Berufliche", "exp.title.em": "Erfahrung",
      "certs.title.pre": "Ausbildung &", "certs.title.em": "Zertifikate",
      "projects.title.pre": "Ausgewählte", "projects.title.em": "Projekte",
      "projects.lead": "Datenpipelines, Modelle in Produktion und Computerphysik für reale Probleme.",
      "contact.title.pre": "Kontakt", "contact.title.em": "aufnehmen",
      "contact.lead": "Haben Sie ein Projekt oder eine Stelle im Sinn? Lassen Sie uns sprechen. Schreiben Sie mir hier oder über einen dieser Kanäle.",
      "contact.place": "Cunduacán, Tabasco, Mexiko", "contact.map": "Karte von Cunduacán, Tabasco",
      "contact.form.name": "Name", "contact.form.namePh": "Ihr Name",
      "contact.form.email": "E-Mail", "contact.form.emailPh": "sie@email.de",
      "contact.form.message": "Nachricht", "contact.form.messagePh": "An welche Rolle oder Stelle denken Sie?",
      "contact.form.send": "Nachricht senden", "contact.find": "Finden Sie mich auf", "contact.email": "E-Mail",
      "contact.cvAsk": "Bevorzugen Sie den Lebenslauf direkt?",
      "proj.live": "Live-Demo →",
      "proj.gh": "Auf GitHub ansehen →",
      "proj.view": "Projekt ansehen",
      "proj.code": "Code ansehen",
      "exp.poster": "Poster auf Zenodo ansehen",
      "proj.more": "Mehr lesen", "proj.less": "Weniger",
      "proj.scoring.title": "Kredit-Scoring-System mit Erklärbarkeit",
      "proj.scoring.desc": "End-to-End-Kreditrisikosystem (Kaggle Home Credit, 307K Anträge) mit LightGBM, Wahrscheinlichkeitskalibrierung und SHAP-Erklärbarkeit; die Geschäftsentscheidung wird über eine FN/FP-Kostenmatrix optimiert. Bereitgestellt mit FastAPI, Docker und CI in GitHub Actions.",
      "proj.flights.title": "Pipeline für 2,7 Mio. Flüge mit PySpark",
      "proj.flights.desc": "Spark-Verarbeitung von 2.702.218 Flugdatensätzen: Prüfung von Schema, Nullwerten und Duplikaten (5.561 Zeilen entfernt), gestufte Daten (roh → bereinigt und gelabelt) und eine Spark-ML-Pipeline, die mit 2,16 Mio. Zeilen Verspätungen über 15 Minuten vorhersagt.",
      "pipe.raw": "Rohdaten",
      "pipe.quality": "Qualität",
      "pipe.dups": "−5.561 Dupl.",
      "bars.cap": "Im Testdatensatz (539.176 Zeilen): Basismodell (grau) → mit Kreuzvalidierung (farbig)",
      "speckle.cap": "Live-Speckle: Interferenz von 24 Wellen mit zufälliger Phase, in Ihrem Browser mit WebGL berechnet.",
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
      "proj.diabetes.title": "Diabetes-Vorhersage",
      "proj.diabetes.desc": "Klassifikation mit mehreren Machine-Learning-Algorithmen zur Vorhersage von Diabetes.",
      "proj.vivienda.title": "Immobilienpreise mit neuronalem Netz",
      "proj.vivienda.desc": "Neuronales Netz, das den Preis eines Hauses aus Lage, Größe und Zimmerzahl schätzt.",
      "proj.knn.title": "Kreditprüfung mit k-NN",
      "proj.knn.desc": "k-NN-Klassifikator, der aus Alter und Kreditbetrag vorhersagt, ob ein Kunde seinen Kredit zurückzahlt.",
      "proj.calc.title": "Escorzo: Funktionsrechner",
      "proj.calc.desc": "Leitet Funktionen mit 1 bis 3 Variablen ab, integriert und plottet sie. Derselbe Python-Code aus dem Repository läuft mit Pyodide (SymPy und SciPy) im Browser, ohne Server, und vergleicht jede numerische Ableitung mit der exakten.",
      "a11y.newtab": "(öffnet in neuem Tab)",
      "proj.scoring.alt": "Demo-Oberfläche: Kreditantrag mit 0,7 % Ausfallwahrscheinlichkeit und der Entscheidung „genehmigen“",
      "proj.pinn.alt": "Karte des Intensitätsfehlers des PINN gegenüber der analytischen Lösung in 2D (Seed 42, logarithmische Skala)",
      "proj.churn.alt": "Startbildschirm der Churn-Predictor-Demo: XGBoost mit Monte-Carlo-Simulation",
      "proj.hiper.alt": "ROC-Kurven der vier Modelle auf dem Testdatensatz; Random Forest und Entscheidungsbaum erreichen eine ROC-AUC von 0,909",
      "proj.mxhousing.title": "Wohnungspreise in Mexiko: Datenpipeline und Makroanalyse",
      "proj.mxhousing.desc": "Monatliche Pipeline in GitHub Actions, die Verbraucherpreisindex, BIP und den Zinssatz TIIE über die API von Banxico sowie den Immobilienpreisindex der BIZ lädt: Bronze-, Silver- und Gold-Schicht mit DuckDB, inkrementelles Laden und Datenqualitätsprüfungen. Die Analyse zeigt, dass Wohnungen in Mexiko von 2008 bis 2024 real um 47 % teurer wurden; das BIP wuchs um 29 %.",
      "proj.mxhousing.alt": "Indizes für Mexiko 2008-2024: Wohnungspreise steigen nominal um 207 % und real um 47 %, bei 109 % Inflation und 29 % realem BIP-Wachstum",
      "proj.fintrack.title": "FinTrack: persönliches Budget",
      "proj.fintrack.desc": "Web-App, die tatsächliche Ausgaben mit einem monatlichen Budget je Kategorie vergleicht und den Verlauf Monat für Monat zeigt. Ohne Server: Die Daten bleiben im Browser und lassen sich als CSV exportieren und importieren, mit Prüfung jeder Zeile und Schutz vor Excel-Formeln. Die Demo startet mit vier Monaten Beispieldaten.",
      "proj.fintrack.alt": "Monatsübersicht von FinTrack: Einkommen, Ausgaben und verfügbarer Betrag, Balken für Budget und Ist je Kategorie und ein Ringdiagramm der Ausgaben",
      "proj.ligamx.title": "Liga MX: Spielprognose",
      "proj.ligamx.desc": "Wöchentliche Pipeline, die 4.800 Spiele der mexikanischen Liga über Bronze-, Silver- und Gold-Schicht mit DuckDB lädt, dazu ein dynamisches bayessches Modell (Kalman-Filter), das die Stärke jedes Teams von Spiel zu Spiel verfolgt. Getestet an 3.472 Spielen, ohne das Ergebnis zu kennen: RPS 0,211 gegenüber 0,213 für Dixon-Coles, 0,226 der Basislinie und 0,207 der Buchmacher.",
      "proj.ligamx.alt": "Demo der Liga-MX-Prognose: Cruz Azul gegen Toluca, 48 % Heimsieg, 24 % Unentschieden und 28 % Auswärtssieg, mit 1,86 und 1,37 erwarteten Toren",
      "proj.diabetes.alt": "ROC-Kurve des neuronalen Netzes zur Diabetes-Vorhersage auf dem Testdatensatz",
      "proj.vivienda.alt": "Verkaufspreis gegenüber Wohnfläche der 2.930 Häuser im Ames-Housing-Datensatz, eingefärbt nach Gesamtqualität",
      "proj.knn.alt": "Entscheidungsregionen des k-NN-Klassifikators mit k = 14 nach Alter und Kreditbetrag von 200 Kunden",
      "proj.calc.alt": "3D-Fläche von sin(√(x² + y²)), erzeugt vom Funktionsrechner",
      "exp.0.period": "August 2025 - heute",
      "exp.0.role": "Forscher · Masterarbeit",
      "exp.0.company": "UJAT · Master in Informatik · Remote",
      "exp.0.b1": "Ich trainiere neuronale Netze, die die Gleichung der Lichtwellen (Helmholtz) lösen. Ziel ist es, das Fleckenmuster zu simulieren, das ein Laser hinterlässt.",
      "exp.0.b2": "Mittlerer Fehler von 0,0009 % bis 0,02 % gegenüber der exakten Lösung, geprüft in 370 Läufen mit PyTorch.",
      "exp.1.period": "Mai 2026 - heute",
      "exp.1.role": "Dozent für Programmieren und Mathematik",
      "exp.1.company": "Algonova (by Algorithmics) · Remote · Teilzeit",
      "exp.1.b1": "Ich unterrichte junge Lernende in Python, Scratch, Roblox/Lua und Mathematik.",
      "exp.1.b2": "Ich bereite das Material und die Praxisprojekte vor und passe sie an das Niveau der Lernenden an.",
      "exp.3.period": "August 2022 - Dezember 2024",
      "exp.3.role": "Dozent · Technischer Berater",
      "exp.3.company": "Selbstständig · Cunduacán, Tabasco",
      "exp.3.b1": "Ich habe Algorithmen und Datenstrukturen mit Python im Einzelunterricht vermittelt.",
      "exp.3.b2": "Ich habe bei der Analyse und Visualisierung physikalischer Daten mit NumPy, Pandas und Matplotlib beraten.",
      "exp.2.period": "Oktober 2025",
      "exp.2.role": "Forschungsunterstützung · Akademische Assistenz",
      "exp.2.company": "68. Nationaler Physikkongress · Mexikanische Physikalische Gesellschaft · Toluca, Bundesstaat Mexiko",
      "exp.2.b1": "Teilnahme an Plenarsitzungen und Fachsymposien zu computergestützter Optik und fortgeschrittenen Materialien.",
      "exp.2.b2": "Weiterbildung zu aktuellen Trends der experimentellen und theoretischen Physik in Mexiko.",
      "exp.4.period": "Oktober 2023",
      "exp.4.role": "Autor · Experimentelle Forschung",
      "exp.4.company": "66. Nationaler Physikkongress · Mexikanische Physikalische Gesellschaft · Morelia, Michoacán",
      "exp.4.b1": "Poster zur Schallerzeugung durch den thermoakustischen Effekt: Entwurf und Bau eines Bauteils aus Graphenoxid (Hummers-Methode) zwischen zwei koplanaren Elektroden.",
      "exp.4.b2": "Messung mit Oszilloskopen: Die akustischen Frequenzen lagen bei etwa dem Doppelten der Anregungsfrequenz. SMF-Bescheinigung ID LXVI-007129, Bereich Festkörperphysik.",
      "exp.5.period": "Oktober 2022",
      "exp.5.role": "Autor und Referent · Wissenschaftskommunikation",
      "exp.5.company": "Woche der Wissenschaftskommunikation · UJAT · Cunduacán, Tabasco",
      "exp.5.b1": "Poster „Farben sind überall“ beim XXXII. Physikforum (DACB-UJAT): Farbtheorien von Newtons Experimenten bis zur Young-Helmholtz-Theorie.",
      "exp.5.b2": "Warum der Himmel blau und der Sonnenuntergang orange ist: Lichtstreuung und Farbwahrnehmung des menschlichen Auges.",
      "exp.6.period": "Oktober 2026",
      "exp.6.role": "Autor und Referent · Masterarbeit",
      "exp.6.company": "69. Nationaler Physikkongress · Mexikanische Physikalische Gesellschaft · Ensenada, Baja California",
      "exp.6.b1": "Poster „Netzfreie Lösung der Helmholtz-Gleichung mit physikinformierten neuronalen Netzen (PINN-SIREN)“ in der Optik-Sitzung.",
      "exp.6.b2": "Das neuronale Netz berechnet Lichtwellen, ohne den Raum in ein Gitter zu unterteilen. SMF-Bescheinigung ID LXIX-014674.",
      "skills.config": "Mein Profil als Config ansehen",
      "skills.copy": "Kopieren",
      "skills.copied": "Kopiert",
      "skills.title.em": "nach Pipeline-Stufe",
      "skills.all": "weitere",
      "certs.more": "Alle Zertifikate ansehen",
      "certs.smf.2026": "Poster, LXIX. Nationaler Physikkongress · Ensenada, Okt. 2026",
      "certs.smf.2025": "Teilnahme, LXVIII. Nationaler Physikkongress · Toluca, Okt. 2025",
      "certs.smf.2023": "Poster, LXVI. Nationaler Physikkongress · Morelia, Okt. 2023",
      "proj.m.auc": "Holdout-AUC",
      "proj.m.threshold": "Kostenbasierte Schwelle",
      "proj.m.rows": "Anträge",
      "proj.coldstart": "Die Demo läuft auf Render: Der erste Aufruf dauert etwa eine Minute.",
      "contact.form.sending": "Wird gesendet…",
      "contact.form.ok": "Nachricht gesendet. Ich melde mich bald.",
      "contact.form.error": "Senden fehlgeschlagen. Schreiben Sie mir auf LinkedIn oder versuchen Sie es erneut.",
      "intro.skip": "Intro überspringen",
      "intro.avail": "Verfügbar · remote / hybrid / vor Ort"
    },
    fr: {
      "lang.aria": "Langue : {l}. Changer de langue", "nav.home": "Accueil", "nav.about": "À propos", "nav.experience": "Expérience",
      "nav.skills": "Compétences", "nav.certs": "Certifications", "nav.projects": "Projets", "nav.contact": "Contact",
      "hero.badge": "Data Engineer | MLOps | Technology Mentor",
      "hero.role": "Ingénierie des données et machine learning, avec une formation en physique : des solutions mesurables, fiables et prêtes pour la production.",
      "hero.cv": "Télécharger le CV", "hero.contact": "Me contacter", "hero.projects": "Voir les projets", "video.open": "Vidéo en anglais · 37 s", "video.sound": "Voir avec le son", "cube.video": "Vidéo en anglais · 37 s", "video.title": "Vidéo de présentation : mes projets en 37 secondes (en anglais)", "video.close": "Fermer la vidéo", "cube.aria": "Projets sur un cube 3D : glisser pour tourner", "cube.scoring": "Scoring de crédit", "cube.flights": "Vols avec PySpark", "cube.records": "enregistrements traités", "cube.l2": "erreur L2 relative moyenne", "cube.hiper": "Hypertension · ENSANUT", "cube.churn": "Rotation du personnel", "cube.sims": "simulations par personne", "stack.pause": "Mettre en pause le bandeau technologique",
      "about.title.pre": "À propos de", "about.title.em": "moi",
      "about.hello": "Bonjour, je suis Roberto.", "about.lead": "Je suis physicien de formation et je me consacre au data engineering et au MLOps. Je construis des pipelines avec PySpark et SQL, et je publie des modèles sous forme d'API avec FastAPI, Docker et CI. Du labo, j'ai gardé une habitude : mesurer avant d'affirmer.",
      "about.seek": "Je cherche un poste de Data Engineer ou MLOps, à distance, hybride ou sur site.", "about.body": "Je prépare un master en informatique, avec un mémoire sur les réseaux de neurones qui résolvent des équations de la physique (PINNs). J'enseigne aussi la programmation et les maths chez Algonova : si je ne peux pas expliquer une décision technique à quelqu'un qui débute, c'est que je ne la comprends pas encore.",
      "about.edu.title": "Formation et langues", "about.edu.degrees": "Diplômes", "about.edu.msc": "Master en informatique", "about.edu.mscMeta": "2025 - en cours", "about.edu.mscNote": "Deep learning et vision par ordinateur · mémoire sur les PINNs pour simuler le speckle optique", "about.edu.bscNote": "Poster en tant qu'auteur au Congrès national de physique du Mexique 2023", "about.edu.bsc": "Licence de physique", "about.edu.langs": "Langues", "about.edu.es": "Espagnol", "about.edu.esLvl": "Natif", "about.edu.en": "Anglais",
      "about.work.title": "Ma façon de travailler",
      "about.work.sub": "Trois habitudes, chacune avec une vraie erreur qu'elle m'a aidé à trouver.",
      "about.work.1t": "Je vérifie le résultat de deux façons",
      "about.work.1d": "Ma calculatrice de fonctions donnait la moitié du bon résultat dans certains cas. Je l'ai remarqué parce qu'elle résout chaque problème par deux chemins différents et compare les réponses.",
      "about.work.2t": "Je teste comme le ferait quelqu'un d'autre",
      "about.work.2d": "Mon système d'évaluation des demandes de crédit passait 17 tests automatiques, mais plantait si on laissait un champ vide. Je l'ai vu en remplissant moi-même le formulaire.",
      "about.work.3t": "Je m'assure que les chiffres disent vrai",
      "about.work.3d": "Ce même système exagérait le risque de non-remboursement de 10 à 30 points. Je l'ai corrigé, et ses prédictions sont maintenant très proches de ce qui s'est réellement passé.",
      "skills.title.pre": "Stack",
      "skills.cat.languages": "Langages de programmation",
      "skills.cat.ml": "Machine learning & IA",
      "skills.cat.data": "Analyse de données",
      "skills.cat.cloud": "Cloud & Big Data",
      "skills.cat.tools": "MLOps & Dev",
      "exp.title.pre": "Expérience", "exp.title.em": "professionnelle",
      "certs.title.pre": "Formation et", "certs.title.em": "certifications",
      "projects.title.pre": "Projets", "projects.title.em": "en vedette",
      "projects.lead": "Pipelines de données, modèles en production et physique computationnelle appliqués à des problèmes réels.",
      "contact.title.pre": "Prendre", "contact.title.em": "contact",
      "contact.lead": "Vous avez un projet ou un poste en tête ? Parlons-en. Écrivez-moi ici ou par l'un de ces moyens.",
      "contact.place": "Cunduacán, Tabasco, Mexique", "contact.map": "Carte de Cunduacán, Tabasco",
      "contact.form.name": "Nom", "contact.form.namePh": "Votre nom",
      "contact.form.email": "E-mail", "contact.form.emailPh": "vous@email.fr",
      "contact.form.message": "Message", "contact.form.messagePh": "À quel poste pensez-vous ?",
      "contact.form.send": "Envoyer le message", "contact.find": "Retrouvez-moi sur", "contact.email": "E-mail",
      "contact.cvAsk": "Préférez-vous le CV directement ?",
      "proj.live": "Démo en ligne →",
      "proj.gh": "Voir sur GitHub →",
      "proj.view": "Voir le projet",
      "proj.code": "Voir le code",
      "exp.poster": "Voir le poster sur Zenodo",
      "proj.more": "Lire la suite", "proj.less": "Réduire",
      "proj.scoring.title": "Système de scoring de crédit explicable",
      "proj.scoring.desc": "Système de risque de crédit de bout en bout (Kaggle Home Credit, 307K demandes) avec LightGBM, calibration des probabilités et explicabilité SHAP ; décision métier optimisée par une matrice de coûts FN/FP. Servi avec FastAPI, Docker et CI sur GitHub Actions.",
      "proj.flights.title": "Pipeline de 2,7 M de vols avec PySpark",
      "proj.flights.desc": "Traitement Spark de 2 702 218 enregistrements de vols : audit du schéma, des valeurs nulles et des doublons (5 561 lignes supprimées), données par étapes (brut → nettoyé et étiqueté) et un pipeline Spark ML entraîné sur 2,16 M de lignes pour prédire les retards de plus de 15 minutes.",
      "pipe.raw": "Vols bruts",
      "pipe.quality": "Qualité",
      "pipe.dups": "−5 561 doublons",
      "bars.cap": "Sur le jeu de test (539 176 lignes) : modèle de base (gris) → avec validation croisée (couleur)",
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
      "proj.diabetes.title": "Prédiction du diabète",
      "proj.diabetes.desc": "Classification avec plusieurs algorithmes de machine learning pour prédire le diabète.",
      "proj.vivienda.title": "Prix immobiliers avec un réseau de neurones",
      "proj.vivienda.desc": "Réseau de neurones qui estime le prix d'une maison à partir de l'emplacement, de la surface et du nombre de pièces.",
      "proj.knn.title": "Évaluation de crédit avec k-NN",
      "proj.knn.desc": "Classifieur k-NN qui prédit si un client remboursera son prêt selon son âge et le montant du crédit.",
      "proj.calc.title": "Escorzo : calculatrice de fonctions",
      "proj.calc.desc": "Dérive, intègre et trace des fonctions de 1 à 3 variables. Le même code Python du dépôt tourne dans le navigateur avec Pyodide (SymPy et SciPy), sans serveur, et compare chaque dérivée numérique à la dérivée exacte.",
      "a11y.newtab": "(s'ouvre dans un nouvel onglet)",
      "proj.scoring.alt": "Interface de la démo : demande de crédit avec une probabilité de défaut de 0,7 % et une décision d'approbation",
      "proj.pinn.alt": "Carte de l'erreur d'intensité du PINN par rapport à la solution analytique en 2D (graine 42, échelle logarithmique)",
      "proj.churn.alt": "Écran d'accueil de la démo Churn Predictor : XGBoost avec simulation de Monte-Carlo",
      "proj.hiper.alt": "Courbes ROC des quatre modèles sur l'ensemble de test ; la forêt aléatoire et l'arbre de décision atteignent une ROC AUC de 0,909",
      "proj.mxhousing.title": "Logement au Mexique : pipeline de données et analyse macro",
      "proj.mxhousing.desc": "Pipeline mensuel sur GitHub Actions qui récupère l'indice des prix, le PIB et le taux TIIE via l'API de Banxico ainsi que l'indice des prix du logement de la BRI, en couches bronze, silver et gold avec DuckDB, chargement incrémental et contrôles de qualité. L'analyse montre que le logement a augmenté de 47 % au-delà de l'inflation entre 2008 et 2024, tandis que le PIB a progressé de 29 %.",
      "proj.mxhousing.alt": "Indices du Mexique 2008-2024 : le logement augmente de 207 % en nominal et de 47 % en réel, contre 109 % d'inflation et 29 % de croissance du PIB réel",
      "proj.fintrack.title": "FinTrack : budget personnel",
      "proj.fintrack.desc": "Application web qui compare les dépenses réelles à un budget mensuel par catégorie et montre l'évolution mois par mois. Sans serveur : les données restent dans le navigateur et s'exportent ou s'importent en CSV, avec validation ligne par ligne et protection contre les formules Excel. La démo s'ouvre avec quatre mois de données d'exemple.",
      "proj.fintrack.alt": "Résumé mensuel de FinTrack : revenu, dépensé et disponible, barres budget contre réel par catégorie et anneau de répartition des dépenses",
      "proj.ligamx.title": "Liga MX : prédiction de matchs",
      "proj.ligamx.desc": "Pipeline hebdomadaire qui charge 4 800 matchs du championnat mexicain en couches bronze, silver et gold avec DuckDB, et un modèle bayésien dynamique (filtre de Kalman) qui suit la force de chaque équipe match après match. Testé sur 3 472 matchs sans connaître le résultat : RPS de 0,211 contre 0,213 pour Dixon-Coles, 0,226 pour la référence et 0,207 pour les bookmakers.",
      "proj.ligamx.alt": "Démo du prédicteur de la Liga MX : Cruz Azul contre Toluca, 48 % victoire à domicile, 24 % nul et 28 % victoire à l'extérieur, avec 1,86 et 1,37 buts attendus",
      "proj.diabetes.alt": "Courbe ROC du réseau de neurones qui prédit le diabète, sur l'ensemble de test",
      "proj.vivienda.alt": "Prix de vente en fonction de la surface habitable des 2 930 maisons du jeu de données Ames Housing, coloré par qualité globale",
      "proj.knn.alt": "Régions de décision du classifieur k-NN avec k = 14 selon l'âge et le montant du crédit de 200 clients",
      "proj.calc.alt": "Surface 3D de sin(√(x² + y²)) générée par la calculatrice de fonctions",
      "exp.0.period": "Août 2025 - aujourd'hui",
      "exp.0.role": "Chercheur · Mémoire de master",
      "exp.0.company": "UJAT · Master en informatique · À distance",
      "exp.0.b1": "J'entraîne des réseaux de neurones qui résolvent l'équation des ondes lumineuses (Helmholtz). L'objectif est de simuler le motif de taches que laisse un laser.",
      "exp.0.b2": "Erreur moyenne de 0,0009 % à 0,02 % par rapport à la solution exacte, vérifiée sur 370 exécutions avec PyTorch.",
      "exp.1.period": "Mai 2026 - aujourd'hui",
      "exp.1.role": "Formateur en programmation et mathématiques",
      "exp.1.company": "Algonova (by Algorithmics) · À distance · Temps partiel",
      "exp.1.b1": "J'enseigne Python, Scratch, Roblox/Lua et les mathématiques à de jeunes élèves.",
      "exp.1.b2": "Je prépare le matériel et les projets pratiques, et je les adapte au niveau de chaque élève.",
      "exp.3.period": "Août 2022 - Décembre 2024",
      "exp.3.role": "Formateur · Conseiller technique",
      "exp.3.company": "Indépendant · Cunduacán, Tabasco",
      "exp.3.b1": "J'ai enseigné les algorithmes et les structures de données avec Python, en cours particuliers.",
      "exp.3.b2": "J'ai conseillé sur l'analyse et la visualisation de données de physique avec NumPy, Pandas et Matplotlib.",
      "exp.2.period": "Octobre 2025",
      "exp.2.role": "Appui à la recherche · Assistant académique",
      "exp.2.company": "68e Congrès national de physique · Société mexicaine de physique · Toluca, État de Mexico",
      "exp.2.b1": "Participation aux séances plénières et aux symposiums spécialisés en optique computationnelle et matériaux avancés.",
      "exp.2.b2": "Mise à jour sur les tendances actuelles de la physique expérimentale et théorique au Mexique.",
      "exp.4.period": "Octobre 2023",
      "exp.4.role": "Auteur · Recherche expérimentale",
      "exp.4.company": "66e Congrès national de physique · Société mexicaine de physique · Morelia, Michoacán",
      "exp.4.b1": "Poster sur la génération de son par effet thermoacoustique : conception et fabrication d'un dispositif en oxyde de graphène (méthode de Hummers) entre deux électrodes coplanaires.",
      "exp.4.b2": "Mesures à l'oscilloscope : les fréquences acoustiques valaient environ le double de la fréquence d'excitation. Attestation SMF ID LXVI-007129, domaine état solide.",
      "exp.5.period": "Octobre 2022",
      "exp.5.role": "Auteur et intervenant · Vulgarisation scientifique",
      "exp.5.company": "Semaine de vulgarisation scientifique · UJAT · Cunduacán, Tabasco",
      "exp.5.b1": "Poster « Les couleurs sont partout » au XXXIIe Forum de physique (DACB-UJAT) : les théories de la couleur, des expériences de Newton à la théorie de Young-Helmholtz.",
      "exp.5.b2": "Pourquoi le ciel est bleu et le coucher de soleil orange : diffusion de la lumière et perception des couleurs par l'œil humain.",
      "exp.6.period": "Octobre 2026",
      "exp.6.role": "Auteur et présentateur · Mémoire de master",
      "exp.6.company": "69e Congrès national de physique · Société mexicaine de physique · Ensenada, Basse-Californie",
      "exp.6.b1": "Poster « Solution sans maillage de l'équation de Helmholtz par des réseaux de neurones informés par la physique (PINN-SIREN) », dans la session d'optique.",
      "exp.6.b2": "Le réseau de neurones calcule les ondes lumineuses sans découper l'espace en maillage. Attestation SMF ID LXIX-014674.",
      "skills.config": "Voir mon profil en config",
      "skills.copy": "Copier",
      "skills.copied": "Copié",
      "skills.title.em": "par étape du pipeline",
      "skills.all": "de plus",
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
      "intro.avail": "Disponible · à distance / hybride / sur site"
    }
  };

  const langLabels = { es: "ES", en: "EN", de: "DE", fr: "FR" };

  function applyLang(lang) {
    if (!translations[lang]) lang = "es";
    const t = translations[lang];
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const key = el.getAttribute("data-i18n");
      if (t[key] !== undefined) el.textContent = t[key];
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(el => {
      const key = el.getAttribute("data-i18n-aria");
      if (t[key] !== undefined) el.setAttribute("aria-label", t[key]);
      if (t[key] !== undefined && el.hasAttribute("title")) el.title = t[key];   // botones solo con ícono: el tooltip también se traduce
    });
    document.querySelectorAll("[data-i18n-alt]").forEach(el => {
      const key = el.getAttribute("data-i18n-alt");
      if (t[key] !== undefined) el.alt = t[key];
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
    // Video de presentación: en español el original; en inglés, alemán y francés, su versión en inglés (Roberto, 2026-12-10)
    const sfx = lang === "es" ? "" : "-en";
    document.querySelectorAll(".c-prev, #video-dialog video").forEach(v => {
      const src = `assets/video/portafolio${v.classList.contains("c-prev") ? "-preview" : ""}${sfx}.mp4`;
      if (v.getAttribute("src") === src) return;
      const sigue = !v.paused;
      v.src = src; v.poster = `assets/video/portafolio-poster${sfx}.jpg`;
      if (sigue) v.play().catch(() => {});
    });
    // CV en el idioma de la página (Roberto, 2026-12-10)
    document.querySelectorAll("a.cv-dl").forEach(a => {
      a.href = `documents/Roberto Hernandez Estrada - CV General ${lang.toUpperCase()}.pdf`;
    });
    ls.set("lang", lang);
    // Actualiza aria-label del botón de idioma para lectores de pantalla
    const langBtn = document.getElementById("lang-btn");
    if (langBtn) {
      langBtn.setAttribute("aria-label", t["lang.aria"].replace("{l}", langLabels[lang] || lang.toUpperCase()));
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
  const savedLang = ls.get("lang") || "es";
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
    return current;
  }

  // URL por sección (/Portafolio/proyectos). Cada carpeta (proyectos/, sobre-mi/…) trae un index.html que redirige a ../#id;
  // aquí la barra cambia a la ruta de la sección visible. Sin "/" final para que assets/… siga resolviendo igual.
  const RUTAS = { proyectos: "proyectos", sobreMi: "sobre-mi", experiencia: "experiencia", hardSkills: "habilidades", formacion: "certificaciones", contacto: "contacto" };
  const BASE = location.pathname.replace(/[^/]*$/, "");
  let ruta;
  function marcarRuta() {
    const id = onScroll();
    if (location.protocol === "file:" || id === ruta) return;
    ruta = id;
    history.replaceState(history.state, "", BASE + (RUTAS[id] || "") + location.search);
  }

  window.addEventListener("scroll", marcarRuta, { passive: true });   // no al cargar: borraría el #ancla antes de que el navegador salte
  onScroll();

  const toggleBtn = document.getElementById("menu-toggle");
  const nav       = document.getElementById("main-nav");

  if (toggleBtn && nav) {
    toggleBtn.addEventListener("click", () => {
      const expanded = toggleBtn.getAttribute("aria-expanded") === "true";
      toggleBtn.setAttribute("aria-expanded", !expanded);
      nav.classList.toggle("show");
      // el menú va antes del ☰ en el HTML (en escritorio queda al centro): al abrirlo, el foco salta a la primera sección
      if (!expanded) nav.querySelector("a").focus({ preventScroll: true });
    });
    // Escape cierra el menú y devuelve el foco al ☰
    document.addEventListener("keydown", e => {
      if (e.key === "Escape" && nav.classList.contains("show")) {
        nav.classList.remove("show"); toggleBtn.setAttribute("aria-expanded", "false"); toggleBtn.focus();
      }
    });

    document.querySelectorAll("#main-nav a").forEach(link => {
      link.addEventListener("click", () => {
        nav.classList.remove("show");
        toggleBtn.setAttribute("aria-expanded", "false");
      });
    });

    // Close on click outside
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
      const t = translations[document.documentElement.lang] || translations.es;
      try {
        await navigator.clipboard.writeText(document.querySelector(".profile-config code").textContent);
        const swap = (txt, done) => {
          copyBtn.classList.add("swap");
          setTimeout(() => { copyBtn.textContent = txt; copyBtn.classList.toggle("done", done); copyBtn.classList.remove("swap"); }, 120);
        };
        swap("✓ " + t["skills.copied"], true);
        clearTimeout(copyBtn._t);
        copyBtn._t = setTimeout(() => swap((translations[document.documentElement.lang] || translations.es)["skills.copy"], false), 1600);   // idioma actual, por si cambió
      } catch (e) { /* sin permiso de portapapeles: el texto sigue seleccionable */ }
    });
  }

  // Descargar CV: la flecha se vuelve check un momento
  document.querySelectorAll(".cv-dl").forEach(a => a.addEventListener("click", () => {
    a.classList.add("done"); clearTimeout(a._t);
    a._t = setTimeout(() => a.classList.remove("done"), 2000);
  }));

  // Video de presentación: se abre con un clic en cualquier cara del cubo 3D del hero; con teclado, con la cara del video
  // (la única enfocable). Escape y foco los da el <dialog>; también se cierra con la ×, con un clic fuera del video
  // (el clic en ::backdrop llega al <dialog>) y al terminar.
  const vd = document.getElementById("video-dialog");
  if (vd) {
    const vid = vd.querySelector("video");
    document.querySelectorAll(".cubo3d-cara").forEach(b => b.addEventListener("click", () => { vd.showModal(); vid.play().catch(() => {}); }));
    vd.querySelector(".video-close").addEventListener("click", () => vd.close());
    vd.addEventListener("click", e => { if (e.target === vd) vd.close(); });
    vd.addEventListener("close", () => vid.pause());
    vid.addEventListener("ended", () => vd.close());
  }

  // Hero: cubo 3D de proyectos (CSS 3D, sin librerías; Roberto, 2026-12-10, como el de olyviatweets.vercel.app).
  // Mientras nadie lo toca gira (24°/s) y en cada vuelta se detiene 3 s con la cara del video de frente, que se mueve sin
  // sonido (Roberto, 2026-12-10, propuesta 4 de 4: con el ▶ quieto nadie sabía que había un video). Se puede arrastrar y,
  // al soltarlo, su inercia se funde otra vez con el giro y vuelve a su inclinación. Un arrastre no cuenta como clic.
  // Con Tab se enfoca la cara del video y el cubo la pone de frente. Se pausa fuera de pantalla; con reduced-motion ni
  // gira solo ni se mueve el video de la cara.
  const cubo3d = document.querySelector(".cubo3d");
  if (cubo3d) {
    const escena = cubo3d.querySelector(".cubo3d-escena"), cubo = cubo3d.querySelector(".cubo3d-cubo");
    const lento = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const FRENTE = [-18, -28];                                                      // vista de la cara del video
    const PARADA = 3000;                                                            // ms detenido en la cara del video, cada vuelta
    const GIRO = lento ? 0 : 24;                                                    // grados por segundo
    const INCL = matchMedia("(max-width: 600px)").matches ? -12 : -22;              // en celular menos inclinado: se ve de frente la cara del video
    // con la intro (1ª visita) arranca más atrás, para llegar a la cara del video y detenerse justo cuando ella se desvanece
    // (3.4 s); sin intro, la primera parada llega de inmediato
    const conIntro = GIRO && document.documentElement.classList.contains("intro");
    let rx = INCL, ry = conIntro ? FRENTE[1] - 3 - GIRO * 3.4 : -35, vx = 0, vy = GIRO, ant = 0, arr = null, meta = null, parada = 0, porFoco = false, visible = false, corre = false, arrastro = false;
    const cuadro = (ahora) => {
      const dt = Math.min(0.05, (ahora - ant) / 1000); ant = ahora;
      if (meta) { rx += (meta[0] - rx) * Math.min(1, dt * 8); ry += (meta[1] - ry) * Math.min(1, dt * 8); }
      else if (!arr) {
        const f = Math.pow(0.04, dt); vx *= f; vy = GIRO + (vy - GIRO) * f;          // la inercia vuelve al giro en ~1 s
        rx += vx * dt + (INCL - rx) * dt * 0.8; ry += vy * dt;
        // girando solo (no tras un arrastre), a 3° de tener de frente la cara del video frena en ella: a esa distancia el
        // acercamiento (8 × distancia por segundo) va a 24°/s, la velocidad del giro, así que no hay salto
        const falta = ((FRENTE[1] - ry) % 360 + 360) % 360;
        if (GIRO && falta < 3 && Math.abs(vy - GIRO) < 0.5 && Math.abs(vx) < 0.5) {
          meta = [INCL, ry + falta]; parada = ahora + PARADA; mueve();
          cubo3d.classList.add("pulsa");   // en la primera parada «Ver con sonido» late una vez: pista de clic (comité 2026-12-10)
        }
      }
      if (parada && ahora > parada) { parada = 0; meta = null; vy = 0; mueve(); }  // sigue desde quieto: la inercia lo lleva al giro
      rx = Math.max(-85, Math.min(85, rx));
      cubo.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
      if (visible) requestAnimationFrame(cuadro); else corre = false;
    };
    cubo.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;                  // la intro lee de aquí el giro desde su primer cuadro
    const arranca = () => { if (!corre) { corre = true; ant = performance.now(); requestAnimationFrame(cuadro); } };
    // el video de la cara se mueve (sin sonido) solo mientras el cubo está detenido en ella o la tiene enfocada, en pantalla
    // y sin el video grande abierto; cada parada sigue donde se quedó la anterior. Con reduced-motion no se mueve.
    const prev = cubo3d.querySelector(".c-prev");
    if (!lento) addEventListener("load", () => { prev.preload = "auto"; }, { once: true });   // tras la carga: no compite con CSS ni fuentes
    const mueve = () => { if ((parada || porFoco) && visible && !lento && !(vd && vd.open)) prev.play().catch(() => {}); else prev.pause(); };
    cubo.addEventListener("click", mueve);                                         // el clic ya abrió el video grande en la cara
    if (vd) vd.addEventListener("close", mueve);
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) arranca(); mueve(); }, { threshold: 0.6 }).observe(cubo3d);
    escena.addEventListener("pointerdown", (e) => { arr = { x: e.clientX, y: e.clientY, t: performance.now(), mov: 0 }; meta = null; parada = 0; vx = vy = 0; mueve(); });
    addEventListener("pointermove", (e) => {
      if (!arr) return;
      const dx = e.clientX - arr.x, dy = e.clientY - arr.y, t = performance.now(), dt = Math.max(0.008, (t - arr.t) / 1000);
      ry += dx * 0.45; rx -= dy * 0.45; vy = dx * 0.45 / dt; vx = -dy * 0.45 / dt;
      arr.mov += Math.abs(dx) + Math.abs(dy); arr.x = e.clientX; arr.y = e.clientY; arr.t = t;
    });
    const suelta = () => {
      if (!arr) return;
      arrastro = arr.mov > 6; setTimeout(() => { arrastro = false; });             // el clic llega justo después
      if (performance.now() - arr.t > 80) vx = vy = 0;                             // se detuvo antes de soltar
      arr = null;
    };
    addEventListener("pointerup", suelta);
    addEventListener("pointercancel", suelta);                                     // móvil: el navegador tomó el scroll
    cubo.addEventListener("click", (e) => { if (arrastro) { e.preventDefault(); e.stopPropagation(); } }, true);
    cubo.addEventListener("dragstart", (e) => e.preventDefault());
    // con Tab, la cara del video se pone de frente (por la vuelta más corta) mientras tenga el foco
    cubo.addEventListener("focusin", (e) => {
      if (!e.target.matches(":focus-visible")) return;
      porFoco = true; parada = 0; meta = [FRENTE[0], FRENTE[1] + 360 * Math.round((ry - FRENTE[1]) / 360)]; mueve();
    });
    cubo.addEventListener("focusout", () => { if (porFoco) { porFoco = false; meta = null; vy = 0; mueve(); } });
    // dibujos de dos caras, en la tinta del tema: histograma de simulaciones y onda de Helmholtz 2D en malla
    const barras = cubo3d.querySelector(".c-barras");
    for (let k = 0; k < 22; k++) { const z = (k - 9) / 4.5, i = document.createElement("i"); i.style.height = (8 + 92 * Math.exp(-z * z / 2)) + "%"; barras.appendChild(i); }
    const N = 26, S = 190, yaw = 0.8, pt = (i, j) => {
      const x = -1 + 2 * i / (N - 1), y = -1 + 2 * j / (N - 1), z = 0.3 * Math.sin(2 * Math.PI * x) * Math.sin(1.5 * Math.PI * y);
      const xr = x * Math.cos(yaw) - y * Math.sin(yaw), yr = x * Math.sin(yaw) + y * Math.cos(yaw);
      return [300 + xr * S, 160 + yr * S * 0.42 - z * S, yr];
    };
    let malla = "";
    for (let d = 0; d < 2; d++) for (let a = 0; a < N; a++) {
      let p = 0; const xy = [];
      for (let k = 0; k < N; k++) { const [x, y, yr] = d ? pt(k, a) : pt(a, k); p += yr; xy.push(x.toFixed(1) + "," + y.toFixed(1)); }
      malla += `<polyline points="${xy.join(" ")}" fill="none" stroke="currentColor" stroke-width="2" opacity="${(0.2 + 0.55 * Math.min(1, Math.max(0, (p / N + 1.4) / 2.8))).toFixed(2)}"/>`;
    }
    cubo3d.querySelector(".c-onda").innerHTML = malla;
  }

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


  // Intro: ~3 s dibujados en canvas con los colores del tema: el ruido se ordena en una onda y la onda forma el cubo del inicio.
  // Se activa desde el <head> (1ª visita de la sesión, sin hash). Con reduced-motion los puntos no tiemblan y el nombre no vuela.
  // Cualquier clic o tecla la salta.
  const intro = document.getElementById("intro");
  if (intro && document.documentElement.classList.contains("intro")) {
    try { sessionStorage.setItem("introSeen", "1"); } catch (e) {}
    const cv = intro.querySelector("canvas"), c = cv.getContext("2d");
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const T = translations[ls.get("lang") || "es"] || translations.es;
    // la intro usa la paleta del tema guardado, así no hay salto de oscuro a claro al terminar (comité, 2026-12-10)
    const claro = document.documentElement.getAttribute("data-theme") === "light";
    const [BG, FG, MU, AC, LN] = claro
      ? ["#DAD6CD", "#27241D", "#56524B", "#27241D", "#BDB8AD"]
      : ["#1F1E1C", "#F8F7F4", "#A3A19F", "#F8F7F4", "#3B3A38"];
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
      c.textAlign = "right"; c.fillText(`0${scene} / 0${CUTS.length - 1}`, W - m, m + 6);
      c.textAlign = "left"; c.fillText(`FRAME ${String(Math.floor(ms / 16.67)).padStart(3, "0")}`, m, H - m);
      c.strokeStyle = LN; c.lineWidth = 1;
      [[p, p, 1, 1], [W - p, p, -1, 1], [p, H - p, 1, -1], [W - p, H - p, -1, -1]].forEach(([x, y, sx, sy]) => {
        c.beginPath(); c.moveTo(x + sx * L, y); c.lineTo(x, y); c.lineTo(x, y + sy * L); c.stroke();
      });
    };

    // Escenas (Roberto, 2026-12-10, mezcla de dos propuestas): 1 · el ruido (datos crudos) se ordena en una onda;
    // 2 · la onda vuela a dibujar las aristas del cubo del inicio, justo donde está y con su mismo giro; se llenan las caras
    // y aparece el nombre. Al terminar, el cubo dibujado sigue al real durante el fundido y el nombre vuela a su <h1>.
    const CUTS = [0, 1200, 3000];   // inicio de cada escena y fin del reel (ms)
    // dónde se muestra el nombre antes de volar: a la izquierda del cubo (escritorio) o arriba (≤900px, el cubo va abajo)
    const FLY = innerWidth > 900 ? { cx: 0.3, cy: 0.5, sw: 0.42, sh: 0.3 } : { cx: 0.5, cy: 0.3, sw: 0.84, sh: 0.2 };
    const lerp = (a, b, t) => a + (b - a) * t;
    const cl = (x) => Math.min(1, Math.max(0, x));
    const io = (x) => { x = cl(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };   // ease-in-out

    // Cubo en canvas: mismo tamaño, separación de caras (18px), perspectiva (1200px) y contenido que .cubo3d
    const cuboEl = document.querySelector(".cubo3d-cubo"), escena = document.querySelector(".cubo3d-escena");
    const CARD = getComputedStyle(document.documentElement).getPropertyValue("--bg-card").trim() || BG;
    const BORDE = claro ? "rgba(39,36,29,0.18)" : "rgba(248,247,244,0.10)";
    const prev = document.querySelector(".c-prev");   // el video de la cara: ya empezado, se dibuja su cuadro, como en la cara real
    const poster = new Image(); poster.src = prev ? prev.poster : "assets/video/portafolio-poster.jpg";   // la portada del idioma
    const L = (cuboEl && cuboEl.offsetWidth) || 261, HZ = L / 2 + 18, PERS = 1200, D2R = Math.PI / 180;
    const rem = parseFloat(getComputedStyle(document.body).fontSize) || 16, PAD = rem;
    const CARAS = {   // cara: [etiqueta, etiqueta del dato, dato, título, tamaño del dato] (como en el HTML del cubo)
      derecha: [T["cube.scoring"], T["proj.m.auc"], "0.7729", "LightGBM · SHAP", 0.2],
      atras: [T["cube.flights"], T["cube.records"], "2,702,218", "PySpark · Spark ML", 0.145],
      arriba: [T["cube.hiper"], "ROC AUC", "0.909", "Random Forest", 0.2],
      izquierda: 0, abajo: 0, frente: 0,
    };
    const P = (f, u, v) => {   // punto (u, v) de una cara en 3D (ejes de CSS, centro del cubo en 0)
      if (f === "frente") return [u - L / 2, v - L / 2, HZ];
      if (f === "derecha") return [HZ, v - L / 2, L / 2 - u];
      if (f === "izquierda") return [-HZ, v - L / 2, u - L / 2];
      if (f === "arriba") return [u - L / 2, -HZ, v - L / 2];
      if (f === "abajo") return [u - L / 2, HZ, L / 2 - v];
      return [L / 2 - u, v - L / 2, -HZ];   // atrás
    };
    const proy = ([x, y, z], o) => {   // rotateX(rx) rotateY(ry) como en CSS y perspectiva centrada en (cx, cy)
      const a = o.rx * D2R, b = o.ry * D2R;
      const x1 = x * Math.cos(b) + z * Math.sin(b), z1 = -x * Math.sin(b) + z * Math.cos(b);
      const y2 = y * Math.cos(a) - z1 * Math.sin(a), z2 = y * Math.sin(a) + z1 * Math.cos(a), k = PERS / (PERS - z2);
      return [o.cx + x1 * k, o.cy + y2 * k, z2];
    };
    const visible = (p0, p1, p2) => (p1[0] - p0[0]) * (p2[1] - p0[1]) - (p1[1] - p0[1]) * (p2[0] - p0[0]) > 0;   // backface-visibility
    const pose = () => {   // lugar y giro del cubo real en este momento (gira solo)
      const r = escena.getBoundingClientRect(), m = /rotateX\(([-\d.]+)deg\) rotateY\(([-\d.]+)deg\)/.exec(cuboEl.style.transform);
      return { rx: m ? +m[1] : -22, ry: m ? +m[2] : -35, cx: r.left + r.width / 2, cy: r.top + r.height / 2 };
    };
    const contenido = (f) => {   // en coordenadas de la cara (0..L)
      const fet = `500 ${0.7 * rem}px "IBM Plex Mono", monospace`, ftit = `600 ${0.95 * rem}px "Schibsted Grotesk", sans-serif`;
      if (f === "frente") {   // como en CSS: fondo del video, etiqueta, video 16:9 al centro de orilla a orilla y «▶ Ver con sonido»
        c.fillStyle = "#FAF6ED"; c.fillRect(0, 0, L, L);
        const img = prev && prev.currentTime > 0 && prev.readyState >= 2 ? prev : poster.complete && poster.naturalWidth ? poster : null;
        if (img) c.drawImage(img, 0, L * 7 / 32, L, L * 9 / 16);
        c.textAlign = "left"; c.textBaseline = "top"; c.font = fet; c.fillStyle = "rgba(39,36,29,0.68)"; c.fillText(T["cube.video"], PAD, PAD);
        c.font = `500 ${0.78 * rem}px "Schibsted Grotesk", sans-serif`;
        const ph = 26 + 0.6 * rem, pw = 1.6 * rem + 26 + c.measureText(T["video.sound"]).width, y0 = L - PAD - ph, px = PAD + 0.3 * rem + 13, py = y0 + ph / 2;
        c.fillStyle = "#27241D"; c.beginPath(); c.roundRect ? c.roundRect(PAD, y0, pw, ph, ph / 2) : c.rect(PAD, y0, pw, ph); c.fill();
        c.fillStyle = "#FBF6ED"; c.beginPath(); c.arc(px, py, 13, 0, 6.283); c.fill();
        c.textBaseline = "middle"; c.fillText(T["video.sound"], px + 13 + 0.45 * rem, py);
        c.fillStyle = "#27241D"; c.beginPath(); c.moveTo(px - 3, py - 5); c.lineTo(px + 6, py); c.lineTo(px - 3, py + 5); c.fill();
        return;
      }
      c.textAlign = "left"; c.textBaseline = "top"; c.fillStyle = MU; c.font = fet;
      if (CARAS[f]) {
        const [et, et2, num, tit, tam] = CARAS[f], y = L / 2 - L * tam * 0.5;
        c.fillText(et, PAD, PAD); c.fillText(et2, PAD, y - 0.7 * rem - 6);
        c.font = `600 ${L * tam}px "Schibsted Grotesk", sans-serif`; c.fillStyle = FG; c.fillText(num, PAD, y);
        c.font = ftit; c.textBaseline = "bottom"; c.fillText(tit, PAD, L - PAD);
      } else if (f === "izquierda") {
        c.fillText("PINNs · Helmholtz", PAD, PAD);
        c.strokeStyle = FG; c.lineWidth = 1.5; c.beginPath();
        for (let x = 0; x <= L - 2 * PAD; x += 2) c.lineTo(PAD + x, L * 0.45 + Math.sin(x * 0.09) * L * 0.08 * Math.sin((x / (L - 2 * PAD)) * Math.PI));
        c.stroke();
        c.textBaseline = "bottom"; c.fillText(T["cube.l2"], PAD, L - PAD - 1.3 * rem);
        c.font = ftit; c.fillStyle = FG; c.fillText("≤ 0.02 %", PAD, L - PAD);
      } else {   // abajo
        c.fillText(T["cube.churn"], PAD, PAD);
        c.fillStyle = FG;
        [0.35, 0.6, 0.45, 0.8, 0.55, 0.7].forEach((h, i) => c.fillRect(PAD + (i * (L - 2 * PAD)) / 6, L * 0.62 - L * 0.3 * h, (L - 2 * PAD) / 6 - 6, L * 0.3 * h));
        c.font = ftit; c.textBaseline = "bottom"; c.fillText("10,000", PAD, L - PAD);
        const w = c.measureText("10,000 ").width;
        c.font = fet; c.fillStyle = MU; c.fillText(T["cube.sims"], PAD + w, L - PAD - 1);
      }
    };
    const cubo = (o, alfa) => {   // caras visibles de atrás hacia adelante, cada una con la transformación afín de su proyección
      const dpr = cv.width / W;
      Object.keys(CARAS).map((f) => [f, proy(P(f, 0, 0), o), proy(P(f, L, 0), o), proy(P(f, 0, L), o), proy(P(f, L / 2, L / 2), o)[2]])
        .sort((a, b) => a[4] - b[4])
        .forEach(([f, p0, p1, p2]) => {
          if (!visible(p0, p1, p2)) return;
          c.save(); c.globalAlpha = alfa;
          c.setTransform((dpr * (p1[0] - p0[0])) / L, (dpr * (p1[1] - p0[1])) / L, (dpr * (p2[0] - p0[0])) / L, (dpr * (p2[1] - p0[1])) / L, dpr * p0[0], dpr * p0[1]);
          c.beginPath(); c.roundRect(0, 0, L, L, 1.5 * rem); c.fillStyle = CARD; c.fill(); c.clip();
          contenido(f);
          c.strokeStyle = BORDE; c.lineWidth = 2; c.beginPath(); c.roundRect(0, 0, L, L, 1.5 * rem); c.stroke();
          c.restore();
        });
    };

    // Onda y nombre
    const NP = 220;
    const onda = (k, ph) => {   // k: 0 = ruido, 1 = todos los puntos en la onda; devuelve [x, y, m] por punto
      const tiembla = calm ? 0 : 7;
      return Array.from({ length: NP }, (_, i) => {
        const u = i / (NP - 1), m = io((k - 0.08 - u * 0.25) / 0.45);
        const nx = W * (0.05 + 0.9 * rnd[(i * 7 + 3) % 512]) + Math.sin(ph * 6 + rnd[i] * 40) * tiembla * (1 - m);
        const ny = H * (0.17 + 0.62 * rnd[(i * 13 + 5) % 512]) + Math.cos(ph * 5.3 + rnd[i + 250] * 40) * tiembla * (1 - m);
        const tx = lerp(W * 0.08, W * 0.92, u), ty = H * 0.47 + H * 0.13 * Math.sin(u * Math.PI * 5 + ph) * Math.sin(u * Math.PI);
        return [lerp(nx, tx, m), lerp(ny, ty, m), m];
      });
    };
    const aristas = (o) => {   // aristas de las caras visibles y NP puntos repartidos sobre ellas
      const segs = [];
      Object.keys(CARAS).forEach((f) => {
        const q = [[0, 0], [L, 0], [L, L], [0, L]].map(([u, v]) => proy(P(f, u, v), o));
        if (visible(q[0], q[1], q[3])) for (let j = 0; j < 4; j++) segs.push([q[j], q[(j + 1) % 4]]);
      });
      const len = segs.map(([a, b]) => Math.hypot(b[0] - a[0], b[1] - a[1])), tot = len.reduce((s, x) => s + x, 0);
      const pts = Array.from({ length: NP }, (_, i) => {
        let d = ((i + 0.5) / NP) * tot, j = 0;
        while (j < len.length - 1 && d > len[j]) d -= len[j++];
        const [a, b] = segs[j], t = d / len[j];
        return [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
      });
      return { segs, pts };
    };
    const traza = (pts, a) => {   // la señal: línea por los puntos que ya están en la onda, de izquierda a derecha
      if (a <= 0) return;
      c.globalAlpha = a; c.strokeStyle = AC; c.lineWidth = 1.8; c.lineJoin = "round"; c.beginPath();
      for (let i = 0; i < NP && pts[i][2] > 0.97; i++) i ? c.lineTo(pts[i][0], pts[i][1]) : c.moveTo(pts[i][0], pts[i][1]);
      c.stroke(); c.globalAlpha = 1;
    };
    const puntos = (pts, a) => {
      if (a <= 0) return;
      c.globalAlpha = a;
      for (const [x, y, m] of pts) { c.fillStyle = m === undefined || m > 0.4 ? FG : MU; c.beginPath(); c.arc(x, y, 2.4, 0, 6.283); c.fill(); }
      c.globalAlpha = 1;
    };
    const leyenda = (a1, a2) => {   // la medición es señal + ruido; el ruido se va a cero
      c.font = mono(Math.max(12, Math.min(15, W * 0.016))); c.textBaseline = "alphabetic"; c.textAlign = "left"; c.fillStyle = MU;
      c.globalAlpha = a1; c.fillText("x(t) = s(t) + n(t)", W * 0.08, H * 0.24);
      c.globalAlpha = a2; c.fillText("n(t) → 0", W * 0.08, H * 0.24);
      c.globalAlpha = 1;
    };
    const titulo = (k) => {   // regla y etiquetas bajo el nombre (el nombre es un clon del <h1>, ver startFly)
      if (!flyRect) return;
      const x0 = flyRect.x, rw = flyRect.w, ry = flyRect.y + flyRect.h + Math.max(12, H * 0.025);
      c.fillStyle = LN; c.fillRect(x0, ry, rw * eo((k - 0.2) * 2.5), 1);
      const a = eo((k - 0.4) * 3), fsm = Math.max(11, Math.min(14, W * 0.016));
      c.globalAlpha = a; c.font = mono(fsm); c.textBaseline = "top";
      c.fillStyle = FG; c.textAlign = "left"; c.fillText("DATA ENGINEER · MLOPS · PHYSICS", x0, ry + 14);
      if (rw >= 520) { c.fillStyle = MU; c.textAlign = "right"; c.fillText("TABASCO, MX · 2026", x0 + rw, ry + 14); }
      c.textAlign = "left"; c.fillStyle = AC; c.beginPath(); c.arc(x0 + 4, ry + 24 + fsm * 1.6, 4, 0, 6.283); c.fill();
      c.fillStyle = MU; c.fillText(T["intro.avail"], x0 + 16, ry + 18 + fsm * 1.6);
      c.globalAlpha = 1;
    };

    // 1 · Del ruido a la señal
    const senal = (k) => {
      const pts = onda(k, k * 7);
      traza(pts, 1);
      puntos(pts.filter((p) => p[2] <= 0.97), cl(k / 0.08));
      leyenda(cl(k / 0.1) * (1 - cl((k - 0.45) / 0.08)), cl((k - 0.52) / 0.08));
    };
    // 2 · La onda forma el cubo: los puntos vuelan a sus aristas, se dibujan las aristas, se llenan las caras
    const formar = (k) => {
      const w = onda(1, 7 + k * 10);
      traza(w, 1 - cl(k / 0.12));
      leyenda(0, 1 - cl(k / 0.12));
      if (cuboEl && escena) {
        const o = pose(), { segs, pts } = aristas(o), caras = io((k - 0.5) / 0.3), arista = cl((k - 0.4) / 0.12) * (1 - caras);
        if (arista > 0) {
          c.globalAlpha = arista; c.strokeStyle = FG; c.lineWidth = 1.2; c.beginPath();
          for (const [a, b] of segs) { c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); }
          c.stroke(); c.globalAlpha = 1;
        }
        if (caras > 0) cubo(o, caras);
        puntos(w.map(([x, y], i) => { const f = io((k - (i / NP) * 0.15) / 0.4); return [lerp(x, pts[i][0], f), lerp(y, pts[i][1], f)]; }), 1 - io((k - 0.6) / 0.25));
      } else puntos(w, 1 - cl(k / 0.3));
      titulo(k);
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
      const s = Math.min((W * FLY.sw) / w, (H * FLY.sh) / h);
      const tx = W * FLY.cx - (w * s) / 2 - e.left, ty = H * FLY.cy - (h * s) / 2 - e.top;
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

    const scenes = [senal, formar];
    const done = () => {
      document.documentElement.classList.remove("intro"); intro.remove(); removeEventListener("resize", size);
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
      const ms = now - t0, n = scenes.length;
      if (ms >= CUTS[n]) finish();
      if (!intro.isConnected) return;   // tras el reel se sigue dibujando su último cuadro durante el fundido: el cubo acompaña al real
      let s = 0;
      while (s < n - 1 && ms >= CUTS[s + 1]) s++;
      if (s === n - 1 && !fly && !ended) startFly();
      c.fillStyle = BG; c.fillRect(0, 0, W, H);
      scenes[s](Math.min(1, (ms - CUTS[s]) / (CUTS[s + 1] - CUTS[s])));
      hud(s + 1, ms);
      requestAnimationFrame(frame);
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
    // Celular: cada tarjeta es un resumen y «Ver más» abre el resto (Roberto, 2026-12-10, para que Proyectos quepa en
    // la pantalla). El botón va en una fila con el enlace; fuera del carrusel a ≤600px la fila es display: contents y el
    // botón no se ve. Se crea antes de las copias para que también lo lleven.
    const L = translations[ls.get("lang") || "es"] || translations.es;
    cards.forEach((c) => {
      const a = c.querySelector(".project-link");
      if (!a) return;   // tarjeta sin enlace: sin «Ver más», pero no rompe el carrusel
      a.insertAdjacentHTML("beforebegin", `<div class="proj-actions"><button type="button" class="proj-more" aria-expanded="false">` +
        `<span data-i18n="proj.more">${L["proj.more"]}</span><span data-i18n="proj.less">${L["proj.less"]}</span></button></div>`);
      a.previousElementSibling.append(a);
    });
    const ghost = (c) => {
      const g = c.cloneNode(true);
      g.classList.add("is-ghost");
      g.setAttribute("aria-hidden", "true");
      g.querySelectorAll("[id]").forEach((el) => el.removeAttribute("id"));   // la copia no duplica los ids de los títulos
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
    // Al cambiar de proyecto se cierra la tarjeta abierta: si no, todas quedarían del alto de ella
    const fold = (c) => { c.classList.remove("is-open"); c.querySelector(".proj-more").setAttribute("aria-expanded", "false"); };
    const settle = () => {
      if (gliding) return;
      const i = current();
      if (i === 0 || i === all.length - 1) go(real(i) + 1, "instant");
      all.forEach((c, k) => { if (k !== i) fold(c); });
    };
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
    // «Ver más»: en una lateral el clic de arriba solo la centra. Al cerrar, el botón vuelve a quedar en pantalla.
    track.addEventListener("click", (e) => {
      const b = e.target.closest(".proj-more");
      if (!b || e.defaultPrevented) return;
      const open = b.closest(".project-card").classList.toggle("is-open");
      b.setAttribute("aria-expanded", String(open));
      if (!open) b.scrollIntoView({ block: "nearest" });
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
      ls.set("projView", b.dataset.view);
      track.animate(calm ? { opacity: [0, 1] } : { opacity: [0, 1], translate: ["0 10px", "0 0"] },
        { duration: 280, easing: "cubic-bezier(0.23, 1, 0.32, 1)" });
    }));
    setView(ls.get("projView") === "grid");
  }

});
