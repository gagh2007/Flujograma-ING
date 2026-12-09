// BORRADOR INACTIVO — NO registrar en CAREERS hasta validar el flujograma completo.
// Fuente oficial: https://www.unimet.edu.ve/facultad_ingenieria/ingenieria-civil/
// Fecha exacta de aprobación del plan: pendiente. No se supone que el plan 2023 siga vigente.
// Asignaturas y trimestres publicados en el portal (orden web, no posición gráfica certificada).
// Las ranuras Electiva todavía requieren código, créditos, tipo y prelación oficiales.
// T01: Matemática Básica | Introducción a la Ingeniería | Inglés IV | Pensamiento Computacional | Competencias para Emprender
// T02: Matemáticas I | Diseño Asistido por Computador | Inglés V | Química General I | Investigación y Sustentabilidad
// T03: Matemáticas II | Física I | Algoritmos y Programación | Laboratorio de Química General I | Ideas Emprendedoras
// T04: Matemáticas III | Física II | Mecánica I | Topografía | Venezuela: Identidad y Contexto
// T05: Matemáticas IV | Laboratorio de Física Aplicada | Mecánica de Sólidos I | Álgebra Lineal | Electiva
// T06: Ecuaciones Diferenciales | Materiales y Ensayos | Mecánica de Sólidos II | Estadística para Ingenieros I | Electiva
// T07: Matemáticas V | Estructuras I | Geotecnia I | Mecánica de Fluidos I | Electiva
// T08: Hidráulica | Estructuras II | Geotecnia II | Vías de Comunicación I | Electiva
// T09: Hidrología y Drenaje Vial | Concreto Armado I | Fundaciones y Muros | Vías de Comunicación II | Taller de Trabajo de Grado
// T10: Instalaciones para Edificios | Concreto Armado II | Acero | Proyectos Viales | Seminario Profesional I
// T11: Acueductos y Cloacas | Modelos de Inform. Constructiva | Proyectos en Acero | Gerencia de la Construcción | Seminario Profesional II
// T12: Ingeniería Ambiental | Proyectos en Concreto | Ingeniería Económica | Proyectos de Ingeniería | Electiva
// Fichas individuales consultadas:
// BPTCS01: https://www.unimet.edu.ve/wp-content/uploads/2026/04/Asignatura-BPTCS01-TOPOGRAFIA.pdf
// courses contiene SOLO ejemplos contrastados con fichas (no un pensum completo).
// position = orden publicado en la web; isBP = convención de prefijo BP del piloto, pendiente de cotejo.
// Los prerrequisitos de ejemplo pueden referir a filas aún no incorporadas.
// curriculumDate vacío y recommendedMinorIds vacío: información sin confirmar.
export const civil = {
  "id": "civil",
  "name": "Ingeniería Civil",
  "shortName": "CIVIL",
  "source": "https://www.unimet.edu.ve/facultad_ingenieria/ingenieria-civil/",
  "curriculumDate": "",
  "recommendedMinorIds": [],
  "courses": [
    {
      "code": "BPTCS01",
      "name": "Topografía",
      "trimester": 4,
      "position": 4,
      "credits": 3,
      "isBP": true,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "BPTPI07",
      "prereqCodes": [
        "BPTPI07"
      ],
      "minCredits": 0,
      "minBPCredits": 0,
      "prereqMode": "ALL"
    }
  ]
};
