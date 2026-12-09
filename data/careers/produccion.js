// BORRADOR INACTIVO — NO registrar en CAREERS hasta validar el flujograma completo.
// Fuente oficial: https://www.unimet.edu.ve/facultad_ingenieria/ingenieria-de-produccion/
// Fecha exacta de aprobación del plan: pendiente. No se supone que el plan 2023 siga vigente.
// Asignaturas y trimestres publicados en el portal (orden web, no posición gráfica certificada).
// Las ranuras Electiva todavía requieren código, créditos, tipo y prelación oficiales.
// T01: Matemática Básica | Introducción a la Ingeniería | Pensamiento Computacional | Inglés IV | Competencias para Emprender
// T02: Matemáticas I | Diseño Asistido por Computador | Química General I | Investigación y Sustentabilidad | Inglés V
// T03: Matemáticas II | Física I | Laboratorio de Química General I | Ideas Emprendedoras | Algoritmos y Programación
// T04: Matemáticas III | Física II | Termodinámica I | Mecánica I | Venezuela: Identidad y Contexto
// T05: Matemáticas IV | Física III | Balance de Masa y Energía I | Mecánica de Sólidos I | Electiva
// T06: Ecuaciones Diferenciales | Laboratorio de Física | Estadística para Ingenieros I | Mecánica de Fluidos I | Electiva
// T07: Matemáticas V | Electromecánica | Estadística para Ingenieros II | Optimización I | Sistemas de Producción
// T08: Gestión de la cadena de suministro I | Materiales | Optimización II | Instrumentación y Control | Mercadeo
// T09: Gestión de la cadena de suministro II | Modelos estocásticos | Mantenimiento | Procesos de Fabricación I | Taller de Trabajo de Grado
// T10: Simulación | Inteligencia de Negocios | Aseguramiento de la Calidad | Seminario Profesional | Electiva
// T11: Productividad y Medición del Trabajo | Planificación y Control de la Producción | Plantas Industriales | Robótica Industrial | Seminario Profesional II
// T12: Ingeniería Ambiental | Ingeniería Económica | Proyectos de Ingeniería | Electiva | Electiva
// Fichas individuales consultadas:
// BPTEN01: https://www.unimet.edu.ve/wp-content/uploads/2026/04/Asignatura-BPTEN01-Balance-de-Masa-y-Energia-I-032026.docx.pdf
// FPTSP17: https://www.unimet.edu.ve/wp-content/uploads/2026/04/Asignatura-FPTSP17-Optimizacion-I-032026.docx.pdf
// courses contiene SOLO ejemplos contrastados con fichas (no un pensum completo).
// position = orden publicado en la web; isBP = convención de prefijo BP del piloto, pendiente de cotejo.
// Los prerrequisitos de ejemplo pueden referir a filas aún no incorporadas.
// curriculumDate vacío y recommendedMinorIds vacío: información sin confirmar.
export const produccion = {
  "id": "produccion",
  "name": "Ingeniería de Producción",
  "shortName": "PRODUCCION",
  "source": "https://www.unimet.edu.ve/facultad_ingenieria/ingenieria-de-produccion/",
  "curriculumDate": "",
  "recommendedMinorIds": [],
  "courses": [
    {
      "code": "BPTEN01",
      "name": "Balances de Masa y Energía I",
      "trimester": 5,
      "position": 3,
      "credits": 3,
      "isBP": true,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "BPTEN02 + BPTQI21",
      "prereqCodes": [
        "BPTEN02",
        "BPTQI21"
      ],
      "minCredits": 0,
      "minBPCredits": 0,
      "prereqMode": "ALL"
    },
    {
      "code": "FPTSP17",
      "name": "Optimización I",
      "trimester": 7,
      "position": 4,
      "credits": 3,
      "isBP": false,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "BPTMI11",
      "prereqCodes": [
        "BPTMI11"
      ],
      "minCredits": 0,
      "minBPCredits": 0,
      "prereqMode": "ALL"
    }
  ]
};
