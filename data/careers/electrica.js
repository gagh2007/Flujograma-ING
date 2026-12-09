// Fuente: Flujograma-Ingenieria-Electrica-Mayo-2026.pdf — página 1.
// Créditos: columna C de cada casilla; BP por prefijo BPT, convención del piloto.
// FGE## son claves internas únicas de las ranuras FGE; categoría libre es provisional (PDF sin subcategoría).
// No se han verificado Minors recomendados para esta carrera; lista vacía intencional.
// Fecha YYYY-MM cuando el PDF no indica día.
// Inglés IV: requisito externo conservado en prereqLabel y revisión manual, sin enlace a una materia fuera del plan.
// Requisitos adicionales (fuera de las 60 casillas, sin período asignado):
// BPTHE71 Servicio Comunitario, 0 créditos. Requisito: FGTHE01 y 90 créditos.
// FPTIE23 Defensa de Trabajo de Grado, 0 créditos. Requisito: FPTSP22.
// Créditos en blanco: FPTEN29, FPTEN30, FPTEN27 y FGE del XII (fila 4); null significa desconocido, NO cero.
// VIII subtotal 3 frente a 9 créditos visibles; IX subtotal 12 frente a 15 créditos visibles.
// El signo / en Física II y Teoría Electromagnética no se define en el PDF; se conserva y se marca revisión manual.
// FBPIN03 es requisito externo tal como figura. FBTIN04 (requisito de Inglés V) es código anterior de FBTLI14 según tabla de cambios en los PDF de Civil y Mecánica.
// FPS01/FPS02 son claves internas del código genérico FPS.
// FPTEN27 figura con 3 créditos en el PDF de Producción, pero el de Eléctrica deja su celda en blanco y su subtotal lo excluye; no se trasladan sin confirmación.
// PENDIENTE: no registrar en CAREERS hasta verificar los créditos/códigos faltantes.
export const electrica = {
  "id": "electrica",
  "name": "Ingeniería Eléctrica",
  "shortName": "ELÉCTRICA",
  "source": "Flujograma-Ingenieria-Electrica-Mayo-2026.pdf",
  "curriculumDate": "2026-05-22",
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
      "prereqLabel": "FBPIN03",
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
      "prereqLabel": "FBTIN04",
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
      "code": "BPTSP05",
      "name": "Algoritmos y Programación",
      "trimester": 3,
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
      "prereqLabel": "BPTFI01/BPTMI02",
      "prereqCodes": [
        "BPTFI01",
        "BPTMI02"
      ],
      "minCredits": 0,
      "minBPCredits": 0,
      "prereqMode": "MANUAL"
    },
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
    },
    {
      "code": "BPTEN02",
      "name": "Termodinámica I",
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
      "code": "BPTEN05",
      "name": "Redes Eléctricas II",
      "trimester": 5,
      "position": 3,
      "credits": 3,
      "isBP": true,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "BPTEN03",
      "prereqCodes": [
        "BPTEN03"
      ],
      "minCredits": 0,
      "minBPCredits": 0,
      "prereqMode": "ALL"
    },
    {
      "code": "BPTEN12",
      "name": "Arquitectura del Computador",
      "trimester": 5,
      "position": 4,
      "credits": 3,
      "isBP": true,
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
      "code": "FPTEN01",
      "name": "Electrónica Analógica I",
      "trimester": 6,
      "position": 3,
      "credits": 3,
      "isBP": false,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "BPTEN03",
      "prereqCodes": [
        "BPTEN03"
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
      "prereqLabel": "BPTMI03",
      "prereqCodes": [
        "BPTMI03"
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
      "code": "FPTEN04",
      "name": "Electrónica Analógica II",
      "trimester": 7,
      "position": 3,
      "credits": 3,
      "isBP": false,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "FPTEN01",
      "prereqCodes": [
        "FPTEN01"
      ],
      "minCredits": 0,
      "minBPCredits": 0,
      "prereqMode": "ALL"
    },
    {
      "code": "FPTEN06",
      "name": "Máquinas Eléctricas I",
      "trimester": 7,
      "position": 4,
      "credits": 3,
      "isBP": false,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "BPTEN05",
      "prereqCodes": [
        "BPTEN05"
      ],
      "minCredits": 0,
      "minBPCredits": 0,
      "prereqMode": "ALL"
    },
    {
      "code": "BPTMI10",
      "name": "Matemáticas Avanzadas para Ingeniería",
      "trimester": 7,
      "position": 5,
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
      "code": "BPTEN11",
      "name": "Análisis de Señales",
      "trimester": 8,
      "position": 1,
      "credits": 3,
      "isBP": true,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "BPTMI10+BPTEN03",
      "prereqCodes": [
        "BPTMI10",
        "BPTEN03"
      ],
      "minCredits": 0,
      "minBPCredits": 0,
      "prereqMode": "ALL"
    },
    {
      "code": "FPTEN09",
      "name": "Máquinas Eléctricas II",
      "trimester": 8,
      "position": 2,
      "credits": 3,
      "isBP": false,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "FPTEN06",
      "prereqCodes": [
        "FPTEN06"
      ],
      "minCredits": 0,
      "minBPCredits": 0,
      "prereqMode": "ALL"
    },
    {
      "code": "FPTEN29",
      "name": "Fundamentos de Energías Renovables",
      "trimester": 8,
      "position": 3,
      "credits": null,
      "isBP": false,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "75 cr",
      "prereqCodes": [],
      "minCredits": 75,
      "minBPCredits": 0,
      "prereqMode": "ALL"
    },
    {
      "code": "FPTEN30",
      "name": "Eficiencia Energética",
      "trimester": 8,
      "position": 4,
      "credits": null,
      "isBP": false,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "75 cr",
      "prereqCodes": [],
      "minCredits": 75,
      "minBPCredits": 0,
      "prereqMode": "ALL"
    },
    {
      "code": "FGE03",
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
      "code": "FPTEN22",
      "name": "Instrumentación y Control",
      "trimester": 9,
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
      "code": "FPTEN19",
      "name": "Control",
      "trimester": 9,
      "position": 2,
      "credits": 3,
      "isBP": false,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "BPTEN11",
      "prereqCodes": [
        "BPTEN11"
      ],
      "minCredits": 0,
      "minBPCredits": 0,
      "prereqMode": "ALL"
    },
    {
      "code": "FPTEN24",
      "name": "Comunicaciones",
      "trimester": 9,
      "position": 3,
      "credits": 3,
      "isBP": false,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "BPTEN11",
      "prereqCodes": [
        "BPTEN11"
      ],
      "minCredits": 0,
      "minBPCredits": 0,
      "prereqMode": "ALL"
    },
    {
      "code": "BPTEN10",
      "name": "Teoría Electromagnética",
      "trimester": 9,
      "position": 4,
      "credits": 3,
      "isBP": true,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "BPTMI05/BPTFI03",
      "prereqCodes": [
        "BPTMI05",
        "BPTFI03"
      ],
      "minCredits": 0,
      "minBPCredits": 0,
      "prereqMode": "MANUAL"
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
      "code": "FPTEN23",
      "name": "Sistemas de Redes",
      "trimester": 10,
      "position": 1,
      "credits": 3,
      "isBP": false,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "BPTFI02 ó 57 cr BP",
      "prereqCodes": [
        "BPTFI02"
      ],
      "minCredits": 0,
      "minBPCredits": 57,
      "prereqMode": "ANY"
    },
    {
      "code": "FPTEN31",
      "name": "Automatización y Control",
      "trimester": 10,
      "position": 2,
      "credits": 3,
      "isBP": false,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "FPTEN22",
      "prereqCodes": [
        "FPTEN22"
      ],
      "minCredits": 0,
      "minBPCredits": 0,
      "prereqMode": "ALL"
    },
    {
      "code": "FPTEN26",
      "name": "Procesamiento Digital de Señales",
      "trimester": 10,
      "position": 3,
      "credits": 3,
      "isBP": false,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "BPTEN11 ó 57 cr BP",
      "prereqCodes": [
        "BPTEN11"
      ],
      "minCredits": 0,
      "minBPCredits": 57,
      "prereqMode": "ANY"
    },
    {
      "code": "FPTEN10",
      "name": "Sistemas de Potencia I",
      "trimester": 10,
      "position": 4,
      "credits": 3,
      "isBP": false,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "FPTEN06 ó 57 cr BP",
      "prereqCodes": [
        "FPTEN06"
      ],
      "minCredits": 0,
      "minBPCredits": 57,
      "prereqMode": "ANY"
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
      "code": "FPTEN27",
      "name": "Robótica Industrial",
      "trimester": 11,
      "position": 1,
      "credits": null,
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
      "code": "FPTEN13",
      "name": "Electrónica Industrial",
      "trimester": 11,
      "position": 2,
      "credits": 3,
      "isBP": false,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "FPTEN04",
      "prereqCodes": [
        "FPTEN04"
      ],
      "minCredits": 0,
      "minBPCredits": 0,
      "prereqMode": "ALL"
    },
    {
      "code": "FPTEN28",
      "name": "Conversión y Almacenamiento de Energía",
      "trimester": 11,
      "position": 3,
      "credits": 3,
      "isBP": false,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "75 cr",
      "prereqCodes": [],
      "minCredits": 75,
      "minBPCredits": 0,
      "prereqMode": "ALL"
    },
    {
      "code": "FPTEN14",
      "name": "Sistemas de Potencia II",
      "trimester": 11,
      "position": 4,
      "credits": 3,
      "isBP": false,
      "status": "No la he cursado",
      "period": null,
      "grade": null,
      "prereqLabel": "FPTEN10",
      "prereqCodes": [
        "FPTEN10"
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
      "code": "FPTSP14",
      "name": "Proyecto de Ingeniería",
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
      "code": "FPTSP15",
      "name": "Ingeniería Económica",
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
      "code": "FPTCS16",
      "name": "Ingeniería Ambiental",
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
      "credits": null,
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
