// Fuente: Flujograma-Ing.-Civil-mayo-2026.pdf — página 1.
// Créditos: columna C de cada casilla; BP por prefijo BPT, convención del piloto.
// FGE## son claves internas únicas de las ranuras FGE; categoría libre es provisional (PDF sin subcategoría).
// No se han verificado Minors recomendados para esta carrera; lista vacía intencional.
// Fecha YYYY-MM cuando el PDF no indica día.
// Inglés IV: requisito externo conservado en prereqLabel y revisión manual, sin enlace a una materia fuera del plan.
// Requisitos adicionales (fuera de las 60 casillas, sin período asignado):
// BPTHE71 Servicio Comunitario, 0 créditos. Requisito: FGTHE01 y 90 créditos.
// FPTIC04 Defensa de Trabajo de Grado, 0 créditos. Requisito: FPTSP22.
// Las cinco casillas de cada trimestre indican 3 créditos y los subtotales de créditos son 15.
// FPS01/FPS02 son identificadores internos del código genérico FPS.
export const civil = {
  "id": "civil",
  "name": "Ingeniería Civil",
  "shortName": "CIVIL",
  "source": "Flujograma-Ing.-Civil-mayo-2026.pdf",
  "curriculumDate": "2026-05",
  "recommendedMinorIds": [],
  "courses": [
    {
      "code": "FBTMM01",
      "name": "Matemática Básica",
      "trimester": 1,
      "position": 1,
      "credits": 3,
      "isBP": false,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "",
      "prereqCodes": [],
      "minCredits": 0,
      "minBPCredits": 0,
      "prereqMode": "ALL"
    },
    {
      "code": "FBTSP03",
      "name": "Introducción a la Ingeniería",
      "trimester": 1,
      "position": 2,
      "credits": 3,
      "isBP": false,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "",
      "prereqCodes": [],
      "minCredits": 0,
      "minBPCredits": 0,
      "prereqMode": "ALL"
    },
    {
      "code": "FBTLI14",
      "name": "Inglés IV",
      "trimester": 1,
      "position": 3,
      "credits": 3,
      "isBP": false,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "FBPLI13",
      "prereqCodes": [],
      "minCredits": 0,
      "minBPCredits": 0,
      "prereqMode": "MANUAL"
    },
    {
      "code": "FBTSP04",
      "name": "Pensamiento Computacional",
      "trimester": 1,
      "position": 4,
      "credits": 3,
      "isBP": false,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "",
      "prereqCodes": [],
      "minCredits": 0,
      "minBPCredits": 0,
      "prereqMode": "ALL"
    },
    {
      "code": "FBTEM01",
      "name": "Competencias para Emprender",
      "trimester": 1,
      "position": 5,
      "credits": 3,
      "isBP": false,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "",
      "prereqCodes": [],
      "minCredits": 0,
      "minBPCredits": 0,
      "prereqMode": "ALL"
    },
    {
      "code": "BPTMI01",
      "name": "Matemáticas I",
      "trimester": 2,
      "position": 1,
      "credits": 3,
      "isBP": true,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "FBTMM01",
      "prereqCodes": [
        "FBTMM01"
      ],
      "minCredits": 0,
      "minBPCredits": 0,
      "prereqMode": "ALL"
    },
    {
      "code": "BPTPI07",
      "name": "Diseño Asistido por Computador",
      "trimester": 2,
      "position": 2,
      "credits": 3,
      "isBP": true,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "",
      "prereqCodes": [],
      "minCredits": 0,
      "minBPCredits": 0,
      "prereqMode": "ALL"
    },
    {
      "code": "FBTLI15",
      "name": "Inglés V",
      "trimester": 2,
      "position": 3,
      "credits": 3,
      "isBP": false,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "FBTLI14",
      "prereqCodes": [
        "FBTLI14"
      ],
      "minCredits": 0,
      "minBPCredits": 0,
      "prereqMode": "ALL"
    },
    {
      "code": "BPTQI21",
      "name": "Química General I",
      "trimester": 2,
      "position": 4,
      "credits": 3,
      "isBP": true,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "FBTMM01",
      "prereqCodes": [
        "FBTMM01"
      ],
      "minCredits": 0,
      "minBPCredits": 0,
      "prereqMode": "ALL"
    },
    {
      "code": "FBTHE05",
      "name": "Investigación y Sustentabilidad",
      "trimester": 2,
      "position": 5,
      "credits": 3,
      "isBP": false,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "",
      "prereqCodes": [],
      "minCredits": 0,
      "minBPCredits": 0,
      "prereqMode": "ALL"
    },
    {
      "code": "BPTMI02",
      "name": "Matemáticas II",
      "trimester": 3,
      "position": 1,
      "credits": 3,
      "isBP": true,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "BPTMI01",
      "prereqCodes": [
        "BPTMI01"
      ],
      "minCredits": 0,
      "minBPCredits": 0,
      "prereqMode": "ALL"
    },
    {
      "code": "BPTFI01",
      "name": "Física I",
      "trimester": 3,
      "position": 2,
      "credits": 3,
      "isBP": true,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "BPTMI01",
      "prereqCodes": [
        "BPTMI01"
      ],
      "minCredits": 0,
      "minBPCredits": 0,
      "prereqMode": "ALL"
    },
    {
      "code": "BPTSP05",
      "name": "Algoritmos y Programación",
      "trimester": 3,
      "position": 3,
      "credits": 3,
      "isBP": true,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "FBTSP04",
      "prereqCodes": [
        "FBTSP04"
      ],
      "minCredits": 0,
      "minBPCredits": 0,
      "prereqMode": "ALL"
    },
    {
      "code": "BPTQI22",
      "name": "Laboratorio de Química General I",
      "trimester": 3,
      "position": 4,
      "credits": 3,
      "isBP": true,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "BPTQI21",
      "prereqCodes": [
        "BPTQI21"
      ],
      "minCredits": 0,
      "minBPCredits": 0,
      "prereqMode": "ALL"
    },
    {
      "code": "FBTEM02",
      "name": "Ideas Emprendedoras",
      "trimester": 3,
      "position": 5,
      "credits": 3,
      "isBP": false,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "",
      "prereqCodes": [],
      "minCredits": 0,
      "minBPCredits": 0,
      "prereqMode": "ALL"
    },
    {
      "code": "BPTMI03",
      "name": "Matemáticas III",
      "trimester": 4,
      "position": 1,
      "credits": 3,
      "isBP": true,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "BPTMI02",
      "prereqCodes": [
        "BPTMI02"
      ],
      "minCredits": 0,
      "minBPCredits": 0,
      "prereqMode": "ALL"
    },
    {
      "code": "BPTFI02",
      "name": "Física II",
      "trimester": 4,
      "position": 2,
      "credits": 3,
      "isBP": true,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "BPTFI01+BPTMI02",
      "prereqCodes": [
        "BPTFI01",
        "BPTMI02"
      ],
      "minCredits": 0,
      "minBPCredits": 0,
      "prereqMode": "ALL"
    },
    {
      "code": "BPTPI02",
      "name": "Mecánica I",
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
    },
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
    },
    {
      "code": "FBTHE11",
      "name": "Venezuela: Identidad y Contexto",
      "trimester": 4,
      "position": 5,
      "credits": 3,
      "isBP": false,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "",
      "prereqCodes": [],
      "minCredits": 0,
      "minBPCredits": 0,
      "prereqMode": "ALL"
    },
    {
      "code": "BPTMI04",
      "name": "Matemáticas IV",
      "trimester": 5,
      "position": 1,
      "credits": 3,
      "isBP": true,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "BPTMI03",
      "prereqCodes": [
        "BPTMI03"
      ],
      "minCredits": 0,
      "minBPCredits": 0,
      "prereqMode": "ALL"
    },
    {
      "code": "BPTFI05",
      "name": "Laboratorio de Física Aplicada",
      "trimester": 5,
      "position": 2,
      "credits": 3,
      "isBP": true,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "BPTFI02",
      "prereqCodes": [
        "BPTFI02"
      ],
      "minCredits": 0,
      "minBPCredits": 0,
      "prereqMode": "ALL"
    },
    {
      "code": "BPTPI04",
      "name": "Mecánica de Sólidos I",
      "trimester": 5,
      "position": 3,
      "credits": 3,
      "isBP": true,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "BPTPI02",
      "prereqCodes": [
        "BPTPI02"
      ],
      "minCredits": 0,
      "minBPCredits": 0,
      "prereqMode": "ALL"
    },
    {
      "code": "BPTMI31",
      "name": "Álgebra Lineal",
      "trimester": 5,
      "position": 4,
      "credits": 3,
      "isBP": true,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "BPTMI03",
      "prereqCodes": [
        "BPTMI03"
      ],
      "minCredits": 0,
      "minBPCredits": 0,
      "prereqMode": "ALL"
    },
    {
      "code": "FGE01",
      "name": "Electiva",
      "trimester": 5,
      "position": 5,
      "credits": 3,
      "isBP": false,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "según electiva seleccionada",
      "prereqCodes": [],
      "minCredits": 0,
      "minBPCredits": 0,
      "prereqMode": "MANUAL",
      "isElectiveSlot": true,
      "electiveType": "libre"
    },
    {
      "code": "BPTMI11",
      "name": "Ecuaciones Diferenciales",
      "trimester": 6,
      "position": 1,
      "credits": 3,
      "isBP": true,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "BPTMI04",
      "prereqCodes": [
        "BPTMI04"
      ],
      "minCredits": 0,
      "minBPCredits": 0,
      "prereqMode": "ALL"
    },
    {
      "code": "BPTCS02",
      "name": "Materiales y Ensayos",
      "trimester": 6,
      "position": 2,
      "credits": 3,
      "isBP": true,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "BPTQI21",
      "prereqCodes": [
        "BPTQI21"
      ],
      "minCredits": 0,
      "minBPCredits": 0,
      "prereqMode": "ALL"
    },
    {
      "code": "BPTPI05",
      "name": "Mecánica de Sólidos II",
      "trimester": 6,
      "position": 3,
      "credits": 3,
      "isBP": true,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "BPTPI04",
      "prereqCodes": [
        "BPTPI04"
      ],
      "minCredits": 0,
      "minBPCredits": 0,
      "prereqMode": "ALL"
    },
    {
      "code": "BPTMI06",
      "name": "Estadística para Ingenieros I",
      "trimester": 6,
      "position": 4,
      "credits": 3,
      "isBP": true,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "BPTMI02",
      "prereqCodes": [
        "BPTMI02"
      ],
      "minCredits": 0,
      "minBPCredits": 0,
      "prereqMode": "ALL"
    },
    {
      "code": "FGE02",
      "name": "Electiva",
      "trimester": 6,
      "position": 5,
      "credits": 3,
      "isBP": false,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "según electiva seleccionada",
      "prereqCodes": [],
      "minCredits": 0,
      "minBPCredits": 0,
      "prereqMode": "MANUAL",
      "isElectiveSlot": true,
      "electiveType": "libre"
    },
    {
      "code": "BPTMI05",
      "name": "Matemáticas V",
      "trimester": 7,
      "position": 1,
      "credits": 3,
      "isBP": true,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "BPTMI04",
      "prereqCodes": [
        "BPTMI04"
      ],
      "minCredits": 0,
      "minBPCredits": 0,
      "prereqMode": "ALL"
    },
    {
      "code": "FPTCS01",
      "name": "Estructuras I",
      "trimester": 7,
      "position": 2,
      "credits": 3,
      "isBP": false,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "BPTMI31+BPTPI04+BPTPI05",
      "prereqCodes": [
        "BPTMI31",
        "BPTPI04",
        "BPTPI05"
      ],
      "minCredits": 0,
      "minBPCredits": 0,
      "prereqMode": "ALL"
    },
    {
      "code": "FPTCS04",
      "name": "Geotecnia I",
      "trimester": 7,
      "position": 3,
      "credits": 3,
      "isBP": false,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "BPTPI04",
      "prereqCodes": [
        "BPTPI04"
      ],
      "minCredits": 0,
      "minBPCredits": 0,
      "prereqMode": "ALL"
    },
    {
      "code": "BPTEN14",
      "name": "Mecánica de Fluidos I",
      "trimester": 7,
      "position": 4,
      "credits": 3,
      "isBP": true,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "BPTMI04",
      "prereqCodes": [
        "BPTMI04"
      ],
      "minCredits": 0,
      "minBPCredits": 0,
      "prereqMode": "ALL"
    },
    {
      "code": "FGE03",
      "name": "Electiva",
      "trimester": 7,
      "position": 5,
      "credits": 3,
      "isBP": false,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "según electiva seleccionada",
      "prereqCodes": [],
      "minCredits": 0,
      "minBPCredits": 0,
      "prereqMode": "MANUAL",
      "isElectiveSlot": true,
      "electiveType": "libre"
    },
    {
      "code": "FPTCS03",
      "name": "Hidráulica",
      "trimester": 8,
      "position": 1,
      "credits": 3,
      "isBP": false,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "BPTEN14",
      "prereqCodes": [
        "BPTEN14"
      ],
      "minCredits": 0,
      "minBPCredits": 0,
      "prereqMode": "ALL"
    },
    {
      "code": "FPTCS02",
      "name": "Estructuras II",
      "trimester": 8,
      "position": 2,
      "credits": 3,
      "isBP": false,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "FPTCS01",
      "prereqCodes": [
        "FPTCS01"
      ],
      "minCredits": 0,
      "minBPCredits": 0,
      "prereqMode": "ALL"
    },
    {
      "code": "FPTCS06",
      "name": "Geotecnia II",
      "trimester": 8,
      "position": 3,
      "credits": 3,
      "isBP": false,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "FPTCS04",
      "prereqCodes": [
        "FPTCS04"
      ],
      "minCredits": 0,
      "minBPCredits": 0,
      "prereqMode": "ALL"
    },
    {
      "code": "FPTCS07",
      "name": "Vías de Comunicación I",
      "trimester": 8,
      "position": 4,
      "credits": 3,
      "isBP": false,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "BPTCS01+FPTCS04",
      "prereqCodes": [
        "BPTCS01",
        "FPTCS04"
      ],
      "minCredits": 0,
      "minBPCredits": 0,
      "prereqMode": "ALL"
    },
    {
      "code": "FGE04",
      "name": "Electiva",
      "trimester": 8,
      "position": 5,
      "credits": 3,
      "isBP": false,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "según electiva seleccionada",
      "prereqCodes": [],
      "minCredits": 0,
      "minBPCredits": 0,
      "prereqMode": "MANUAL",
      "isElectiveSlot": true,
      "electiveType": "libre"
    },
    {
      "code": "FPTCS05",
      "name": "Hidrología y Drenaje Vial",
      "trimester": 9,
      "position": 1,
      "credits": 3,
      "isBP": false,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "FPTCS03",
      "prereqCodes": [
        "FPTCS03"
      ],
      "minCredits": 0,
      "minBPCredits": 0,
      "prereqMode": "ALL"
    },
    {
      "code": "FPTCS18",
      "name": "Concreto Armado I",
      "trimester": 9,
      "position": 2,
      "credits": 3,
      "isBP": false,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "FPTCS02+BPTCS02",
      "prereqCodes": [
        "FPTCS02",
        "BPTCS02"
      ],
      "minCredits": 0,
      "minBPCredits": 0,
      "prereqMode": "ALL"
    },
    {
      "code": "FPTCS09",
      "name": "Fundaciones y Muros",
      "trimester": 9,
      "position": 3,
      "credits": 3,
      "isBP": false,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "FPTCS06",
      "prereqCodes": [
        "FPTCS06"
      ],
      "minCredits": 0,
      "minBPCredits": 0,
      "prereqMode": "ALL"
    },
    {
      "code": "FPTCS10",
      "name": "Vías de Comunicación II",
      "trimester": 9,
      "position": 4,
      "credits": 3,
      "isBP": false,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "FPTCS07+FPTCS03",
      "prereqCodes": [
        "FPTCS07",
        "FPTCS03"
      ],
      "minCredits": 0,
      "minBPCredits": 0,
      "prereqMode": "ALL"
    },
    {
      "code": "FPTSP22",
      "name": "Taller de Trabajo de Grado",
      "trimester": 9,
      "position": 5,
      "credits": 3,
      "isBP": false,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "120 cr ó 57 cr BP",
      "prereqCodes": [],
      "minCredits": 120,
      "minBPCredits": 57,
      "prereqMode": "ANY"
    },
    {
      "code": "FPTCS11",
      "name": "Instalaciones para Edificios",
      "trimester": 10,
      "position": 1,
      "credits": 3,
      "isBP": false,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "FPTCS03",
      "prereqCodes": [
        "FPTCS03"
      ],
      "minCredits": 0,
      "minBPCredits": 0,
      "prereqMode": "ALL"
    },
    {
      "code": "FPTCS19",
      "name": "Concreto Armado II",
      "trimester": 10,
      "position": 2,
      "credits": 3,
      "isBP": false,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "FPTCS18",
      "prereqCodes": [
        "FPTCS18"
      ],
      "minCredits": 0,
      "minBPCredits": 0,
      "prereqMode": "ALL"
    },
    {
      "code": "FPTCS14",
      "name": "Acero",
      "trimester": 10,
      "position": 3,
      "credits": 3,
      "isBP": false,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "FPTCS02+BPTCS02",
      "prereqCodes": [
        "FPTCS02",
        "BPTCS02"
      ],
      "minCredits": 0,
      "minBPCredits": 0,
      "prereqMode": "ALL"
    },
    {
      "code": "FPTCS12",
      "name": "Proyectos Viales",
      "trimester": 10,
      "position": 4,
      "credits": 3,
      "isBP": false,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "FPTCS10",
      "prereqCodes": [
        "FPTCS10"
      ],
      "minCredits": 0,
      "minBPCredits": 0,
      "prereqMode": "ALL"
    },
    {
      "code": "FPS01",
      "name": "Seminario Profesional I",
      "trimester": 10,
      "position": 5,
      "credits": 3,
      "isBP": false,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "120 cr",
      "prereqCodes": [],
      "minCredits": 120,
      "minBPCredits": 0,
      "prereqMode": "ALL"
    },
    {
      "code": "FPTCS21",
      "name": "Acueductos y Cloacas",
      "trimester": 11,
      "position": 1,
      "credits": 3,
      "isBP": false,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "FPTCS05",
      "prereqCodes": [
        "FPTCS05"
      ],
      "minCredits": 0,
      "minBPCredits": 0,
      "prereqMode": "ALL"
    },
    {
      "code": "FPTCS22",
      "name": "Modelos de Información Constructiva",
      "trimester": 11,
      "position": 2,
      "credits": 3,
      "isBP": false,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "BPTPI07+FPTCS11",
      "prereqCodes": [
        "BPTPI07",
        "FPTCS11"
      ],
      "minCredits": 0,
      "minBPCredits": 0,
      "prereqMode": "ALL"
    },
    {
      "code": "FPTCS23",
      "name": "Proyectos en Acero",
      "trimester": 11,
      "position": 3,
      "credits": 3,
      "isBP": false,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "FPTCS14",
      "prereqCodes": [
        "FPTCS14"
      ],
      "minCredits": 0,
      "minBPCredits": 0,
      "prereqMode": "ALL"
    },
    {
      "code": "FPTSP24",
      "name": "Gerencia de la Construcción",
      "trimester": 11,
      "position": 4,
      "credits": 3,
      "isBP": false,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "FPTCS18 ó 57 cr BP",
      "prereqCodes": [
        "FPTCS18"
      ],
      "minCredits": 0,
      "minBPCredits": 57,
      "prereqMode": "ANY"
    },
    {
      "code": "FPS02",
      "name": "Seminario Profesional II",
      "trimester": 11,
      "position": 5,
      "credits": 3,
      "isBP": false,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "120 cr",
      "prereqCodes": [],
      "minCredits": 120,
      "minBPCredits": 0,
      "prereqMode": "ALL"
    },
    {
      "code": "FPTCS16",
      "name": "Ingeniería Ambiental",
      "trimester": 12,
      "position": 1,
      "credits": 3,
      "isBP": false,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "150 cr ó 57 cr BP",
      "prereqCodes": [],
      "minCredits": 150,
      "minBPCredits": 57,
      "prereqMode": "ANY"
    },
    {
      "code": "FPTCS20",
      "name": "Proyectos en Concreto",
      "trimester": 12,
      "position": 2,
      "credits": 3,
      "isBP": false,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "FPTCS18+FPTCS19",
      "prereqCodes": [
        "FPTCS18",
        "FPTCS19"
      ],
      "minCredits": 0,
      "minBPCredits": 0,
      "prereqMode": "ALL"
    },
    {
      "code": "FPTSP15",
      "name": "Ingeniería Económica",
      "trimester": 12,
      "position": 3,
      "credits": 3,
      "isBP": false,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "150 cr ó 57 cr BP",
      "prereqCodes": [],
      "minCredits": 150,
      "minBPCredits": 57,
      "prereqMode": "ANY"
    },
    {
      "code": "FPTSP14",
      "name": "Proyectos de Ingeniería",
      "trimester": 12,
      "position": 4,
      "credits": 3,
      "isBP": false,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "150 cr ó 57 cr BP",
      "prereqCodes": [],
      "minCredits": 150,
      "minBPCredits": 57,
      "prereqMode": "ANY"
    },
    {
      "code": "FGE05",
      "name": "Electiva",
      "trimester": 12,
      "position": 5,
      "credits": 3,
      "isBP": false,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "según electiva seleccionada",
      "prereqCodes": [],
      "minCredits": 0,
      "minBPCredits": 0,
      "prereqMode": "MANUAL",
      "isElectiveSlot": true,
      "electiveType": "libre"
    }
  ]
};
