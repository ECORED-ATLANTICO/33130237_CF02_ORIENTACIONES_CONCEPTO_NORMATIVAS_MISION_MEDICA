<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span 2
      h1 Manual e instructivo de reporte

    //- .px-5.py-4
    img(src="@/assets/curso/tema2/img01.png", alt="")
    .row.justify-content-center.align-items-center.z-2.mb-4
      .col-lg-10(data-aos="fade-right")
        p.banner-text El registro adecuado de los incidentes e infracciones que afectan a la Misión Médica requiere precisión, claridad y uniformidad en la información recopilada. En este proceso, es fundamental seguir orientaciones que faciliten la descripción de los hechos, eviten errores u omisiones y permitan comunicar oportunamente las situaciones a las autoridades competentes. Asimismo, una documentación organizada y confiable favorece la coordinación institucional, el seguimiento de los eventos y la toma de decisiones, contribuyendo al fortalecimiento de las medidas de protección y a la continuidad de los servicios de salud en contextos de violencia y situaciones de riesgo.

    separador

    #t_2_1.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 2.1 Concepto

    .bloque-texto-g.bg-color-03.p-3.p-sm-4.p-md-5.mb-3
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require_src('@/assets/curso/tema2/img02.png')})`}"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 El manual e instructivo de reporte en Misión Médica es un documento técnico y orientador que establece las directrices, los procedimientos y las indicaciones necesarias para registrar, documentar y comunicar adecuadamente los incidentes e infracciones que afectan la prestación de servicios de salud. Su finalidad es facilitar el diligenciamiento correcto de los formatos, garantizar la claridad y uniformidad de la información y orientar su remisión a las autoridades competentes, de acuerdo con las disposiciones normativas y los procedimientos institucionales establecidos.

    separador

    #t_2_2.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 2.2 Características

    .row.align-items-center.mb-5
      .col-lg-auto.d-none.d-lg-block.order-2
        img.d-none.d-lg-flex(src="@/assets/curso/tema2/img03.svg", style="max-width: 80px", alt="").mx-auto
      .col-lg.order-1
        p.mb-0 El manual e instructivo de reporte en Misión Médica reúne orientaciones técnicas y procedimientos que facilitan el registro adecuado de incidentes e infracciones. Sus características favorecen la calidad de la información, la aplicación uniforme de los criterios de diligenciamiento y la comunicación oportuna con las autoridades competentes.

    .row.justify-content-center.align-items-center.mb-5
      .col-lg-4.mb-4.mb-lg-0.col-md-8.order-1.order-lg-1
        figure
          img(src="@/assets/curso/tema2/img04.png", data-aos="zoom-in", alt="")
      .col-lg-8.order-2.order-lg-2.mb-0.mb-lg-0
        .bg-fondo-01.px-lg-4.py-lg-4.px-4.py-4.mb-0(style="border-radius: 0px !important")
          SlyderA(tipo="b").bg-color-white.p-lg-4.p-2.tarjeta
            .row.p-3.align-items-center
              .col-lg-12.mb-0
                h4 Claridad
                p.mb-0 Presenta indicaciones comprensibles para facilitar el registro de los hechos y evitar interpretaciones equivocadas.

            .row.p-3.align-items-center
              .col-lg-12.mb-0
                h4 Estandarización
                p.mb-0 Establece criterios uniformes para documentar incidentes e infracciones, permitiendo organizar la información de manera coherente.

            .row.p-3.align-items-center
              .col-lg-12.mb-0
                h4 Precisión
                p.mb-0 Orienta el registro de datos concretos y verificables sobre las circunstancias, el lugar y la fecha de ocurrencia de los hechos.

            .row.p-3.align-items-center
              .col-lg-12.mb-0
                h4 Integralidad
                p.mb-0 Facilita la recopilación de la información necesaria para comprender el evento, identificar las afectaciones y respaldar su análisis.

            .row.p-3.align-items-center
              .col-lg-12.mb-0
                h4 Trazabilidad
                p.mb-0 Favorece la identificación de los registros y las comunicaciones realizadas, facilitando el seguimiento institucional de los eventos reportados.

            .row.p-3.align-items-center
              .col-lg-12.mb-0
                h4 Confidencialidad
                p.mb-0 Promueve el manejo responsable de los datos personales y sensibles, evitando su divulgación a personas no autorizadas.

            .row.p-3.align-items-center
              .col-lg-12.mb-0
                h4 Orientación procedimental
                p.mb-0 Proporciona indicaciones sobre el diligenciamiento, la presentación y la remisión de los reportes a las instancias competentes.

            .row.p-3.align-items-center
              .col-lg-12.mb-0
                h4 Articulación institucional
                p.mb-0 Facilita la comunicación entre las instituciones de salud y las autoridades responsables de recibir, analizar y atender las situaciones reportadas.

    .row.mb-lg-3.mb-3.justify-content-center.align-items-center
      .col-lg-5.col-md-12.mb-4.mb-lg-0.order-1.order-lg-2
        figure
          img(src="@/assets/curso/tema2/img05.png", data-aos="zoom-in", alt="").mx-auto
      .col-lg-7.order-2.order-lg-1.mb-0.mb-lg-0
        p.mb-4.mb-lg-3 Estas características permiten comprender la importancia de utilizar adecuadamente el manual y su instructivo, promoviendo registros confiables que contribuyan a la protección del personal sanitario y al fortalecimiento de la respuesta institucional.

        .container
          .row.align-items-center.bg-color-05.mb-0.p-3.br-15
            .col-lg-12
              p.mb-0 #[strong Nota técnica:] las características descritas sintetizan los criterios de calidad y uso que debe reunir este tipo de instrumento. No corresponden a una clasificación textual establecida en la Resolución 4481 de 2012.

    separador

    #t_2_3.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 2.3 Diligenciamiento de reportes

    .row.mb-lg-5.mb-5.justify-content-center.align-items-center
      .col-lg-5.col-md-12.mb-4.mb-lg-0.order-1.order-lg-1
        figure
          img(src="@/assets/curso/tema2/img06.png", data-aos="zoom-in", alt="").mx-auto
      .col-lg-7.order-2.order-lg-2.mb-0.mb-lg-0
        p.mb-4.mb-lg-3 Es el procedimiento mediante el cual se registra de manera clara, precisa y organizada la información relacionada con incidentes e infracciones que afectan al personal sanitario, los pacientes, las instalaciones, los medios de transporte y la prestación de servicios de salud. Este proceso requiere describir los hechos de forma objetiva, consignar los datos disponibles y evitar omisiones o interpretaciones personales que puedan afectar la confiabilidad del registro.

        .container
          .row.align-items-center.bg-color-02.mb-0.p-3.br-15
            .col-lg-12
              p.mb-0 Su adecuada realización permite documentar las circunstancias del evento, identificar las afectaciones y proporcionar información útil para el análisis institucional, la adopción de medidas de protección y el seguimiento de las situaciones reportadas. A continuación, se evidencia cómo es el procedimiento general para el diligenciamiento:

    .bg-full-width.bg-fondo-01.p-lg-5.p-5.mb-4
      SlyderA(tipo="b").bg-color-white.p-2.p-lg-3.tarjeta
        .tarjeta.p-lg-4.p-3.h-100.mb-0
          .row.align-items-center.justify-content-center.mb-0
            .col-lg-5.col-md-10.mb-0.mb-lg-0.order-2.order-lg-2
              figure
                img(src="@/assets/curso/tema2/img07.png", data-aos="zoom-in", alt="").mx-auto
            .col-lg-7.order-1.order-lg-1.mb-4.mb-lg-0
              h4.mb-2 Identificar el evento
              p.mb-0 Reconocer la situación presentada y determinar si corresponde a un incidente o una posible infracción contra la Misión Médica, según los criterios aplicables.

        .tarjeta.p-lg-4.p-3.h-100.mb-0
          .row.align-items-center.justify-content-center.mb-0
            .col-lg-5.col-md-10.mb-0.mb-lg-0.order-2.order-lg-2
              figure
                img(src="@/assets/curso/tema2/img08.png", data-aos="zoom-in", alt="").mx-auto
            .col-lg-7.order-1.order-lg-1.mb-4.mb-lg-0
              h4.mb-2 Registrar los datos generales
              p.mb-0 Consignar la fecha, hora, departamento, municipio, lugar de ocurrencia y demás información disponible para ubicar el evento.

        .tarjeta.p-lg-4.p-3.h-100.mb-0
          .row.align-items-center.justify-content-center.mb-0
            .col-lg-5.col-md-10.mb-0.mb-lg-0.order-2.order-lg-2
              figure
                img(src="@/assets/curso/tema2/img09.png", data-aos="zoom-in", alt="").mx-auto
            .col-lg-7.order-1.order-lg-1.mb-4.mb-lg-0
              h4.mb-2 Identificar los elementos afectados
              p.mb-0 Registrar si la situación involucra al personal sanitario, los pacientes, las instalaciones, los medios de transporte o las actividades de atención en salud.

        .tarjeta.p-lg-4.p-3.h-100.mb-0
          .row.align-items-center.justify-content-center.mb-0
            .col-lg-5.col-md-10.mb-0.mb-lg-0.order-2.order-lg-2
              figure
                img(src="@/assets/curso/tema2/img10.png", data-aos="zoom-in", alt="").mx-auto
            .col-lg-7.order-1.order-lg-1.mb-4.mb-lg-0
              h4.mb-2 Describir los hechos
              p.mb-0 Relatar de manera cronológica y objetiva lo sucedido, indicando las circunstancias relevantes y diferenciando los hechos conocidos de la información pendiente de confirmar.

        .tarjeta.p-lg-4.p-3.h-100.mb-0
          .row.align-items-center.justify-content-center.mb-0
            .col-lg-5.col-md-10.mb-0.mb-lg-0.order-2.order-lg-2
              figure
                img(src="@/assets/curso/tema2/img11.png", data-aos="zoom-in", alt="").mx-auto
            .col-lg-7.order-1.order-lg-1.mb-4.mb-lg-0
              h4.mb-2 Registrar las afectaciones
              p.mb-0 Documentar las consecuencias conocidas para las personas, los bienes sanitarios y la continuidad de los servicios de salud.

        .tarjeta.p-lg-4.p-3.h-100.mb-0
          .row.align-items-center.justify-content-center.mb-0
            .col-lg-5.col-md-10.mb-0.mb-lg-0.order-2.order-lg-2
              figure
                img(src="@/assets/curso/tema2/img12.png", data-aos="zoom-in", alt="").mx-auto
            .col-lg-7.order-1.order-lg-1.mb-4.mb-lg-0
              h4.mb-2 Verificar la información
              p.mb-0 Revisar que los datos sean coherentes, comprensibles y completos, de acuerdo con la información disponible y los campos del formato oficial.

        .tarjeta.p-lg-4.p-3.h-100.mb-0
          .row.align-items-center.justify-content-center.mb-0
            .col-lg-5.col-md-10.mb-0.mb-lg-0.order-2.order-lg-2
              figure
                img(src="@/assets/curso/tema2/img13.png", data-aos="zoom-in", alt="").mx-auto
            .col-lg-7.order-1.order-lg-1.mb-4.mb-lg-0
              h4.mb-2 Formalizar el reporte
              p.mb-0 Completar los datos de identificación y las constancias requeridas, y preparar el documento para su entrega mediante los canales institucionales establecidos.

    p.mb-5 El diligenciamiento debe realizarse conforme a los campos e instrucciones del formato oficial aplicable, sin retrasar la atención de una emergencia por información que todavía no se ha podido confirmar.

    .container
      .titulo-con-imagen.mb-5(data-aos="fade-right")
        .titulo-con-imagen__fondo
          img.titulo-con-imagen__imagen(src="@/assets/curso/img-subtitulo.svg", alt="")
          h3.titulo-con-imagen__texto Ejemplo práctico de diligenciamiento

    .row.mb-lg-5.mb-5.justify-content-center.align-items-center
      .col-lg-5.col-md-12.mb-4.mb-lg-0.order-1.order-lg-1
        figure
          img(src="@/assets/curso/tema2/img14.png", data-aos="zoom-in", alt="").mx-auto
      .col-lg-7.order-2.order-lg-2.mb-0.mb-lg-0
        p.mb-4.mb-lg-3 Durante el traslado de un paciente desde una comunidad rural, una ambulancia es retenida por personas armadas, lo que retrasa su llegada al centro asistencial. Una vez protegidas las personas afectadas, el responsable institucional diligencia el formato, registra las circunstancias del hecho, identifica los recursos sanitarios comprometidos y documenta el apoyo recibido.

        .container
          .row.align-items-center.bg-color-02.mb-0.p-3.br-15
            .col-lg-12
              p.mb-0 Posteriormente, revisa la información antes de remitirla por los canales establecidos. El reporte debe describir los hechos sin incluir suposiciones ni atribuciones que no hayan sido verificadas.

    .container
      .titulo-con-imagen.mb-5(data-aos="fade-right")
        .titulo-con-imagen__fondo
          img.titulo-con-imagen__imagen(src="@/assets/curso/img-subtitulo.svg", alt="")
          h3.titulo-con-imagen__texto Recomendaciones para un diligenciamiento adecuado

    .row.align-items-stretch.justify-content-center.mb-3
      .col-lg-4.col-md-6.mb-4
        .bg-color-01.br-15.p-3.h-100
          .row.justify-content-center.mb-0.h-100.align-items-center
            .col-lg-auto.d-none.d-lg-block.order-1
              img.d-none.d-lg-flex(src="@/assets/curso/tema2/img15.svg", style="max-width: 50px", alt="").mx-auto
            .col-lg.order-2
              p.mb-0 Utilizar un lenguaje claro y objetivo.

      .col-lg-4.col-md-6.mb-4
        .bg-color-01.br-15.p-3.h-100
          .row.justify-content-center.mb-0.h-100.align-items-center
            .col-lg-auto.d-none.d-lg-block.order-1
              img.d-none.d-lg-flex(src="@/assets/curso/tema2/img16.svg", style="max-width: 50px", alt="").mx-auto
            .col-lg.order-2
              p.mb-0 Diferenciar la fecha del reporte de la fecha del evento.

      .col-lg-4.col-md-6.mb-4
        .bg-color-01.br-15.p-3.h-100
          .row.justify-content-center.mb-0.h-100.align-items-center
            .col-lg-auto.d-none.d-lg-block.order-1
              img.d-none.d-lg-flex(src="@/assets/curso/tema2/img17.svg", style="max-width: 50px", alt="").mx-auto
            .col-lg.order-2
              p.mb-0 Registrar la fuente de información.

      .col-lg-4.col-md-6.mb-4
        .bg-color-01.br-15.p-3.h-100
          .row.justify-content-center.mb-0.h-100.align-items-center
            .col-lg-auto.d-none.d-lg-block.order-1
              img.d-none.d-lg-flex(src="@/assets/curso/tema2/img18.svg", style="max-width: 50px", alt="").mx-auto
            .col-lg.order-2
              p.mb-0 Proteger los datos sensibles.

      .col-lg-4.col-md-6.mb-4
        .bg-color-01.br-15.p-3.h-100
          .row.justify-content-center.mb-0.h-100.align-items-center
            .col-lg-auto.d-none.d-lg-block.order-1
              img.d-none.d-lg-flex(src="@/assets/curso/tema2/img19.svg", style="max-width: 50px", alt="").mx-auto
            .col-lg.order-2
              p.mb-0 Evitar dejar información incorrecta cuando un dato sea desconocido.

    p.mb-2 El instructivo oficial establece, además, que cada evento completo debe registrarse en un único formulario, aunque involucre varias personas o diferentes tipos de afectación.

    separador

    #t_2_4.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 2.4 Ruta de atención

    //- .px-5.py-4
    img(src="@/assets/curso/tema2/img20.png", alt="")
    .row.justify-content-center.align-items-center.z-2.mb-4
      .col-lg-10(data-aos="fade-right")
        p.banner-text La ruta de atención de incidentes e infracciones contra la Misión Médica es el conjunto de procedimientos y acciones coordinadas que permiten comunicar, registrar, atender y realizar seguimiento a los hechos que afectan la seguridad del personal sanitario, los pacientes, las instalaciones y los medios de transporte destinados a la prestación de servicios de salud. Su aplicación busca garantizar una respuesta oportuna, facilitar la intervención de las entidades competentes y fortalecer las medidas de protección frente a situaciones de violencia y riesgo.

    .container.mb-5
      .row.align-items-center.bg-color-01.mb-0.p-3.br-15
        .col-lg-12
          p.mb-0 En Colombia, esta ruta se fundamenta en el Manual de Misión Médica, adoptado mediante la Resolución 4481 de 2012, y en las orientaciones del Ministerio de Salud y Protección Social.

    .bg-full-width.bg-fondo-1
      .row.justify-content-center.align-items-center.z-2.mb-4.mb-lg-5
        .col-lg-12.col-xl-12
          .titulo-sexto.color-acento-contenido.mb-4
            h5.text-bold Figura 2.
            span Ruta de atención de incidentes e infracciones contra la Misión Médica
          img.d-none.d-lg-block(data-aos="fade-up", src="@/assets/curso/tema2/img21.png", alt="La figura presenta la ruta de atención de incidentes e infracciones contra la Misión Médica, que representa las acciones institucionales de identificación, notificación, registro, reporte, coordinación y seguimiento, mediante ilustraciones del personal de salud y elementos asociados a la gestión de estos eventos.")
          img.d-lg-none.d-block(data-aos="fade-up", src="@/assets/curso/tema2/img22.png", alt="La figura presenta la ruta de atención de incidentes e infracciones contra la Misión Médica, que representa las acciones institucionales de identificación, notificación, registro, reporte, coordinación y seguimiento, mediante ilustraciones del personal de salud y elementos asociados a la gestión de estos eventos.")

      .container.mb-5
        .row.align-items-center.bg-color-8.mb-0.p-3.br-15
          .col-lg-12
            p.mb-0 Esta secuencia constituye una organización didáctica del proceso de atención y reporte. El procedimiento oficial del Ministerio contempla diligenciar el formulario, entregarlo a la gerencia institucional o al CRUE (Centro Regulador de Urgencias, Emergencias y Desastres) departamental y remitirlo al correo #[a(href="mailto:emergencias@minsalud.gov.co") emergencias@minsalud.gov.co].

      .container
        .titulo-con-imagen.mb-5(data-aos="fade-right")
          .titulo-con-imagen__fondo
            img.titulo-con-imagen__imagen(src="@/assets/curso/img-subtitulo.svg", alt="")
            h3.titulo-con-imagen__texto Ejemplo de aplicación

      .row.mb-lg-5.mb-5.justify-content-center.align-items-center
        .col-lg-4.col-md-12.mb-4.mb-lg-0.order-1.order-lg-1
          figure
            img(src="@/assets/curso/tema2/img23.png", data-aos="zoom-in", alt="").mx-auto
        .col-lg-8.order-2.order-lg-2.mb-0.mb-lg-0
          p.mb-4.mb-lg-3 Durante una jornada de vacunación en una comunidad rural, un grupo de personas amenaza al equipo sanitario e impide temporalmente la prestación del servicio. Ante esta situación, los profesionales suspenden las actividades y priorizan su seguridad y la de los pacientes.

          .container
            .row.align-items-center.bg-color-01.mb-0.p-3.br-15
              .col-lg-12
                p.mb-0 Una vez controlada la exposición al riesgo, el responsable institucional comunica lo ocurrido a la entidad de salud, registra las circunstancias del evento y remite la información mediante los canales establecidos. Posteriormente, las autoridades competentes coordinan las medidas de protección necesarias y realizan seguimiento para determinar las condiciones que permitirían reanudar la atención de manera segura.

    .container.h-100
      .row.align-items-center.bg-color-02.p-3.mb-0.br-15.h-100
        .col-lg-auto.d-none.d-lg-flex.order-2
          img.d-none.d-lg-flex(src="@/assets/curso/tema2/img24.svg", style="max-width: 90px", alt="").mx-auto
        .col-lg.order-1
          p.mb-0 #[strong Nota.] Es importante mencionar la diferencia que existe entre la ruta del procedimiento de diligenciamiento abordado en el tema anterior (2.3 Diligenciamiento de reportes). El diligenciamiento se enfoca en registrar correctamente la información, mientras que la ruta de atención comprende la coordinación de las acciones institucionales que se desarrollan ante el evento reportado.
  
  
</template>

<script>
export default {
  name: 'Tema2',
  data: () => ({
    mostrarIndicadorTarjetaAudio: true,
    mostrarIndicador: true,
  }),
}
</script>

<style lang="sass"></style>
