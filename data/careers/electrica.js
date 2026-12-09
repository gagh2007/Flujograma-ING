// BORRADOR INACTIVO — NO registrar en CAREERS hasta validar el flujograma completo.
// Fuente oficial: https://www.unimet.edu.ve/facultad_ingenieria/ingenieria-electrica/
// Fecha exacta de aprobación del plan: pendiente. No se supone que el plan 2023 siga vigente.
// Asignaturas y trimestres publicados en el portal (orden web, no posición gráfica certificada).
// Las ranuras Electiva todavía requieren código, créditos, tipo y prelación oficiales.
// T01: Matemática Básica | Introducción a la Ingeniería | Pensamiento Computacional | Inglés IV | Competencias para Emprender
// T02: Matemáticas I | Diseño Asistido por Computador | Química General I | Investigación y Sustentabilidad | Inglés V
// T03: Matemáticas II | Física I | Laboratorio de Química General I | Algoritmos y Programación | Ideas Emprendedoras
// T04: Matemáticas III | Física II | Redes eléctricas I | Termodinámica I | Venezuela: Identidad y Contexto
// T05: Matemáticas IV | Física III | Redes eléctricas II | Arquitectura del Computador | Electiva
// T06: Ecuaciones Diferenciales | Laboratorio de Física | Electrónica Analógica I | Estadística para Ingenieros I | Electiva
// T07: Matemáticas V | Electromecánica | Electrónica Analógica II | Máquinas eléctricas I | Matemáticas Avanzadas para Ingenieros
// T08: Análisis de Señales | Máquinas eléctricas II | Fundamentos de Energías Renovables | Eficiencia energética | Electiva
// T09: Instrumentación y control | Control | Comunicaciones | Teoría Electromagnética | Taller de Trabajo de Grado
// T10: Sistemas de Redes | Automatización y Control | Procesamiento Digital de Señales | Sistemas de Potencia I | Seminario Profesional
// T11: Robótica Industrial | Electrónica Industrial | Conversión y Almacen. de Energía | Sistemas de Potencia II | Seminario Profesional II
// T12: Ingeniería Ambiental | Ingeniería Económica | Proyectos de Ingeniería | Electiva | Electiva
// Fichas individuales consultadas:
// BPTEN03: https://www.unimet.edu.ve/wp-content/uploads/2026/04/Asignatura-BPTEN03-Redes-Electricas-I-032026.docx.pdf
// courses contiene SOLO ejemplos contrastados con fichas (no un pensum completo).
// position = orden publicado en la web; isBP = convención de prefijo BP del piloto, pendiente de cotejo.
// Los prerrequisitos de ejemplo pueden referir a filas aún no incorporadas.
// curriculumDate vacío y recommendedMinorIds vacío: información sin confirmar.
export const electrica = {
  "id": "electrica",
  "name": "Ingeniería Eléctrica",
  "shortName": "ELECTRICA",
  "source": "https://www.unimet.edu.ve/facultad_ingenieria/ingenieria-electrica/",
  "curriculumDate": "",
  "recommendedMinorIds": [],
  "courses": [
    {
      "code": "BPTEN03",
      "name": "Redes Eléctricas I",
      "trimester": 4,
      "position": 3,
      "credits": 3,
      "isBP": true,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "BPTFI01",
      "prereqCodes": [
        "BPTFI01"
      ],
      "minCredits": 0,
      "minBPCredits": 0,
      "prereqMode": "ALL"
    }
  ]
};
