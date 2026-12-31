import type { Project } from '@/types/portfolio';

export const projects = [
  // =========================================================
  // 01. DETALLES BELIS
  // =========================================================
  {
    slug: 'detalles-belis',
    title: 'Detalles Belis',
    summary:
      'Sitio web para un negocio de regalos personalizados, con catálogo visual y contacto directo.',
    description:
      'Landing page diseñada para presentar productos personalizados, organizar el catálogo y facilitar el contacto directo entre el negocio y sus clientes.',
    category: 'Landing page',
    status: 'En producción',
    featuredTechnologies: ['JavaScript', 'Tailwind CSS'],
    featured: true,

    problem:
      'El emprendimiento dependía exclusivamente de redes sociales para mostrar su catálogo. Esto dificultaba organizar los productos, presentar sus opciones de personalización y ofrecer una experiencia de consulta centralizada.',

    solution:
      'Diseñé y desarrollé una landing page ligera y responsive, con un catálogo visual organizado por categorías. También integré el acceso directo a WhatsApp para facilitar las consultas y solicitudes de los clientes.',

    technologies: [
      'HTML',
      'CSS',
      'JavaScript',
      'Tailwind CSS',
      'Netlify',
    ],

    architecture: [
      'Diseño responsive adaptado a dispositivos móviles y escritorio.',
      'Catálogo visual organizado para facilitar la exploración de productos.',
      'Integración de WhatsApp para centralizar las consultas.',
      'Estructura frontend ligera orientada a una carga eficiente.',
    ],

    result:
      'El negocio cuenta con un sitio web propio que organiza su catálogo, presenta las opciones de personalización y facilita el contacto directo con clientes mediante WhatsApp.',

    note:
      'Proyecto desarrollado para un emprendimiento real, con énfasis en una experiencia visual sencilla y orientada al contacto con clientes.',

    github: 'https://github.com/Benyarg/detallesbelis',
    demo: 'https://detallesbelis.com',

    logo: '/projects/detalles-belis/detalles-belis-logo.webp',

    preview: {
      src: '/projects/detalles-belis/home-detallesbelis.png',
      alt: 'Página principal de Detalles Belis',
      caption: 'Presentación principal del sitio web',
      kind: 'mockup',
      width: 1440,
      height: 960,
    },

    gallery: [
      {
        src: '/projects/detalles-belis/responsive-desktop.png',
        alt: 'Presentación responsive de Detalles Belis en computadora y teléfono',
        caption: 'Diseño responsive',
        kind: 'mockup',
        width: 1440,
        height: 960,
      },
      {
        src: '/projects/detalles-belis/catalogo-db.png',
        alt: 'Catálogo visual de regalos personalizados de Detalles Belis',
        caption: 'Catálogo de productos',
        kind: 'mockup',
        width: 1440,
        height: 960,
      },
      {
        src: '/projects/detalles-belis/detallepersonalizado-db.png',
        alt: 'Información para solicitar un regalo personalizado',
        caption: 'Opciones de personalización',
        kind: 'mockup',
        width: 1440,
        height: 960,
      },
      {
        src: '/projects/detalles-belis/contacto-db.png',
        alt: 'Sección de contacto de Detalles Belis',
        caption: 'Contacto y consultas',
        kind: 'mockup',
        width: 1440,
        height: 960,
      },
    ],
  },

  // =========================================================
  // 02. ATRIUM ACADEMY
  // =========================================================
  {
    slug: 'atrium',
    title: 'Atrium Academy',
    summary:
      'Plataforma de e-learning con gestión de contenidos formativos y herramientas administrativas.',
    description:
      'Plataforma web de aprendizaje reconstruida con una arquitectura organizada para gestionar cursos, contenidos formativos y experiencias de estudiantes y administradores.',
    category: 'Plataforma e-learning',
    status: 'En producción',
    featured: true,
    featuredTechnologies: ['ASP.NET Core', 'PostgreSQL'],
    problem:
      'La versión académica inicial presentaba una arquitectura fuertemente acoplada que dificultaba el mantenimiento y la evolución del sistema. También necesitaba una identidad visual propia y herramientas administrativas mejor estructuradas.',

    solution:
      'Realicé una reconstrucción de la plataforma utilizando Clean Architecture y ASP.NET Core. Incorporé autenticación y gestión de roles con Identity, almacenamiento de imágenes en la nube y una interfaz administrativa orientada a la gestión de contenidos.',

    technologies: [
      'HTML',
      'CSS',
      'C#',
      '.NET',
      'ASP.NET Core',
      'Entity Framework Core',
      'PostgreSQL',
      'Docker',
      'Vercel',
    ],

    architecture: [
      'Clean Architecture con separación de Domain, Infrastructure, Web y Tests.',
      'PostgreSQL como sistema de persistencia de datos.',
      'Autenticación y autorización mediante ASP.NET Core Identity.',
      'Contenedorización y configuración de despliegue con Docker.',
    ],

    result:
      'La reconstrucción dio lugar a una plataforma desplegada en producción, con separación de responsabilidades, gestión de usuarios y roles, catálogo formativo y herramientas administrativas.',

    note:
      'El proyecto parte de una referencia académica previa y fue reconstruido como una propuesta personal independiente.',

    github: 'https://github.com/Benyarg/ATRIUM-Academy',
    demo: 'https://atrium-academy-rouge.vercel.app/',

    logo: '/projects/atrium/atrium-logo.png',

    preview: {
      src: '/projects/atrium/home-atrium.png',
      alt: 'Página principal de Atrium Academy',
      caption: 'Página principal',
      kind: 'screenshot',
      width: 1920,
      height: 1080,
    },

    gallery: [
      {
        src: '/projects/atrium/home-atrium.png',
        alt: 'Página principal de Atrium Academy',
        caption: 'Página principal',
        kind: 'screenshot',
        width: 1920,
        height: 1080,
      },
      {
        src: '/projects/atrium/catalogo-atrium.png',
        alt: 'Catálogo de cursos de Atrium Academy',
        caption: 'Catálogo de cursos',
        kind: 'screenshot',
        width: 1920,
        height: 1080,
      },
      {
        src: '/projects/atrium/detallecurso-atrium.png',
        alt: 'Detalle de un curso en Atrium Academy',
        caption: 'Detalle de curso',
        kind: 'screenshot',
        width: 1920,
        height: 1080,
      },
      {
        src: '/projects/atrium/miscursos-atrium.png',
        alt: 'Vista de cursos y progreso del estudiante',
        caption: 'Cursos y progreso del estudiante',
        kind: 'screenshot',
        width: 1920,
        height: 1080,
      },
      {
        src: '/projects/atrium/dashboard-atrium.png',
        alt: 'Dashboard administrativo de Atrium Academy',
        caption: 'Dashboard administrativo',
        kind: 'screenshot',
        width: 1920,
        height: 1080,
      },
      {
        src: '/projects/atrium/gestioncursos-atrium.png',
        alt: 'Gestión de cursos desde el panel administrativo',
        caption: 'Administración de cursos',
        kind: 'screenshot',
        width: 1920,
        height: 1080,
      },
    ],
  },

  // =========================================================
  // 03. IA COGNITIVA
  // =========================================================
  {
    slug: 'ia-cognitiva',
    title: 'IA Cognitiva',
    summary:
      'Plataforma de investigación con Machine Learning para analizar indicadores cognitivos y emocionales en estudiantes universitarios.',
    description:
      'Plataforma de investigación que integra evaluaciones cognitivas, cuestionarios emocionales y procesamiento de datos mediante modelos predictivos.',

    category: 'Investigación · Machine Learning',
    status: 'Finalizado · Demo en Azure',
    featured: true,
    featuredTechnologies: ['.NET', 'ML.NET'],
    problem:
      'La recolección y el análisis de indicadores cognitivos y emocionales se realizaban mediante herramientas dispersas o procesos manuales, lo que dificultaba centralizar la información y agilizar el análisis experimental.',

    solution:
      'Desarrollé una plataforma integral en .NET 10 que centraliza las evaluaciones y utiliza ML.NET para procesar los datos. La gestión de usuarios se implementó con ASP.NET Core Identity y el despliegue se automatizó mediante GitHub Actions en Azure.',

    technologies: [
      'HTML',
      'CSS',
      'Bootstrap',
      'JavaScript',
      'C#',
      '.NET',
      'ML.NET',
      'SQL Server',
      'Microsoft Azure',
      'GitHub Actions',
    ],

    architecture: [
      'ASP.NET Core MVC sobre .NET 10.',
      'Entity Framework Core con SQL Server y Azure SQL.',
      'Modelos de Machine Learning implementados con ML.NET.',
      'Integración continua y despliegue automatizado con GitHub Actions en Azure.',
    ],

    result:
      'La plataforma integra los instrumentos de evaluación, centraliza la información recopilada y permite procesar indicadores experimentales mediante modelos de Machine Learning.',

    note:
      'Proyecto académico de investigación. Los resultados son indicadores experimentales y no constituyen un diagnóstico clínico.',

    github: 'https://github.com/Benyarg/tesis-ia-cognitiva-ml',
    demo: 'https://plataformaia-f6gxc2bhc3g3e4cv.eastus2-01.azurewebsites.net',

    logo: '/projects/ia-cognitiva/logo.png',

    preview: {
      src: '/projects/ia-cognitiva/dashboard-iacognitiva.png',
      alt: 'Dashboard administrativo de IA Cognitiva',
      caption: 'Dashboard administrativo',
      kind: 'screenshot',
      width: 1892,
      height: 916,
    },

    gallery: [
      {
        src: '/projects/ia-cognitiva/consentimiento.png',
        alt: 'Pantalla de consentimiento e inicio de la evaluación',
        caption: 'Consentimiento e inicio de evaluación',
        kind: 'screenshot',
        width: 1892,
        height: 906,
      },
      {
        src: '/projects/ia-cognitiva/test-reaccion.png',
        alt: 'Interfaz del test de reacción',
        caption: 'Test de reacción',
        kind: 'screenshot',
        width: 1890,
        height: 916,
      },
      {
        src: '/projects/ia-cognitiva/dass-21.png',
        alt: 'Interfaz del cuestionario DASS-21',
        caption: 'Cuestionario DASS-21',
        kind: 'screenshot',
        width: 1892,
        height: 906,
      },
      {
        src: '/projects/ia-cognitiva/uso-ia.png',
        alt: 'Cuestionario sobre uso de inteligencia artificial',
        caption: 'Uso de inteligencia artificial',
        kind: 'screenshot',
        width: 1882,
        height: 917,
      },
      {
        src: '/projects/ia-cognitiva/usabilidad.png',
        alt: 'Interfaz de evaluación de usabilidad',
        caption: 'Evaluación de usabilidad',
        kind: 'screenshot',
        width: 1886,
        height: 905,
      },
      {
        src: '/projects/ia-cognitiva/analisis-final.png',
        alt: 'Análisis final con aviso de alcance no clínico',
        caption: 'Análisis final y alcance de indicadores',
        kind: 'screenshot',
        width: 1887,
        height: 912,
      },
      {
        src: '/projects/ia-cognitiva/dashboard-iacognitiva.png',
        alt: 'Dashboard administrativo en entorno de demostración',
        caption: 'Dashboard administrativo',
        kind: 'screenshot',
        width: 1892,
        height: 916,
      },
      {
        src: '/projects/ia-cognitiva/participantes-iacognitiva.png',
        alt: 'Gestión de participantes de IA Cognitiva',
        caption: 'Gestión de participantes',
        kind: 'screenshot',
        width: 1892,
        height: 916,
      },
    ],
  },

  // =========================================================
  // 04. PLANORIA
  // =========================================================
  {
    slug: 'planoria',
    title: 'PlanorIA',
    summary:
      'Plataforma de aprendizaje autónomo con flashcards, quizzes e inteligencia artificial.',
    description:
      'Propuesta de plataforma educativa que busca ayudar a los estudiantes a organizar sus sesiones de estudio mediante herramientas de aprendizaje asistidas por inteligencia artificial.',

    category: 'Aplicación educativa',
    status: 'En desarrollo',
    featured: false,
    featuredTechnologies: ['ASP.NET Core', 'React'],
    problem:
      'Los estudiantes pueden invertir demasiado tiempo organizando apuntes y creando material de estudio, reduciendo el tiempo disponible para el repaso y la práctica.',

    solution:
      'El enfoque contempla una plataforma que utiliza inteligencia artificial para generar flashcards y quizzes a partir de textos, junto con herramientas para organizar el estudio y realizar seguimiento del progreso.',

    technologies: [
      'C#',
      'ASP.NET Core',
      'React',
      'TypeScript',
      'Azure SQL',
    ],

    result:
      'El producto continúa en desarrollo. Todavía no existe una versión final que permita presentar resultados de implementación.',

    note:
      'Las imágenes mostradas corresponden a una propuesta visual del producto y no representan una versión funcional publicada.',

    logo: '/projects/planoria/planoria-logo.webp',

    preview: {
      src: '/projects/planoria/planoria-dashboard.webp',
      alt: 'Propuesta visual del panel de estudio de PlanorIA',
      caption: 'Concepto visual del panel de aprendizaje',
      kind: 'concept',
      width: 1440,
      height: 960,
    },

    gallery: [
      {
        src: '/projects/planoria/planoria-dashboard.webp',
        alt: 'Diseño conceptual del panel de estudio de PlanorIA',
        caption: 'Propuesta visual del panel de aprendizaje',
        kind: 'concept',
        width: 1440,
        height: 960,
      },
    ],
  },

  // =========================================================
  // 05. KAPHIY
  // =========================================================
  {
    slug: 'kaphiy',
    title: 'Kaphiy — Sistema de Gestión para Cafetería',
    shortTitle: 'Kaphiy',
    summary:
      'Sistema de gestión para pedidos, inventario y ventas mediante una aplicación web y móvil.',
    description:
      'Propuesta de sistema de gestión para una cafetería, desarrollada en equipo, con una aplicación web administrativa y una aplicación Android complementaria.',

    category: 'Sistema web + móvil',
    status: 'En desarrollo',
    featured: false,
    featuredTechnologies: ['Spring Boot', 'Angular'],
    role: 'En equipo (Vendlab)',

    problem:
      'La cafetería operaba con procesos manuales para la toma de pedidos y el control de inventario, lo que podía generar errores de stock y retrasos en la atención.',

    solution:
      'La propuesta contempla un sistema web administrativo desarrollado con Angular y Spring Boot, complementado con una aplicación Android para facilitar la toma de pedidos y la coordinación de las operaciones.',

    technologies: [
      'Java',
      'Spring Boot',
      'Angular',
      'Android',
      'MySQL',
    ],

    result:
      'El sistema continúa en desarrollo. Los resultados finales dependerán de la implementación y validación de la solución.',

    note:
      'Las imágenes corresponden a una propuesta visual del panel de gestión y no representan una versión funcional publicada.',

    logo: '/projects/kaphiy/kaphiy-logo.webp',

    preview: {
      src: '/projects/kaphiy/kaphiy-dashboard.webp',
      alt: 'Diseño conceptual del panel de gestión de Kaphiy',
      caption: 'Concepto visual del panel de gestión',
      kind: 'concept',
      width: 1440,
      height: 960,
    },

    gallery: [
      {
        src: '/projects/kaphiy/kaphiy-dashboard.webp',
        alt: 'Diseño conceptual del panel de gestión de Kaphiy',
        caption: 'Propuesta visual del panel de gestión',
        kind: 'concept',
        width: 1440,
        height: 960,
      },
    ],
  },
] satisfies Project[];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}