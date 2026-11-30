'use strict';
/* EDICIÓN RÁPIDA. Añade tus fotos y conserva '' donde aún no haya archivo.
   Las fotos de la rueda están en WHEEL_PHOTOS. Las interiores están en PROJECTS.
   Para añadir resultados a SP/TM: workInProgress:false y documents:[...].
   No incluyas la tesis o el paper de referencia como si fueran resultados propios. */
const CONFIG = {
  background:'',
  portrait:'assets/images/sofia.jpeg',
  cvPdf:'assets/pdfs/CV_Sofia_Carolina.pdf',
  email:'carolinasofia.1220@gmail.com',
  linkedin:'https://www.linkedin.com/in/sof%C3%ADa-carolina-quintanilla-galindo-07b5112b5/',
  instagram:'https://www.instagram.com/motoresdeideas.fsae/',
  github:''
};
const pair = (es,en) => ({es,en});
const PROJECTS = [
  {
    "id": "silicon-photonics",
    "short": {
      "es": "Fotónica",
      "en": "Photonics"
    },
    "title": {
      "es": "Silicon Photonics",
      "en": "Silicon Photonics"
    },
    "family": {
      "es": "Análisis de fallas y automatización de mediciones OBIRCH · imec",
      "en": "Failure analysis and OBIRCH measurement automation · imec"
    },
    "color": "#85d8ba",
    "background": "#c7d5d0",
    "font": "Beautiful Maples",
    "motif": "waves",
    "icon": "chip",
    "tags": {
      "es": [
        "imec",
        "OBIRCH",
        "Fotónica",
        "Python",
        "Automatización"
      ],
      "en": [
        "imec",
        "OBIRCH",
        "Photonics",
        "Python",
        "Automation"
      ]
    },
    "lead": {
      "es": "Automatización e interfaz gráfica para investigar la respuesta local de dispositivos fotónicos de silicio y germanio y apoyar su análisis de fallas.",
      "en": "Automation and a graphical interface for investigating the local response of silicon–germanium photonic devices and supporting failure analysis."
    },
    "description": {
      "es": "A medida que los dispositivos semiconductores se vuelven más pequeños y complejos, defectos diminutos pueden comprometer su funcionamiento y fiabilidad. Una medición eléctrica permite detectar un comportamiento anómalo, pero localizar su origen requiere relacionarlo con una región física del dispositivo. En mi estancia en Reliability & Failure Analysis de imec, trabajo con OBIRCH: una técnica de análisis óptico que registra la respuesta eléctrica durante un barrido láser y permite construir mapas para investigar variaciones locales en estructuras fotónicas.",
      "en": "As semiconductor devices become smaller and more complex, tiny defects can compromise their operation and reliability. An electrical measurement can reveal abnormal behavior, but locating its origin requires connecting it to a physical region of the device. During my internship in imec’s Reliability & Failure Analysis area, I work with OBIRCH, an optical analysis technique that records the electrical response during a laser scan to build maps for investigating local variations in photonic structures."
    },
    "processHeading": {
      "es": "Mi contribución: automatización e interfaz de adquisición",
      "en": "My contribution: automation and acquisition interface"
    },
    "process": {
      "es": "Partiendo del trabajo experimental y las rutinas desarrolladas en una tesis de maestría, he ampliado la automatización en Python y desarrollado una interfaz gráfica que integra la configuración de pruebas, la adquisición, la previsualización y la organización de datos. Evalúo condiciones de medición, comparo barridos y analizo su repetibilidad en estructuras fotodetectoras GSLPIN. El objetivo es obtener mapas reproducibles que ayuden a distinguir respuestas locales y orientar el análisis de fallas; la interpretación de posibles defectos continúa en desarrollo.",
      "en": "Building on the experimental work and routines developed in a master’s thesis, I have extended the Python automation and developed a graphical interface integrating test configuration, acquisition, preview and data organization. I assess measurement conditions, compare scans and analyze repeatability on GSLPIN photodetector structures. The goal is to obtain reproducible maps that help distinguish local responses and guide failure analysis; the interpretation of potential defects remains in progress."
    },
    "caption": {
      "es": "Collage de fotografías de espacios y exhibiciones de imec.",
      "en": "A photo collage of imec spaces and exhibits."
    },
    "image": "assets/images/proyectos/silicon-photonics.webp",
    "image2": "",
    "image3": "",
    "pdf": "",
    "workInProgress": true,
    "wheelTitle": {
      "es": "Silicon Photonics",
      "en": "Silicon Photonics"
    },
    "accentInk": "#306f59"
  },
  {
    "id": "thermomigration",
    "short": {
      "es": "Termomigración",
      "en": "Thermomigration"
    },
    "title": {
      "es": "Termomigración en interconexiones de cobre",
      "en": "Thermomigration in copper interconnects"
    },
    "family": {
      "es": "Caracterización experimental mediante OBIRCH · imec",
      "en": "Experimental characterization using OBIRCH · imec"
    },
    "color": "#85d8ba",
    "background": "#c7d5d0",
    "font": "Beautiful Maples",
    "motif": "lines",
    "icon": "interconnect",
    "tags": {
      "es": [
        "imec",
        "Cobre",
        "BEOL",
        "OBIRCH",
        "Reliability"
      ],
      "en": [
        "imec",
        "Copper",
        "BEOL",
        "OBIRCH",
        "Reliability"
      ]
    },
    "lead": {
      "es": "Adaptación de mediciones OBIRCH para explorar cambios locales en interconexiones de cobre y aportar herramientas a su estudio de fiabilidad.",
      "en": "Adapting OBIRCH measurements to explore local changes in copper interconnects and contribute tools for reliability studies."
    },
    "description": {
      "es": "Las interconexiones de cobre enlazan los componentes de un chip. Al reducir sus dimensiones, gestionar el calor y conservar su integridad se vuelve cada vez más importante. Un gradiente de temperatura puede impulsar el transporte de átomos —termomigración— y favorecer la formación de vacíos que alteran la conducción y pueden causar fallas. Las estructuras de prueba de este proyecto permiten estudiar este mecanismo de degradación. Mi trabajo explora cómo los mapas de respuesta local pueden complementar las mediciones eléctricas y ayudar a identificar regiones de interés para el análisis de fallas.",
      "en": "Copper interconnects link the components of a chip. As their dimensions shrink, managing heat and preserving their integrity become increasingly important. A temperature gradient can drive atomic transport—thermomigration—and promote void formation, altering conduction and potentially causing failure. The test structures in this project enable investigation of this degradation mechanism. My work explores how local-response maps can complement electrical measurements and help identify regions of interest for failure analysis."
    },
    "processHeading": {
      "es": "Mi contribución: adaptar, automatizar y comparar",
      "en": "My contribution: adapt, automate and compare"
    },
    "process": {
      "es": "He adaptado las rutinas automatizadas y la interfaz gráfica a la respuesta eléctrica de las muestras de cobre, con énfasis en mediciones bajo corriente constante. Comparo condiciones de barrido y verifico la reproducibilidad de la señal para construir una base de datos consistente. Esta metodología busca facilitar la comparación de estructuras y condiciones experimentales, y evaluar si el contraste local aporta información útil sobre su estado. La adquisición y validación de resultados siguen en curso.",
      "en": "I have adapted the automated routines and graphical interface to the electrical response of the copper samples, focusing on constant-current measurements. I compare scan conditions and check signal reproducibility to build a consistent dataset. This methodology aims to facilitate comparison across structures and experimental conditions, and assess whether local contrast provides useful information about their condition. Data acquisition and validation are ongoing."
    },
    "caption": {
      "es": "Collage de fotografías de espacios y exhibiciones de imec.",
      "en": "A photo collage of imec spaces and exhibits."
    },
    "image": "assets/images/proyectos/thermomigration.webp",
    "image2": "",
    "image3": "",
    "pdf": "",
    "workInProgress": true,
    "wheelTitle": {
      "es": "Termomigración",
      "en": "Thermomigration"
    },
    "accentInk": "#306f59"
  },
  {
    "id": "biomimetica",
    "short": {
      "es": "Biomimética",
      "en": "Biomimetics"
    },
    "title": {
      "es": "Diseño de cuchillas biomiméticas",
      "en": "Biomimetic cutting blade design"
    },
    "family": {
      "es": "Geometría inspirada en las aletas de la ballena jorobada · John Deere",
      "en": "Humpback-whale-inspired leading-edge geometry · John Deere"
    },
    "color": "#c134a3",
    "background": "#dec9d8",
    "font": "Beautiful Maples",
    "motif": "waves",
    "icon": "whale",
    "tags": {
      "es": [
        "John Deere",
        "Biomimética",
        "SolidWorks",
        "Simulación"
      ],
      "en": [
        "John Deere",
        "Biomimetics",
        "SolidWorks",
        "Simulation"
      ]
    },
    "lead": {
      "es": "Rediseño de una cuchilla rotativa mediante principios biomiméticos para explorar mejoras en el control del flujo y la evacuación de material.",
      "en": "Redesigning a rotary cutting blade using biomimetic principles to explore improvements in flow control and material evacuation."
    },
    "description": {
      "es": "En un proyecto realizado para John Deere, estudié los tubérculos del borde de ataque de las aletas de la ballena jorobada como inspiración para una geometría ondulada. Modelé la propuesta en SolidWorks, conservando las restricciones principales de dimensiones y espacio del diseño de referencia.",
      "en": "In a project carried out for John Deere, I studied the leading-edge tubercles of humpback whale flippers as inspiration for a wavy geometry. I modeled the proposal in SolidWorks while preserving the main dimensional and clearance constraints of the reference design."
    },
    "processHeading": {
      "es": "Del concepto biomimético a un diseño adquirido",
      "en": "From biomimetic concept to an acquired design"
    },
    "process": {
      "es": "Evalué la propuesta mediante simulaciones de trayectorias para comparar el transporte de partículas, la recirculación y las tendencias de presión con la geometría original. El diseño fue recibido favorablemente por John Deere, que decidió comprarlo. Esta página conserva una imagen general del proyecto; el informe técnico y los detalles del diseño no se comparten.",
      "en": "I evaluated the proposal through flow-trajectory simulations, comparing particle transport, recirculation and pressure trends against the original geometry. John Deere responded positively to the design and purchased it. This page retains a general project image; the technical report and detailed design are not shared."
    },
    "caption": {
      "es": "Inspiración biológica, modelo CAD y comparación cualitativa de trayectorias.",
      "en": "Biological inspiration, CAD model and qualitative trajectory comparison."
    },
    "image": "assets/images/proyectos/biomimetica.webp",
    "image2": "",
    "image3": "",
    "pdf": "",
    "wheelTitle": {
      "es": "Cuchillas biomiméticas",
      "en": "Biomimetic blades"
    },
    "noPdf": true,
    "accentInk": "#8e2779"
  },
  {
    "id": "optimizacion",
    "short": {
      "es": "Optimización",
      "en": "Optimization"
    },
    "title": {
      "es": "Análisis de datos y optimización del recocido de acero",
      "en": "Steel annealing data analysis and optimization"
    },
    "family": {
      "es": "Análisis estadístico e interfaz de exploración de procesos",
      "en": "Statistical analysis and process exploration interface"
    },
    "color": "#5e6daf",
    "background": "#c7d5d0",
    "font": "Betty",
    "motif": "dots",
    "icon": "chart",
    "tags": {
      "es": [
        "Análisis de datos",
        "PCA",
        "Propiedades mecánicas"
      ],
      "en": [
        "Data analysis",
        "PCA",
        "Mechanical properties"
      ]
    },
    "lead": {
      "es": "Análisis de miles de corridas industriales para estudiar la relación entre las condiciones de recocido y las propiedades mecánicas de bobinas de acero.",
      "en": "Analyzing thousands of industrial furnace runs to study the relationship between annealing conditions and the mechanical properties of steel coils."
    },
    "description": {
      "es": "El recocido combina temperatura y tiempo para modificar la microestructura y el comportamiento mecánico del acero. Construí un flujo de análisis que relaciona ciclos térmicos, tiempos de saturación, geometría de bobina y configuración del horno con resistencia, elongación y límite de fluencia.",
      "en": "Annealing combines temperature and time to modify steel microstructure and mechanical behavior. I built an analysis workflow linking thermal cycles, saturation times, coil geometry and furnace configuration with strength, elongation and yield point."
    },
    "processHeading": {
      "es": "Del análisis estadístico a la exploración interactiva",
      "en": "From statistical analysis to interactive exploration"
    },
    "process": {
      "es": "Mediante análisis estadístico y reducción de dimensionalidad con PCA, exploré cómo distintas condiciones del horno se asocian con diferencias de comportamiento, incluso para un mismo grado de acero. Integré los resultados en una interfaz interactiva para comparar configuraciones y explorar escenarios dentro de las restricciones físicas del proceso.",
      "en": "Using statistical analysis and dimensionality reduction with PCA, I explored how furnace conditions relate to differences in behavior, even within a single steel grade. I integrated the results into an interactive interface for comparing configurations and exploring scenarios within the process’s physical constraints."
    },
    "caption": {
      "es": "Visualizaciones del análisis y de la interfaz para explorar condiciones de recocido.",
      "en": "Analysis visualizations and the interface for exploring annealing conditions."
    },
    "image": "assets/images/proyectos/optimizacion.webp",
    "image2": "",
    "image3": "",
    "pdf": "",
    "noPdf": true,
    "wheelTitle": {
      "es": "Optimización",
      "en": "Optimization"
    },
    "accentInk": "#4e5b96"
  },
  {
    "id": "camara-vacio",
    "short": {
      "es": "Cámara de vacío",
      "en": "Vacuum chamber"
    },
    "title": {
      "es": "Diseño de una cámara de vacío",
      "en": "Vacuum chamber design"
    },
    "family": {
      "es": "Propuesta de instrumentación para caracterización eléctrica de materiales",
      "en": "Instrumentation proposal for electrical materials characterization"
    },
    "color": "#8a6cad",
    "background": "#dec9d8",
    "font": "Betty",
    "motif": "orbits",
    "icon": "vacuum",
    "tags": {
      "es": [
        "Caracterización de materiales",
        "CAD",
        "Instrumentación",
        "Diseño"
      ],
      "en": [
        "Materials characterization",
        "CAD",
        "Instrumentation",
        "Design"
      ]
    },
    "lead": {
      "es": "Diseño de un sistema para estudiar el comportamiento eléctrico de materiales de carbono bajo condiciones de vacío controladas.",
      "en": "Designing a system for studying the electrical behavior of carbon materials under controlled vacuum conditions."
    },
    "description": {
      "es": "Desarrollé esta propuesta en el curso de Caracterización de Materiales para ampliar las posibilidades de estudio experimental de sensores basados en carbono. El diseño contempla generación de vacío, medición de presión, control térmico y pasamuros eléctricos.",
      "en": "I developed this proposal in the Materials Characterization course to expand experimental study options for carbon-based sensors. The design incorporates vacuum generation, pressure measurement, thermal control and electrical feedthroughs."
    },
    "processHeading": {
      "es": "Integración de componentes y diseño mecánico",
      "en": "Component integration and mechanical design"
    },
    "process": {
      "es": "La selección de componentes y el modelado CAD buscan integrar acceso a la muestra, conexiones eléctricas y operación del sistema dentro de una plataforma coherente. El proyecto es una propuesta de diseño para futuros estudios experimentales; conecta ciencia de materiales, instrumentación y diseño mecánico.",
      "en": "Component selection and CAD modeling aim to integrate sample access, electrical connections and system operation into a coherent platform. This is a design proposal for future experimental studies, connecting materials science, instrumentation and mechanical design."
    },
    "caption": {
      "es": "Diseño CAD de la cámara de vacío: conjunto y vistas del sistema.",
      "en": "Vacuum chamber CAD design: assembly and system views."
    },
    "image": "assets/images/proyectos/camara-vacio.webp",
    "image2": "",
    "image3": "",
    "pdf": "",
    "gallery": false,
    "noPdf": true,
    "wheelTitle": {
      "es": "Cámara de vacío",
      "en": "Vacuum chamber"
    },
    "accentInk": "#71528e"
  },
  {
    "id": "nanotubos",
    "short": {
      "es": "Nanotubos",
      "en": "Nanotubes"
    },
    "title": {
      "es": "Síntesis y caracterización de nanotubos de carbono",
      "en": "Carbon nanotube synthesis and characterization"
    },
    "family": {
      "es": "Electrospinning, pirólisis y deposición química de vapor",
      "en": "Electrospinning, pyrolysis and chemical vapor deposition"
    },
    "color": "#ed7a18",
    "background": "#f0d095",
    "font": "Girls",
    "motif": "lines",
    "icon": "nanotube",
    "tags": {
      "es": [
        "Materiales",
        "Electrospinning",
        "CVD",
        "Caracterización"
      ],
      "en": [
        "Materials",
        "Electrospinning",
        "CVD",
        "Characterization"
      ]
    },
    "lead": {
      "es": "Trabajo experimental sobre la fabricación de fibras de carbono como soporte para el crecimiento de nanotubos y la evaluación de sus propiedades.",
      "en": "Experimental work on fabricating carbon fibers as a support for nanotube growth and evaluating their properties."
    },
    "description": {
      "es": "Partimos de una solución de PAN en DMF con nanopartículas de hierro como catalizador. Mediante electrospinning obtuvimos una membrana fibrosa, seguida de pirólisis y CVD en atmósfera de nitrógeno, con alcanfor como precursor de carbono. El informe documenta la preparación, el montaje y los ajustes realizados durante el proceso.",
      "en": "We started with PAN dissolved in DMF and iron nanoparticles as a catalyst. Electrospinning produced a fibrous mat, followed by pyrolysis and CVD in nitrogen, using camphor as the carbon precursor. The report documents preparation, the setup and adjustments made during the process."
    },
    "processHeading": {
      "es": "De las condiciones de síntesis a la evaluación del material",
      "en": "From synthesis conditions to material evaluation"
    },
    "process": {
      "es": "El trabajo permitió relacionar las condiciones de preparación con la uniformidad del material obtenido. La caracterización estructural es necesaria para confirmar la morfología y evaluar la composición del producto. Los documentos se organizan en dos partes: síntesis y caracterización.",
      "en": "The work connected preparation conditions with the uniformity of the resulting material. Structural characterization is needed to confirm morphology and assess product composition. The documents are organized into two parts: synthesis and characterization."
    },
    "caption": {
      "es": "Montaje, micrografías y análisis elemental del material obtenido.",
      "en": "Setup, micrographs and elemental analysis of the resulting material."
    },
    "image": "assets/images/proyectos/nanotubos.webp",
    "image2": "",
    "image3": "",
    "pdf": "",
    "documents": [
      {
        "id": "sintesis",
        "title": {
          "es": "Síntesis",
          "en": "Synthesis"
        },
        "pages": 12,
        "prefix": "assets/previews/sintesis/page"
      },
      {
        "id": "caracterizacion",
        "title": {
          "es": "Caracterización",
          "en": "Characterization"
        },
        "pages": 0,
        "prefix": ""
      }
    ],
    "noPhoto": false,
    "wheelTitle": {
      "es": "Nanotubos de carbono",
      "en": "Carbon nanotubes"
    },
    "accentInk": "#98490e"
  },
  {
    "id": "motores-de-ideas",
    "short": {
      "es": "Motores de Ideas",
      "en": "Motores de Ideas"
    },
    "title": {
      "es": "Motores de Ideas",
      "en": "Motores de Ideas"
    },
    "family": {
      "es": "Educación y divulgación científica con impacto social",
      "en": "Science education and outreach with social impact"
    },
    "color": "#f8c12e",
    "background": "#fdf096",
    "font": "Buttons",
    "motif": "dots",
    "icon": "bulb",
    "tags": {
      "es": [
        "Educación",
        "Ciencia",
        "Impacto social",
        "Voluntariado"
      ],
      "en": [
        "Education",
        "Science",
        "Social impact",
        "Volunteering"
      ]
    },
    "lead": {
      "es": "Iniciativa que fundé y dirijo para acercar la física, las matemáticas y la ingeniería a estudiantes de secundaria en Campana–Altamira.",
      "en": "An initiative I founded and lead to bring physics, mathematics and engineering to middle-school students in Campana–Altamira."
    },
    "description": {
      "es": "Desde 2024 diseño y organizo sesiones que combinan explicaciones, ejemplos cotidianos y actividades prácticas. Buscamos que las ideas abstractas se vuelvan accesibles y que cada estudiante pueda desarrollar confianza, curiosidad y herramientas para resolver problemas.",
      "en": "Since 2024, I have designed and organized sessions combining explanations, everyday examples and hands-on activities. We aim to make abstract ideas accessible and help each student develop confidence, curiosity and problem-solving skills."
    },
    "processHeading": {
      "es": "Diseño del programa y coordinación de voluntarios",
      "en": "Program design and volunteer coordination"
    },
    "process": {
      "es": "He coordinado a más de 70 voluntarios y el programa ha llegado a alrededor de 200 estudiantes. Además del contenido académico, trabajo en la planeación de talleres y el acompañamiento del equipo para mantener una experiencia de aprendizaje cercana y constante.",
      "en": "I have coordinated more than 70 volunteers, and the program has reached around 200 students. Alongside academic content, I work on workshop planning and team support to sustain an approachable, consistent learning experience."
    },
    "caption": {
      "es": "Talleres, actividades prácticas y momentos de aprendizaje en comunidad.",
      "en": "Workshops, hands-on activities and moments of community learning."
    },
    "image": "assets/images/proyectos/motores-1.webp",
    "image2": "assets/images/proyectos/motores-2.webp",
    "image3": "assets/images/proyectos/motores-3.webp",
    "pdf": "",
    "noPdf": true,
    "wheelTitle": {
      "es": "Motores de Ideas",
      "en": "Motores de Ideas"
    },
    "accentInk": "#735508"
  }
];
const CAREER = [
  {
    "id": "carrier",
    "title": {
      "es": "Prototipo de luminancia · Carrier",
      "en": "Luminance prototype · Carrier"
    },
    "color": "#85d8ba",
    "motif": "waves",
    "icon": "display",
    "image": "assets/images/proyectos/ifi-carrier.webp",
    "text": {
      "es": "Desarrollé el hardware de un prototipo para medir luminancia en pantallas digitales: diseño de PCB, ensamble de componentes y diseño de una carcasa ergonómica para su uso.",
      "en": "I developed the hardware of a prototype for measuring digital-display luminance: PCB design, component assembly and an ergonomic enclosure."
    }
  },
  {
    "id": "telescopio",
    "title": {
      "es": "Telescopio newtoniano",
      "en": "Newtonian telescope"
    },
    "color": "#93b8e0",
    "motif": "orbits",
    "icon": "telescope",
    "image": "assets/images/proyectos/ifi-telescopio.webp",
    "text": {
      "es": "Mi contribución se centró en el diseño CAD y la selección de materiales, con criterios de manufactura. El proyecto conectó la óptica con la construcción y el uso de un prototipo funcional.",
      "en": "My contribution focused on CAD design and material selection with manufacturing in mind. The project connected optics with building and using a functional prototype."
    }
  },
  {
    "id": "mrl",
    "title": "Monterrey Rocket Lab",
    "color": "#8a6cad",
    "motif": "orbits",
    "icon": "rocket",
    "image": "assets/images/proyectos/ifi-mrl.webp",
    "text": {
      "es": "Formé parte del área de propulsión y posteriormente la lideré. Coordiné decisiones y tareas de manufactura, desde diseño CAD hasta fabricación de piezas de acero y aluminio mediante torno y CNC.",
      "en": "I joined the propulsion area and later led it. I coordinated manufacturing decisions and tasks, from CAD design to producing steel and aluminum components using lathe and CNC machining."
    }
  },
  {
    "id": "fsae",
    "title": "FSAE",
    "color": "#f6957c",
    "motif": "lines",
    "icon": "car",
    "image": "assets/images/proyectos/ifi-fsae.webp",
    "text": {
      "es": "Participé en el área de tren motriz del equipo de monoplaza del Tec de Monterrey, colaborando en piezas del sistema de frenos y en procesos de manufactura y soldadura.",
      "en": "I participated in the powertrain area of Tec de Monterrey’s formula-style race car team, contributing to brake-system components and manufacturing and welding processes."
    }
  }
];
const EXTRA = [
  {
    "id": "carrera",
    "title": {
      "es": "Ingeniería Física",
      "en": "Engineering Physics"
    },
    "short": {
      "es": "IFI",
      "en": "IFI"
    },
    "color": "#7877b5",
    "motif": "dots",
    "icon": "rocket",
    "background": "#dec9d8",
    "accentInk": "#5f5e91"
  },
  {
    "id": "cv",
    "title": {
      "es": "Currículum",
      "en": "Curriculum vitae"
    },
    "short": {
      "es": "CV",
      "en": "CV"
    },
    "color": "#b3b06e",
    "motif": "lines",
    "icon": "document",
    "background": "#f0d095",
    "accentInk": "#656135"
  },
  {
    "id": "contacto",
    "title": {
      "es": "Contacto",
      "en": "Contact"
    },
    "short": {
      "es": "Contacto",
      "en": "Contact"
    },
    "color": "#f6957c",
    "motif": "waves",
    "icon": "envelope",
    "background": "#dec9d8",
    "accentInk": "#934d3b"
  }
];
const NAV_ITEMS = [...PROJECTS,...EXTRA];
// La foto permanece vinculada a su proyecto, aunque cambie el orden de la rueda.
const WHEEL_PHOTOS = Object.fromEntries(NAV_ITEMS.map((item,i)=>[item.id, `assets/images/rueda/${i+1}.webp`]));
const WHEEL_ORDER = ['silicon-photonics','biomimetica','thermomigration','motores-de-ideas','cv','camara-vacio','nanotubos','optimizacion','carrera','contacto'];
const ITEMS = WHEEL_ORDER.map(id=>NAV_ITEMS.find(item=>item.id===id));
const WHEEL_LABELS = {
  'silicon-photonics':pair('SP','SP'), 'thermomigration':pair('TM','TM'),
  'cv':pair('CV','CV'), 'carrera':pair('IFI','IFI'), 'nanotubos':pair('CNT','CNT'),
  'biomimetica':pair('Biomimética','Biomimetics'),
  'motores-de-ideas':pair('Motores de Ideas','Motores de Ideas'),
  'camara-vacio':pair('Vacío','Vacuum'), 'optimizacion':pair('Optimización','Optimization'),
  'contacto':pair('Contacto','Contact')
};
const TAB_LABELS = {
  'silicon-photonics':pair('SP','SP'),
  'thermomigration':pair('TM','TM'),
  'biomimetica':pair('Biomim.','Biomim.'),
  'camara-vacio':pair('Vacío','Vacuum'),
  'nanotubos':pair('CNT','CNT'),
  'motores-de-ideas':pair('Motores','Motores')
};
const COPY = {
  header:pair('Portafolio personal','Personal portfolio'),
  formalPrompt:pair('¿Quieres algo más serio?','Looking for something more formal?'),
  formalLabel:pair('modo académico','academic mode'),
  outside:pair('hecho para compartir','made to share'),
  home:pair('Inicio','Home'), projects:pair('Proyectos','Projects'),
  hello:pair('Física · análisis · diseño · investigación','Physics · analysis · design · research'),
  intro:pair('¡Hola! Soy Sofía y estoy en mi último año de Ingeniería Física en el Tecnológico de Monterrey. Actualmente realizo una estancia de investigación en imec, Bélgica, en el área de Reliability & Failure Analysis, donde trabajo con semiconductores y métodos ópticos para estudiar la respuesta de dispositivos.','Hi! I’m Sofía, a final-year Engineering Physics student at Tecnológico de Monterrey. I’m currently a research intern in imec’s Reliability & Failure Analysis area in Belgium, working with semiconductors and optical methods to investigate device response.'),
  introExtra:pair('Durante mi carrera me he enfocado en construir un perfil de física experimental. Tengo experiencia en diseño, simulación, modelación computacional y trabajo de laboratorio; me interesa conectar una base teórica sólida con sistemas que podamos construir, medir y poner a prueba.','Throughout my degree, I have focused on building an experimental physics profile. My experience spans design, simulation, computational modeling and laboratory work; I’m interested in connecting a strong theoretical foundation with systems we can build, measure and test.'),
  introInterests:pair('Me interesan la ciencia de materiales, los semiconductores y el diseño mecánico. También me encanta la biomimética, especialmente cuando observar a los animales se convierte en el punto de partida para una propuesta de ingeniería.','My interests include materials science, semiconductors and mechanical design. I also love biomimetics, especially when observing animals becomes the starting point for an engineering proposal.'),
  introNote:pair('Estos son algunos de mis proyectos favoritos.','These are some of my favorite projects.'),
  portrait:pair('aquí va una foto mía haciendo cosas','a photo of me making things goes here'),
  browse:pair('elige una historia','pick a story'),
  collection:pair('archivo personal / vol. 02','personal archive / vol. 02'),
  open:pair('Abrir proyecto','Open project'),
  reelHelp:pair('Gira con las flechas. Abre con el botón o doble clic en un recuadro.','Turn with the arrows. Open with the button or double-click a frame.'),
  previous:pair('Proyecto anterior','Previous project'), next:pair('Proyecto siguiente','Next project'),
  wheel:pair('Selector de proyectos. Usa las flechas izquierda y derecha.','Project selector. Use the left and right arrow keys.'),
  draft:pair('Texto provisional: iremos completando esta historia.','Draft text: we’ll keep filling in this story.'),
  photo:pair('espacio para una fotografía del proyecto','space for a project photograph'),
  caption:pair('Aquí irá una explicación breve de la imagen, el montaje o el resultado.','A brief explanation of the image, setup or result will go here.'),
  process:pair('Método y contribución','Method and contribution'),
  pdfTitle:pair('Documentación del proyecto','Project documentation'),
  pdfPending:pair('El PDF del proyecto aparecerá aquí cuando lo agreguemos.','The project PDF will appear here once we add it.'),
  pdfOpen:pair('Abrir PDF ↗','Open PDF ↗'), pdfShow:pair('Ver documento aquí','View document here'), pdfHide:pair('Ocultar documento','Hide document'),
  paperTitle:pair('Publicaciones','Publications'),
  paperPending:pair('Este espacio queda reservado para una futura publicación, cuando esté disponible para compartir.','This space is reserved for a future publication, when it is available to share.'),
  careerLead:pair('La Ingeniería Física combina una base sólida en física y matemáticas con herramientas de diseño, modelación computacional y experimentación. Durante mi carrera he trabajado con métodos estocásticos y deterministas, manufactura y prototipado. Estas experiencias complementan mi interés por materiales, semiconductores y diseño mecánico.','Engineering Physics combines a strong foundation in physics and mathematics with design, computational modeling and experimentation. During my degree, I have worked with stochastic and deterministic methods, manufacturing and prototyping. These experiences complement my interests in materials, semiconductors and mechanical design.'),
  print:pair('Imprimir ticket','Print ticket'), closeTicket:pair('Guardar ticket','Put ticket away'),
  ticket:pair('ARCHIVO DE EXPERIENCIAS','EXPERIENCE ARCHIVE'),
  cvLead:pair('Estudiante de último año de Ingeniería Física, con experiencia en investigación experimental, análisis de datos y desarrollo de herramientas para automatizar mediciones.','Final-year Engineering Physics student with experience in experimental research, data analysis and developing tools to automate measurements.'),
  education:pair('Formación','Education'), degree:pair('Ingeniería Física','Engineering Physics'), graduation:pair('Graduación prevista: junio de 2027.','Expected graduation: June 2027.'),
  experience:pair('Experiencia','Experience'), role:pair('Estancia de investigación · imec','Research internship · imec'),
  experienceText:pair('Caracterización de dispositivos y desarrollo de un flujo de adquisición automatizado en Python, con interfaz gráfica para ejecutar pruebas, analizar datos y visualizar resultados.','Device characterization and development of an automated Python acquisition workflow, with a graphical interface to run tests, analyze data and visualize results.'),
  interests:pair('Intereses','Interests'), interestsText:pair('Materiales, semiconductores, instrumentación y la conexión entre modelos y experimentos.','Materials, semiconductors, instrumentation and the connection between models and experiments.'),
  cvDownload:pair('CV en PDF','PDF résumé'),
  contactLead:pair('¿Tienes una pregunta, una idea o un proyecto que te gustaría compartir?','Have a question, an idea or a project you’d like to share?'),
  contactNote:pair('Las buenas conversaciones también pueden ser el inicio de un experimento.','Good conversations can be the start of an experiment, too.'),
  contactPending:pair('Aquí agregaremos mi correo y los enlaces a mis perfiles.','We’ll add my email and profile links here.'),
  email:pair('Escríbeme ↗','Email me ↗'), back:pair('Volver al archivo','Back to the archive')
};
const $ = (s, root=document) => root.querySelector(s);
const main = $('#main');
const storage = { get(key) { try { return localStorage.getItem(key); } catch { return null; } }, set(key,value) { try { localStorage.setItem(key,value); } catch {} } };
let lang = storage.get('sofia-language') === 'en' ? 'en' : 'es';
let selected = 0;
let turns = 0;
let route = '';
const ticketsOpen = new Set();
const t = value => typeof value === 'string' ? value : (value?.[lang] ?? '');
const c = key => t(COPY[key]);
const esc = value => String(value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));

