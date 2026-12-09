// Catálogo oficial verificado por las URLs individuales. recommendedFor es una sugerencia de la app, no una aprobación institucional.
// credits: null = UC no verificadas. prerequisitesByCareer: requisitos publicados en los flujogramas disponibles; ausencia no significa sin prelación.
// requirements: grupos de N materias distintas; las alternativas no se cuentan doble.
// Los ejemplos ficticios anteriores dejan de ofrecerse; sus asignaciones históricas se conservan en el perfil.
export const MINORS = [
  {
    "id": "desarrollo_software",
    "name": "Desarrollo de Software",
    "faculty": "Ingeniería",
    "description": "Asignaturas publicadas por UNIMET. Recomendación orientativa por afinidad académica, no restricción de acceso.",
    "requiredCount": 4,
    "relatedCareers": [
      "sistemas"
    ],
    "recommendedFor": [
      "sistemas"
    ],
    "source": "https://www.unimet.edu.ve/minors/desarrollo-de-software/",
    "requirements": [
      {
        "count": 1,
        "codes": [
          "BPTSP05"
        ]
      },
      {
        "count": 1,
        "codes": [
          "BPTSP06"
        ]
      },
      {
        "count": 1,
        "codes": [
          "FPTSP01"
        ]
      },
      {
        "count": 1,
        "codes": [
          "FPTSP04"
        ]
      }
    ],
    "courses": [
      {
        "code": "BPTSP05",
        "name": "Algoritmos y Programación",
        "credits": 3,
        "prerequisitesByCareer": {
          "electrica": {
            "prereqLabel": "FBTSP04",
            "prereqCodes": [
              "FBTSP04"
            ],
            "minCredits": 0,
            "minBPCredits": 0,
            "prereqMode": "ALL"
          },
          "mecanica": {
            "prereqLabel": "FBTSP04",
            "prereqCodes": [
              "FBTSP04"
            ],
            "minCredits": 0,
            "minBPCredits": 0,
            "prereqMode": "ALL"
          },
          "sistemas": {
            "prereqLabel": "FBTSP04",
            "prereqCodes": [
              "FBTSP04"
            ],
            "minCredits": 0,
            "minBPCredits": 0,
            "prereqMode": "ALL"
          },
          "produccion": {
            "prereqLabel": "FBTSP04",
            "prereqCodes": [
              "FBTSP04"
            ],
            "minCredits": 0,
            "minBPCredits": 0,
            "prereqMode": "ALL"
          },
          "civil": {
            "prereqLabel": "FBTSP04",
            "prereqCodes": [
              "FBTSP04"
            ],
            "minCredits": 0,
            "minBPCredits": 0,
            "prereqMode": "ALL"
          },
          "quimica": {
            "prereqLabel": "FBTSP04",
            "prereqCodes": [
              "FBTSP04"
            ],
            "minCredits": 0,
            "minBPCredits": 0,
            "prereqMode": "ALL"
          }
        },
        "prereqLabel": "Ver requisito por carrera"
      },
      {
        "code": "BPTSP06",
        "name": "Estructuras de Datos",
        "credits": 3,
        "prerequisitesByCareer": {
          "sistemas": {
            "prereqLabel": "BPTSP05",
            "prereqCodes": [
              "BPTSP05"
            ],
            "minCredits": 0,
            "minBPCredits": 0,
            "prereqMode": "ALL"
          }
        },
        "prereqLabel": "Ver requisito por carrera"
      },
      {
        "code": "FPTSP01",
        "name": "Bases de Datos I",
        "credits": 3,
        "prerequisitesByCareer": {
          "sistemas": {
            "prereqLabel": "BPTSP06",
            "prereqCodes": [
              "BPTSP06"
            ],
            "minCredits": 0,
            "minBPCredits": 0,
            "prereqMode": "ALL"
          }
        },
        "prereqLabel": "Ver requisito por carrera"
      },
      {
        "code": "FPTSP04",
        "name": "Sistemas de Información",
        "credits": 3,
        "prerequisitesByCareer": {
          "sistemas": {
            "prereqLabel": "BPTSP06",
            "prereqCodes": [
              "BPTSP06"
            ],
            "minCredits": 0,
            "minBPCredits": 0,
            "prereqMode": "ALL"
          }
        },
        "prereqLabel": "Ver requisito por carrera"
      }
    ]
  },
  {
    "id": "blockchain_sistemas_distribuidos",
    "name": "Blockchain y Sistemas Distribuidos",
    "faculty": "Ingeniería",
    "description": "Asignaturas publicadas por UNIMET. Recomendación orientativa por afinidad académica, no restricción de acceso.",
    "requiredCount": 3,
    "relatedCareers": [
      "sistemas"
    ],
    "recommendedFor": [
      "sistemas"
    ],
    "source": "https://www.unimet.edu.ve/minors/blockchain-y-sistemas-distribuidos/",
    "requirements": [
      {
        "count": 1,
        "codes": [
          "BPTSP04"
        ]
      },
      {
        "count": 1,
        "codes": [
          "FPTEN23"
        ]
      },
      {
        "count": 1,
        "codes": [
          "FPTSP18"
        ]
      }
    ],
    "courses": [
      {
        "code": "BPTSP04",
        "name": "Sistemas Operativos",
        "credits": 3,
        "prerequisitesByCareer": {
          "sistemas": {
            "prereqLabel": "BPTSP03",
            "prereqCodes": [
              "BPTSP03"
            ],
            "minCredits": 0,
            "minBPCredits": 0,
            "prereqMode": "ALL"
          }
        },
        "prereqLabel": "Ver requisito por carrera"
      },
      {
        "code": "FPTEN23",
        "name": "Sistemas de Redes",
        "credits": 3,
        "prerequisitesByCareer": {
          "electrica": {
            "prereqLabel": "BPTFI02 ó 57 cr BP",
            "prereqCodes": [
              "BPTFI02"
            ],
            "minCredits": 0,
            "minBPCredits": 57,
            "prereqMode": "ANY"
          },
          "sistemas": {
            "prereqLabel": "BPTFI02 o 57 cr BP",
            "prereqCodes": [
              "BPTFI02"
            ],
            "minCredits": 0,
            "minBPCredits": 57,
            "prereqMode": "ANY"
          }
        },
        "prereqLabel": "Ver requisito por carrera"
      },
      {
        "code": "FPTSP18",
        "name": "Seguridad de la Información",
        "credits": 3,
        "prerequisitesByCareer": {
          "sistemas": {
            "prereqLabel": "FPTEN23 o 57 cr BP",
            "prereqCodes": [
              "FPTEN23"
            ],
            "minCredits": 0,
            "minBPCredits": 57,
            "prereqMode": "ANY"
          }
        },
        "prereqLabel": "Ver requisito por carrera"
      }
    ]
  },
  {
    "id": "analisis_datos",
    "name": "Análisis de Datos",
    "faculty": "Ingeniería",
    "description": "Asignaturas publicadas por UNIMET. Recomendación orientativa por afinidad académica, no restricción de acceso.",
    "requiredCount": 4,
    "relatedCareers": [
      "sistemas",
      "produccion"
    ],
    "recommendedFor": [
      "sistemas",
      "produccion"
    ],
    "source": "https://www.unimet.edu.ve/minors/analisis-de-datos/",
    "requirements": [
      {
        "count": 1,
        "codes": [
          "FPTSP26"
        ]
      },
      {
        "count": 1,
        "codes": [
          "FPTSP27"
        ]
      },
      {
        "count": 1,
        "codes": [
          "FPTSP25"
        ]
      },
      {
        "count": 1,
        "codes": [
          "FPTPI16"
        ]
      }
    ],
    "courses": [
      {
        "code": "FPTSP26",
        "name": "Bases de Datos II",
        "credits": 3,
        "prerequisitesByCareer": {
          "sistemas": {
            "prereqLabel": "FPTSP01",
            "prereqCodes": [
              "FPTSP01"
            ],
            "minCredits": 0,
            "minBPCredits": 0,
            "prereqMode": "ALL"
          }
        },
        "prereqLabel": "Ver requisito por carrera"
      },
      {
        "code": "FPTSP27",
        "name": "Análisis de Datos",
        "credits": 3,
        "prerequisitesByCareer": {
          "sistemas": {
            "prereqLabel": "BPTMI07 o 57 cr BP",
            "prereqCodes": [
              "BPTMI07"
            ],
            "minCredits": 0,
            "minBPCredits": 57,
            "prereqMode": "ANY"
          }
        },
        "prereqLabel": "Ver requisito por carrera"
      },
      {
        "code": "FPTSP25",
        "name": "Computación Emergente",
        "credits": 3,
        "prerequisitesByCareer": {
          "sistemas": {
            "prereqLabel": "BPTMI31 o 57 cr BP",
            "prereqCodes": [
              "BPTMI31"
            ],
            "minCredits": 0,
            "minBPCredits": 57,
            "prereqMode": "ANY"
          }
        },
        "prereqLabel": "Ver requisito por carrera"
      },
      {
        "code": "FPTPI16",
        "name": "Inteligencia de Negocios",
        "credits": 3,
        "prerequisitesByCareer": {
          "produccion": {
            "prereqLabel": "FPTPI09",
            "prereqCodes": [
              "FPTPI09"
            ],
            "minCredits": 0,
            "minBPCredits": 0,
            "prereqMode": "ALL"
          }
        },
        "prereqLabel": "Ver requisito por carrera"
      }
    ]
  },
  {
    "id": "investigacion_operaciones",
    "name": "Investigación de Operaciones",
    "faculty": "Ingeniería",
    "description": "Asignaturas publicadas por UNIMET. Recomendación orientativa por afinidad académica, no restricción de acceso.",
    "requiredCount": 5,
    "relatedCareers": [
      "sistemas",
      "produccion"
    ],
    "recommendedFor": [
      "sistemas",
      "produccion"
    ],
    "source": "https://www.unimet.edu.ve/minors/investigacion-de-operaciones/",
    "requirements": [
      {
        "count": 1,
        "codes": [
          "FPTSP17",
          "BPTMA31"
        ]
      },
      {
        "count": 1,
        "codes": [
          "FPTSP19"
        ]
      },
      {
        "count": 1,
        "codes": [
          "FPTMI21"
        ]
      },
      {
        "count": 1,
        "codes": [
          "FPTSP20"
        ]
      },
      {
        "count": 1,
        "codes": [
          "FPTAK03"
        ]
      }
    ],
    "courses": [
      {
        "code": "FPTSP17",
        "name": "Optimización I",
        "credits": 3,
        "prerequisitesByCareer": {
          "sistemas": {
            "prereqLabel": "BPTMI11",
            "prereqCodes": [
              "BPTMI11"
            ],
            "minCredits": 0,
            "minBPCredits": 0,
            "prereqMode": "ALL"
          },
          "produccion": {
            "prereqLabel": "BPTMI11",
            "prereqCodes": [
              "BPTMI11"
            ],
            "minCredits": 0,
            "minBPCredits": 0,
            "prereqMode": "ALL"
          }
        },
        "prereqLabel": "Ver requisito por carrera"
      },
      {
        "code": "BPTMA31",
        "name": "Investigación de Operaciones (FACES)",
        "credits": null,
        "prerequisitesByCareer": {},
        "prereqLabel": "Consultar oferta/Sirius"
      },
      {
        "code": "FPTSP19",
        "name": "Optimización II",
        "credits": 3,
        "prerequisitesByCareer": {
          "sistemas": {
            "prereqLabel": "FPTSP17",
            "prereqCodes": [
              "FPTSP17"
            ],
            "minCredits": 0,
            "minBPCredits": 0,
            "prereqMode": "ALL"
          },
          "produccion": {
            "prereqLabel": "FPTSP17",
            "prereqCodes": [
              "FPTSP17"
            ],
            "minCredits": 0,
            "minBPCredits": 0,
            "prereqMode": "ALL"
          }
        },
        "prereqLabel": "Ver requisito por carrera"
      },
      {
        "code": "FPTMI21",
        "name": "Modelos Estocásticos",
        "credits": 3,
        "prerequisitesByCareer": {
          "sistemas": {
            "prereqLabel": "BPTMI06",
            "prereqCodes": [
              "BPTMI06"
            ],
            "minCredits": 0,
            "minBPCredits": 0,
            "prereqMode": "ALL"
          },
          "produccion": {
            "prereqLabel": "BPTMI06",
            "prereqCodes": [
              "BPTMI06"
            ],
            "minCredits": 0,
            "minBPCredits": 0,
            "prereqMode": "ALL"
          }
        },
        "prereqLabel": "Ver requisito por carrera"
      },
      {
        "code": "FPTSP20",
        "name": "Simulación",
        "credits": 3,
        "prerequisitesByCareer": {
          "sistemas": {
            "prereqLabel": "BPTMI06",
            "prereqCodes": [
              "BPTMI06"
            ],
            "minCredits": 0,
            "minBPCredits": 0,
            "prereqMode": "ALL"
          },
          "produccion": {
            "prereqLabel": "BPTMI06",
            "prereqCodes": [
              "BPTMI06"
            ],
            "minCredits": 0,
            "minBPCredits": 0,
            "prereqMode": "ALL"
          }
        },
        "prereqLabel": "Ver requisito por carrera"
      },
      {
        "code": "FPTAK03",
        "name": "Teoría de Juegos",
        "credits": null,
        "prerequisitesByCareer": {},
        "prereqLabel": "Consultar oferta/Sirius"
      }
    ]
  },
  {
    "id": "proteccion_datos",
    "name": "Protección de Datos",
    "faculty": "Estudios Jurídicos y Políticos",
    "description": "Asignaturas publicadas por UNIMET. Recomendación orientativa por afinidad académica, no restricción de acceso.",
    "requiredCount": 4,
    "relatedCareers": [
      "sistemas"
    ],
    "recommendedFor": [
      "sistemas"
    ],
    "source": "https://www.unimet.edu.ve/minors/proteccion-de-datos/",
    "requirements": [
      {
        "count": 1,
        "codes": [
          "FGEEJ05"
        ]
      },
      {
        "count": 1,
        "codes": [
          "FPTSP26"
        ]
      },
      {
        "count": 1,
        "codes": [
          "FPTSP18"
        ]
      },
      {
        "count": 1,
        "codes": [
          "FPTSP25"
        ]
      }
    ],
    "courses": [
      {
        "code": "FGEEJ05",
        "name": "Introducción a la Bioética",
        "credits": null,
        "prerequisitesByCareer": {},
        "prereqLabel": "Consultar oferta/Sirius"
      },
      {
        "code": "FPTSP26",
        "name": "Bases de Datos II",
        "credits": 3,
        "prerequisitesByCareer": {
          "sistemas": {
            "prereqLabel": "FPTSP01",
            "prereqCodes": [
              "FPTSP01"
            ],
            "minCredits": 0,
            "minBPCredits": 0,
            "prereqMode": "ALL"
          }
        },
        "prereqLabel": "Ver requisito por carrera"
      },
      {
        "code": "FPTSP18",
        "name": "Seguridad de la Información",
        "credits": 3,
        "prerequisitesByCareer": {
          "sistemas": {
            "prereqLabel": "FPTEN23 o 57 cr BP",
            "prereqCodes": [
              "FPTEN23"
            ],
            "minCredits": 0,
            "minBPCredits": 57,
            "prereqMode": "ANY"
          }
        },
        "prereqLabel": "Ver requisito por carrera"
      },
      {
        "code": "FPTSP25",
        "name": "Computación Emergente",
        "credits": 3,
        "prerequisitesByCareer": {
          "sistemas": {
            "prereqLabel": "BPTMI31 o 57 cr BP",
            "prereqCodes": [
              "BPTMI31"
            ],
            "minCredits": 0,
            "minBPCredits": 57,
            "prereqMode": "ANY"
          }
        },
        "prereqLabel": "Ver requisito por carrera"
      }
    ]
  },
  {
    "id": "mantenimiento",
    "name": "Mantenimiento",
    "faculty": "Ingeniería",
    "description": "Asignaturas publicadas por UNIMET. Recomendación orientativa por afinidad académica, no restricción de acceso.",
    "requiredCount": 4,
    "relatedCareers": [
      "mecanica",
      "produccion"
    ],
    "recommendedFor": [
      "mecanica",
      "produccion"
    ],
    "source": "https://www.unimet.edu.ve/minors/mantenimiento/",
    "requirements": [
      {
        "count": 1,
        "codes": [
          "BPTMI06",
          "BPTMI20"
        ]
      },
      {
        "count": 1,
        "codes": [
          "BPTPI06"
        ]
      },
      {
        "count": 1,
        "codes": [
          "FPTPI06"
        ]
      },
      {
        "count": 1,
        "codes": [
          "FPTPI02"
        ]
      }
    ],
    "courses": [
      {
        "code": "BPTMI06",
        "name": "Estadística para Ingenieros I",
        "credits": 3,
        "prerequisitesByCareer": {
          "electrica": {
            "prereqLabel": "BPTMI03",
            "prereqCodes": [
              "BPTMI03"
            ],
            "minCredits": 0,
            "minBPCredits": 0,
            "prereqMode": "ALL"
          },
          "mecanica": {
            "prereqLabel": "BPTMI02",
            "prereqCodes": [
              "BPTMI02"
            ],
            "minCredits": 0,
            "minBPCredits": 0,
            "prereqMode": "ALL"
          },
          "sistemas": {
            "prereqLabel": "BPTMI02",
            "prereqCodes": [
              "BPTMI02"
            ],
            "minCredits": 0,
            "minBPCredits": 0,
            "prereqMode": "ALL"
          },
          "produccion": {
            "prereqLabel": "BPTMI02",
            "prereqCodes": [
              "BPTMI02"
            ],
            "minCredits": 0,
            "minBPCredits": 0,
            "prereqMode": "ALL"
          },
          "civil": {
            "prereqLabel": "BPTMI02",
            "prereqCodes": [
              "BPTMI02"
            ],
            "minCredits": 0,
            "minBPCredits": 0,
            "prereqMode": "ALL"
          },
          "quimica": {
            "prereqLabel": "BPTMI02",
            "prereqCodes": [
              "BPTMI02"
            ],
            "minCredits": 0,
            "minBPCredits": 0,
            "prereqMode": "ALL"
          }
        },
        "prereqLabel": "Ver requisito por carrera"
      },
      {
        "code": "BPTMI20",
        "name": "Estadística para Ingenieros",
        "credits": null,
        "prerequisitesByCareer": {},
        "prereqLabel": "Consultar oferta/Sirius"
      },
      {
        "code": "BPTPI06",
        "name": "Materiales",
        "credits": 3,
        "prerequisitesByCareer": {
          "mecanica": {
            "prereqLabel": "BPTPI04",
            "prereqCodes": [
              "BPTPI04"
            ],
            "minCredits": 0,
            "minBPCredits": 0,
            "prereqMode": "ALL"
          },
          "produccion": {
            "prereqLabel": "BPTPI04",
            "prereqCodes": [
              "BPTPI04"
            ],
            "minCredits": 0,
            "minBPCredits": 0,
            "prereqMode": "ALL"
          }
        },
        "prereqLabel": "Ver requisito por carrera"
      },
      {
        "code": "FPTPI06",
        "name": "Procesos de Fabricación I",
        "credits": 3,
        "prerequisitesByCareer": {
          "mecanica": {
            "prereqLabel": "BPTPI06",
            "prereqCodes": [
              "BPTPI06"
            ],
            "minCredits": 0,
            "minBPCredits": 0,
            "prereqMode": "ALL"
          },
          "produccion": {
            "prereqLabel": "BPTPI06",
            "prereqCodes": [
              "BPTPI06"
            ],
            "minCredits": 0,
            "minBPCredits": 0,
            "prereqMode": "ALL"
          }
        },
        "prereqLabel": "Ver requisito por carrera"
      },
      {
        "code": "FPTPI02",
        "name": "Mantenimiento",
        "credits": 3,
        "prerequisitesByCareer": {
          "mecanica": {
            "prereqLabel": "BPTMI06",
            "prereqCodes": [
              "BPTMI06"
            ],
            "minCredits": 0,
            "minBPCredits": 0,
            "prereqMode": "ALL"
          },
          "produccion": {
            "prereqLabel": "BPTMI06",
            "prereqCodes": [
              "BPTMI06"
            ],
            "minCredits": 0,
            "minBPCredits": 0,
            "prereqMode": "ALL"
          }
        },
        "prereqLabel": "Ver requisito por carrera"
      }
    ]
  },
  {
    "id": "diseno_mecanico",
    "name": "Diseño Mecánico",
    "faculty": "Ingeniería",
    "description": "Asignaturas publicadas por UNIMET. Recomendación orientativa por afinidad académica, no restricción de acceso.",
    "requiredCount": 5,
    "relatedCareers": [
      "mecanica"
    ],
    "recommendedFor": [
      "mecanica"
    ],
    "source": "https://www.unimet.edu.ve/minors/diseno-mecanico/",
    "requirements": [
      {
        "count": 1,
        "codes": [
          "BPTPI02"
        ]
      },
      {
        "count": 1,
        "codes": [
          "BPTPI04"
        ]
      },
      {
        "count": 1,
        "codes": [
          "BPTPI05"
        ]
      },
      {
        "count": 1,
        "codes": [
          "BPTPI01"
        ]
      },
      {
        "count": 1,
        "codes": [
          "FPTPI01"
        ]
      }
    ],
    "courses": [
      {
        "code": "BPTPI02",
        "name": "Mecánica I",
        "credits": 3,
        "prerequisitesByCareer": {
          "mecanica": {
            "prereqLabel": "BPTFI01",
            "prereqCodes": [
              "BPTFI01"
            ],
            "minCredits": 0,
            "minBPCredits": 0,
            "prereqMode": "ALL"
          },
          "produccion": {
            "prereqLabel": "BPTFI01",
            "prereqCodes": [
              "BPTFI01"
            ],
            "minCredits": 0,
            "minBPCredits": 0,
            "prereqMode": "ALL"
          },
          "civil": {
            "prereqLabel": "BPTFI01",
            "prereqCodes": [
              "BPTFI01"
            ],
            "minCredits": 0,
            "minBPCredits": 0,
            "prereqMode": "ALL"
          }
        },
        "prereqLabel": "Ver requisito por carrera"
      },
      {
        "code": "BPTPI04",
        "name": "Mecánica de Sólidos I",
        "credits": 3,
        "prerequisitesByCareer": {
          "mecanica": {
            "prereqLabel": "BPTPI02",
            "prereqCodes": [
              "BPTPI02"
            ],
            "minCredits": 0,
            "minBPCredits": 0,
            "prereqMode": "ALL"
          },
          "produccion": {
            "prereqLabel": "BPTPI02",
            "prereqCodes": [
              "BPTPI02"
            ],
            "minCredits": 0,
            "minBPCredits": 0,
            "prereqMode": "ALL"
          },
          "civil": {
            "prereqLabel": "BPTPI02",
            "prereqCodes": [
              "BPTPI02"
            ],
            "minCredits": 0,
            "minBPCredits": 0,
            "prereqMode": "ALL"
          }
        },
        "prereqLabel": "Ver requisito por carrera"
      },
      {
        "code": "BPTPI05",
        "name": "Mecánica de Sólidos II",
        "credits": 3,
        "prerequisitesByCareer": {
          "mecanica": {
            "prereqLabel": "BPTPI04",
            "prereqCodes": [
              "BPTPI04"
            ],
            "minCredits": 0,
            "minBPCredits": 0,
            "prereqMode": "ALL"
          },
          "civil": {
            "prereqLabel": "BPTPI04",
            "prereqCodes": [
              "BPTPI04"
            ],
            "minCredits": 0,
            "minBPCredits": 0,
            "prereqMode": "ALL"
          }
        },
        "prereqLabel": "Ver requisito por carrera"
      },
      {
        "code": "BPTPI01",
        "name": "Representación de Conjuntos Mecánicos",
        "credits": 3,
        "prerequisitesByCareer": {
          "mecanica": {
            "prereqLabel": "BPTPI07",
            "prereqCodes": [
              "BPTPI07"
            ],
            "minCredits": 0,
            "minBPCredits": 0,
            "prereqMode": "ALL"
          }
        },
        "prereqLabel": "Ver requisito por carrera"
      },
      {
        "code": "FPTPI01",
        "name": "Diseño de Elementos de Máquinas I",
        "credits": 3,
        "prerequisitesByCareer": {
          "mecanica": {
            "prereqLabel": "BPTPI01+BPTPI05",
            "prereqCodes": [
              "BPTPI01",
              "BPTPI05"
            ],
            "minCredits": 0,
            "minBPCredits": 0,
            "prereqMode": "ALL"
          }
        },
        "prereqLabel": "Ver requisito por carrera"
      }
    ]
  },
  {
    "id": "ingenieria_termica",
    "name": "Ingeniería Térmica",
    "faculty": "Ingeniería",
    "description": "Asignaturas publicadas por UNIMET. Recomendación orientativa por afinidad académica, no restricción de acceso.",
    "requiredCount": 5,
    "relatedCareers": [
      "mecanica",
      "quimica"
    ],
    "recommendedFor": [
      "mecanica",
      "quimica"
    ],
    "source": "https://www.unimet.edu.ve/minors/ingenieria-termica/",
    "requirements": [
      {
        "count": 1,
        "codes": [
          "BPTEN02"
        ]
      },
      {
        "count": 1,
        "codes": [
          "BPTEN07",
          "BPTEN09"
        ]
      },
      {
        "count": 1,
        "codes": [
          "BPTEN08",
          "BPTEN13"
        ]
      },
      {
        "count": 1,
        "codes": [
          "BPTEN06",
          "BPTEN14"
        ]
      },
      {
        "count": 1,
        "codes": [
          "FPTEN05"
        ]
      }
    ],
    "courses": [
      {
        "code": "BPTEN02",
        "name": "Termodinámica I",
        "credits": 3,
        "prerequisitesByCareer": {
          "electrica": {
            "prereqLabel": "BPTFI01",
            "prereqCodes": [
              "BPTFI01"
            ],
            "minCredits": 0,
            "minBPCredits": 0,
            "prereqMode": "ALL"
          },
          "mecanica": {
            "prereqLabel": "BPTFI01",
            "prereqCodes": [
              "BPTFI01"
            ],
            "minCredits": 0,
            "minBPCredits": 0,
            "prereqMode": "ALL"
          },
          "produccion": {
            "prereqLabel": "BPTFI01",
            "prereqCodes": [
              "BPTFI01"
            ],
            "minCredits": 0,
            "minBPCredits": 0,
            "prereqMode": "ALL"
          },
          "quimica": {
            "prereqLabel": "BPTFI01",
            "prereqCodes": [
              "BPTFI01"
            ],
            "minCredits": 0,
            "minBPCredits": 0,
            "prereqMode": "ALL"
          }
        },
        "prereqLabel": "Ver requisito por carrera"
      },
      {
        "code": "BPTEN07",
        "name": "Termodinámica II",
        "credits": 3,
        "prerequisitesByCareer": {
          "mecanica": {
            "prereqLabel": "BPTEN02",
            "prereqCodes": [
              "BPTEN02"
            ],
            "minCredits": 0,
            "minBPCredits": 0,
            "prereqMode": "ALL"
          }
        },
        "prereqLabel": "Ver requisito por carrera"
      },
      {
        "code": "BPTEN09",
        "name": "Termodinámica II",
        "credits": 3,
        "prerequisitesByCareer": {
          "quimica": {
            "prereqLabel": "BPTEN04",
            "prereqCodes": [
              "BPTEN04"
            ],
            "minCredits": 0,
            "minBPCredits": 0,
            "prereqMode": "ALL"
          }
        },
        "prereqLabel": "Ver requisito por carrera"
      },
      {
        "code": "BPTEN08",
        "name": "Fenómenos de Transferencia I",
        "credits": null,
        "prerequisitesByCareer": {},
        "prereqLabel": "Consultar oferta/Sirius"
      },
      {
        "code": "BPTEN13",
        "name": "Transferencia de Calor",
        "credits": 3,
        "prerequisitesByCareer": {
          "mecanica": {
            "prereqLabel": "BPTEN02+BPTEN14",
            "prereqCodes": [
              "BPTEN02",
              "BPTEN14"
            ],
            "minCredits": 0,
            "minBPCredits": 0,
            "prereqMode": "ALL"
          },
          "quimica": {
            "prereqLabel": "BPTEN02+BPTEN14",
            "prereqCodes": [
              "BPTEN02",
              "BPTEN14"
            ],
            "minCredits": 0,
            "minBPCredits": 0,
            "prereqMode": "ALL"
          }
        },
        "prereqLabel": "Ver requisito por carrera"
      },
      {
        "code": "BPTEN06",
        "name": "Mecánica de Fluidos",
        "credits": null,
        "prerequisitesByCareer": {},
        "prereqLabel": "Consultar oferta/Sirius"
      },
      {
        "code": "BPTEN14",
        "name": "Mecánica de Fluidos I",
        "credits": 3,
        "prerequisitesByCareer": {
          "mecanica": {
            "prereqLabel": "BPTMI04",
            "prereqCodes": [
              "BPTMI04"
            ],
            "minCredits": 0,
            "minBPCredits": 0,
            "prereqMode": "ALL"
          },
          "produccion": {
            "prereqLabel": "BPTMI04",
            "prereqCodes": [
              "BPTMI04"
            ],
            "minCredits": 0,
            "minBPCredits": 0,
            "prereqMode": "ALL"
          },
          "civil": {
            "prereqLabel": "BPTMI04",
            "prereqCodes": [
              "BPTMI04"
            ],
            "minCredits": 0,
            "minBPCredits": 0,
            "prereqMode": "ALL"
          },
          "quimica": {
            "prereqLabel": "BPTMI04",
            "prereqCodes": [
              "BPTMI04"
            ],
            "minCredits": 0,
            "minBPCredits": 0,
            "prereqMode": "ALL"
          }
        },
        "prereqLabel": "Ver requisito por carrera"
      },
      {
        "code": "FPTEN05",
        "name": "Laboratorio de Fluidos y Calor",
        "credits": 3,
        "prerequisitesByCareer": {
          "mecanica": {
            "prereqLabel": "BPTEN13",
            "prereqCodes": [
              "BPTEN13"
            ],
            "minCredits": 0,
            "minBPCredits": 0,
            "prereqMode": "ALL"
          },
          "quimica": {
            "prereqLabel": "BPTEN13",
            "prereqCodes": [
              "BPTEN13"
            ],
            "minCredits": 0,
            "minBPCredits": 0,
            "prereqMode": "ALL"
          }
        },
        "prereqLabel": "Ver requisito por carrera"
      }
    ]
  },
  {
    "id": "ingenieria_procesos",
    "name": "Ingeniería de Procesos",
    "faculty": "Ingeniería",
    "description": "Asignaturas publicadas por UNIMET. Recomendación orientativa por afinidad académica, no restricción de acceso.",
    "requiredCount": 5,
    "relatedCareers": [
      "quimica"
    ],
    "recommendedFor": [
      "quimica"
    ],
    "source": "https://www.unimet.edu.ve/minors/ingenieria-de-procesos/",
    "requirements": [
      {
        "count": 1,
        "codes": [
          "FPTEN16"
        ]
      },
      {
        "count": 1,
        "codes": [
          "FPTEN17"
        ]
      },
      {
        "count": 1,
        "codes": [
          "FPTEN18"
        ]
      },
      {
        "count": 1,
        "codes": [
          "FPTEN20"
        ]
      },
      {
        "count": 1,
        "codes": [
          "FPTEN33",
          "FPTPI11",
          "FPTEN21"
        ]
      }
    ],
    "courses": [
      {
        "code": "FPTEN16",
        "name": "Procesos de Separación I o Transferencia de Masa",
        "credits": 3,
        "prerequisitesByCareer": {
          "quimica": {
            "prereqLabel": "BPTEN13+BPTEN09",
            "prereqCodes": [
              "BPTEN13",
              "BPTEN09"
            ],
            "minCredits": 0,
            "minBPCredits": 0,
            "prereqMode": "ALL"
          }
        },
        "prereqLabel": "Ver requisito por carrera"
      },
      {
        "code": "FPTEN17",
        "name": "Procesos de Separación I o II",
        "credits": 3,
        "prerequisitesByCareer": {
          "quimica": {
            "prereqLabel": "FPTEN16",
            "prereqCodes": [
              "FPTEN16"
            ],
            "minCredits": 0,
            "minBPCredits": 0,
            "prereqMode": "ALL"
          }
        },
        "prereqLabel": "Ver requisito por carrera"
      },
      {
        "code": "FPTEN18",
        "name": "Procesos de Separación II o III",
        "credits": 3,
        "prerequisitesByCareer": {
          "quimica": {
            "prereqLabel": "FPTEN16",
            "prereqCodes": [
              "FPTEN16"
            ],
            "minCredits": 0,
            "minBPCredits": 0,
            "prereqMode": "ALL"
          }
        },
        "prereqLabel": "Ver requisito por carrera"
      },
      {
        "code": "FPTEN20",
        "name": "Laboratorio de Ingeniería Química / Procesos de Separación",
        "credits": 3,
        "prerequisitesByCareer": {
          "quimica": {
            "prereqLabel": "FPTEN17+FPTEN18",
            "prereqCodes": [
              "FPTEN17",
              "FPTEN18"
            ],
            "minCredits": 0,
            "minBPCredits": 0,
            "prereqMode": "ALL"
          }
        },
        "prereqLabel": "Ver requisito por carrera"
      },
      {
        "code": "FPTEN33",
        "name": "Diseño de Procesos Químicos",
        "credits": 3,
        "prerequisitesByCareer": {
          "quimica": {
            "prereqLabel": "FPTEN17",
            "prereqCodes": [
              "FPTEN17"
            ],
            "minCredits": 0,
            "minBPCredits": 0,
            "prereqMode": "ALL"
          }
        },
        "prereqLabel": "Ver requisito por carrera"
      },
      {
        "code": "FPTPI11",
        "name": "Diseño de Plantas",
        "credits": null,
        "prerequisitesByCareer": {},
        "prereqLabel": "Consultar oferta/Sirius"
      },
      {
        "code": "FPTEN21",
        "name": "Simulación de Procesos",
        "credits": null,
        "prerequisitesByCareer": {},
        "prereqLabel": "Consultar oferta/Sirius"
      }
    ]
  },
  {
    "id": "plantas_industriales",
    "name": "Plantas Industriales",
    "faculty": "Ingeniería",
    "description": "Asignaturas publicadas por UNIMET. Recomendación orientativa por afinidad académica, no restricción de acceso.",
    "requiredCount": 5,
    "relatedCareers": [
      "produccion",
      "mecanica",
      "quimica"
    ],
    "recommendedFor": [
      "produccion",
      "mecanica",
      "quimica"
    ],
    "source": "https://www.unimet.edu.ve/minors/plantas-industriales/",
    "requirements": [
      {
        "count": 1,
        "codes": [
          "BPTEN06",
          "BPTEN14"
        ]
      },
      {
        "count": 1,
        "codes": [
          "FPTPI06"
        ]
      },
      {
        "count": 1,
        "codes": [
          "FPTPI08"
        ]
      },
      {
        "count": 1,
        "codes": [
          "FPTPI15"
        ]
      },
      {
        "count": 1,
        "codes": [
          "FPTEN03"
        ]
      }
    ],
    "courses": [
      {
        "code": "BPTEN06",
        "name": "Mecánica de Fluidos",
        "credits": null,
        "prerequisitesByCareer": {},
        "prereqLabel": "Consultar oferta/Sirius"
      },
      {
        "code": "BPTEN14",
        "name": "Mecánica de Fluidos I",
        "credits": 3,
        "prerequisitesByCareer": {
          "mecanica": {
            "prereqLabel": "BPTMI04",
            "prereqCodes": [
              "BPTMI04"
            ],
            "minCredits": 0,
            "minBPCredits": 0,
            "prereqMode": "ALL"
          },
          "produccion": {
            "prereqLabel": "BPTMI04",
            "prereqCodes": [
              "BPTMI04"
            ],
            "minCredits": 0,
            "minBPCredits": 0,
            "prereqMode": "ALL"
          },
          "civil": {
            "prereqLabel": "BPTMI04",
            "prereqCodes": [
              "BPTMI04"
            ],
            "minCredits": 0,
            "minBPCredits": 0,
            "prereqMode": "ALL"
          },
          "quimica": {
            "prereqLabel": "BPTMI04",
            "prereqCodes": [
              "BPTMI04"
            ],
            "minCredits": 0,
            "minBPCredits": 0,
            "prereqMode": "ALL"
          }
        },
        "prereqLabel": "Ver requisito por carrera"
      },
      {
        "code": "FPTPI06",
        "name": "Procesos de Fabricación I",
        "credits": 3,
        "prerequisitesByCareer": {
          "mecanica": {
            "prereqLabel": "BPTPI06",
            "prereqCodes": [
              "BPTPI06"
            ],
            "minCredits": 0,
            "minBPCredits": 0,
            "prereqMode": "ALL"
          },
          "produccion": {
            "prereqLabel": "BPTPI06",
            "prereqCodes": [
              "BPTPI06"
            ],
            "minCredits": 0,
            "minBPCredits": 0,
            "prereqMode": "ALL"
          }
        },
        "prereqLabel": "Ver requisito por carrera"
      },
      {
        "code": "FPTPI08",
        "name": "Sistemas de Producción",
        "credits": 3,
        "prerequisitesByCareer": {
          "produccion": {
            "prereqLabel": "BPTMI06",
            "prereqCodes": [
              "BPTMI06"
            ],
            "minCredits": 0,
            "minBPCredits": 0,
            "prereqMode": "ALL"
          }
        },
        "prereqLabel": "Ver requisito por carrera"
      },
      {
        "code": "FPTPI15",
        "name": "Plantas Industriales",
        "credits": 3,
        "prerequisitesByCareer": {
          "produccion": {
            "prereqLabel": "BPTPI06 ó 57 cr BP",
            "prereqCodes": [
              "BPTPI06"
            ],
            "minCredits": 0,
            "minBPCredits": 57,
            "prereqMode": "ANY"
          }
        },
        "prereqLabel": "Ver requisito por carrera"
      },
      {
        "code": "FPTEN03",
        "name": "Electromecánica",
        "credits": 3,
        "prerequisitesByCareer": {
          "electrica": {
            "prereqLabel": "BPTFI03",
            "prereqCodes": [
              "BPTFI03"
            ],
            "minCredits": 0,
            "minBPCredits": 0,
            "prereqMode": "ALL"
          },
          "mecanica": {
            "prereqLabel": "BPTFI03",
            "prereqCodes": [
              "BPTFI03"
            ],
            "minCredits": 0,
            "minBPCredits": 0,
            "prereqMode": "ALL"
          },
          "produccion": {
            "prereqLabel": "BPTFI03",
            "prereqCodes": [
              "BPTFI03"
            ],
            "minCredits": 0,
            "minBPCredits": 0,
            "prereqMode": "ALL"
          }
        },
        "prereqLabel": "Ver requisito por carrera"
      }
    ]
  },
  {
    "id": "cadena_suministro",
    "name": "Gestión de la Cadena de Suministro",
    "faculty": "Ingeniería",
    "description": "Asignaturas publicadas por UNIMET. Recomendación orientativa por afinidad académica, no restricción de acceso.",
    "requiredCount": 5,
    "relatedCareers": [
      "produccion"
    ],
    "recommendedFor": [
      "produccion"
    ],
    "source": "https://www.unimet.edu.ve/minors/gestion-de-cadena-de-suministro/",
    "requirements": [
      {
        "count": 1,
        "codes": [
          "FPTPI09",
          "FPTGP53"
        ]
      },
      {
        "count": 1,
        "codes": [
          "FPTPI12"
        ]
      },
      {
        "count": 1,
        "codes": [
          "FPTPI14"
        ]
      },
      {
        "count": 1,
        "codes": [
          "FPTPI08"
        ]
      },
      {
        "count": 1,
        "codes": [
          "BPTGF62-2"
        ]
      }
    ],
    "courses": [
      {
        "code": "FPTPI09",
        "name": "Gestión de Cadena de Suministro I",
        "credits": 3,
        "prerequisitesByCareer": {
          "sistemas": {
            "prereqLabel": "FPTSP17",
            "prereqCodes": [
              "FPTSP17"
            ],
            "minCredits": 0,
            "minBPCredits": 0,
            "prereqMode": "ALL"
          },
          "produccion": {
            "prereqLabel": "FPTSP17",
            "prereqCodes": [
              "FPTSP17"
            ],
            "minCredits": 0,
            "minBPCredits": 0,
            "prereqMode": "ALL"
          }
        },
        "prereqLabel": "Ver requisito por carrera"
      },
      {
        "code": "FPTGP53",
        "name": "Manufactura y Cadena de Suministro (FACES)",
        "credits": null,
        "prerequisitesByCareer": {},
        "prereqLabel": "Consultar oferta/Sirius"
      },
      {
        "code": "FPTPI12",
        "name": "Gestión de Cadena de Suministro II",
        "credits": 3,
        "prerequisitesByCareer": {
          "produccion": {
            "prereqLabel": "FPTPI09",
            "prereqCodes": [
              "FPTPI09"
            ],
            "minCredits": 0,
            "minBPCredits": 0,
            "prereqMode": "ALL"
          }
        },
        "prereqLabel": "Ver requisito por carrera"
      },
      {
        "code": "FPTPI14",
        "name": "Planificación y Control de la Producción",
        "credits": 3,
        "prerequisitesByCareer": {
          "produccion": {
            "prereqLabel": "FPTPI08+FPTPI06 ó 57 cr BP",
            "prereqCodes": [
              "FPTPI08",
              "FPTPI06"
            ],
            "minCredits": 0,
            "minBPCredits": 57,
            "prereqMode": "MANUAL"
          }
        },
        "prereqLabel": "Ver requisito por carrera"
      },
      {
        "code": "FPTPI08",
        "name": "Sistemas de Producción",
        "credits": 3,
        "prerequisitesByCareer": {
          "produccion": {
            "prereqLabel": "BPTMI06",
            "prereqCodes": [
              "BPTMI06"
            ],
            "minCredits": 0,
            "minBPCredits": 0,
            "prereqMode": "ALL"
          }
        },
        "prereqLabel": "Ver requisito por carrera"
      },
      {
        "code": "BPTGF62-2",
        "name": "Planificación Empresarial",
        "credits": null,
        "prerequisitesByCareer": {},
        "prereqLabel": "Consultar oferta/Sirius"
      }
    ]
  },
  {
    "id": "energias_renovables",
    "name": "Energías Renovables",
    "faculty": "Ingeniería",
    "description": "Asignaturas publicadas por UNIMET. Recomendación orientativa por afinidad académica, no restricción de acceso.",
    "requiredCount": 4,
    "relatedCareers": [
      "electrica",
      "mecanica"
    ],
    "recommendedFor": [
      "electrica",
      "mecanica"
    ],
    "source": "https://www.unimet.edu.ve/minors/energias-renovables/",
    "requirements": [
      {
        "count": 1,
        "codes": [
          "FPTEN29"
        ]
      },
      {
        "count": 1,
        "codes": [
          "FPTEN30"
        ]
      },
      {
        "count": 1,
        "codes": [
          "FPTEN28"
        ]
      },
      {
        "count": 1,
        "codes": [
          "FGEEN01"
        ]
      }
    ],
    "courses": [
      {
        "code": "FPTEN29",
        "name": "Fundamentos de Energías Renovables",
        "credits": 3,
        "prerequisitesByCareer": {
          "electrica": {
            "prereqLabel": "75 cr",
            "prereqCodes": [],
            "minCredits": 75,
            "minBPCredits": 0,
            "prereqMode": "ALL"
          }
        },
        "prereqLabel": "Ver requisito por carrera"
      },
      {
        "code": "FPTEN30",
        "name": "Eficiencia Energética",
        "credits": 3,
        "prerequisitesByCareer": {
          "electrica": {
            "prereqLabel": "75 cr",
            "prereqCodes": [],
            "minCredits": 75,
            "minBPCredits": 0,
            "prereqMode": "ALL"
          }
        },
        "prereqLabel": "Ver requisito por carrera"
      },
      {
        "code": "FPTEN28",
        "name": "Conversión y Almacenamiento de Energía",
        "credits": 3,
        "prerequisitesByCareer": {
          "electrica": {
            "prereqLabel": "75 cr",
            "prereqCodes": [],
            "minCredits": 75,
            "minBPCredits": 0,
            "prereqMode": "ALL"
          },
          "mecanica": {
            "prereqLabel": "75 cr",
            "prereqCodes": [],
            "minCredits": 75,
            "minBPCredits": 0,
            "prereqMode": "ALL"
          }
        },
        "prereqLabel": "Ver requisito por carrera"
      },
      {
        "code": "FGEEN01",
        "name": "El Sol y las Energías Renovables",
        "credits": null,
        "prerequisitesByCareer": {},
        "prereqLabel": "Consultar oferta/Sirius"
      }
    ]
  },
  {
    "id": "gestion_ambiental",
    "name": "Gestión Ambiental",
    "faculty": "Ingeniería",
    "description": "Asignaturas publicadas por UNIMET. Recomendación orientativa por afinidad académica, no restricción de acceso.",
    "requiredCount": 4,
    "relatedCareers": [
      "civil",
      "quimica",
      "mecanica",
      "produccion",
      "electrica",
      "sistemas"
    ],
    "recommendedFor": [
      "civil",
      "quimica",
      "mecanica",
      "produccion",
      "electrica",
      "sistemas"
    ],
    "source": "https://www.unimet.edu.ve/minors/gestion-ambiental/",
    "requirements": [
      {
        "count": 1,
        "codes": [
          "FBTCE05"
        ]
      },
      {
        "count": 3,
        "codes": [
          "FGECS01",
          "FGECS02",
          "FGECS03",
          "FGECS05"
        ]
      }
    ],
    "courses": [
      {
        "code": "FBTCE05",
        "name": "Investigación y Sustentabilidad",
        "credits": null,
        "prerequisitesByCareer": {},
        "prereqLabel": "Consultar oferta/Sirius"
      },
      {
        "code": "FGECS01",
        "name": "Energía y Ambiente",
        "credits": null,
        "prerequisitesByCareer": {},
        "prereqLabel": "Consultar oferta/Sirius"
      },
      {
        "code": "FGECS02",
        "name": "Ambiente y Desarrollo",
        "credits": null,
        "prerequisitesByCareer": {},
        "prereqLabel": "Consultar oferta/Sirius"
      },
      {
        "code": "FGECS03",
        "name": "Gerencia Ambiental",
        "credits": null,
        "prerequisitesByCareer": {},
        "prereqLabel": "Consultar oferta/Sirius"
      },
      {
        "code": "FGECS05",
        "name": "Apreciación y conservación de la Naturaleza",
        "credits": null,
        "prerequisitesByCareer": {},
        "prereqLabel": "Consultar oferta/Sirius"
      }
    ],
    "note": "El catálogo publica FBTCE05; los flujogramas actuales muestran FBTHE05. Equivalencia no confirmada; no se cruza automáticamente."
  },
  {
    "id": "mecatronica",
    "name": "Introducción a la Mecatrónica",
    "faculty": "Ingeniería",
    "description": "Asignaturas publicadas por UNIMET. Recomendación orientativa por afinidad académica, no restricción de acceso.",
    "requiredCount": 4,
    "relatedCareers": [
      "mecanica",
      "electrica",
      "sistemas"
    ],
    "recommendedFor": [
      "mecanica",
      "electrica",
      "sistemas"
    ],
    "source": "https://www.unimet.edu.ve/minors/introduccion-a-la-mecatronica/",
    "requirements": [
      {
        "count": 1,
        "codes": [
          "FPTPI01"
        ]
      },
      {
        "count": 1,
        "codes": [
          "FPTEN13"
        ]
      },
      {
        "count": 1,
        "codes": [
          "FPTEN25"
        ]
      },
      {
        "count": 1,
        "codes": [
          "FPTEN27"
        ]
      }
    ],
    "courses": [
      {
        "code": "FPTPI01",
        "name": "Diseño de Elementos de Máquinas I",
        "credits": 3,
        "prerequisitesByCareer": {
          "mecanica": {
            "prereqLabel": "BPTPI01+BPTPI05",
            "prereqCodes": [
              "BPTPI01",
              "BPTPI05"
            ],
            "minCredits": 0,
            "minBPCredits": 0,
            "prereqMode": "ALL"
          }
        },
        "prereqLabel": "Ver requisito por carrera"
      },
      {
        "code": "FPTEN13",
        "name": "Electrónica Industrial",
        "credits": 3,
        "prerequisitesByCareer": {
          "electrica": {
            "prereqLabel": "FPTEN04",
            "prereqCodes": [
              "FPTEN04"
            ],
            "minCredits": 0,
            "minBPCredits": 0,
            "prereqMode": "ALL"
          }
        },
        "prereqLabel": "Ver requisito por carrera"
      },
      {
        "code": "FPTEN25",
        "name": "Automatización y Control",
        "credits": null,
        "prerequisitesByCareer": {},
        "prereqLabel": "Consultar oferta/Sirius"
      },
      {
        "code": "FPTEN27",
        "name": "Robótica Industrial",
        "credits": 3,
        "prerequisitesByCareer": {
          "electrica": {
            "prereqLabel": "BPTSP05",
            "prereqCodes": [
              "BPTSP05"
            ],
            "minCredits": 0,
            "minBPCredits": 0,
            "prereqMode": "ALL"
          },
          "sistemas": {
            "prereqLabel": "BPTSP05",
            "prereqCodes": [
              "BPTSP05"
            ],
            "minCredits": 0,
            "minBPCredits": 0,
            "prereqMode": "ALL"
          },
          "produccion": {
            "prereqLabel": "BPTSP05",
            "prereqCodes": [
              "BPTSP05"
            ],
            "minCredits": 0,
            "minBPCredits": 0,
            "prereqMode": "ALL"
          }
        },
        "prereqLabel": "Ver requisito por carrera"
      }
    ],
    "note": "El catálogo publica FPTEN25; Eléctrica 2026 muestra FPTEN31 para Automatización y Control. No se presume equivalencia."
  },
  {
    "id": "infraestructura_industrial",
    "name": "Tecnología Aplicada a la Infraestructura Industrial",
    "faculty": "Ingeniería",
    "description": "Asignaturas publicadas por UNIMET. Recomendación orientativa por afinidad académica, no restricción de acceso.",
    "requiredCount": 4,
    "relatedCareers": [
      "civil",
      "produccion"
    ],
    "recommendedFor": [
      "civil",
      "produccion"
    ],
    "source": "https://www.unimet.edu.ve/minors/tecnologia-aplicada-a-la-infraestructura-industrial/",
    "requirements": [
      {
        "count": 1,
        "codes": [
          "FPTPI15"
        ]
      },
      {
        "count": 1,
        "codes": [
          "FPTCS22"
        ]
      },
      {
        "count": 1,
        "codes": [
          "FPTCS11"
        ]
      },
      {
        "count": 1,
        "codes": [
          "FGECS09"
        ]
      }
    ],
    "courses": [
      {
        "code": "FPTPI15",
        "name": "Plantas Industriales",
        "credits": 3,
        "prerequisitesByCareer": {
          "produccion": {
            "prereqLabel": "BPTPI06 ó 57 cr BP",
            "prereqCodes": [
              "BPTPI06"
            ],
            "minCredits": 0,
            "minBPCredits": 57,
            "prereqMode": "ANY"
          }
        },
        "prereqLabel": "Ver requisito por carrera"
      },
      {
        "code": "FPTCS22",
        "name": "Modelos de Información Constructiva",
        "credits": 3,
        "prerequisitesByCareer": {
          "civil": {
            "prereqLabel": "BPTPI07+FPTCS11",
            "prereqCodes": [
              "BPTPI07",
              "FPTCS11"
            ],
            "minCredits": 0,
            "minBPCredits": 0,
            "prereqMode": "ALL"
          }
        },
        "prereqLabel": "Ver requisito por carrera"
      },
      {
        "code": "FPTCS11",
        "name": "Instalaciones para Edificios",
        "credits": 3,
        "prerequisitesByCareer": {
          "civil": {
            "prereqLabel": "FPTCS03",
            "prereqCodes": [
              "FPTCS03"
            ],
            "minCredits": 0,
            "minBPCredits": 0,
            "prereqMode": "ALL"
          }
        },
        "prereqLabel": "Ver requisito por carrera"
      },
      {
        "code": "FGECS09",
        "name": "Pensamiento Geoespacial",
        "credits": null,
        "prerequisitesByCareer": {},
        "prereqLabel": "Consultar oferta/Sirius"
      }
    ]
  },
  {
    "id": "gerencia_construccion",
    "name": "Gerencia de la Construcción – CVC",
    "faculty": "Ingeniería",
    "description": "Asignaturas publicadas por UNIMET. Recomendación orientativa por afinidad académica, no restricción de acceso.",
    "requiredCount": 4,
    "relatedCareers": [
      "civil"
    ],
    "recommendedFor": [
      "civil"
    ],
    "source": "https://www.unimet.edu.ve/minors/gerencia-de-la-construccion-cvc/",
    "requirements": [
      {
        "count": 1,
        "codes": [
          "FPTSP24"
        ]
      },
      {
        "count": 1,
        "codes": [
          "FPTCS16"
        ]
      },
      {
        "count": 1,
        "codes": [
          "BPTBC30"
        ]
      },
      {
        "count": 1,
        "codes": [
          "BPTAK13"
        ]
      }
    ],
    "courses": [
      {
        "code": "FPTSP24",
        "name": "Gerencia de la Construcción",
        "credits": 3,
        "prerequisitesByCareer": {
          "civil": {
            "prereqLabel": "FPTCS18 ó 57 cr BP",
            "prereqCodes": [
              "FPTCS18"
            ],
            "minCredits": 0,
            "minBPCredits": 57,
            "prereqMode": "ANY"
          }
        },
        "prereqLabel": "Ver requisito por carrera"
      },
      {
        "code": "FPTCS16",
        "name": "Ingeniería Ambiental",
        "credits": 3,
        "prerequisitesByCareer": {
          "electrica": {
            "prereqLabel": "150 cr ó 57 cr BP",
            "prereqCodes": [],
            "minCredits": 150,
            "minBPCredits": 57,
            "prereqMode": "ANY"
          },
          "mecanica": {
            "prereqLabel": "150 cr ó 57 cr BP",
            "prereqCodes": [],
            "minCredits": 150,
            "minBPCredits": 57,
            "prereqMode": "ANY"
          },
          "sistemas": {
            "prereqLabel": "150 cr o 57 cr BP",
            "prereqCodes": [],
            "minCredits": 150,
            "minBPCredits": 57,
            "prereqMode": "ANY"
          },
          "produccion": {
            "prereqLabel": "150 cr ó 57 cr BP",
            "prereqCodes": [],
            "minCredits": 150,
            "minBPCredits": 57,
            "prereqMode": "ANY"
          },
          "civil": {
            "prereqLabel": "150 cr ó 57 cr BP",
            "prereqCodes": [],
            "minCredits": 150,
            "minBPCredits": 57,
            "prereqMode": "ANY"
          },
          "quimica": {
            "prereqLabel": "150 cr ó 57 cr BP",
            "prereqCodes": [],
            "minCredits": 150,
            "minBPCredits": 57,
            "prereqMode": "ANY"
          }
        },
        "prereqLabel": "Ver requisito por carrera"
      },
      {
        "code": "BPTBC30",
        "name": "Gestión y Planificación de Costos",
        "credits": null,
        "prerequisitesByCareer": {},
        "prereqLabel": "Consultar oferta/Sirius"
      },
      {
        "code": "BPTAK13",
        "name": "Evaluación de Proyectos",
        "credits": null,
        "prerequisitesByCareer": {},
        "prereqLabel": "Consultar oferta/Sirius"
      }
    ]
  },
  {
    "id": "diseno_grafico_computarizado",
    "name": "Diseño Gráfico Computarizado",
    "faculty": "Ingeniería",
    "description": "Asignaturas publicadas por UNIMET. Recomendación orientativa por afinidad académica, no restricción de acceso.",
    "requiredCount": 4,
    "relatedCareers": [
      "mecanica",
      "civil"
    ],
    "recommendedFor": [
      "mecanica",
      "civil"
    ],
    "source": "https://www.unimet.edu.ve/minors/diseno-grafico-computarizado/",
    "requirements": [
      {
        "count": 1,
        "codes": [
          "BPTPI07"
        ]
      },
      {
        "count": 1,
        "codes": [
          "FBTSP04",
          "FBTCE04"
        ]
      },
      {
        "count": 1,
        "codes": [
          "BPTPI01"
        ]
      },
      {
        "count": 1,
        "codes": [
          "FPTCS22"
        ]
      }
    ],
    "courses": [
      {
        "code": "BPTPI07",
        "name": "Diseño Asistido por Computador",
        "credits": 3,
        "prerequisitesByCareer": {
          "electrica": {
            "prereqLabel": "",
            "prereqCodes": [],
            "minCredits": 0,
            "minBPCredits": 0,
            "prereqMode": "ALL"
          },
          "mecanica": {
            "prereqLabel": "",
            "prereqCodes": [],
            "minCredits": 0,
            "minBPCredits": 0,
            "prereqMode": "ALL"
          },
          "sistemas": {
            "prereqLabel": "",
            "prereqCodes": [],
            "minCredits": 0,
            "minBPCredits": 0,
            "prereqMode": "ALL"
          },
          "produccion": {
            "prereqLabel": "",
            "prereqCodes": [],
            "minCredits": 0,
            "minBPCredits": 0,
            "prereqMode": "ALL"
          },
          "civil": {
            "prereqLabel": "",
            "prereqCodes": [],
            "minCredits": 0,
            "minBPCredits": 0,
            "prereqMode": "ALL"
          },
          "quimica": {
            "prereqLabel": "",
            "prereqCodes": [],
            "minCredits": 0,
            "minBPCredits": 0,
            "prereqMode": "ALL"
          }
        },
        "prereqLabel": "Ver requisito por carrera"
      },
      {
        "code": "FBTSP04",
        "name": "Pensamiento Computacional",
        "credits": 3,
        "prerequisitesByCareer": {
          "electrica": {
            "prereqLabel": "",
            "prereqCodes": [],
            "minCredits": 0,
            "minBPCredits": 0,
            "prereqMode": "ALL"
          },
          "mecanica": {
            "prereqLabel": "",
            "prereqCodes": [],
            "minCredits": 0,
            "minBPCredits": 0,
            "prereqMode": "ALL"
          },
          "sistemas": {
            "prereqLabel": "",
            "prereqCodes": [],
            "minCredits": 0,
            "minBPCredits": 0,
            "prereqMode": "ALL"
          },
          "produccion": {
            "prereqLabel": "",
            "prereqCodes": [],
            "minCredits": 0,
            "minBPCredits": 0,
            "prereqMode": "ALL"
          },
          "civil": {
            "prereqLabel": "",
            "prereqCodes": [],
            "minCredits": 0,
            "minBPCredits": 0,
            "prereqMode": "ALL"
          },
          "quimica": {
            "prereqLabel": "",
            "prereqCodes": [],
            "minCredits": 0,
            "minBPCredits": 0,
            "prereqMode": "ALL"
          }
        },
        "prereqLabel": "Ver requisito por carrera"
      },
      {
        "code": "FBTCE04",
        "name": "Técnicas de Gestión de la Información",
        "credits": null,
        "prerequisitesByCareer": {},
        "prereqLabel": "Consultar oferta/Sirius"
      },
      {
        "code": "BPTPI01",
        "name": "Representación de Conjuntos Mecánicos",
        "credits": 3,
        "prerequisitesByCareer": {
          "mecanica": {
            "prereqLabel": "BPTPI07",
            "prereqCodes": [
              "BPTPI07"
            ],
            "minCredits": 0,
            "minBPCredits": 0,
            "prereqMode": "ALL"
          }
        },
        "prereqLabel": "Ver requisito por carrera"
      },
      {
        "code": "FPTCS22",
        "name": "Modelos de Información Constructiva",
        "credits": 3,
        "prerequisitesByCareer": {
          "civil": {
            "prereqLabel": "BPTPI07+FPTCS11",
            "prereqCodes": [
              "BPTPI07",
              "FPTCS11"
            ],
            "minCredits": 0,
            "minBPCredits": 0,
            "prereqMode": "ALL"
          }
        },
        "prereqLabel": "Ver requisito por carrera"
      }
    ]
  },
  {
    "id": "desarrollo_videojuegos",
    "name": "Desarrollo de Videojuegos – Bootcamp",
    "faculty": "Ingeniería",
    "description": "Asignaturas publicadas por UNIMET. Recomendación orientativa por afinidad académica, no restricción de acceso.",
    "requiredCount": 4,
    "relatedCareers": [
      "sistemas"
    ],
    "recommendedFor": [
      "sistemas"
    ],
    "source": "https://www.unimet.edu.ve/minors/desarrollo-de-videojuegos-bootcamp/",
    "requirements": [
      {
        "count": 1,
        "codes": [
          "FGESP03"
        ]
      },
      {
        "count": 1,
        "codes": [
          "FGESP04"
        ]
      },
      {
        "count": 1,
        "codes": [
          "FGESP06"
        ]
      },
      {
        "count": 1,
        "codes": [
          "FGESP07"
        ]
      }
    ],
    "courses": [
      {
        "code": "FGESP03",
        "name": "Contenidos Digitales para el Metaverso",
        "credits": null,
        "prerequisitesByCareer": {},
        "prereqLabel": "Consultar oferta/Sirius"
      },
      {
        "code": "FGESP04",
        "name": "Introducción a la Realidad Virtual",
        "credits": null,
        "prerequisitesByCareer": {},
        "prereqLabel": "Consultar oferta/Sirius"
      },
      {
        "code": "FGESP06",
        "name": "Desarrollo de medios tridimensionales interactivos",
        "credits": null,
        "prerequisitesByCareer": {},
        "prereqLabel": "Consultar oferta/Sirius"
      },
      {
        "code": "FGESP07",
        "name": "Modelado artístico 3D",
        "credits": null,
        "prerequisitesByCareer": {},
        "prereqLabel": "Consultar oferta/Sirius"
      }
    ]
  }
];
