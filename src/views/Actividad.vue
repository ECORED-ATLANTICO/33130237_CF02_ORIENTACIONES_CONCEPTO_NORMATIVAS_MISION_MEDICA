<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno(icono="far fa-question-circle" titulo="Actividad didáctica")
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5
      #Actividad                
      <ActividadController :cuestionario="cuestionario"/>
  
</template>

<script>
import ActividadController from '@ecored-sena/boulder-kit/plugin/components/actividad/ActividadController.vue'

export default {
  name: 'ActividadDidactica',
  components: {
    ActividadController,
  },
  data: () => ({
    cuestionario: {
      tema: 'Verificación de mecanismos de reporte y determinación de acciones de mejora según contexto',
      titulo: 'Cuestionario',
      introduccion:
        '<b>Objetivo:</b> evaluar la comprensión de los conceptos, procesos y elementos básicos de los mecanismos de reporte, la verificación de medidas de seguridad, el análisis de hallazgos y la determinación de acciones de mejora en Misión Médica según contexto.',
      barajarPreguntas: true,
      titulo_aprobado: '¡EXCELENTE!',
      titulo_reprobado: 'VUELVA A INTENTARLO',
      preguntas: [
        {
          id: 1,
          texto:
            '¿Cuál es la finalidad principal de las herramientas utilizadas como mecanismos de reporte en Misión Médica?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Sustituir la atención de urgencias cuando ocurre una situación de riesgo en el territorio.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Registrar, documentar y comunicar incidentes, amenazas e infracciones que afectan al personal, pacientes, instalaciones o transportes sanitarios.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto:
                'Reemplazar los informes financieros y administrativos de las instituciones prestadoras de servicios de salud.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Limitar el acceso de las autoridades sanitarias a los antecedentes de los eventos ocurridos.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Comprende que los mecanismos de reporte son instrumentos físicos y digitales para registrar, documentar y comunicar incidentes, amenazas e infracciones contra la Misión Médica.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 2,
          texto:
            '¿Qué herramienta permite consultar el estado de los incidentes reportados, identificar responsables y verificar las acciones implementadas?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Sistemas de seguimiento y trazabilidad de reportes.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'Correo electrónico institucional.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Listas de chequeo de dotación básica.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Formularios generales de satisfacción del usuario.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Identifica que los sistemas de seguimiento y trazabilidad de reportes permiten comprobar el estado de los incidentes y las acciones adoptadas.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 3,
          texto:
            'En Colombia, ¿mediante qué norma se adoptó el Manual de Misión Médica que incluye el formato oficial de reporte de incidentes e infracciones?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Decreto 1072 de 2015.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Resolución 4481 de 2012.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'Ley 1562 de 2012.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Resolución 2003 de 2014.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Reconoce que el formato de reporte de incidentes e infracciones forma parte del Manual de Misión Médica, adoptado mediante la Resolución 4481 de 2012.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 4,
          texto:
            '¿Qué información se registra específicamente en el apartado «Identificación sanitaria» del formato oficial de reporte?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'El relato cronológico y detallado de las amenazas recibidas.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'El valor económico estimado de los daños materiales en la ambulancia.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Información sobre el uso del emblema protector y la identificación del personal sanitario.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto:
                'La asistencia psicológica inicial brindada a los familiares de los pacientes.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Identifica que en «Identificación sanitaria» se documenta el uso del emblema protector y la identificación del personal sanitario.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 5,
          texto:
            '¿Cuál es el correo electrónico oficial del Ministerio de Salud y Protección Social para remitir reportes de incidentes e infracciones contra la Misión Médica?',
          imagen: '@/assets/actividad/imagen5.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'soporte@minsalud.gov.co',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'misionmedica@salud.gov.co',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'emergencias@minsalud.gov.co',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'reportes@crue.gov.co',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Identifica el canal oficial emergencias@minsalud.gov.co dispuesto por el Ministerio de Salud y Protección Social.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 6,
          texto:
            'Dentro del procedimiento general para utilizar los medios electrónicos, ¿cuál es el primer paso que debe realizarse?',
          imagen: '@/assets/actividad/imagen6.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Conservar las constancias de envío y recepción en el archivo institucional.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Identificar y comunicar el evento, priorizando la protección de las personas afectadas.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto:
                'Remitir el formato diligenciado únicamente a través de formularios generales de afectaciones.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Realizar el seguimiento mensual de los indicadores de cumplimiento.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Comprende que el primer paso siempre es identificar y comunicar el evento priorizando la protección de las personas.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 7,
          texto:
            '¿Qué característica del manual e instructivo de reporte promueve el manejo responsable de los datos personales y sensibles para evitar su divulgación no autorizada?',
          imagen: '@/assets/actividad/imagen7.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Estandarización.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Trazabilidad.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Articulación institucional.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Confidencialidad.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            'Reconoce que la confidencialidad protege los datos personales y sensibles durante el manejo de los reportes.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 8,
          texto:
            'Durante el diligenciamiento de un reporte oficial, ¿qué establece el instructivo cuando un mismo evento involucra varias personas o diferentes tipos de afectación?',
          imagen: '@/assets/actividad/imagen8.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Debe diligenciarse un formulario independiente por cada persona afectada.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Cada evento completo debe registrarse en un único formulario.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto:
                'Debe retrasarse el envío hasta confirmar el 100 % de los datos de todos los afectados.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Solo debe registrarse la afectación material más grave y omitir las demás.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Identifica que cada evento completo se registra en un único formulario, aunque involucre varias personas o distintas afectaciones.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 9,
          texto:
            '¿Cuál es la diferencia principal entre el diligenciamiento de reportes y la ruta de atención en Misión Médica?',
          imagen: '@/assets/actividad/imagen9.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'El diligenciamiento se enfoca en registrar correctamente la información, mientras que la ruta de atención comprende la coordinación de las acciones institucionales ante el evento.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto:
                'El diligenciamiento solo se realiza en zonas urbanas y la ruta de atención exclusivamente en zonas rurales.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'La ruta de atención reemplaza la obligación de diligenciar el formato oficial del Ministerio.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'No existe ninguna diferencia, ambos términos se refieren únicamente al envío de un correo electrónico.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Distingue con claridad el enfoque técnico del diligenciamiento frente a la coordinación institucional propia de la ruta de atención.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 10,
          texto:
            '¿Qué evalúa el criterio de «Oportunidad» durante la verificación de medidas de seguridad y mecanismos de reporte?',
          imagen: '@/assets/actividad/imagen10.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Que el reporte no presente errores ortográficos ni tachaduras.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Que las instituciones archiven los documentos en formato impreso durante cinco años.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Que todos los equipos sanitarios utilicen el mismo tipo de ambulancia.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Que la comunicación y el registro de los eventos se realicen dentro de los tiempos establecidos, evitando retrasos.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            'Comprende que la oportunidad evalúa el cumplimiento de los tiempos establecidos para comunicar y registrar los eventos.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 11,
          texto:
            'Al contrastar las evidencias con los criterios de verificación, se encuentran fechas distintas para un mismo incidente en el formato de reporte y en el registro institucional. ¿Cómo se clasifica este resultado?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Conformidad.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Oportunidad de mejora.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Inconsistencia.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'Condición externa inevitable.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Identifica que las diferencias o contradicciones entre datos registrados y evidencias corresponden a una inconsistencia.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 12,
          texto:
            '¿En qué consiste la etapa de «Contrastar la información» dentro del procedimiento de verificación?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Comparar las evidencias recopiladas con los criterios definidos para identificar coincidencias o inconsistencias.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto:
                'Archivar los documentos sin revisar su contenido para agilizar el proceso.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Asignar sanciones disciplinarias al personal involucrado en el incidente.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Publicar los hallazgos en redes sociales para alertar a la comunidad.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Comprende que contrastar la información implica comparar evidencias con los criterios establecidos.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 13,
          texto:
            'Una brigada de salud sufre retrasos para notificar un incidente debido a interrupciones recurrentes del servicio de internet en la zona. ¿A qué factor de causa corresponde principalmente esta situación?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Factor humano.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Factor tecnológico.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'Factor financiero.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Factor disciplinario.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Identifica que las fallas o limitaciones en las herramientas y la conectividad corresponden a factores tecnológicos.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 14,
          texto:
            'Durante una verificación se identifica que una institución no realiza seguimiento a los reportes porque no ha designado a una persona responsable. ¿Qué tipo de factor origina este hallazgo?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Externo o del contexto.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Tecnológico.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Organizacional.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'Ambiental.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Reconoce que la falta de asignación de responsabilidades y coordinación corresponde a un factor organizacional.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 15,
          texto:
            'Según los niveles orientativos de prioridad, ¿qué tipo de situaciones deben clasificarse en «Prioridad alta»?',
          imagen: '@/assets/actividad/imagen5.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Hallazgos de menor impacto que se resuelven con ajustes administrativos planificados.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Actividades de capacitación programadas para el próximo año.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Diferencias menores de formato que no afectan el contenido ni la seguridad.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Situaciones que representan un peligro grave o inmediato para la vida, la integridad del personal sanitario o la continuidad de servicios esenciales.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            'Identifica que la prioridad alta corresponde a peligros graves o inmediatos para la vida, la integridad o la continuidad de servicios esenciales.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 16,
          texto:
            '¿Qué característica de las acciones de mejora asegura que se definan de manera precisa qué se realizará, quién será responsable y qué resultado se espera alcanzar?',
          imagen: '@/assets/actividad/imagen6.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Adaptabilidad.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Viabilidad.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Claridad.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'Oportunidad.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Comprende que la claridad evita recomendaciones generales y precisa acciones, responsables y resultados esperados.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 17,
          texto:
            '¿Cuál de los siguientes elementos hace parte de la estructura básica de un plan de mejora en Misión Médica?',
          imagen: '@/assets/actividad/imagen7.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Hallazgo identificado, objetivo de mejora, acciones propuestas, responsables, recursos, plazos e indicadores.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto:
                'Únicamente el nombre del paciente afectado y la placa de la ambulancia.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Solo un listado de normas internacionales sin fechas ni responsables.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Exclusivamente las sanciones económicas derivadas del incumplimiento.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Reconoce todos los elementos clave que integran un plan de mejora en Misión Médica.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 18,
          texto:
            '¿Cómo se evalúan normalmente los criterios incluidos en una lista de chequeo de Misión Médica?',
          imagen: '@/assets/actividad/imagen8.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Mediante ensayos abiertos sin criterios definidos.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Mediante opciones de respuesta como cumple, no cumple o no aplica, acompañadas de observaciones.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'A través de votaciones anónimas del público general.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Asignando únicamente una calificación numérica sin registrar evidencias.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Identifica el uso práctico de las listas de chequeo mediante opciones como cumple, no cumple o no aplica.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 19,
          texto:
            'En un contexto de violencia donde no existe cobertura telefónica ni acceso a internet, ¿qué acción de mejora resulta más pertinente?',
          imagen: '@/assets/actividad/imagen9.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Suspender de forma definitiva el registro de todos los incidentes.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Mantener los mismos canales digitales sin ningún ajuste.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Exigir al personal que reporte únicamente cuando regrese de vacaciones.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Implementar medios y procedimientos alternativos de comunicación, como radios, para garantizar el reporte oportuno.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            'Comprende que mejorar los mecanismos de comunicación con medios alternativos fortalece la seguridad en zonas sin cobertura.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 20,
          texto:
            '¿Qué fórmula corresponde al indicador «Oportunidad de los reportes» para evaluar los resultados de las acciones de mejora?',
          imagen: '@/assets/actividad/imagen10.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Acciones ejecutadas / acciones programadas × 100.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Requisitos cumplidos / requisitos aplicables evaluados × 100.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Reportes oportunos / total de reportes evaluados × 100.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto:
                'Acciones eficaces verificadas / acciones evaluadas × 100.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Identifica correctamente la fórmula del indicador de oportunidad de los reportes.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
      ],
      mensaje_final_aprobado:
        '¡Excelente! Ha superado la actividad y demuestra sólidos conocimientos sobre el componente formativo.',
      mensaje_final_reprobado:
        'No ha superado la actividad. Recomendamos volver a revisar el componente formativo e intentar nuevamente la actividad didáctica.',
    },
  }),
}
</script>
