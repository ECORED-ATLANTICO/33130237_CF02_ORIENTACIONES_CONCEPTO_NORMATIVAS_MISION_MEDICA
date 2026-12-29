<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span 3
      h1 Verificación de la aplicación de medidas de seguridad y mecanismos de reporte
    

    //- .px-5.py-4
    img(src="@/assets/curso/tema3/img01.png", alt="")
    .row.justify-content-center.align-items-center.z-2.mb-4
      .col-lg-10(data-aos="fade-right")
        p.banner-text La seguridad durante las actividades sanitarias en contextos de conflicto armado y violencia requiere un compromiso permanente con la prevención, el cumplimiento de los procedimientos institucionales y la protección de las personas. En estos escenarios, resulta fundamental contar con información confiable que permita reconocer posibles dificultades, identificar situaciones que comprometan la atención y valorar la eficacia de las acciones implementadas. Asimismo, es importante promover una cultura de responsabilidad y mejoramiento continuo que fortalezca la toma de decisiones, facilite la coordinación entre las instituciones y contribuya a reducir los riesgos que afectan al personal sanitario, los pacientes y la continuidad de los servicios de salud.

    separador

    #t_3_1.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 3.1 Concepto

    .bloque-texto-g.bg-color-03.p-3.p-sm-4.p-md-5.mb-3
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require_src('@/assets/curso/tema3/img02.png')})`}"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 La verificación de medidas de seguridad y mecanismos de reporte en Misión Médica permite evaluar, mediante una revisión organizada de procedimientos, registros y evidencias, si las acciones destinadas a proteger al personal sanitario, los pacientes, las instalaciones y los medios de transporte cumplen con los requisitos y protocolos institucionales establecidos. Este proceso también contempla la comprobación del registro y la comunicación de incidentes e infracciones, considerando la calidad, exactitud y oportunidad de la información reportada.

    .row.align-items-center.mb-0
      .col-lg-auto.d-none.d-lg-block.order-2
        img.d-none.d-lg-flex(src="@/assets/curso/tema3/img03.svg", style="max-width: 80px", alt="").mx-auto
      .col-lg.order-1
        p.mb-0 Su finalidad es identificar posibles incumplimientos, inconsistencias y oportunidades de mejora que contribuyan a fortalecer la gestión del riesgo, la toma de decisiones y la continuidad de los servicios de salud en contextos de violencia.

    separador

    #t_3_2.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 3.2 Criterios de evaluación

    .row.mb-lg-5.mb-4.justify-content-center.align-items-center
      .col-lg-5.col-md-12.mb-4.mb-lg-0.order-1.order-lg-1
        figure
          img(src="@/assets/curso/tema3/img05.png", data-aos="zoom-in", alt="").mx-auto
      .col-lg-7.order-2.order-lg-2.mb-0.mb-lg-0
        p.mb-2 Los criterios de evaluación de las medidas de seguridad y mecanismos de reporte en Misión Médica son parámetros que permiten determinar si los procedimientos establecidos se cumplen adecuadamente y si la información registrada sobre incidentes e infracciones reúne las condiciones necesarias para su análisis y seguimiento. Su aplicación facilita la identificación de incumplimientos, inconsistencias y oportunidades de mejora, contribuyendo a fortalecer la protección del personal sanitario y la respuesta institucional ante situaciones de riesgo.
        p.mb-0 A continuación, se presentan los principales criterios que pueden utilizarse durante el proceso de verificación:

    .bg-full-width.bg-fondo-01.p-lg-5.p-5.mb-5
      SlyderA(tipo="b").bg-color-white.p-2.p-lg-3.tarjeta
        .tarjeta.p-lg-4.p-3.h-100.mb-0
          .row.align-items-center.justify-content-center.mb-0
            .col-lg-5.col-md-10.mb-0.mb-lg-0.order-2.order-lg-2
              figure
                img(src="@/assets/curso/tema3/img06.png", data-aos="zoom-in", alt="").mx-auto
            .col-lg-7.order-1.order-lg-1.mb-4.mb-lg-0
              h4.mb-2 Cumplimiento normativo
              p.mb-2 Verificar que las medidas de seguridad y los procedimientos de reporte se ajusten a las disposiciones vigentes y los protocolos institucionales.
              p.mb-0 #[strong Ejemplo:] comprobar que un incidente se documentó utilizando el formato oficial correspondiente.

        .tarjeta.p-lg-4.p-3.h-100.mb-0
          .row.align-items-center.justify-content-center.mb-0
            .col-lg-5.col-md-10.mb-0.mb-lg-0.order-2.order-lg-2
              figure
                img(src="@/assets/curso/tema3/img07.png", data-aos="zoom-in", alt="").mx-auto
            .col-lg-7.order-1.order-lg-1.mb-4.mb-lg-0
              h4.mb-2 Oportunidad
              p.mb-2 Evaluar si la comunicación y el registro de los eventos se realizan dentro de los tiempos establecidos, evitando retrasos que dificulten la respuesta.
              p.mb-0 #[strong Ejemplo:] verificar que una amenaza contra una ambulancia se notificó oportunamente a la institución.

        .tarjeta.p-lg-4.p-3.h-100.mb-0
          .row.align-items-center.justify-content-center.mb-0
            .col-lg-5.col-md-10.mb-0.mb-lg-0.order-2.order-lg-2
              figure
                img(src="@/assets/curso/tema3/img08.png", data-aos="zoom-in", alt="").mx-auto
            .col-lg-7.order-1.order-lg-1.mb-4.mb-lg-0
              h4.mb-2 Exactitud
              p.mb-2 Comprobar que los datos registrados sean correctos, coherentes y correspondan con los hechos conocidos.
              p.mb-0 #[strong Ejemplo:] contrastar la fecha y el lugar de un incidente con los registros institucionales disponibles.

        .tarjeta.p-lg-4.p-3.h-100.mb-0
          .row.align-items-center.justify-content-center.mb-0
            .col-lg-5.col-md-10.mb-0.mb-lg-0.order-2.order-lg-2
              figure
                img(src="@/assets/curso/tema3/img09.png", data-aos="zoom-in", alt="").mx-auto
            .col-lg-7.order-1.order-lg-1.mb-4.mb-lg-0
              h4.mb-2 Integridad de la información
              p.mb-2 Revisar que el reporte incluya los datos requeridos y las circunstancias relevantes del evento, según la información disponible.
              p.mb-0 #[strong Ejemplo:] verificar que se hayan registrado las personas afectadas, el lugar y la descripción de los hechos.

        .tarjeta.p-lg-4.p-3.h-100.mb-0
          .row.align-items-center.justify-content-center.mb-0
            .col-lg-5.col-md-10.mb-0.mb-lg-0.order-2.order-lg-2
              figure
                img(src="@/assets/curso/tema3/img10.png", data-aos="zoom-in", alt="").mx-auto
            .col-lg-7.order-1.order-lg-1.mb-4.mb-lg-0
              h4.mb-2 Trazabilidad
              p.mb-2 Comprobar que existan registros de las comunicaciones, actuaciones y decisiones relacionadas con el incidente.
              p.mb-0 #[strong Ejemplo:] consultar las constancias de envío y recepción de un reporte remitido a la autoridad competente.

        .tarjeta.p-lg-4.p-3.h-100.mb-0
          .row.align-items-center.justify-content-center.mb-0
            .col-lg-5.col-md-10.mb-0.mb-lg-0.order-2.order-lg-2
              figure
                img(src="@/assets/curso/tema3/img11.png", data-aos="zoom-in", alt="").mx-auto
            .col-lg-7.order-1.order-lg-1.mb-4.mb-lg-0
              h4.mb-2 Aplicación de medidas de protección
              p.mb-2 Evaluar si el personal sanitario adoptó las acciones de seguridad previstas para prevenir o reducir la exposición al riesgo.
              p.mb-0 #[strong Ejemplo:] comprobar que una brigada de salud suspendió sus actividades ante una amenaza grave, siguiendo el protocolo institucional.

        .tarjeta.p-lg-4.p-3.h-100.mb-0
          .row.align-items-center.justify-content-center.mb-0
            .col-lg-5.col-md-10.mb-0.mb-lg-0.order-2.order-lg-2
              figure
                img(src="@/assets/curso/tema3/img12.png", data-aos="zoom-in", alt="").mx-auto
            .col-lg-7.order-1.order-lg-1.mb-4.mb-lg-0
              h4.mb-2 Coordinación institucional
              p.mb-2 Verificar que la información se haya comunicado a las instancias correspondientes y que las actuaciones se articulen según las responsabilidades establecidas.
              p.mb-0 #[strong Ejemplo:] revisar la notificación realizada al CRUE y las acciones de coordinación registradas.

    .container.mb-3
      .row.align-items-center.bg-color-02.mb-0.p-3.br-15
        .col-lg-12
          p.mb-0 Estos criterios permiten desarrollar una evaluación organizada y fundamentada en evidencias. Su aplicación debe considerar las condiciones particulares del evento, la disponibilidad de información y los procedimientos institucionales vigentes, evitando atribuir incumplimientos cuando existan circunstancias justificadas que hayan impedido realizar determinadas actuaciones.

    separador

    #t_3_3.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 3.3 Procedimiento de verificación

    .bloque-texto-g.bg-color-03.p-3.p-sm-4.p-md-5.mb-5
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require_src('@/assets/curso/tema3/img13.png')})`}"
      )
      .bloque-texto-g__texto.p-4
        p.mb-2 Comprende una serie de actividades organizadas que permiten comprobar el cumplimiento de los protocolos institucionales, la aplicación de las medidas de protección y la calidad de la información registrada sobre incidentes e infracciones. Su desarrollo requiere utilizar criterios de evaluación, revisar documentos y contrastar evidencias para identificar posibles incumplimientos y oportunidades de mejora.<br>
        p.mb-0 A continuación, se presentan las principales etapas del procedimiento, adaptadas al contexto de las actividades sanitarias:

    .bg-full-width.bg-fondo-1
      .row.justify-content-center.align-items-center.z-2.mb-4.mb-lg-4
        .col-lg-12.col-xl-10
          .titulo-sexto.color-acento-contenido.mb-4
            h5.text-bold Figura 3.
            span Proceso de verificación
          img.d-none.d-lg-block(data-aos="fade-up", src="@/assets/curso/tema3/img14.png", alt="La figura presenta un proceso de verificación organizado en siete etapas, distribuidas de manera circular y conectadas mediante flechas que indican una secuencia continua. Cada sección incorpora un número, una ilustración y una breve explicación que facilita la comprensión del procedimiento. En el centro se observa personal sanitario revisando información, acompañado del título principal. Su diseño utiliza colores suaves y elementos visuales diferenciados que favorecen la lectura. En conjunto, representa la importancia de realizar una revisión ordenada, coordinada y orientada al mejoramiento continuo de las actividades sanitarias.")
          img.d-lg-none.d-block(data-aos="fade-up", src="@/assets/curso/tema3/img15.png", alt="La figura presenta un proceso de verificación organizado en siete etapas, distribuidas de manera circular y conectadas mediante flechas que indican una secuencia continua. Cada sección incorpora un número, una ilustración y una breve explicación que facilita la comprensión del procedimiento. En el centro se observa personal sanitario revisando información, acompañado del título principal. Su diseño utiliza colores suaves y elementos visuales diferenciados que favorecen la lectura. En conjunto, representa la importancia de realizar una revisión ordenada, coordinada y orientada al mejoramiento continuo de las actividades sanitarias.")

      separador

      #t_3_4.titulo-segundo.color-acento-contenido(data-aos="flip-up")
        h2 3.4 Resultados de la verificación

    .row.mb-lg-4.mb-4.justify-content-center.align-items-center
      .col-lg-5.col-md-12.mb-4.mb-lg-0.order-1.order-lg-1
        figure
          img(src="@/assets/curso/tema3/img16.png", data-aos="zoom-in", alt="").mx-auto
      .col-lg-7.order-2.order-lg-2.mb-0.mb-lg-0
        p.mb-4.mb-lg-3 Los resultados de la verificación de las medidas de seguridad y mecanismos de reporte en Misión Médica son los hallazgos obtenidos al comparar los procedimientos aplicados y las evidencias recopiladas con los criterios de evaluación establecidos. Permiten determinar el nivel de cumplimiento de los protocolos institucionales, reconocer las prácticas adecuadas e identificar incumplimientos, inconsistencias o situaciones que requieren atención.

        .container
          .row.align-items-center.bg-color-01.mb-0.p-3.br-15
            .col-lg-12
              p.mb-2 Su análisis proporciona información para valorar la efectividad de las medidas implementadas, fortalecer la toma de decisiones y establecer acciones que contribuyan a prevenir nuevos incidentes y mejorar la protección durante las actividades sanitarias.
              p.mb-0 Entre los principales resultados de verificación tenemos:

    .row.justify-content-center.align-items-center.mb-5
      .col-lg-5.mb-4.mb-lg-0.col-md-8.order-1.order-lg-2
        figure
          img(src="@/assets/curso/tema3/img17.png", data-aos="zoom-in", alt="")
      .col-lg-7.order-2.order-lg-1.mb-0.mb-lg-0
        .bg-fondo-01.px-lg-4.py-lg-4.px-4.py-4.mb-0(style="border-radius: 0px !important")
          SlyderA(tipo="b").bg-color-white.p-lg-4.p-2.tarjeta
            .row.p-3.align-items-center
              .col-lg-12.mb-0
                h4 Conformidades
                p Evidencian el cumplimiento de los requisitos y procedimientos establecidos.
                p.mb-0 #[strong Ejemplo:] comprobar que los reportes de incidentes se diligencian correctamente y se remiten por los canales autorizados.

            .row.p-3.align-items-center
              .col-lg-12.mb-0
                h4 Incumplimientos
                p Identifican requisitos o procedimientos que no se aplicaron conforme a lo establecido.
                p.mb-0 #[strong Ejemplo:] detectar que una institución no realiza las verificaciones de seguridad previstas antes de los desplazamientos sanitarios.

            .row.p-3.align-items-center
              .col-lg-12.mb-0
                h4 Inconsistencias
                p Corresponden a diferencias o contradicciones entre los datos registrados y las evidencias disponibles.
                p.mb-0 #[strong Ejemplo:] encontrar fechas distintas para un mismo incidente en el formato de reporte y el registro institucional.

            .row.p-3.align-items-center
              .col-lg-12.mb-0
                h4 Oportunidades de mejora
                p Señalan aspectos que pueden fortalecerse para aumentar la efectividad de las medidas y procedimientos.
                p.mb-0 #[strong Ejemplo:] establecer un mecanismo de confirmación de recepción de los reportes enviados a las autoridades competentes.

            .row.p-3.align-items-center
              .col-lg-12.mb-0
                h4 Condiciones de riesgo identificadas
                p Permiten reconocer situaciones que pueden comprometer la seguridad del personal sanitario o la continuidad de los servicios.
                p.mb-0 #[strong Ejemplo:] identificar dificultades recurrentes de comunicación durante los desplazamientos hacia comunidades rurales.

    .container
      .titulo-con-imagen.mb-5(data-aos="fade-right")
        .titulo-con-imagen__fondo
          img.titulo-con-imagen__imagen(src="@/assets/curso/img-subtitulo.svg", alt="")
          h3.titulo-con-imagen__texto Ejemplo práctico

    .row.mb-lg-5.mb-5.justify-content-center.align-items-center
      .col-lg-5.col-md-12.mb-4.mb-lg-0.order-1.order-lg-1
        figure
          img(src="@/assets/curso/tema3/img18.png", data-aos="zoom-in", alt="").mx-auto
      .col-lg-7.order-2.order-lg-2.mb-0.mb-lg-0
        p.mb-4.mb-lg-3 Una institución de salud verifica los procedimientos utilizados para proteger al personal que realiza jornadas de atención extramural. Durante la revisión, confirma que los equipos cuentan con identificación autorizada y registran sus desplazamientos. Sin embargo, identifica que algunos reportes de amenazas presentan información incompleta y que no siempre se conservan las constancias de notificación.

        .container
          .row.align-items-center.bg-color-05.mb-0.p-3.br-15
            .col-lg-12
              p.mb-0 Estos resultados permiten reconocer las prácticas que se desarrollan correctamente y los aspectos que requieren ajustes. A partir de esta información, la institución puede fortalecer sus procedimientos de registro, comunicación y seguimiento.




    .row.mb-lg-3.mb-4.justify-content-center
      .col-lg-8.col-md-12.mb-0.mb-lg-0
        .container.h-100
          .row.bg-fondo-03.br-15.p-0.h-100.justify-content-center.align-content-center
            .col-md-8.col-lg-3.mb-2.mb-lg-0.order-2.order-lg-1.p-lg-0.p-3.d-none.d-lg-block
              figure
                img(src="@/assets/curso/tema3/img19.png", data-aos="fade-right", alt="").w-md-50.mx-md-auto
            .col-lg-7.order-1.order-lg-2.p-4.p-lg-4
              h4 ¿Sabías que?
              p(data-aos="fade-left").mb-4 A continuación, se invita a consultar el pódcast:
              TarjetaAudio.color-acento-contenido.bg-color-white.mb-0(
                texto="Cuando un incidente se reporta, la protección comienza"
                tiempo
                :audio="require_src('@/assets/curso/podcast/33130237_CF02_podcast_01.mp3')"
              )
  

</template>

<script>
export default {
  name: 'Tema3',
  data: () => ({
    mostrarIndicadorTarjetaAudio: true,
  }),
}
</script>

<style lang="sass"></style>
