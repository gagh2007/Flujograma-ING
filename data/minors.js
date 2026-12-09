// Los cinco primeros Minors reproducen exactamente las listas del ZIP. Facultad no indicada en la fuente.
// Para agregar un Minor: ID único, nombre, facultad, descripción, requiredCount, relatedCareers y courses.
export const MINORS = [
{
  "id": "desarrollo_software",
  "name": "Desarrollo de Software",
  "faculty": "No indicada en el plan original",
  "description": "Ruta de certificación según el catálogo original de Sistemas.",
  "requiredCount": 4,
  "relatedCareers": [
    "sistemas"
  ],
  "courses": [
    {
      "code": "BPTSP05",
      "name": "Algoritmos y Programación",
      "credits": 3
    },
    {
      "code": "BPTSP06",
      "name": "Estructuras de Datos",
      "credits": 3
    },
    {
      "code": "FPTSP04",
      "name": "Sistemas de Información",
      "credits": 3
    },
    {
      "code": "FPTSP01",
      "name": "Bases de Datos I",
      "credits": 3
    }
  ]
},
{
  "id": "blockchain_sistemas_distribuidos",
  "name": "Blockchain y Sistemas Distribuidos",
  "faculty": "No indicada en el plan original",
  "description": "Ruta de certificación según el catálogo original de Sistemas.",
  "requiredCount": 3,
  "relatedCareers": [
    "sistemas"
  ],
  "courses": [
    {
      "code": "BPTSP04",
      "name": "Sistemas Operativos",
      "credits": 3
    },
    {
      "code": "FPTEN23",
      "name": "Sistemas de Redes",
      "credits": 3
    },
    {
      "code": "FPTSP18",
      "name": "Seguridad de la Información",
      "credits": 3
    }
  ]
},
{
  "id": "analisis_datos",
  "name": "Análisis de Datos",
  "faculty": "No indicada en el plan original",
  "description": "Ruta de certificación según el catálogo original de Sistemas.",
  "requiredCount": 4,
  "relatedCareers": [
    "sistemas"
  ],
  "courses": [
    {
      "code": "FPTSP26",
      "name": "Bases de Datos II",
      "credits": 3
    },
    {
      "code": "FPTSP27",
      "name": "Análisis de Datos",
      "credits": 3
    },
    {
      "code": "FPTSP25",
      "name": "Computación Emergente",
      "credits": 3
    },
    {
      "code": "FPTPI16",
      "name": "Inteligencia de Negocios",
      "credits": 3
    }
  ]
},
{
  "id": "investigacion_operaciones",
  "name": "Investigación de Operaciones",
  "faculty": "No indicada en el plan original",
  "description": "Ruta de certificación según el catálogo original de Sistemas.",
  "requiredCount": 5,
  "relatedCareers": [
    "sistemas"
  ],
  "courses": [
    {
      "code": "FPTSP17",
      "name": "Optimización I",
      "credits": 3
    },
    {
      "code": "FPTSP19",
      "name": "Optimización II",
      "credits": 3
    },
    {
      "code": "FPTMI21",
      "name": "Modelos Estocásticos",
      "credits": 3
    },
    {
      "code": "FPTSP20",
      "name": "Simulación",
      "credits": 3
    },
    {
      "code": "FPTAK03",
      "name": "Teoría de Juegos",
      "credits": 3
    }
  ]
},
{
  "id": "proteccion_datos",
  "name": "Protección de Datos",
  "faculty": "No indicada en el plan original",
  "description": "Ruta de certificación según el catálogo original de Sistemas.",
  "requiredCount": 4,
  "relatedCareers": [
    "sistemas"
  ],
  "courses": [
    {
      "code": "FGEEJ05",
      "name": "Introducción a la Bioética",
      "credits": 3
    },
    {
      "code": "FPTSP26",
      "name": "Bases de Datos II",
      "credits": 3
    },
    {
      "code": "FPTSP18",
      "name": "Seguridad de la Información",
      "credits": 3
    },
    {
      "code": "FPTSP25",
      "name": "Computación Emergente",
      "credits": 3
    }
  ]
},
// EJEMPLOS FICTICIOS: reemplazar códigos, facultades y requisitos con datos oficiales antes de usarlos académicamente.
{
  "id": "ejemplo_diseno_sostenible",
  "name": "Diseño sostenible",
  "faculty": "Ingeniería (ejemplo)",
  "description": "Catálogo ilustrativo, no certificado por UNIMET.",
  "requiredCount": 2,
  "relatedCareers": [
    "mecanica",
    "civil"
  ],
  "isExample": true,
  "courses": [
    {
      "code": "EJ-DS01",
      "name": "Diseño sostenible",
      "credits": 3
    },
    {
      "code": "EJ-DS02",
      "name": "Materiales y circularidad",
      "credits": 3
    },
    {
      "code": "FPTCS16",
      "name": "Ingeniería Ambiental",
      "credits": 3
    }
  ]
},
{
  "id": "ejemplo_innovacion",
  "name": "Innovación y emprendimiento",
  "faculty": "Ciencias Económicas (ejemplo)",
  "description": "Catálogo ilustrativo, no certificado por UNIMET.",
  "requiredCount": 2,
  "relatedCareers": [
    "produccion"
  ],
  "isExample": true,
  "courses": [
    {
      "code": "EJ-IN01",
      "name": "Innovación de productos",
      "credits": 3
    },
    {
      "code": "EJ-IN02",
      "name": "Modelos de negocio",
      "credits": 3
    },
    {
      "code": "FBTEM02",
      "name": "Ideas Emprendedoras",
      "credits": 3
    }
  ]
}
];
