// BORRADOR INACTIVO — NO registrar en CAREERS hasta validar el flujograma completo.
// Fuente oficial: https://www.unimet.edu.ve/facultad_ingenieria/ingenieria-quimica/
// Fecha exacta de aprobación del plan: pendiente. No se supone que el plan 2023 siga vigente.
// Asignaturas y trimestres publicados en el portal (orden web, no posición gráfica certificada).
// Las ranuras Electiva todavía requieren código, créditos, tipo y prelación oficiales.
// T01: Matemática Básica | Introducción a la Ingeniería | Pensamiento Computacional | Inglés IV | Competencias para Emprender
// T02: Matemáticas I | Diseño asistido por Computador | Investigación y Sustentabilidad | Química General I | Inglés V
// T03: Matemáticas II | Física I | Ideas Emprendedoras | Química General II | Laboratorio de Química General I
// T04: Matemáticas III | Física II | Termodinámica I | Algoritmos y Programación | Laboratorio de Química General II
// T05: Matemática IV | Física III | Balances de Masa y Energía I | Métodos Numéricos para Ingeniería Química | Química Orgánica I
// T06: Ecuaciones Diferenciales | Laboratorio de Física | Balances de Masa y Energía II | Mecánica de Fluidos I | Química Orgánica II
// T07: Matemáticas V | Venezuela: Identidad y Contexto | Termodinámica II | Transferencia de Calor | Laboratorio de Química Orgánica
// T08: Estadística para Ingenieros I | Fisicoquímica | Transferencia de Masa | Laboratorio de Fluidos y Calor | Electiva
// T09: Reactores I | Procesos de Separación I | Ciencia e Ingeniería de los Materiales | Electiva | Taller de Trabajo de Grado
// T10: Instrumentación y Control | Procesos de Separación II | Laboratorio de Fisicoquímica | Reactores II | Seminario Profesional
// T11: Control de Procesos IQ | Diseño de Procesos Químicos | Laboratorio de Ingeniería Química | Aseguramiento de la Calidad | Electiva
// T12: Ingeniería Ambiental | Ingeniería Económica | Proyectos de Ingeniería | Electiva | Electiva
// Fichas individuales consultadas:
// BPTEN01: https://www.unimet.edu.ve/wp-content/uploads/2026/04/Asignatura-BPTEN01-Balance-de-Masa-y-Energia-I-032026.docx.pdf
// courses contiene SOLO ejemplos contrastados con fichas (no un pensum completo).
// position = orden publicado en la web; isBP = convención de prefijo BP del piloto, pendiente de cotejo.
// Los prerrequisitos de ejemplo pueden referir a filas aún no incorporadas.
// curriculumDate vacío y recommendedMinorIds vacío: información sin confirmar.
export const quimica = {
  "id": "quimica",
  "name": "Ingeniería Química",
  "shortName": "QUIMICA",
  "source": "https://www.unimet.edu.ve/facultad_ingenieria/ingenieria-quimica/",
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
    }
  ]
};
