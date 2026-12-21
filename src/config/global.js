export default {
  global: {
    Name: 'Verificación de mecanismos de reporte y determinación de acciones de mejora según contexto',
    Description:
      'El componente formativo Verificación de mecanismos de reporte y determinación de acciones de mejora según contexto aborda los procedimientos para evaluar el cumplimiento de las medidas de seguridad y los mecanismos de reporte en Misión Médica. Promueve el análisis de los resultados de verificación y la identificación de oportunidades de mejora, con el propósito de fortalecer la protección del personal sanitario y favorecer la continuidad de los servicios de salud en contextos de violencia y situaciones de riesgo.',
    imagenBannerPrincipal: '@/assets/curso/portada/banner-principal.png',
    fondoBannerPrincipal: '@/assets/curso/portada/fondo-banner-principal.png',
    imagenesDecorativasBanner: [
      {
        clases: ['banner-principal-decorativo-1', 'd-none', 'd-lg-block'],
        imagen: '@/assets/curso/portada/banner-principal-decorativo-1.png',
      },
      {
        clases: ['banner-principal-decorativo-2', 'd-none', 'd-lg-block'],
        imagen: '@/assets/curso/portada/banner-principal-decorativo-3.png',
      },
      {
        clases: ['banner-principal-decorativo-3', 'd-none', 'd-lg-block'],
        imagen: '@/assets/curso/portada/banner-principal-decorativo-2.png',
      },
    ],
  },
  menuPrincipal: {
    menu: [
      {
        nombreRuta: 'inicio',
        icono: 'fas fa-home',
        titulo: 'Volver al inicio',
      },
      {
        nombreRuta: 'introduccion',
        icono: 'fas fa-info-circle',
        titulo: 'Introducción',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'tema1',
        numero: '1',
        titulo: 'Herramientas utilizadas como mecanismo de reporte',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '1.1',
            titulo: 'Concepto',
            hash: 't_1_1',
          },
          {
            numero: '1.2',
            titulo: 'Formato de reporte de incidentes e infracciones',
            hash: 't_1_2',
          },
          {
            numero: '1.3',
            titulo: 'Herramienta digital de reporte',
            hash: 't_1_3',
          },
        ],
      },
      {
        nombreRuta: 'tema2',
        numero: '2',
        titulo: 'Manual e instructivo de reporte',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '2.1',
            titulo: 'Concepto',
            hash: 't_2_1',
          },
          {
            numero: '2.2',
            titulo: 'Características',
            hash: 't_2_2',
          },
          {
            numero: '2.3',
            titulo: 'Diligenciamiento de reportes',
            hash: 't_2_3',
          },
          {
            numero: '2.4',
            titulo: 'Ruta de atención',
            hash: 't_2_4',
          },
        ],
      },
      {
        nombreRuta: 'tema3',
        numero: '3',
        titulo:
          'Verificación de la aplicación de medidas de seguridad y mecanismos de reporte',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '3.1',
            titulo: 'Concepto',
            hash: 't_3_1',
          },
          {
            numero: '3.2',
            titulo: 'Criterios de evaluación',
            hash: 't_3_2',
          },
          {
            numero: '3.3',
            titulo: 'Procedimiento de verificación',
            hash: 't_3_3',
          },
          {
            numero: '3.4',
            titulo: 'Resultados de la verificación',
            hash: 't_3_4',
          },
        ],
      },
      {
        nombreRuta: 'tema4',
        numero: '4',
        titulo: 'Análisis de hallazgos y factores de riesgo',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '4.1',
            titulo: 'Concepto de hallazgo',
            hash: 't_4_1',
          },
          {
            numero: '4.2',
            titulo: 'Clasificación de hallazgos',
            hash: 't_4_2',
          },
          {
            numero: '4.3',
            titulo: 'Análisis de causas',
            hash: 't_4_3',
          },
          {
            numero: '4.4',
            titulo: 'Priorización de hallazgos',
            hash: 't_4_4',
          },
          {
            numero: '4.5',
            titulo: 'Niveles orientativos de prioridad',
            hash: 't_4_5',
          },
        ],
      },
      {
        nombreRuta: 'tema5',
        numero: '5',
        titulo:
          'Acciones de mejora en la aplicación de las medidas de seguridad',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '5.1',
            titulo: 'Concepto y características',
            hash: 't_5_1',
          },
          {
            numero: '5.2',
            titulo: 'Formulación de acciones de mejora',
            hash: 't_5_2',
          },
          {
            numero: '5.3',
            titulo: 'Planes de mejora y listas de chequeo',
            hash: 't_5_3',
          },
          {
            numero: '5.4',
            titulo:
              'Aplicación de acciones de mejora en contextos de violencia',
            hash: 't_5_4',
          },
          {
            numero: '5.5',
            titulo: 'Seguimiento y evaluación de resultados',
            hash: 't_5_5',
          },
        ],
      },
    ],
    subMenu: [
      {
        icono: 'fas fa-sitemap',
        titulo: 'Síntesis',
        nombreRuta: 'sintesis',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'actividad',
        icono: 'far fa-question-circle',
        titulo: 'Actividad didáctica',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'glosario',
        icono: 'fas fa-sort-alpha-down',
        titulo: 'Glosario',
      },
      {
        icono: 'fas fa-book',
        titulo: 'Referencias bibliográficas',
        nombreRuta: 'referencias',
      },
      {
        icono: 'fas fa-file-pdf',
        titulo: 'Descargar PDF',
        download: 'downloads/33130237_CF02_CFA.zip',
      },
      {
        icono: 'fas fa-download',
        titulo: 'Descargar material',
        download: 'downloads/material.zip',
      },
      {
        icono: 'far fa-registered',
        titulo: 'Créditos',
        nombreRuta: 'creditos',
      },
    ],
  },
  glosario: [
    {
      termino: 'Acción correctiva',
      significado:
        'Medida destinada a eliminar la causa de una situación no conforme o de un problema identificado, con el propósito de evitar que vuelva a presentarse.',
    },
    {
      termino: 'Acción de mejora',
      significado:
        'Actividad orientada a fortalecer los procedimientos, corregir deficiencias y optimizar las condiciones de seguridad y protección durante las actividades sanitarias.',
    },
    {
      termino: 'Acción preventiva',
      significado:
        'Medida implementada para reducir la probabilidad de que ocurra una situación de riesgo o un incumplimiento.',
    },
    {
      termino: 'Análisis de causas',
      significado:
        'Proceso mediante el cual se identifican y examinan los factores que originan un hallazgo, incidente o dificultad institucional.',
    },
    {
      termino: 'Clasificación de hallazgos',
      significado:
        'Organización de los resultados de una verificación según su naturaleza, características o nivel de cumplimiento.',
    },
    {
      termino: 'Criterios de evaluación',
      significado:
        'Parámetros establecidos para determinar si las medidas de seguridad y los mecanismos de reporte cumplen los requisitos definidos.',
    },
    {
      termino: 'Diligenciamiento de reportes',
      significado:
        'Registro ordenado, completo y preciso de la información requerida para documentar incidentes o infracciones contra la Misión Médica.',
    },
    {
      termino: 'Efectividad',
      significado:
        'Grado en que las acciones implementadas producen los resultados esperados y contribuyen a corregir las dificultades identificadas.',
    },
    {
      termino: 'Evidencia de verificación',
      significado:
        'Información, documento o registro que permite comprobar el cumplimiento o incumplimiento de un procedimiento o requisito.',
    },
    {
      termino: 'Factor de riesgo',
      significado:
        'Condición o circunstancia que puede aumentar la probabilidad de ocurrencia de un incidente o afectar la seguridad de las personas.',
    },
    {
      termino: 'Formato de reporte',
      significado:
        'Documento físico o digital utilizado para registrar de manera estructurada la información relacionada con un incidente o infracción.',
    },
    {
      termino: 'Hallazgo',
      significado:
        'Situación identificada durante una verificación que evidencia el cumplimiento, incumplimiento o necesidad de mejorar un procedimiento establecido.',
    },
    {
      termino: 'Herramienta digital de reporte',
      significado:
        'Recurso tecnológico que facilita el registro, la organización y la comunicación de información sobre incidentes o infracciones.',
    },
    {
      termino: 'Incidente',
      significado:
        'Acontecimiento que afecta o puede afectar la seguridad del personal sanitario, los pacientes, las instalaciones o el desarrollo de las actividades de salud.',
    },
    {
      termino: 'Indicador de cumplimiento',
      significado:
        'Medida que permite conocer el grado de ejecución de las actividades o requisitos establecidos en un plan de mejora.',
    },
    {
      termino: 'Infracción contra la Misión Médica',
      significado:
        'Conducta que vulnera las normas de protección aplicables a la Misión Médica, particularmente en situaciones de conflicto armado.',
    },
    {
      termino: 'Lista de chequeo',
      significado:
        'Instrumento que permite revisar sistemáticamente el cumplimiento de requisitos, procedimientos y medidas de seguridad mediante criterios previamente establecidos.',
    },
    {
      termino: 'Manual de reporte',
      significado:
        'Documento institucional que establece orientaciones, responsabilidades y procedimientos para registrar y comunicar incidentes o infracciones.',
    },
    {
      termino: 'Mecanismo de reporte',
      significado:
        'Conjunto de herramientas, canales y procedimientos utilizados para registrar, comunicar y gestionar información sobre incidentes o situaciones de riesgo.',
    },
    {
      termino: 'Medidas de seguridad',
      significado:
        'Acciones y procedimientos orientados a prevenir riesgos y proteger al personal sanitario, los pacientes y los recursos destinados a la atención en salud.',
    },
    {
      termino: 'Mejora continua',
      significado:
        'Proceso permanente de revisión, evaluación y ajuste de actividades para fortalecer el desempeño institucional y prevenir dificultades recurrentes.',
    },
    {
      termino: 'Oportunidad del reporte',
      significado:
        'Cumplimiento de los tiempos establecidos para comunicar un incidente y facilitar la activación de las medidas de respuesta correspondientes.',
    },
    {
      termino: 'Plan de mejora',
      significado:
        'Instrumento de planificación que establece acciones, responsables, recursos, plazos e indicadores para corregir deficiencias y fortalecer los procedimientos institucionales.',
    },
    {
      termino: 'Priorización de hallazgos',
      significado:
        'Proceso de organización de las situaciones identificadas según su gravedad, consecuencias, exposición al riesgo y urgencia de intervención.',
    },
    {
      termino: 'Procedimiento de verificación',
      significado:
        'Secuencia organizada de actividades destinadas a recopilar evidencias, contrastar información e identificar el cumplimiento de los requisitos establecidos.',
    },
    {
      termino: 'Reporte de incidentes',
      significado:
        'Comunicación formal mediante la cual se documenta una situación que afecta o amenaza las actividades de Misión Médica.',
    },
    {
      termino: 'Ruta de atención',
      significado:
        'Secuencia de actuaciones y mecanismos de coordinación establecidos para comunicar, orientar y gestionar la respuesta ante incidentes o infracciones.',
    },
    {
      termino: 'Seguimiento',
      significado:
        'Proceso de revisión periódica que permite conocer los avances, comprobar la ejecución de actividades e identificar dificultades durante la implementación de acciones.',
    },
    {
      termino: 'Trazabilidad',
      significado:
        'Capacidad para identificar y consultar las diferentes etapas del registro, comunicación, gestión y seguimiento de un incidente o reporte.',
    },
    {
      termino: 'Verificación',
      significado:
        'Proceso sistemático de revisión de evidencias para determinar si las medidas de seguridad y los mecanismos de reporte se aplican conforme a los criterios establecidos.',
    },
  ],
  referencias: [
    {
      referencia:
        'Comité Internacional de la Cruz Roja. (2014, 6 de noviembre). Asistencia de salud en peligro.',
      link: 'https://www.icrc.org/es/document/asistencia-de-salud-en-peligro',
    },
    {
      referencia:
        'Comité Internacional de la Cruz Roja. (2020). Proteger la asistencia de salud: Recomendaciones básicas.',
      link: 'https://www.icrc.org/es/publication/proteger-la-asistencia-de-salud-recomendaciones-basicas',
    },
    {
      referencia:
        'Departamento Administrativo de la Función Pública. (2018). Guía para la construcción y análisis de indicadores de gestión (versión 4).',
      link: 'https://www1.funcionpublica.gov.co/web/eva/biblioteca-virtual/-/document_library/bGsp2IjUBdeu/view_file/34220860',
    },
    {
      referencia:
        'Ministerio de la Protección Social. (s. f.). Guía de documentos de referencia sobre Misión Médica.',
      link: 'https://www.minsalud.gov.co/Documentos%20y%20Publicaciones/Gu%C3%ADa%20de%20documentos%20Misi%C3%B3n%20m%C3%A9dica.pdf',
    },
    {
      referencia:
        'Ministerio de Salud y Protección Social. (2013). Manual de Misión Médica.',
      link: 'https://www.minsalud.gov.co/Documentos%20y%20Publicaciones/Manual%20de%20Misi%C3%B3n%20M%C3%A9dica.pdf',
    },
    {
      referencia:
        'Ministerio de Salud y Protección Social. (s. f.). Misión Médica.',
      link: 'https://www.minsalud.gov.co/salud/prestacion-servicios/Paginas/mision-medica.aspx',
    },
    {
      referencia:
        'Movimiento Internacional de la Cruz Roja y de la Medialuna Roja. (2025). Guía regional para la protección y el respeto a la asistencia de salud en América Latina y el Caribe.',
      link: 'https://www.icrc.org/sites/default/files/2026-05/Guia-Regional-para-la-proteccion-y-el-respeto-a-la-asistencia-en-salud.pdf',
    },
    {
      referencia:
        'Organización Panamericana de la Salud. (s. f.). Reconocimiento a las buenas prácticas en seguridad de pacientes.',
      link: 'https://www.paho.org/es/argentina/calidad-salud/reconocimiento-buenas-practicas-seguridad-pacientes',
    },
  ],
  creditos: [
    {
      titulo: 'ECOSISTEMA DE RECURSOS EDUCATIVOS DIGITALES',
      autores: [
        {
          nombre: 'Claudia Johanna Gómez Pérez',
          cargo:
            'Profesional G06. Responsable Ecosistema Virtual de Recursos Educativos Digitales',
          centro: 'Centro Agroturístico - Regional Santander',
        },
        {
          nombre: 'Miguel De Jesús Paredes Maestre',
          cargo: 'Responsable de línea de producción',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
      ],
    },
    {
      titulo: 'CONTENIDO INSTRUCCIONAL',
      autores: [
        {
          nombre: 'Gloria Patricia Echavarría Yepes',
          cargo: 'Instructora',
          centro: 'Centro de Servicios de Salud - Regional Antioquia',
        },
        {
          nombre: 'Jair Enrique Coll Gallardo',
          cargo: 'Evaluador instruccional',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
      ],
    },
    {
      titulo: 'DISEÑO Y DESARROLLO DE RECURSOS EDUCATIVOS DIGITALES',
      autores: [
        {
          nombre: 'Andrés Felipe Herrera Roldan',
          cargo: 'Diseñador de contenidos digitales',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
        {
          nombre: 'Álvaro Guillermo Araújo Angarita',
          cargo: 'Desarrollador <em>full stack</em>',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
        {
          nombre: 'Alexander Rafael Acosta Bedoya',
          cargo: 'Animador y productor audiovisual',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
        {
          nombre: 'Nelson Iván Vera Briceño',
          cargo: 'Animador y productor audiovisual',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
      ],
    },
    {
      titulo: 'VALIDACIÓN RECURSO EDUCATIVO DIGITAL',
      autores: [
        {
          nombre: 'Luz Karime Amaya Cabra',
          cargo: 'Evaluadora de contenidos inclusivos y accesibles',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
        {
          nombre: 'Karine Isabel Ospino Fritz',
          cargo: 'Evaluadora de contenidos inclusivos y accesibles',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
        {
          nombre: 'Laura Daniela Burgos Rueda',
          cargo: 'Validadora y vinculadora de recursos educativos digitales',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
        {
          nombre: 'Luis Gabriel Urueta',
          cargo: 'Validador y vinculador de recursos educativos digitales',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
      ],
    },
  ],
  creditosAdicionales: {
    imagenes:
      'Fotografías y vectores tomados de <a href="https://www.freepik.es/" target="_blank">www.freepik.es</a>, <a href="https://www.shutterstock.com/" target="_blank">www.shutterstock.com</a>, <a href="https://unsplash.com/" target="_blank">unsplash.com </a>y <a href="https://www.flaticon.com/" target="_blank">www.flaticon.com</a>',
    creativeCommons:
      'Licencia creative commons CC BY-NC-SA<br><a href="https://creativecommons.org/licenses/by-nc-sa/2.0/" target="_blank">ver licencia</a>',
  },
}
