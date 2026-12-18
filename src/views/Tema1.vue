<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span 1
      h1 Herramientas utilizadas como mecanismo de reporte
    
 
    //- .px-5.py-4
    img(src="@/assets/curso/tema1/img01.png", alt="")
    .row.justify-content-center.align-items-center.z-2.mb-4
      .col-lg-10(data-aos="fade-right")
        p.banner-text En el desarrollo de las actividades sanitarias, especialmente en contextos de conflicto armado, violencia y situaciones de riesgo, resulta fundamental contar con información clara, oportuna y confiable sobre los hechos que puedan afectar la seguridad del personal de salud y la continuidad de la atención.

    .container
      .row.align-items-center.bg-color-01.mb-4.p-3.br-15
        .col-lg-12
          p.mb-0 El registro adecuado de estas situaciones permite reconocer las circunstancias en las que ocurren, facilitar la comunicación entre las instituciones y respaldar la toma de decisiones. Asimismo, contribuye a fortalecer la coordinación institucional, identificar posibles afectaciones y promover respuestas oportunas que favorezcan la protección de la vida y el respeto por la labor humanitaria.

    separador
    
    #t_1_1.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 1.1 Concepto

    .row.mb-lg-5.mb-4.justify-content-center.align-items-center
      .col-lg-5.col-md-8.mb-4.mb-lg-0.order-1.order-lg-2
        figure
          img(src="@/assets/curso/tema1/img02.png", data-aos="zoom-in", alt="").mx-auto
      .col-lg-7.order-2.order-lg-1.mb-0.mb-lg-0
        p.mb-4.mb-lg-3 Las herramientas utilizadas como mecanismos de reporte en Misión Médica son instrumentos físicos y digitales que permiten registrar, documentar y comunicar incidentes, amenazas e infracciones que afectan al personal sanitario, los pacientes, las instalaciones y los medios de transporte destinados a la atención en salud. Su utilización facilita la recopilación organizada de información, el seguimiento de los eventos y la coordinación entre las instituciones competentes, contribuyendo a la identificación de riesgos, la toma de decisiones y el fortalecimiento de las medidas de protección.

        .container
          .row.align-items-center.bg-color-02.mb-0.p-3.br-15
            .col-lg-12
              p.mb-0 Las siguientes herramientas facilitan el registro, la comunicación y el seguimiento de situaciones que pueden afectar la seguridad del personal sanitario y la continuidad de los servicios de salud. Su utilización debe ajustarse a los procedimientos y canales establecidos por las instituciones y autoridades competentes.

    .row.justify-content-center.align-items-center.mb-4
      .col-lg-5.mb-4.mb-lg-0.col-md-8.order-1.order-lg-1
        figure
          img(src="@/assets/curso/tema1/img03.png", data-aos="zoom-in", alt="")
      .col-lg-7.order-2.order-lg-2.mb-0.mb-lg-0
        TabsA.color-acento-botones
          .tarjeta.color-acento-botones--borde.p-4(titulo="Correo electrónico institucional").align-content-center
            p.mb-3 Permite enviar formalmente información sobre incidentes e infracciones a las entidades competentes, adjuntar documentos y conservar evidencia de las comunicaciones.
            p.mb-0 #[strong Ejemplo:] remitir a la autoridad sanitaria correspondiente un reporte sobre amenazas recibidas por el personal de una ambulancia.

          .tarjeta.color-acento-botones--borde.p-4(titulo="Canales institucionales de notificación").align-content-center
            p.mb-3 Son los medios oficiales establecidos para comunicar oportunamente situaciones de riesgo y activar los procedimientos de respuesta.
            p.mb-0 #[strong Ejemplo:] informar telefónicamente a la coordinación de urgencias sobre una restricción de acceso que impide trasladar a un paciente.

          .tarjeta.color-acento-botones--borde.p-4(titulo="Registros institucionales de incidentes").align-content-center
            p.mb-3 Permiten organizar y conservar información sobre eventos que afectan la Misión Médica, facilitando la identificación de antecedentes y situaciones recurrentes.
            p.mb-0 #[strong Ejemplo:] registrar las agresiones ocurridas contra el personal sanitario durante las jornadas de atención extramural.

          .tarjeta.color-acento-botones--borde.p-4(titulo="Sistemas de seguimiento y trazabilidad de reportes").align-content-center
            p.mb-3 Permiten consultar el estado de los incidentes reportados, identificar responsables y verificar las acciones implementadas.
            p.mb-0 #[strong Ejemplo:] comprobar si una amenaza reportada fue atendida por la institución y si se adoptaron medidas para prevenir nuevos incidentes.

    separador

    #t_1_2.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 1.2 Formato de reporte de incidentes e infracciones

    .bloque-texto-g.bg-color-03.p-3.p-sm-4.p-md-5.mb-5
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require_src('@/assets/curso/tema1/img04.png')})`}"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 El formato de reporte de incidentes e infracciones contra la Misión Médica es un instrumento oficial que permite registrar de manera organizada los hechos que afectan o ponen en riesgo al personal sanitario, los pacientes, las instalaciones, los medios de transporte y las actividades de atención en salud. En Colombia, este documento forma parte del Manual de Misión Médica, adoptado mediante la Resolución 4481 de 2012. Su utilización facilita la documentación de los acontecimientos, el análisis de las afectaciones y la coordinación de respuestas institucionales orientadas a proteger la vida y prevenir nuevos eventos.

    p.mb-5 El formulario oficial contempla los siguientes apartados:

    .row.mb-5.justify-content-center.align-items-center
      .col-lg-8
        .titulo-sexto.color-acento-contenido.mb-3
          h5.text-bold.mb-2 Tabla 1.
          span Componentes del reporte de incidentes e infracciones
        .tabla-a.tb-custom.mb-0
          table
            thead
              tr
                th Apartado
                th Información que se registra
            tbody
              tr
                td Clasificación del evento
                td Identificación del hecho como incidente o infracción contra la Misión Médica.
              tr
                td Datos del reporte
                td Fecha, lugar y persona o institución responsable del diligenciamiento.
              tr
                td Información del evento
                td Fecha y lugar de ocurrencia, municipio, departamento e institución afectada.
              tr
                td Identificación sanitaria
                td Información sobre el uso del emblema protector y la identificación del personal sanitario.
              tr
                td Descripción de los hechos
                td Relato claro y preciso de las circunstancias en las que ocurrió el incidente o la infracción.
              tr
                td Apoyo recibido
                td Registro de la asistencia inicial brindada a las personas o instituciones afectadas.

    .row.mb-4.justify-content-center.align-items-center
      .col-lg-10
        .tarjeta.bg-color-04.p-3.mb-5
          .row.justify-content-around.align-items-center
            .col-3.col-sm-2.col-lg-1
              img(src="@/assets/curso/tema1/img05.svg", alt="")
            .col.p-4
              .row.justify-content-between.align-items-center
                .col.mb-3.mb-sm-0.text-white
                  h4.mb-1 Formato de reporte de incidentes e infracciones
                  p.mb-0 Lo invitamos a descargar el siguiente documento que es el formato para reporte de incidentes e infracciones con su respectivo instructivo de diligenciamiento.
                .col-sm-auto
                  a.boton.color-acento-botones.texto-blanco(:href="obtenerLink('/downloads/Anexos/Forrmato_de_reporte_de_incidentes_e_infracciones.pdf')" target="_blank")
                    span Descargar
                    i.fas.fa-file-download

    .container
      .titulo-con-imagen.mb-5(data-aos="fade-right")
        .titulo-con-imagen__fondo
          img.titulo-con-imagen__imagen(src="@/assets/curso/img-subtitulo.svg", alt="")
          h3.titulo-con-imagen__texto Ejemplo de aplicación

    .container.h-100
      .row.align-items-center.bg-color-02.p-3.mb-0.br-15.h-100
        .col-lg-auto.d-none.d-lg-flex.order-2
          img.d-none.d-lg-flex(src="@/assets/curso/tema1/img06.svg", style="max-width: 90px", alt="").mx-auto
        .col-lg.order-1
          p.mb-0 Durante el traslado de un paciente desde una zona rural, una ambulancia es retenida por personas armadas que impiden temporalmente su desplazamiento. Una vez protegidas las personas afectadas, el responsable institucional registra el lugar, la fecha, las circunstancias del hecho y la información correspondiente en el formato oficial. Posteriormente, comunica la situación mediante los canales establecidos para facilitar su atención y seguimiento.

    separador

    #t_1_3.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 1.3 Herramienta digital de reporte

    .row.mb-lg-5.mb-5.justify-content-center.align-items-center
      .col-lg-5.col-md-8.mb-4.mb-lg-0.order-1.order-lg-1
        figure
          img(src="@/assets/curso/tema1/img07.png", data-aos="zoom-in", alt="").mx-auto
      .col-lg-7.order-2.order-lg-2.mb-0.mb-lg-0
        p.mb-4.mb-lg-3 Las herramientas digitales de reporte en Misión Médica son medios electrónicos que facilitan la comunicación, recepción y transmisión de información sobre incidentes e infracciones que afectan al personal sanitario, los pacientes, las instalaciones y los medios de transporte utilizados durante la prestación de servicios de salud. Su aplicación contribuye a documentar los hechos de manera oportuna, conservar los soportes correspondientes y facilitar la coordinación entre las instituciones responsables de la protección sanitaria.

        .container
          .row.align-items-center.bg-color-05.mb-0.p-3.br-15
            .col-lg-12
              p.mb-0 En Colombia, el Ministerio de Salud y Protección Social establece procedimientos para reportar estas situaciones, utilizando el formato oficial y los canales institucionales disponibles. Entre los medios electrónicos se encuentran el correo oficial del Ministerio, los canales de comunicación de las autoridades territoriales y determinados formularios digitales destinados al reporte de afectaciones del sector salud. Es importante reconocer que cada uno cumple una función específica y que no todos sustituyen el reporte oficial de incidentes contra la Misión Médica.

    .container
      .titulo-con-imagen.mb-5(data-aos="fade-right")
        .titulo-con-imagen__fondo
          img.titulo-con-imagen__imagen(src="@/assets/curso/img-subtitulo.svg", alt="")
          h3.titulo-con-imagen__texto Medios electrónicos utilizados para el reporte

    .row.justify-content-center.align-items-center.mb-5
      .col-lg-4.mb-4.mb-lg-0.col-md-8.order-1.order-lg-2
        figure
          img(src="@/assets/curso/tema1/img09.png", data-aos="zoom-in", alt="")
      .col-lg-8.order-2.order-lg-1.mb-0.mb-lg-0
        .bg-fondo-01.px-lg-4.py-lg-4.px-4.py-4.mb-0(style="border-radius: 0px !important")
          SlyderA(tipo="b").bg-color-white.p-lg-4.p-2.tarjeta
            .row.p-3.align-items-center
              .col-lg-12.mb-0
                h4 Correo electrónico oficial del Ministerio de Salud y Protección Social
                p Es un canal institucional que permite remitir reportes de incidentes e infracciones contra la Misión Médica a la autoridad nacional competente. Facilita el envío del formato diligenciado y de los soportes pertinentes, dejando constancia de la comunicación. #[strong Canal:] emergencias@minsalud.gov.co
                p.mb-0 #[strong Ejemplo:] un hospital rural documenta las amenazas recibidas por su personal sanitario y remite el reporte al Ministerio mediante el correo oficial, siguiendo los procedimientos institucionales.

            .row.p-3.align-items-center
              .col-lg-12.mb-0
                h4 Canales electrónicos de las autoridades territoriales
                p Son medios de comunicación habilitados por las secretarías de Salud y los Centros Reguladores de Urgencias, Emergencias y Desastres (CRUE), según los procedimientos de cada territorio. Permiten informar situaciones que comprometen la seguridad sanitaria, solicitar apoyo y facilitar la coordinación de la respuesta.
                p.mb-0 #[strong Ejemplo:] la coordinación de una institución de salud comunica al CRUE departamental que una ambulancia no puede acceder a una comunidad debido a amenazas en la zona.

            .row.p-3.align-items-center
              .col-lg-12.mb-0
                h4 Formularios digitales de afectaciones del sector salud
                p Son instrumentos electrónicos habilitados en determinadas situaciones para recopilar información sobre afectaciones a la capacidad de atención, la infraestructura, los recursos o la continuidad de los servicios sanitarios. Facilitan la consolidación de datos para el seguimiento de emergencias y la toma de decisiones institucionales.
                p.mb-0 #[strong Ejemplo:] durante una emergencia, una institución prestadora de servicios de salud registra mediante un formulario habilitado por el Ministerio que tuvo que suspender temporalmente la atención en uno de sus servicios.

    .container
      .titulo-con-imagen.mb-5(data-aos="fade-right")
        .titulo-con-imagen__fondo
          img.titulo-con-imagen__imagen(src="@/assets/curso/img-subtitulo.svg", alt="")
          h3.titulo-con-imagen__texto Procedimiento general para utilizar los medios electrónicos

    .container.mb-5
      .row.align-items-center.bg-color-06.mb-0.p-3.br-15
        .col-lg-12
          p.mb-0 El uso adecuado de estas herramientas requiere seguir una secuencia que garantice la seguridad de las personas, la calidad de la información y su entrega a las instituciones competentes.

    .bg-full-width.bg-fondo-1
      .row.justify-content-center.align-items-center.z-2.mb-4.mb-lg-5
        .col-lg-8.col-xl-6.col-md-10
          .titulo-sexto.color-acento-contenido.mb-4
            h5.text-bold Figura 1.
            span Procedimiento general para utilizar los medios electrónicos
          img.d-none.d-lg-block(data-aos="fade-up", src="@/assets/curso/tema1/img10.svg", alt="La figura presenta un procedimiento organizado en cinco pasos consecutivos, representados mediante recuadros conectados por flechas que indican el orden de las acciones. Cada recuadro incorpora un número, un ícono ilustrativo y una breve descripción que facilita la comprensión visual del proceso. Su diseño vertical, acompañado de colores suaves y elementos gráficos diferenciados, permite identificar la secuencia de manera clara y ordenada. En conjunto, la imagen destaca la importancia de seguir procedimientos establecidos para garantizar una actuación oportuna, coordinada y responsable en el ámbito sanitario.")
          img.d-lg-none.d-block(data-aos="fade-up", src="@/assets/curso/tema1/img11.svg", alt="La figura presenta un procedimiento organizado en cinco pasos consecutivos, representados mediante recuadros conectados por flechas que indican el orden de las acciones. Cada recuadro incorpora un número, un ícono ilustrativo y una breve descripción que facilita la comprensión visual del proceso. Su diseño vertical, acompañado de colores suaves y elementos gráficos diferenciados, permite identificar la secuencia de manera clara y ordenada. En conjunto, la imagen destaca la importancia de seguir procedimientos establecidos para garantizar una actuación oportuna, coordinada y responsable en el ámbito sanitario.")

      .container
        .row.align-items-center.bg-color-03.mb-0.p-3.br-15
          .col-lg-12
            p.mb-0 Lo importante de todo esto es identificar el medio electrónico apropiado, comprender su finalidad y reconocer cómo utilizarlo dentro de la ruta institucional de reporte, sin confundir los formularios generales de afectaciones del sector salud con los mecanismos específicos de protección de la Misión Médica.


</template>

<script>
export default {
  name: 'Tema1',
  data: () => ({
    mostrarIndicadorTarjetaAudio: true,
    mostrarIndicador: true,
  }),
}
</script>

<style lang="sass"></style>