/* Los patrones son SVG generados mediante funciones: se mantienen nítidos. */
function pattern(kind, color='#667436', background='none') {
  let shapes = '';
  if (kind === 'waves') {
    for (let row=-1;row<12;row++) {
      const points=Array.from({length:55},(_,i)=>`${i*6},${row*29+13*Math.sin(i*.24)}`).join(' ');
      shapes+=`<polyline points="${points}" fill="none" stroke="${color}" stroke-width="1.3"/>`;
    }
  } else if (kind === 'orbits') {
    for(let x=40;x<360;x+=110) for(let y=40;y<360;y+=110)
      for(let r=9;r<50;r+=10) shapes+=`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${color}" stroke-width="1"/>`;
  } else if(kind === 'lines') {
    for(let x=-300;x<600;x+=19) shapes+=`<path d="M ${x} 0 Q ${x+130} 150 ${x+50} 320" fill="none" stroke="${color}" stroke-width="1.5"/>`;
  } else {
    const goldenAngle=Math.PI*(3-Math.sqrt(5));
    for(let i=0;i<210;i++) { const r=11*Math.sqrt(i),a=i*goldenAngle;shapes+=`<circle cx="${160+r*Math.cos(a)}" cy="${160+r*Math.sin(a)}" r="2.5" fill="${color}"/>`; }
  }
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320"><rect width="320" height="320" fill="${background}"/><g opacity=".32">${shapes}</g></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}
function art(item, src='', label='') {
  return `<div class="media-art" data-motif="${esc(item.motif || 'dots')}" data-color="${esc(item.color || '#c6c954')}">
    <span class="art-symbol" aria-hidden="true">${icon(item.icon || 'spark')}</span>
    ${label ? `<span class="placeholder-label">${esc(label)}</span>` : ''}
    ${src ? `<img src="${esc(src)}" alt="${esc(t(item.title) || label)}" loading="lazy">` : ''}
  </div>`;
}
function applyArt() {
  document.querySelectorAll('.media-art').forEach(el=>{
    el.style.setProperty('--pattern',pattern(el.dataset.motif,'#45151b'));
    el.style.setProperty('--art-bg',el.dataset.color);
    const img=$('img',el);
    if(img) {
      const loaded=()=>{ el.querySelectorAll('.art-symbol,.placeholder-label').forEach(n=>n.hidden=true); };
      img.addEventListener('load',loaded,{once:true});
      img.addEventListener('error',()=>img.remove(),{once:true});
      if(img.complete && img.naturalWidth) loaded();
    }
  });
  const page=$('.project-page');
  if(page) page.style.setProperty('--page-pattern',pattern(page.dataset.motif,'#667436'));
}
/* Iconos vectoriales propios: se pueden recolorear y escalar sin perder nitidez. */
function icon(name) {
  const paths={
    chip:'<rect x="15" y="15" width="34" height="34" rx="5"/><rect x="23" y="23" width="18" height="18" rx="2"/><path d="M22 7v8m10-8v8m10-8v8M22 49v8m10-8v8m10-8v8M7 22h8m-8 10h8m-8 10h8m34-20h8m-8 10h8m-8 10h8"/>',
    interconnect:'<path d="M7 19h18v26h14V19h18M7 45h10V19h30v26h10"/><circle cx="7" cy="19" r="3"/><circle cx="57" cy="45" r="3"/><path d="M28 54h8m-4-5v10M29 6l-2 6m10-6l2 6"/>',
    whale:'<path d="M9 35c5-12 19-16 31-5 6 5 12 2 16-3-1 13-13 22-30 20-10-1-16-6-17-12Z"/><path d="M10 36 3 27m7 9-8 6m29-7 5 11m-7-22 6-8m-6 8-6-4"/><circle cx="45" cy="35" r="1.5" fill="currentColor"/><path d="M44 17v-6m0 0-5-5m5 5 5-5"/>',
    chart:'<path d="M9 8v47h47M17 45V33h7v12m8 0V23h7v22m8 0V14h7v31M14 25l12-9 10 2 16-11"/>',
    vacuum:'<rect x="16" y="14" width="32" height="39" rx="6"/><path d="M12 23h40M12 45h40M25 14V8h14v6M25 53v5m14-5v5M48 33h10"/><circle cx="32" cy="34" r="8"/><path d="M32 34 36 29"/>',
    nanotube:'<path d="m18 9 9 5 10-5 9 5v36l-9 5-10-5-9 5Z"/><path d="m18 9 9-5 10 5m-19 9 9 5 10-5 9 5m-28 4 9 5 10-5 9 5m-28 4 9 5 10-5 9 5m-28 4 9 5 10-5 9 5M27 14v9m0 9v9m10-23v9m0 9v9"/>',
    bulb:'<path d="M22 42c0-7-8-10-8-21a18 18 0 0 1 36 0c0 11-8 14-8 21ZM22 48h20m-18 6h16m-12 5h8M26 40V27l6 5 6-5v13M3 22h5m48 0h5M9 4l4 5m38-5-4 5"/>',
    rocket:'<path d="M24 39C17 24 31 9 44 5c4 14 1 32-14 36ZM23 25l-11 5-1 14 13-6m13-8 10 8-4 13-9-10M21 45l-8 12 12-7"/><circle cx="34" cy="21" r="5"/>',
    document:'<path d="M16 6h23l11 11v41H16ZM39 6v13h11M23 29h20M23 37h20M23 45h13"/>',
    envelope:'<rect x="7" y="14" width="50" height="36" rx="5"/><path d="m8 18 24 19 24-19M8 47l15-15m33 15L41 32"/>',
    display:'<rect x="7" y="11" width="39" height="30" rx="3"/><path d="M20 41v9m-8 3h28m12-29 8-4m-8 12 8 3M14 19h25"/>',
    telescope:'<path d="m11 23 34-14 7 15-34 15ZM8 21l8 19M43 7l10 19M30 34v8m0 0-13 16m13-16 13 16m-13-16v16"/>',
    car:'<path d="m8 38 7-17h32l9 17v13h-8v-8H16v8H8ZM15 34h32M20 22l3-9h17l4 9M8 40h48"/><circle cx="18" cy="39" r="3"/><circle cx="46" cy="39" r="3"/>',
    spark:'<path d="m32 5 6 20 21 7-21 7-6 20-7-20-20-7 20-7Z"/>'
  };
  return `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${paths[name]||paths.spark}</svg>`;
}
function navigation() {
  const links=[{id:'inicio',short:COPY.home,color:'#c8c6bd'},...NAV_ITEMS];
  $('#navigation').innerHTML=links.map(item=>`<a class="folder-tab" href="#${item.id}" style="--tab:${item.color};--tab-ink:${['#c134a3','#5e6daf','#8a6cad','#7877b5'].includes(item.color)?'#fffbee':'#29272d'}" ${route===item.id?'aria-current="page"':''} aria-label="${esc(t(item.title||item.short))}" data-tooltip="${esc(t(item.title||item.short))}">${esc(t(TAB_LABELS[item.id]||item.short))}</a>`).join('');
}
function home() {
  return `<section class="home page-enter" aria-labelledby="home-title">
    <div class="intro"><div class="eyebrow">${c('hello')}</div>
      <div class="intro-scroll" tabindex="0" role="region" aria-label="${lang==='es'?'Sobre mí: desplázate para leer más y ver la foto':'About me: scroll to read more and see the photo'}">
        <div class="intro-paper"><h1 id="home-title">Sofía<span class="name-surname">Quintanilla</span></h1><p class="intro-description">${c('intro')}</p><p class="intro-description">${c('introExtra')}</p><p class="intro-description">${c('introInterests')}</p><p class="intro-note">${c('introNote')}</p></div>
        <figure class="portrait">${art({motif:'dots',color:'#c6c9a0',icon:'spark',title:'Sofía Quintanilla'},CONFIG.portrait)}<figcaption>imec, Leuven</figcaption></figure>
      </div><span class="intro-scroll-hint">${lang==='es'?'Desliza para conocerme un poco más':'Scroll to get to know me a little better'}</span>
    </div>
    <section class="reel-area" aria-label="${c('projects')}">
      <div class="reel-toolbar"><p>${lang==='es'?'Toca la rueda para girar y ver más proyectos':'Tap the reel to turn and discover more projects'}</p><div class="reel-toolbar-controls"><button class="round-button" data-step="-1" aria-label="${c('previous')}">←</button><a class="open-project" href="#${ITEMS[selected].id}">${c('open')}</a><button class="round-button" data-step="1" aria-label="${c('next')}">→</button></div><span class="selected-title sr-only" aria-live="polite" aria-atomic="true">${esc(t(ITEMS[selected].title))}</span></div>
      <div class="reel-window"><div class="reel-stage" role="group" tabindex="0" aria-label="${c('wheel')}" style="--turn:${turns}deg">
        <div class="reel-disc" data-turn-reel>
          ${ITEMS.map((item,i)=>`<span class="film-perforation" style="--angle:${i*360/ITEMS.length+18}deg" aria-hidden="true"></span><button class="reel-slot" data-select="${i}" style="--angle:${i*360/ITEMS.length}deg;--slot-color:${item.color}" aria-label="${esc(t(item.title))}" aria-pressed="${i===selected}" tabindex="${document.body.classList.contains('formal')||i===selected?0:-1}" data-tooltip="${esc(t(item.title))}"><span class="film-photo"><img src="${WHEEL_PHOTOS[item.id]}" alt="" draggable="false"><span class="film-gloss" aria-hidden="true"></span></span><span class="slot-id" aria-hidden="true"><span class="slot-wheel-name">${esc(t(WHEEL_LABELS[item.id]||item.short))}</span><span class="slot-full-name">${esc(t(item.title))}</span></span></button>`).join('')}
          <div class="reel-core" aria-hidden="true"><svg class="reel-brand-arc" viewBox="0 0 240 160"><defs><path id="reel-brand-path" d="M 22 122 A 98 98 0 0 1 218 122"/></defs><text><textPath href="#reel-brand-path" startOffset="50%" text-anchor="middle">${lang==='es'?'Portafolio personal':'Personal portfolio'}</textPath></text></svg><i class="reel-center-hole"></i></div>
        </div><span class="reel-pointer" aria-hidden="true">↓</span>
      </div></div>
    </section>
  </section>`;
}
function breadcrumb(label) {return `<div class="breadcrumb"><a href="#inicio">${c('home')}</a><span>/ ${esc(label)}</span></div>`;}
const BUTTERFLIES = {
  morpho:{name:'Morpho portis thamyris',src:'assets/images/mariposas/morpho.png'},
  agrias:{name:'Agrias narcissus',src:'assets/images/mariposas/agrias.png'},
  prepona:{name:'Prepona laertes',sheet:2,box:'115 100 435 390'},
  colotis:{name:'Colotis pleione',sheet:2,box:'675 130 315 235'}
};
const PROJECT_STICKERS = {
  'silicon-photonics':['morpho','prepona'], 'thermomigration':['prepona','colotis'],
  'biomimetica':['agrias','morpho'], 'optimizacion':['colotis','agrias'],
  'camara-vacio':['morpho','colotis'], 'nanotubos':['prepona','agrias'],
  'motores-de-ideas':['agrias','colotis'], 'carrera':['morpho','prepona']
};
function butterflyStickers(id) {
  const picks=PROJECT_STICKERS[id]||[];
  if(!picks.length)return '';
  return `<aside class="butterfly-rail" aria-label="${lang==='es'?'Fotografías del museo':'Museum photographs'}">${picks.map((key,i)=>{
    const b=BUTTERFLIES[key],credit=lang==='es'?'(Fotografía propia tomada en el NHM de Viena)':'(My photograph, taken at the NHM in Vienna)';
    return `<button type="button" class="butterfly-sticker butterfly-${i}" data-butterfly data-tooltip="${esc(b.name+' · '+credit)}" aria-label="${esc(b.name+' · '+credit)}">${b.src?`<img src="${b.src}" alt="" draggable="false">`:`<svg viewBox="${b.box}" aria-hidden="true" focusable="false"><image href="assets/images/mariposas/atlas-${b.sheet}.png" width="1600" height="900"/></svg>`}<span class="butterfly-pin" aria-hidden="true"></span></button>`;
  }).join('')}</aside>`;
}

function sheet(content,{background='#dec9d8',font='Beautiful Maples',motif='dots',color='#8a6cad',accentInk='#71528e'}={}) {
  return `<article class="project-page page-enter" data-motif="${motif}" style="--project-bg:${background};--project-font:'${font}';--project-accent:${color};--accent-ink:${accentInk}">${butterflyStickers(route)}<div class="project-sheet">${content}</div></article>`;
}
function figure(item,src,caption=t(item.caption)||c('caption')) {return `<figure class="project-figure">${art(item,src)}${caption?`<figcaption>${esc(caption)}</figcaption>`:''}</figure>`;}
const viewerPages=new Map();
const galleryFrames=new Map();
const noteDraft={name:'',message:''};
function progressBlock() {
  return `<section class="work-progress" aria-label="${lang==='es'?'Publicación en preparación':'Publication in preparation'}"><div class="work-animation" aria-hidden="true"><svg viewBox="0 0 180 120" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path class="work-ground" d="M18 101h144"/><path class="work-rock" d="m61 98 10-30 28-7 23 17 7 20Z"/><path d="m71 68 15 14-6 16m19-37-1 18 24-1"/><g class="work-pickaxe"><path d="m97 57 35-38" stroke-width="7"/><path d="M112 16c17-2 31 6 37 20-13-7-22-10-37-20Z" fill="currentColor"/></g><g class="work-sparks"><path d="m51 57 3 8 8 3-8 3-3 8-3-8-8-3 8-3Zm91 11 2 6 6 2-6 2-2 6-2-6-6-2 6-2Z"/><path d="m102 43 4-9m-34 9-4-8"/></g></svg></div><div><h2>${lang==='es'?'Publicación en preparación':'Publication in preparation'}</h2><p>${lang==='es'?'Estoy trabajando en una publicación sobre esta investigación. Compartiré más información cuando esté disponible para su difusión.':'I’m working on a publication about this research. I’ll share more information when it is available for release.'}</p><span class="work-dots" aria-hidden="true"><i></i><i></i><i></i></span></div></section>`;
}
function documentPreview(doc) {
  const p=viewerPages.get(doc.id)||1,ready=doc.pages>0;
  return `<section class="document-preview" data-document="${doc.id}" data-prefix="${doc.prefix}" data-pages="${doc.pages}"><header><h2>${esc(t(doc.title))}</h2><span class="document-type">${lang==='es'?'Vista previa':'Preview'}</span></header>${ready?`<div class="document-image-wrap"><button type="button" class="document-expand" data-expand-document aria-label="${lang==='es'?'Ampliar documento':'Enlarge document'}"><img src="${doc.prefix}-${String(p).padStart(2,'0')}.png" alt="${esc(t(doc.title))}, ${lang==='es'?'página':'page'} ${p}" loading="lazy"></button></div><div class="document-controls"><button class="round-button" data-doc-step="-1" aria-label="${lang==='es'?'Página anterior':'Previous page'}" ${p===1?'disabled':''}>‹</button><span class="document-count" aria-live="polite">${p} / ${doc.pages}</span><button class="round-button" data-doc-step="1" aria-label="${lang==='es'?'Página siguiente':'Next page'}" ${p===doc.pages?'disabled':''}>›</button><button type="button" class="text-button" data-expand-document>${lang==='es'?'Ampliar':'Enlarge'}</button></div>`:`<div class="document-pending">${icon('document')}<p>${lang==='es'?'Documento de caracterización pendiente de incorporar.':'Characterization document to be added.'}</p></div>`}</section>`;
}
function gallery(item) {
  const frame=galleryFrames.get(item.id)||0;
  return `<figure class="project-figure photo-gallery" data-gallery="${item.id}"><div class="gallery-image">${art(item,frame?item.image2:item.image)}</div><div class="gallery-footer"><figcaption>${esc(t(item.caption))}</figcaption><button class="gallery-toggle" data-gallery-next aria-label="${lang==='es'?'Cambiar imagen':'Change image'}">${frame+1} / 2 · ${lang==='es'?'Cambiar vista':'Change view'}</button></div></figure>`;
}
function project(item) {
  let visuals='';
  if(item.gallery)visuals=gallery(item);
  else if(!item.noPhoto)visuals=figure(item,item.image);
  let end=item.workInProgress?progressBlock():item.documents?item.documents.map(documentPreview).join(''):'';
  if(item.id==='motores-de-ideas')end=figure(item,item.image2)+figure(item,item.image3);
  const i=PROJECTS.indexOf(item),next=PROJECTS[(i+1)%PROJECTS.length];
  return sheet(`${breadcrumb(t(item.short))}<div class="eyebrow">${esc(t(item.family))}</div><h1 class="project-title">${esc(t(item.title))}</h1><p class="lead">${esc(t(item.lead))}</p><div class="project-tags">${t(item.tags).map(tag=>`<span>${esc(tag)}</span>`).join('')}</div><p>${esc(t(item.description))}</p>${visuals}<section class="text-section"><h2>${esc(t(item.processHeading))}</h2><p>${esc(t(item.process))}</p></section>${end}<nav class="project-siblings" aria-label="${c('projects')}"><a href="#inicio">${c('back')}</a><a href="#${next.id}">${esc(t(next.short))}</a></nav>`,item);
}
function career() {
  return sheet(`${breadcrumb('IFI')}<div class="eyebrow">${lang==='es'?'Formación y proyectos de ingeniería':'Education and engineering projects'}</div><h1 class="project-title">${esc(t(EXTRA[0].title))}</h1><p class="lead">${c('careerLead')}</p><div class="career-grid">${CAREER.map(item=>`<section class="ticket-machine"><button class="career-button" data-ticket="${item.id}" aria-expanded="${ticketsOpen.has(item.id)}" aria-controls="ticket-${item.id}" style="--card-color:${item.color}">${art(item,item.image)}<h3>${esc(t(item.title))}</h3><small>${ticketsOpen.has(item.id)?c('closeTicket'):c('print')}</small></button><div class="print-slot" aria-hidden="true"></div><div class="ticket-output ${ticketsOpen.has(item.id)?'open':''}" id="ticket-${item.id}" ${ticketsOpen.has(item.id)?'':'inert aria-hidden="true"'}><div class="ticket-clip"><div class="ticket"><p>${esc(t(item.text))}</p><div class="ticket-barcode" aria-hidden="true"></div></div></div></div></section>`).join('')}</div>`,{...EXTRA[0],font:lang==='es'?'Georgia':'Tuna',motif:'dots'});
}
function cv() {
  const label=pair('Habilidades e idiomas','Skills and languages');
  return sheet(`${breadcrumb('CV')}<div class="eyebrow">${lang==='es'?'Formación, experiencia y habilidades':'Education, experience and skills'}</div><h1 class="project-title">${esc(t(EXTRA[1].title))}</h1><p class="lead">${c('cvLead')}</p>
    <section class="cv-section"><h2>${c('education')}</h2><div class="cv-row"><time>2023–2027</time><div><h3>${c('degree')}</h3><p>Tecnológico de Monterrey · ${c('graduation')}</p></div></div></section>
    <section class="cv-section"><h2>${c('experience')}</h2><div class="cv-row"><time>${lang==='es'?'Ago. 2026–actualidad':'Aug. 2026–present'}</time><div><h3>Research Intern · Reliability & Failure Analysis</h3><p>imec · Leuven, Belgium</p><p>${c('experienceText')}</p></div></div></section>
    <section class="cv-section"><h2>${lang==='es'?'Liderazgo y participación':'Leadership and involvement'}</h2><div class="cv-row"><time>${lang==='es'?'2024–actualidad':'2024–present'}</time><div><h3>Motores de Ideas</h3><p>${lang==='es'?'Fundadora y directora. Coordinación de más de 70 voluntarios y actividades para alrededor de 200 estudiantes.':'Founder and director. Coordination of 70+ volunteers and activities reaching around 200 students.'}</p></div></div><div class="cv-row"><time>2025–2026</time><div><h3>Monterrey Rocket Lab</h3><p>${lang==='es'?'Liderazgo del área de propulsión, planeación técnica y coordinación de manufactura.':'Propulsion team leadership, technical planning and manufacturing coordination.'}</p></div></div></section>
    <section class="cv-section"><h2>${esc(t(label))}</h2><p>Python · MATLAB · Julia · R · Excel · Tableau</p><p>SolidWorks · Fusion 360 · COMSOL · ANSYS</p><p>${lang==='es'?'Español nativo · Inglés C1 (TOEFL) · Francés A2':'Native Spanish · English C1 (TOEFL) · French A2'}</p></section>
    <section class="cv-section"><h2>${lang==='es'?'Reconocimientos':'Achievements'}</h2><p>${lang==='es'?'Primer lugar, Munters México Innovation Challenge (2024). Participación en HackMIT, Massachusetts Institute of Technology (2024).':'First place, Munters México Innovation Challenge (2024). HackMIT participant, Massachusetts Institute of Technology (2024).'}</p></section>
    <div class="cv-pdf-actions"><a class="pill-button" href="${esc(CONFIG.cvPdf)}" target="_blank" rel="noopener">${lang==='es'?'Abrir CV completo en PDF':'Open full PDF résumé'}</a></div>`,{...EXTRA[1],motif:'lines'});
}
function contact() {
  return sheet(`${breadcrumb(t(EXTRA[2].short))}<div class="eyebrow">${lang==='es'?'Conexiones y colaboraciones':'Connections and collaboration'}</div><h1 class="project-title">${esc(t(EXTRA[2].title))}</h1><p class="lead">${c('contactLead')}</p><div class="contact-links"><a href="${esc(CONFIG.linkedin)}" target="_blank" rel="noopener"><span class="social-icon">in</span><span>LinkedIn<small>Sofía Carolina Quintanilla Galindo</small></span></a><a href="mailto:${esc(CONFIG.email)}"><span class="social-icon">${icon('envelope')}</span><span>${lang==='es'?'Correo':'Email'}<small>${esc(CONFIG.email)}</small></span></a><a href="${esc(CONFIG.instagram)}" target="_blank" rel="noopener"><span class="social-icon">◎</span><span>Instagram<small>Motores de Ideas</small></span></a></div>
    <section class="contact-note"><h2>${lang==='es'?'Déjame una nota':'Leave a note'}</h2><form id="note-form"><label for="note-name">${lang==='es'?'Tu nombre (opcional)':'Your name (optional)'}</label><input id="note-name" name="name" maxlength="100" autocomplete="name" value="${esc(noteDraft.name)}"><label for="note-message">${lang==='es'?'Tu mensaje':'Your message'}</label><textarea id="note-message" name="message" rows="4" maxlength="3000" required>${esc(noteDraft.message)}</textarea><div class="note-actions"><button type="submit" class="pill-button">${lang==='es'?'Abrir mi correo':'Open my email app'}</button><a class="text-button" id="gmail-compose" href="${esc(composeGmail())}" target="_blank" rel="noopener">${lang==='es'?'Abrir en Gmail':'Open in Gmail'}</a></div><p class="note-explanation">${lang==='es'?'Se abrirá un borrador con tu nota. Tú eliges cuándo enviarlo desde tu correo.':'A draft will open with your note. You decide when to send it from your email.'}</p></form></section>`,{...EXTRA[2],font:'Betty',motif:'waves'});
}
function noteBody(){return `${noteDraft.name?`${lang==='es'?'Nombre':'Name'}: ${noteDraft.name}\n\n`:''}${noteDraft.message}`;}
function noteSubject(){return lang==='es'?'Nota desde tu portafolio':'A note from your portfolio';}
function composeMail(){return `mailto:${CONFIG.email}?subject=${encodeURIComponent(noteSubject())}&body=${encodeURIComponent(noteBody())}`;}
function composeGmail(){return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(CONFIG.email)}&su=${encodeURIComponent(noteSubject())}&body=${encodeURIComponent(noteBody())}`;}
function render(moveFocus=false) {
  hideTooltip();let requested;try{requested=decodeURIComponent(location.hash.slice(1));}catch{requested='inicio';}
  route=['inicio',...ITEMS.map(i=>i.id)].includes(requested)?requested:'inicio';
  document.body.classList.toggle('is-home',route==='inicio');
  document.documentElement.lang=lang;
  document.title=`${route==='inicio'?'Sofía Quintanilla':t(ITEMS.find(i=>i.id===route).title)} — ${lang==='es'?'Portafolio':'Portfolio'}`;
  document.querySelectorAll('[data-i18n]').forEach(el=>el.textContent=c(el.dataset.i18n));
  document.querySelectorAll('[data-lang]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.lang===lang)));
  $('.skip-link').textContent=lang==='es'?'Ir al contenido':'Skip to content';navigation();
  main.innerHTML=route==='inicio'?home():route==='carrera'?career():route==='cv'?cv():route==='contacto'?contact():project(PROJECTS.find(i=>i.id===route));applyArt();
  if(moveFocus){main.focus({preventScroll:true});window.scrollTo({top:0,behavior:'instant'});}
}
function selectProject(index,delta){
  const distance=delta??((index-selected+ITEMS.length*1.5)%ITEMS.length-ITEMS.length*.5);
  selected=(index+ITEMS.length)%ITEMS.length;turns-=distance*360/ITEMS.length;
  if(distance)document.dispatchEvent(new CustomEvent('portfolio:reel-turn'));
  $('.reel-stage')?.style.setProperty('--turn',`${turns}deg`);
  document.querySelectorAll('[data-select]').forEach(el=>{const active=Number(el.dataset.select)===selected;el.setAttribute('aria-pressed',String(active));el.tabIndex=active?0:-1;});
  if($('.selected-title'))$('.selected-title').textContent=t(ITEMS[selected].title);
  if($('.arc-name'))$('.arc-name').textContent=t(ITEMS[selected].wheelTitle||ITEMS[selected].short);
  if($('.center-icon'))$('.center-icon').innerHTML=icon(ITEMS[selected].icon);
  if($('.open-project'))$('.open-project').href=`#${ITEMS[selected].id}`;
  if($('.reel-count'))$('.reel-count').textContent=`${selected+1} / ${ITEMS.length}`;
}
const tooltip=$('#tooltip');
function hideTooltip(){tooltip.hidden=true;document.querySelectorAll('[aria-describedby="tooltip"]').forEach(el=>el.removeAttribute('aria-describedby'));}
function showTooltip(el){tooltip.textContent=el.dataset.tooltip;tooltip.hidden=false;el.setAttribute('aria-describedby','tooltip');const r=el.getBoundingClientRect();tooltip.style.left=`${Math.max(8,Math.min(r.left+r.width/2-tooltip.offsetWidth/2,innerWidth-tooltip.offsetWidth-8))}px`;tooltip.style.top=`${r.top>tooltip.offsetHeight+16?r.top-tooltip.offsetHeight-10:r.bottom+10}px`;}
function changeDocument(el,step){
  const doc=el.closest('[data-document]'),id=doc.dataset.document,total=Number(doc.dataset.pages);
  const p=Math.max(1,Math.min(total,(viewerPages.get(id)||1)+step));viewerPages.set(id,p);
  const img=$('.document-expand img',doc);img.src=`${doc.dataset.prefix}-${String(p).padStart(2,'0')}.png`;img.alt=`${$('h2',doc).textContent}, ${lang==='es'?'página':'page'} ${p}`;
  $('.document-count',doc).textContent=`${p} / ${total}`;$('[data-doc-step="-1"]',doc).disabled=p===1;$('[data-doc-step="1"]',doc).disabled=p===total;
}
function expandDocument(el){
  const viewer=el.closest('[data-document]'),id=viewer.dataset.document;
  let modal=$('#document-modal');if(modal)modal.remove();
  modal=document.createElement('dialog');modal.id='document-modal';modal.className='document-modal';modal.setAttribute('aria-label',$('h2',viewer).textContent);
  modal.innerHTML=`<header><strong>${esc($('h2',viewer).textContent)}</strong><button type="button" data-close-document>${lang==='es'?'Cerrar':'Close'} ×</button></header><img src="${esc($('.document-expand img',viewer).getAttribute('src'))}" alt="${esc($('.document-expand img',viewer).alt)}"><footer><button type="button" data-modal-step="-1" ${viewerPages.get(id)===1||!viewerPages.has(id)?'disabled':''}>${lang==='es'?'Anterior':'Previous'}</button><span>${viewerPages.get(id)||1} / ${viewer.dataset.pages}</span><button type="button" data-modal-step="1" ${(viewerPages.get(id)||1)===Number(viewer.dataset.pages)?'disabled':''}>${lang==='es'?'Siguiente':'Next'}</button></footer>`;
  modal.dataset.viewer=id;document.body.append(modal);modal.showModal();
}
document.addEventListener('click',event=>{
  if(event.target.closest('.skip-link')){event.preventDefault();main.focus();return;}
  const language=event.target.closest('[data-lang]');if(language){lang=language.dataset.lang;storage.set('sofia-language',lang);$('#document-modal')?.remove();render();return;}
  const step=event.target.closest('[data-step]');if(step){const d=Number(step.dataset.step);selectProject(selected+d,d);hideTooltip();return;}
  const butterfly=event.target.closest('[data-butterfly]');if(butterfly){showTooltip(butterfly);return;}
  const slot=event.target.closest('[data-select]');if(slot){if(document.body.classList.contains('formal'))location.hash=ITEMS[Number(slot.dataset.select)].id;else selectProject(Number(slot.dataset.select));hideTooltip();return;}
  if(event.target.closest('[data-turn-reel]')&&!document.body.classList.contains('formal')){selectProject(selected+1,1);hideTooltip();return;}
  const ticketButton=event.target.closest('[data-ticket]');if(ticketButton){const id=ticketButton.dataset.ticket,open=!ticketsOpen.has(id);open?ticketsOpen.add(id):ticketsOpen.delete(id);ticketButton.setAttribute('aria-expanded',String(open));$('small',ticketButton).textContent=open?c('closeTicket'):c('print');const out=document.getElementById(`ticket-${id}`);out.classList.toggle('open',open);out.inert=!open;out.setAttribute('aria-hidden',String(!open));return;}
  const gal=event.target.closest('[data-gallery-next]');if(gal){const container=gal.closest('[data-gallery]'),item=PROJECTS.find(p=>p.id===container.dataset.gallery);galleryFrames.set(item.id,1-(galleryFrames.get(item.id)||0));container.outerHTML=gallery(item);applyArt();return;}
  const page=event.target.closest('[data-doc-step]');if(page){changeDocument(page,Number(page.dataset.docStep));return;}
  const expand=event.target.closest('[data-expand-document]');if(expand){expandDocument(expand);return;}
  if(event.target.closest('[data-close-document]')){$('#document-modal').close();return;}
  const modalStep=event.target.closest('[data-modal-step]');if(modalStep){const modal=$('#document-modal'),viewer=document.querySelector(`[data-document="${modal.dataset.viewer}"]`);changeDocument($('[data-doc-step]',viewer),Number(modalStep.dataset.modalStep));$('img',modal).src=$('img',viewer).src;$('img',modal).alt=$('img',viewer).alt;const p=viewerPages.get(modal.dataset.viewer);$('footer span',modal).textContent=`${p} / ${viewer.dataset.pages}`;$('[data-modal-step="-1"]',modal).disabled=p===1;$('[data-modal-step="1"]',modal).disabled=p===Number(viewer.dataset.pages);}
});
document.addEventListener('input',event=>{if(event.target.id==='note-name')noteDraft.name=event.target.value;if(event.target.id==='note-message')noteDraft.message=event.target.value;if($('#gmail-compose'))$('#gmail-compose').href=composeGmail();});
document.addEventListener('submit',event=>{if(event.target.id==='note-form'){event.preventDefault();location.href=composeMail();}});
document.addEventListener('dblclick',event=>{const slot=event.target.closest('[data-select]');if(slot)location.hash=ITEMS[Number(slot.dataset.select)].id;});
document.addEventListener('keydown',event=>{if(event.key==='Escape')hideTooltip();if(event.target.closest('.reel-stage')&&!document.body.classList.contains('formal')&&['ArrowLeft','ArrowRight'].includes(event.key)){event.preventDefault();const d=event.key==='ArrowRight'?1:-1;selectProject(selected+d,d);}else if(event.target.classList.contains('reel-stage')&&!document.body.classList.contains('formal')&&['Enter',' '].includes(event.key)){event.preventDefault();selectProject(selected+1,1);}});
document.addEventListener('pointerover',event=>{const el=event.target.closest('[data-tooltip]');if(el&&event.pointerType!=='touch')showTooltip(el);});
document.addEventListener('pointerout',event=>{const el=event.target.closest('[data-tooltip]');if(el&&!el.contains(event.relatedTarget))hideTooltip();});
document.addEventListener('focusin',event=>{const el=event.target.closest('[data-tooltip]');if(el)showTooltip(el);});document.addEventListener('focusout',hideTooltip);
window.addEventListener('scroll',hideTooltip,true);window.addEventListener('resize',hideTooltip);
$('#formal-toggle').checked=storage.get('sofia-formal')==='true';document.body.classList.toggle('formal',$('#formal-toggle').checked);
$('#formal-toggle').addEventListener('change',event=>{document.body.classList.toggle('formal',event.target.checked);storage.set('sofia-formal',String(event.target.checked));document.querySelectorAll('[data-select]').forEach(el=>el.tabIndex=event.target.checked||Number(el.dataset.select)===selected?0:-1);});
window.addEventListener('hashchange',()=>{$('#document-modal')?.close();render(true);});
if(CONFIG.background){const img=new Image();img.onload=()=>{$('.background-art').style.backgroundImage=`linear-gradient(#16271c20,#16271c35),url("${encodeURI(CONFIG.background).replace(/"/g,'%22')}")`;};img.src=CONFIG.background;}
render();
