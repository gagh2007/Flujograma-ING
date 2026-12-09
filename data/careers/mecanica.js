// BORRADOR INACTIVO — NO registrar en CAREERS hasta validar el flujograma completo.
// Fuente oficial: https://www.unimet.edu.ve/facultad_ingenieria/ingenieria-mecanica/
// Fecha exacta de aprobación del plan: pendiente. No se supone que el plan 2023 siga vigente.
// Asignaturas y trimestres publicados en el portal (orden web, no posición gráfica certificada).
// Las ranuras Electiva todavía requieren código, créditos, tipo y prelación oficiales.
// T01: Matemática Básica | Introducción a la Ingeniería | Inglés IV | Pensamiento Computacional | Competencias para Emprender
// T02: Matemáticas I | Diseño Asistido por Computador | Inglés V | Química General I | Investigación y Sustentabilidad
// T03: Matemáticas II | Física I | Algoritmos y Programación | Laboratorio de Química General I | Ideas Emprendedoras
// T04: Matemáticas III | Física II | Termodinámica I | Mecánica I | Venezuela: Identidad y Contexto
// T05: Matemáticas IV | Física III | Termodinámica II | Mecánica II | Mecánica de Sólidos I
// T06: Ecuaciones Diferenciales | Laboratorio de Física | Estadística para Ingenieros I | Mecánica de Fluidos I | Mecánica de Sólidos II
// T07: Matemáticas V | Electromecánica | Representación de Conj. Mecánicos | Mecánica de Fluidos II | Transferencia de Calor
// T08: Laboratorio de Fluidos y Calor | Materiales | Instrumentación y Control | Electiva | Electiva
// T09: Diseño de Elem. de Máquinas I | Turbomáquinas | Procesos de Fabricación I | Mantenimiento | Taller de Trabajo de Grado
// T10: Diseño de Elem. de Máquinas II | Vibraciones | Procesos de Fabricación II | Laboratorio de Ensayos Mecánicos | Seminario Profesional I
// T11: Diseño Conceptual | Laboratorio de Vibraciones | Conversión y Almacen. de Energía | Seminario Profesional II | Electiva
// T12: Ingeniería Ambiental | Ingeniería Económica | Proyectos de Ingeniería | Electiva | Electiva
// Fichas individuales consultadas:
// FPTPI01: https://www.unimet.edu.ve/wp-content/uploads/2026/04/Asignatura-FPTPI01-Diseno-de-Elementos-de-Maquinas-I-08_03_26.docx.pdf
// courses contiene SOLO ejemplos contrastados con fichas (no un pensum completo).
// position = orden publicado en la web; isBP = convención de prefijo BP del piloto, pendiente de cotejo.
// Los prerrequisitos de ejemplo pueden referir a filas aún no incorporadas.
// curriculumDate vacío y recommendedMinorIds vacío: información sin confirmar.
export const mecanica = {
  "id": "mecanica",
  "name": "Ingeniería Mecánica",
  "shortName": "MECANICA",
  "source": "https://www.unimet.edu.ve/facultad_ingenieria/ingenieria-mecanica/",
  "curriculumDate": "",
  "recommendedMinorIds": [],
  "courses": [
    {
      "code": "FPTPI01",
      "name": "Diseño de Elementos de Máquinas I",
      "trimester": 9,
      "position": 1,
      "credits": 3,
      "isBP": false,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "BPTPI01 + BPTPI05",
      "prereqCodes": [
        "BPTPI01",
        "BPTPI05"
      ],
      "minCredits": 0,
      "minBPCredits": 0,
      "prereqMode": "ALL"
    }
  ]
};
