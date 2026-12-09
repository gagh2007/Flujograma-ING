// Fuente: Flujograma-Ingenieria-de-Produccion-marzo-2026.pdf — página 1.
// Créditos: columna C de cada casilla; BP por prefijo BPT, convención del piloto.
// FGE## son claves internas únicas de las ranuras FGE; categoría libre es provisional (PDF sin subcategoría).
// No se han verificado Minors recomendados para esta carrera; lista vacía intencional.
// Fecha YYYY-MM cuando el PDF no indica día.
// Inglés IV: requisito externo conservado en prereqLabel y revisión manual, sin enlace a una materia fuera del plan.
// Requisitos adicionales (fuera de las 60 casillas, sin período asignado):
// BPTHE71 Servicio Comunitario, 0 créditos. Requisito: FGTHE01 + 90 créditos.
// FPTIP04 Defensa de Trabajo de Grado, 0 créditos. Requisito: FPTSP22.
// El subtotal del trimestre IX indica 12, pero las cinco casillas indican 3 cada una (15). Se conservan los créditos individuales.
// FPSXX## es código genérico; FPS01/FPS02 son identificadores internos, no códigos oficiales de asignaturas. La tabla de equivalencias denomina Seminario Profesional II al segundo.
// Los requisitos (A+B) ó 57 BP se conservan literalmente y quedan en revisión manual porque ANY de la app significaría A ó B ó 57 BP.
export const produccion = {
  "id": "produccion",
  "name": "Ingeniería de Producción",
  "shortName": "PRODUCCIÓN",
  "source": "Flujograma-Ingenieria-de-Produccion-marzo-2026.pdf",
  "curriculumDate": "2026-03",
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
      "code": "FBTSP04",
      "name": "Pensamiento Computacional",
      "trimester": 1,
      "position": 3,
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
      "code": "FBTLI14",
      "name": "Inglés IV",
      "trimester": 1,
      "position": 5,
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
      "code": "BPTQI21",
      "name": "Química General I",
      "trimester": 2,
      "position": 3,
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
      "code": "FBTLI15",
      "name": "Inglés V",
      "trimester": 2,
      "position": 5,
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
      "code": "BPTQI22",
      "name": "Laboratorio de Química General I",
      "trimester": 3,
      "position": 3,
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
      "code": "BPTSP05",
      "name": "Algoritmos y Programación",
      "trimester": 3,
      "position": 5,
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
      "code": "BPTEN02",
      "name": "Termodinámica I",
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
      "code": "BPTPI02",
      "name": "Mecánica I",
      "trimester": 4,
      "position": 4,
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
      "code": "BPTFI03",
      "name": "Física III",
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
      "code": "BPTEN01",
      "name": "Balance de Masa y Energía I",
      "trimester": 5,
      "position": 3,
      "credits": 3,
      "isBP": true,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "BPTEN02+BPTQI21",
      "prereqCodes": [
        "BPTEN02",
        "BPTQI21"
      ],
      "minCredits": 0,
      "minBPCredits": 0,
      "prereqMode": "ALL"
    },
    {
      "code": "BPTPI04",
      "name": "Mecánica de Sólidos I",
      "trimester": 5,
      "position": 4,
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
      "code": "BPTFI04",
      "name": "Laboratorio de Física",
      "trimester": 6,
      "position": 2,
      "credits": 3,
      "isBP": true,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "BPTFI03",
      "prereqCodes": [
        "BPTFI03"
      ],
      "minCredits": 0,
      "minBPCredits": 0,
      "prereqMode": "ALL"
    },
    {
      "code": "BPTMI06",
      "name": "Estadística para Ingenieros I",
      "trimester": 6,
      "position": 3,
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
      "code": "BPTEN14",
      "name": "Mecánica de Fluidos I",
      "trimester": 6,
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
      "code": "FPTEN03",
      "name": "Electromecánica",
      "trimester": 7,
      "position": 2,
      "credits": 3,
      "isBP": false,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "BPTFI03",
      "prereqCodes": [
        "BPTFI03"
      ],
      "minCredits": 0,
      "minBPCredits": 0,
      "prereqMode": "ALL"
    },
    {
      "code": "BPTMI07",
      "name": "Estadística para Ingenieros II",
      "trimester": 7,
      "position": 3,
      "credits": 3,
      "isBP": true,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "BPTMI06+BPTMI03",
      "prereqCodes": [
        "BPTMI06",
        "BPTMI03"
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
    },
    {
      "code": "FPTPI08",
      "name": "Sistemas de Producción",
      "trimester": 7,
      "position": 5,
      "credits": 3,
      "isBP": false,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "BPTMI06",
      "prereqCodes": [
        "BPTMI06"
      ],
      "minCredits": 0,
      "minBPCredits": 0,
      "prereqMode": "ALL"
    },
    {
      "code": "FPTPI09",
      "name": "Gestión de la Cadena de Suministro I",
      "trimester": 8,
      "position": 1,
      "credits": 3,
      "isBP": false,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "FPTSP17",
      "prereqCodes": [
        "FPTSP17"
      ],
      "minCredits": 0,
      "minBPCredits": 0,
      "prereqMode": "ALL"
    },
    {
      "code": "BPTMK01",
      "name": "Mercadeo",
      "trimester": 8,
      "position": 2,
      "credits": 3,
      "isBP": true,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "90 cr",
      "prereqCodes": [],
      "minCredits": 90,
      "minBPCredits": 0,
      "prereqMode": "ALL"
    },
    {
      "code": "BPTPI06",
      "name": "Materiales",
      "trimester": 8,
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
      "code": "FPTSP19",
      "name": "Optimización II",
      "trimester": 8,
      "position": 4,
      "credits": 3,
      "isBP": false,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "FPTSP17",
      "prereqCodes": [
        "FPTSP17"
      ],
      "minCredits": 0,
      "minBPCredits": 0,
      "prereqMode": "ALL"
    },
    {
      "code": "FPTEN22",
      "name": "Instrumentación y Control",
      "trimester": 8,
      "position": 5,
      "credits": 3,
      "isBP": false,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "BPTFI04",
      "prereqCodes": [
        "BPTFI04"
      ],
      "minCredits": 0,
      "minBPCredits": 0,
      "prereqMode": "ALL"
    },
    {
      "code": "FPTPI12",
      "name": "Gestión de la Cadena de Suministro II",
      "trimester": 9,
      "position": 1,
      "credits": 3,
      "isBP": false,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "FPTPI09",
      "prereqCodes": [
        "FPTPI09"
      ],
      "minCredits": 0,
      "minBPCredits": 0,
      "prereqMode": "ALL"
    },
    {
      "code": "FPTMI21",
      "name": "Modelos Estocásticos",
      "trimester": 9,
      "position": 2,
      "credits": 3,
      "isBP": false,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "BPTMI06",
      "prereqCodes": [
        "BPTMI06"
      ],
      "minCredits": 0,
      "minBPCredits": 0,
      "prereqMode": "ALL"
    },
    {
      "code": "FPTPI02",
      "name": "Mantenimiento",
      "trimester": 9,
      "position": 3,
      "credits": 3,
      "isBP": false,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "BPTMI06",
      "prereqCodes": [
        "BPTMI06"
      ],
      "minCredits": 0,
      "minBPCredits": 0,
      "prereqMode": "ALL"
    },
    {
      "code": "FPTSP22",
      "name": "Taller de Trabajo de Grado",
      "trimester": 9,
      "position": 4,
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
      "code": "FPTPI06",
      "name": "Procesos de Fabricación I",
      "trimester": 9,
      "position": 5,
      "credits": 3,
      "isBP": false,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "BPTPI06",
      "prereqCodes": [
        "BPTPI06"
      ],
      "minCredits": 0,
      "minBPCredits": 0,
      "prereqMode": "ALL"
    },
    {
      "code": "FPTSP20",
      "name": "Simulación",
      "trimester": 10,
      "position": 1,
      "credits": 3,
      "isBP": false,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "BPTMI06",
      "prereqCodes": [
        "BPTMI06"
      ],
      "minCredits": 0,
      "minBPCredits": 0,
      "prereqMode": "ALL"
    },
    {
      "code": "FPTPI16",
      "name": "Inteligencia de Negocios",
      "trimester": 10,
      "position": 2,
      "credits": 3,
      "isBP": false,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "FPTPI09",
      "prereqCodes": [
        "FPTPI09"
      ],
      "minCredits": 0,
      "minBPCredits": 0,
      "prereqMode": "ALL"
    },
    {
      "code": "FPTPI10",
      "name": "Aseguramiento de la Calidad",
      "trimester": 10,
      "position": 3,
      "credits": 3,
      "isBP": false,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "BPTMI06 ó 57 cr BP",
      "prereqCodes": [
        "BPTMI06"
      ],
      "minCredits": 0,
      "minBPCredits": 57,
      "prereqMode": "ANY"
    },
    {
      "code": "FPS01",
      "name": "Seminario Profesional",
      "trimester": 10,
      "position": 4,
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
      "code": "FGE03",
      "name": "Electiva",
      "trimester": 10,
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
      "code": "FPTPI13",
      "name": "Productividad y Medición del Trabajo",
      "trimester": 11,
      "position": 1,
      "credits": 3,
      "isBP": false,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "FPTPI08+FPTPI06 ó 57 cr BP",
      "prereqCodes": [
        "FPTPI08",
        "FPTPI06"
      ],
      "minCredits": 0,
      "minBPCredits": 57,
      "prereqMode": "MANUAL"
    },
    {
      "code": "FPTPI14",
      "name": "Planificación y Control de la Producción",
      "trimester": 11,
      "position": 2,
      "credits": 3,
      "isBP": false,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "FPTPI08+FPTPI06 ó 57 cr BP",
      "prereqCodes": [
        "FPTPI08",
        "FPTPI06"
      ],
      "minCredits": 0,
      "minBPCredits": 57,
      "prereqMode": "MANUAL"
    },
    {
      "code": "FPTPI15",
      "name": "Plantas Industriales",
      "trimester": 11,
      "position": 3,
      "credits": 3,
      "isBP": false,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "BPTPI06 ó 57 cr BP",
      "prereqCodes": [
        "BPTPI06"
      ],
      "minCredits": 0,
      "minBPCredits": 57,
      "prereqMode": "ANY"
    },
    {
      "code": "FPTEN27",
      "name": "Robótica Industrial",
      "trimester": 11,
      "position": 4,
      "credits": 3,
      "isBP": false,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "BPTSP05",
      "prereqCodes": [
        "BPTSP05"
      ],
      "minCredits": 0,
      "minBPCredits": 0,
      "prereqMode": "ALL"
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
      "code": "FPTSP14",
      "name": "Proyectos de Ingeniería",
      "trimester": 12,
      "position": 2,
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
      "code": "FGE04",
      "name": "Electiva",
      "trimester": 12,
      "position": 4,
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
