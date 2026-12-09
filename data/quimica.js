// Fuente: Flujograma-Ingenieria-Quimica-marzo-2026.pdf — página 1.
// Créditos: columna C de cada casilla; BP por prefijo BPT, convención del piloto.
// FGE## son claves internas únicas de las ranuras FGE; categoría libre es provisional (PDF sin subcategoría).
// No se han verificado Minors recomendados para esta carrera; lista vacía intencional.
// Fecha YYYY-MM cuando el PDF no indica día.
// Inglés IV: requisito externo conservado en prereqLabel y revisión manual, sin enlace a una materia fuera del plan.
// Requisitos adicionales (fuera de las 60 casillas, sin período asignado):
// BPTHE71 Servicio Comunitario, 0 créditos. Requisito: FGTHE01.
// FPTIQ04 Defensa de Trabajo de Grado, 0 créditos. Requisito: FPTSP22.
// IX muestra subtotal 12, pero las cinco casillas muestran 3 cada una.
// El pie indica Reactores II y Venezuela: Identidad y Contexto obligatorias desde 2425-1.
// Créditos faltantes completados con 3 por asignatura según confirmación de la usuaria; no verificados de forma independiente.
// Casillas completadas: FPS01, FPTQI01.
// Reactores II permanece en el flujograma oficial; código interno SIN_CODIGO_REACTORES_II, no oficial. La usuaria informa que no figura en la oferta anual. Revisión manual hasta aclaración institucional; no se elimina ni se sustituye.
export const quimica = {
  "id": "quimica",
  "name": "Ingeniería Química",
  "shortName": "QUÍMICA",
  "source": "Flujograma-Ingenieria-Quimica-marzo-2026.pdf",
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
      "code": "FBTHE05",
      "name": "Investigación y Sustentabilidad",
      "trimester": 2,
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
      "code": "FBTEM02",
      "name": "Ideas Emprendedoras",
      "trimester": 3,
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
      "code": "BPTQI23",
      "name": "Química General II",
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
      "code": "BPTQI22",
      "name": "Laboratorio de Química General I",
      "trimester": 3,
      "position": 5,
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
      "code": "BPTSP05",
      "name": "Algoritmos y Programación",
      "trimester": 4,
      "position": 4,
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
      "code": "BPTQI01",
      "name": "Laboratorio de Química General II",
      "trimester": 4,
      "position": 5,
      "credits": 3,
      "isBP": true,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "BPTQI23+BPTQI22",
      "prereqCodes": [
        "BPTQI23",
        "BPTQI22"
      ],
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
      "name": "Balances de Masa y Energía I",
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
      "code": "BPTEN16",
      "name": "Métodos Numéricos para Ingeniería Química",
      "trimester": 5,
      "position": 4,
      "credits": 3,
      "isBP": true,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "BPTSP05+BPTMI02",
      "prereqCodes": [
        "BPTSP05",
        "BPTMI02"
      ],
      "minCredits": 0,
      "minBPCredits": 0,
      "prereqMode": "ALL"
    },
    {
      "code": "BPTQI11",
      "name": "Química Orgánica I",
      "trimester": 5,
      "position": 5,
      "credits": 3,
      "isBP": true,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "BPTQI23",
      "prereqCodes": [
        "BPTQI23"
      ],
      "minCredits": 0,
      "minBPCredits": 0,
      "prereqMode": "ALL"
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
      "code": "BPTEN04",
      "name": "Balances de Masa y Energía II",
      "trimester": 6,
      "position": 3,
      "credits": 3,
      "isBP": true,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "BPTEN01+BPTEN16",
      "prereqCodes": [
        "BPTEN01",
        "BPTEN16"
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
      "code": "BPTQI15",
      "name": "Química Orgánica II",
      "trimester": 6,
      "position": 5,
      "credits": 3,
      "isBP": true,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "BPTQI11",
      "prereqCodes": [
        "BPTQI11"
      ],
      "minCredits": 0,
      "minBPCredits": 0,
      "prereqMode": "ALL"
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
      "code": "FBTHE11",
      "name": "Venezuela: Identidad y Contexto",
      "trimester": 7,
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
      "code": "BPTEN09",
      "name": "Termodinámica II",
      "trimester": 7,
      "position": 3,
      "credits": 3,
      "isBP": true,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "BPTEN04",
      "prereqCodes": [
        "BPTEN04"
      ],
      "minCredits": 0,
      "minBPCredits": 0,
      "prereqMode": "ALL"
    },
    {
      "code": "BPTEN13",
      "name": "Transferencia de Calor",
      "trimester": 7,
      "position": 4,
      "credits": 3,
      "isBP": true,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "BPTEN02+BPTEN14",
      "prereqCodes": [
        "BPTEN02",
        "BPTEN14"
      ],
      "minCredits": 0,
      "minBPCredits": 0,
      "prereqMode": "ALL"
    },
    {
      "code": "BPTQI02",
      "name": "Laboratorio de Química Orgánica",
      "trimester": 7,
      "position": 5,
      "credits": 3,
      "isBP": true,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "BPTQI15+BPTQI01",
      "prereqCodes": [
        "BPTQI15",
        "BPTQI01"
      ],
      "minCredits": 0,
      "minBPCredits": 0,
      "prereqMode": "ALL"
    },
    {
      "code": "BPTMI06",
      "name": "Estadística para Ingenieros I",
      "trimester": 8,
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
      "code": "FGE01",
      "name": "Electiva",
      "trimester": 8,
      "position": 2,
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
      "code": "BPTQI16",
      "name": "Fisicoquímica",
      "trimester": 8,
      "position": 3,
      "credits": 3,
      "isBP": true,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "BPTFI03+BPTEN09",
      "prereqCodes": [
        "BPTFI03",
        "BPTEN09"
      ],
      "minCredits": 0,
      "minBPCredits": 0,
      "prereqMode": "ALL"
    },
    {
      "code": "FPTEN16",
      "name": "Transferencia de Masa",
      "trimester": 8,
      "position": 4,
      "credits": 3,
      "isBP": false,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "BPTEN13+BPTEN09",
      "prereqCodes": [
        "BPTEN13",
        "BPTEN09"
      ],
      "minCredits": 0,
      "minBPCredits": 0,
      "prereqMode": "ALL"
    },
    {
      "code": "FPTEN05",
      "name": "Laboratorio de Fluidos y Calor",
      "trimester": 8,
      "position": 5,
      "credits": 3,
      "isBP": false,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "BPTEN13",
      "prereqCodes": [
        "BPTEN13"
      ],
      "minCredits": 0,
      "minBPCredits": 0,
      "prereqMode": "ALL"
    },
    {
      "code": "FPTSP22",
      "name": "Taller de Trabajo de Grado",
      "trimester": 9,
      "position": 1,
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
      "code": "FGE02",
      "name": "Electiva",
      "trimester": 9,
      "position": 2,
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
      "code": "FPTEN08",
      "name": "Reactores I",
      "trimester": 9,
      "position": 3,
      "credits": 3,
      "isBP": false,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "BPTQI16",
      "prereqCodes": [
        "BPTQI16"
      ],
      "minCredits": 0,
      "minBPCredits": 0,
      "prereqMode": "ALL"
    },
    {
      "code": "FPTEN17",
      "name": "Procesos de Separación I",
      "trimester": 9,
      "position": 4,
      "credits": 3,
      "isBP": false,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "FPTEN16",
      "prereqCodes": [
        "FPTEN16"
      ],
      "minCredits": 0,
      "minBPCredits": 0,
      "prereqMode": "ALL"
    },
    {
      "code": "BPTPI08",
      "name": "Ciencia e Ingeniería de los Materiales",
      "trimester": 9,
      "position": 5,
      "credits": 3,
      "isBP": true,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "BPTQI11",
      "prereqCodes": [
        "BPTQI11"
      ],
      "minCredits": 0,
      "minBPCredits": 0,
      "prereqMode": "ALL"
    },
    {
      "code": "FPTEN22",
      "name": "Instrumentación y Control",
      "trimester": 10,
      "position": 1,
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
      "code": "FPS01",
      "name": "Seminario Profesional",
      "trimester": 10,
      "position": 2,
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
      "code": "SIN_CODIGO_REACTORES_II",
      "name": "Reactores II",
      "trimester": 10,
      "position": 3,
      "credits": 3,
      "isBP": false,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "FPTEN08 · Código y oferta anual por confirmar",
      "prereqCodes": [
        "FPTEN08"
      ],
      "minCredits": 0,
      "minBPCredits": 0,
      "prereqMode": "MANUAL"
    },
    {
      "code": "FPTEN18",
      "name": "Procesos de Separación II",
      "trimester": 10,
      "position": 4,
      "credits": 3,
      "isBP": false,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "FPTEN16",
      "prereqCodes": [
        "FPTEN16"
      ],
      "minCredits": 0,
      "minBPCredits": 0,
      "prereqMode": "ALL"
    },
    {
      "code": "FPTQI01",
      "name": "Laboratorio de Fisicoquímica",
      "trimester": 10,
      "position": 5,
      "credits": 3,
      "isBP": false,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "BPTQI16+BPTQI02",
      "prereqCodes": [
        "BPTQI16",
        "BPTQI02"
      ],
      "minCredits": 0,
      "minBPCredits": 0,
      "prereqMode": "ALL"
    },
    {
      "code": "FPTEN34",
      "name": "Control de Procesos IQ",
      "trimester": 11,
      "position": 1,
      "credits": 3,
      "isBP": false,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "FPTEN22+BPTEN16",
      "prereqCodes": [
        "FPTEN22",
        "BPTEN16"
      ],
      "minCredits": 0,
      "minBPCredits": 0,
      "prereqMode": "ALL"
    },
    {
      "code": "FGE03",
      "name": "Electiva",
      "trimester": 11,
      "position": 2,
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
      "code": "FPTEN33",
      "name": "Diseño de Procesos Químicos",
      "trimester": 11,
      "position": 3,
      "credits": 3,
      "isBP": false,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "FPTEN17",
      "prereqCodes": [
        "FPTEN17"
      ],
      "minCredits": 0,
      "minBPCredits": 0,
      "prereqMode": "ALL"
    },
    {
      "code": "FPTEN20",
      "name": "Laboratorio de Ingeniería Química",
      "trimester": 11,
      "position": 4,
      "credits": 3,
      "isBP": false,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "FPTEN17+FPTEN18",
      "prereqCodes": [
        "FPTEN17",
        "FPTEN18"
      ],
      "minCredits": 0,
      "minBPCredits": 0,
      "prereqMode": "ALL"
    },
    {
      "code": "FPTPI10",
      "name": "Aseguramiento de la Calidad",
      "trimester": 11,
      "position": 5,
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
      "code": "FGE04",
      "name": "Electiva",
      "trimester": 12,
      "position": 2,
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
      "position": 3,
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
      "code": "FPTSP15",
      "name": "Ingeniería Económica",
      "trimester": 12,
      "position": 5,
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
    }
  ]
};
