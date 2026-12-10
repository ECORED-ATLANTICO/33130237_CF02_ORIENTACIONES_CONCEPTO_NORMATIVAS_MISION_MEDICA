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

    .row.align-items-center.mb-3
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
        p.mb-3 Los criterios de evaluación de las medidas de seguridad y mecanismos de reporte en Misión Médica son parámetros que permiten determinar si los procedimientos establecidos se cumplen adecuadamente y si la información registrada sobre incidentes e infracciones reúne las condiciones necesarias para su análisis y seguimiento. Su aplicación facilita la identificación de incumplimientos, inconsistencias y oportunidades de mejora, contribuyendo a fortalecer la protección del personal sanitario y la respuesta institucional ante situaciones de riesgo.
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
        p.mb-2 Comprende una serie de actividades organizadas que permiten comprobar el cumplimiento de los protocolos institucionales, la aplicación de las medidas de protección y la calidad de la información registrada sobre incidentes e infracciones. Su desarrollo requiere utilizar criterios de evaluación, revisar documentos y contrastar evidencias para identificar posibles incumplimientos y oportunidades de mejora.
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
              p.mb-0 Su análisis proporciona información para valorar la efectividad de las medidas implementadas, fortalecer la toma de decisiones y establecer acciones que contribuyan a prevenir nuevos incidentes y mejorar la protección durante las actividades sanitarias.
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
                img(src="@/assets/curso/tema3/img19.png", data-aos="fade-right").w-md-50.mx-md-auto
            .col-lg-7.order-1.order-lg-2.p-4.p-lg-4
              h4 ¿Sabías que?
              p(data-aos="fade-left").mb-4 Lo invitamos a escuchar el siguiente Pódcast: 
              TarjetaAudio.color-acento-contenido.bg-color-white.mb-0(
                texto="Cuando un incidente se reporta, la protección comienza"
                tiempo
                :audio="require_src('@/assets/curso/podcast/podcast1.mp3')"
              )
  































































  //
    .container
      .row.mb-lg-5.mb-4.justify-content-center.align-items-center.bg-color-04
        .col-lg-5.col-md-12.mb-2.mb-lg-0.order-1.order-lg-1.p-0
          figure
            img(src="@/assets/curso/tema3/img01.png", data-aos="zoom-in").mx-auto
        .col-lg-7.order-2.order-lg-2.mb-0.mb-lg-0.bg-color-04.p-lg-2.p-4
          p.mb-0 El manejo de especímenes biológicos requiere mantener condiciones adecuadas durante las diferentes etapas posteriores a su recolección, considerando las características de cada organismo, su estado de preservación y los objetivos del estudio. Para ello, es fundamental aplicar procedimientos organizados que permitan prevenir daños, alteraciones o pérdidas de información, garantizando la integridad del material, la seguridad del personal y el cumplimiento de los protocolos técnicos establecidos por las colecciones biológicas.

    separador
    
    #t_3_1.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 3.1 Materiales y protocolos de embalaje de especímenes


  
    .row.align-items-center.mb-5
      .col-lg-auto.d-none.d-lg-block
        img.d-none.d-lg-flex(src="@/assets/curso/tema3/img02.svg", style="max-width: 80px").mx-auto
      .col-lg
        p.mb-0 Para mantener los especímenes biológicos en condiciones adecuadas, es necesario disponer de materiales que faciliten su organización, protección y conservación durante el tiempo previsto de almacenamiento. La elección de estos recursos depende de las características del organismo, el método de preservación aplicado y los requerimientos técnicos de la colección científica. Su utilización permite reducir riesgos de deterioro, contaminación, daños físicos y pérdida de información. Los principales materiales utilizados se presentan a continuación:

    .row.justify-content-center.align-items-center.z-2.mb-5
      .col-lg-12.col-xl-10
        .titulo-sexto.color-acento-contenido.mb-4
          h5.text-bold Figura 6.
          span Materiales de embalaje de especímenes
        img.d-none.d-lg-block(data-aos="fade-up", src="@/assets/curso/tema3/img03.png", alt="La figura presenta los principales materiales utilizados para el almacenamiento de especímenes biológicos, organizados en ocho recuadros alrededor de una imagen central que representa una colección científica. Mediante ilustraciones y descripciones breves, muestra los recursos necesarios para proteger, organizar, identificar y mantener las muestras en condiciones adecuadas. En conjunto, destaca la importancia de utilizar materiales apropiados que permitan prevenir daños, facilitar el seguimiento documental y controlar las condiciones ambientales, contribuyendo a preservar la integridad y el valor científico de los especímenes recolectados.")
        img.d-lg-none.d-block(data-aos="fade-up", src="@/assets/curso/tema3/img04.png", alt="La figura presenta los principales materiales utilizados para el almacenamiento de especímenes biológicos, organizados en ocho recuadros alrededor de una imagen central que representa una colección científica. Mediante ilustraciones y descripciones breves, muestra los recursos necesarios para proteger, organizar, identificar y mantener las muestras en condiciones adecuadas. En conjunto, destaca la importancia de utilizar materiales apropiados que permitan prevenir daños, facilitar el seguimiento documental y controlar las condiciones ambientales, contribuyendo a preservar la integridad y el valor científico de los especímenes recolectados.")

    .row.mb-lg-5.mb-4.justify-content-center.align-items-center
      .col-lg-3.col-md-8.mb-0.mb-lg-0.order-2.order-lg-2
        figure
          img(src="@/assets/curso/tema3/img05.png", data-aos="zoom-in").mx-auto
      .col-lg-9.order-1.order-lg-1.mb-4.mb-lg-0
        p.mb-3 Una vez preparados para su conservación, los especímenes biológicos requieren medidas de protección que permitan mantener su integridad durante la manipulación, movilización y entrega a las colecciones científicas. En esta etapa, los protocolos de embalaje establecen las condiciones técnicas que deben cumplirse para seleccionar los materiales, acondicionar las muestras y asegurar su protección frente a golpes, vibraciones, derrames, contaminación o variaciones ambientales.

        .container
          .row.align-items-center.bg-color-02-degrade.mb-0.p-4.br-15
            .col-lg-auto.d-none.d-lg-flex
              img.d-none.d-lg-flex(src="@/assets/curso/tema3/img06.svg", style="max-width: 90px").mx-auto
            .col-lg
              p.mb-0 Estos protocolos deben adaptarse a las características de cada grupo biológico, el método de preservación utilizado, el tiempo de traslado y las condiciones de recepción. Su aplicación permite reducir los riesgos de deterioro, mantener la correspondencia entre los especímenes y sus registros, y facilitar una entrega segura y organizada.

    .container
      .titulo-con-imagen.mb-5(data-aos="fade-right")
        .titulo-con-imagen__fondo
          img.titulo-con-imagen__imagen(src="@/assets/curso/img-subtitulo.svg")
          h3.titulo-con-imagen__texto Tipos de embalaje utilizados para especímenes biológicos

    p.mb-4 La elección del embalaje depende de la naturaleza del material y de los riesgos asociados a su manipulación y transporte. A continuación, se presentan las principales alternativas utilizadas en las colecciones biológicas.


    .bg-full-width.bg-fondo-2
      .row.justify-content-center.align-items-center.mb-4
        .col-lg-3.mb-4.mb-lg-0.col-md-8.order-1.order-lg-1
          figure
            img(src="@/assets/curso/tema3/img07.png", data-aos="zoom-in", alt="").w-md-75.mx-auto
        .col-lg-9.order-2.order-lg-2.mb-0.mb-lg-0
          TabsA.color-acento-botones
            .tarjeta.color-acento-botones--borde.p-4(titulo="Embalaje rígido").align-content-center
              .row.align-items-center.justify-content-center.mb-0
                .col-lg-7.col-md-8.mb-0.mb-lg-0.order-2.order-lg-2
                  figure
                    img(src="@/assets/curso/tema3/img08.png", data-aos="zoom-in", alt="", style="max-width: 150px").mx-auto
                .col-lg-5.order-1.order-lg-1.mb-3.mb-lg-0
                  p.mb-2 Utilizar cajas resistentes que protejan los especímenes frente a golpes, presión y movimientos.
                  p.mb-0 #[strong Ejemplo:] transportar insectos montados en cajas entomológicas aseguradas dentro de un contenedor rígido.

            .tarjeta.color-acento-botones--borde.p-4(titulo="Embalaje con material amortiguador").align-content-center
              .row.align-items-center.justify-content-center.mb-0
                .col-lg-7.col-md-8.mb-0.mb-lg-0.order-2.order-lg-2
                  figure
                    img(src="@/assets/curso/tema3/img09.png", data-aos="zoom-in", alt="", style="max-width: 150px").mx-auto
                .col-lg-5.order-1.order-lg-1.mb-3.mb-lg-0
                  p.mb-2 Incorporar elementos que reduzcan las vibraciones y eviten el contacto entre recipientes.
                  p.mb-0 #[strong Ejemplo:] colocar separadores de espuma apropiada entre frascos con especímenes.

            .tarjeta.color-acento-botones--borde.p-4(titulo="Embalaje hermético").align-content-center
              .row.align-items-center.justify-content-center.mb-0
                .col-lg-7.col-md-8.mb-0.mb-lg-0.order-2.order-lg-2
                  figure
                    img(src="@/assets/curso/tema3/img10.png", data-aos="zoom-in", alt="", style="max-width: 150px").mx-auto
                .col-lg-5.order-1.order-lg-1.mb-3.mb-lg-0
                  p.mb-2 Emplear recipientes con cierres seguros y compatibles con el contenido, para prevenir fugas o contaminación.
                  p.mb-0 #[strong Ejemplo:] acondicionar muestras conservadas en medio líquido utilizando frascos correctamente sellados.

            .tarjeta.color-acento-botones--borde.p-4(titulo="Embalaje con control térmico").align-content-center
              .row.align-items-center.justify-content-center.mb-0
                .col-lg-7.col-md-8.mb-0.mb-lg-0.order-2.order-lg-2
                  figure
                    img(src="@/assets/curso/tema3/img11.png", data-aos="zoom-in", alt="", style="max-width: 150px").mx-auto
                .col-lg-5.order-1.order-lg-1.mb-3.mb-lg-0
                  p.mb-2 Utilizar contenedores aislantes y sistemas de refrigeración cuando el material requiera mantener condiciones específicas.
                  p.mb-0 #[strong Ejemplo:] trasladar muestras de tejido en una nevera portátil acondicionada conforme al protocolo.

            .tarjeta.color-acento-botones--borde.p-4(titulo="Embalaje para material botánico").align-content-center
              .row.align-items-center.justify-content-center.mb-0
                .col-lg-7.col-md-8.mb-0.mb-lg-0.order-2.order-lg-2
                  figure
                    img(src="@/assets/curso/tema3/img12.png", data-aos="zoom-in", alt="", style="max-width: 150px").mx-auto
                .col-lg-5.order-1.order-lg-1.mb-3.mb-lg-0
                  p.mb-2 Proteger ejemplares vegetales prensados y secos mediante carpetas, soportes y cajas que eviten deformaciones.
                  p.mb-0 #[strong Ejemplo:] transportar láminas de herbario entre superficies rígidas y materiales protectores.

            .tarjeta.color-acento-botones--borde.p-4(titulo="Embalaje de contención múltiple").align-content-center
              .row.align-items-center.justify-content-center.mb-0
                .col-lg-7.col-md-8.mb-0.mb-lg-0.order-2.order-lg-2
                  figure
                    img(src="@/assets/curso/tema3/img13.png", data-aos="zoom-in", alt="", style="max-width: 150px").mx-auto
                .col-lg-5.order-1.order-lg-1.mb-3.mb-lg-0
                  p.mb-2 Disponer una o varias barreras de protección para reducir el riesgo de fugas o exposición al contenido.
                  p.mb-0 #[strong Ejemplo:] colocar un recipiente primario cerrado dentro de un envase secundario estanco y un embalaje exterior resistente, cuando el protocolo lo requiera.


      separador
      
      #t_3_2.titulo-segundo.color-acento-contenido(data-aos="flip-up")
        h2 3.2 Condiciones de almacenamiento y transporte

      .bg-full-width.bg-fondo-00.px-5.py-4
        img(src="@/assets/curso/tema3/img14.png", alt="")
      .row.justify-content-center.align-items-center.z-2.mb-4
        .col-lg-10(data-aos="fade-right")
          p.banner-text Durante el manejo de especímenes biológicos, es fundamental garantizar que el material recolectado mantenga su integridad y características de interés científico en las diferentes etapas posteriores a su preservación. Para ello, se requiere considerar las particularidades de cada grupo biológico, los procedimientos aplicados y los posibles factores que puedan afectar su estabilidad. Estas acciones contribuyen a prevenir alteraciones, reducir riesgos de deterioro y asegurar que los especímenes lleguen en condiciones adecuadas para su identificación, análisis e incorporación a las colecciones biológicas.

    .container
      .titulo-con-imagen.mb-5(data-aos="fade-right")
        .titulo-con-imagen__fondo
          img.titulo-con-imagen__imagen(src="@/assets/curso/img-subtitulo.svg")
          h3.titulo-con-imagen__texto Condiciones de almacenamiento de especímenes biológicos

    .row.mb-lg-5.mb-5.justify-content-center.align-items-center
      .col-lg-3.col-md-8.mb-4.mb-lg-0.order-1.order-lg-1
        figure
          img(src="@/assets/curso/tema3/img15.png", data-aos="zoom-in").mx-auto
      .col-lg-9.order-2.order-lg-2.mb-0.mb-lg-0
        p.mb-3 Una vez finalizadas las actividades de recolección y preservación, los especímenes biológicos deben permanecer en espacios que favorezcan su estabilidad y permitan mantener sus características para futuras investigaciones. El almacenamiento representa una etapa esencial en la gestión de las colecciones biológicas, porque permite proteger el material frente a factores ambientales, físicos y biológicos que podrían ocasionar su deterioro.

        .container
          .row.align-items-center.bg-color-02-degrade.mb-0.p-4.br-15
            .col-lg-auto.d-none.d-lg-flex
              img.d-none.d-lg-flex(src="@/assets/curso/tema3/img16.svg", style="max-width: 90px").mx-auto
            .col-lg
              p.mb-0 Para desarrollar esta actividad, es necesario considerar las particularidades de los organismos, los tratamientos aplicados y el tiempo durante el cual permanecerán bajo custodia. Asimismo, resulta fundamental mantener una organización que facilite su localización, consulta y seguimiento, garantizando la correspondencia entre cada espécimen y la información registrada.


    .container
      .titulo-con-imagen.mb-5(data-aos="fade-right")
        .titulo-con-imagen__fondo
          img.titulo-con-imagen__imagen(src="@/assets/curso/img-subtitulo.svg")
          h3.titulo-con-imagen__texto Modalidades de almacenamiento de especímenes biológicos

    
    p.mb-4 Las colecciones científicas utilizan diferentes modalidades de almacenamiento para responder a las necesidades de los materiales recolectados. Su elección depende de las características del espécimen, el método de preservación aplicado y los requerimientos del estudio, procurando mantener condiciones que reduzcan los riesgos de deterioro.

    .row.justify-content-center.align-items-center.mb-5
      .col-lg-4.mb-4.mb-lg-0.col-md-8.order-1.order-lg-2
        figure
          img(src="@/assets/curso/tema3/img17.png", data-aos="zoom-in", alt="")
      .col-lg-8.order-2.order-lg-1.mb-0.mb-lg-0
        TabsA.color-acento-botones
          .tarjeta.color-acento-botones--borde.p-4(titulo="Almacenamiento de ejemplares secos").align-content-center
            p.mb-3 Se utiliza para especímenes que han sido preparados mediante procedimientos de secado o montaje. Requiere espacios protegidos de la humedad, la luz excesiva y las plagas.
            p.mb-0 #[strong Ejemplo:] conservar escarabajos montados en cajas entomológicas dentro de gabinetes especializados.

          .tarjeta.color-acento-botones--borde.p-4(titulo="Almacenamiento de colecciones húmedas").align-content-center
            p.mb-3 Permite mantener especímenes en recipientes con soluciones preservantes apropiadas, evitando la evaporación, las fugas y las alteraciones del material.
            p.mb-0 #[strong Ejemplo:] ubicar determinados invertebrados conservados en etanol en estanterías destinadas a colecciones húmedas.

          .tarjeta.color-acento-botones--borde.p-4(titulo="Almacenamiento de material botánico").align-content-center
            p.mb-3 Se emplea principalmente para ejemplares vegetales preparados mediante prensado y secado, organizados en soportes que facilitan su consulta.
            p.mb-0 #[strong Ejemplo:] conservar plantas montadas en láminas de herbario, clasificadas dentro de carpetas y gabinetes.

          .tarjeta.color-acento-botones--borde.p-4(titulo="Almacenamiento de muestras refrigeradas").align-content-center
            p.mb-3 Se aplica a materiales que necesitan temperaturas controladas durante periodos determinados, especialmente antes de su procesamiento posterior.
            p.mb-0 #[strong Ejemplo:] mantener temporalmente muestras de tejido en un refrigerador de laboratorio, conforme al protocolo.

          .tarjeta.color-acento-botones--borde.p-4(titulo="Almacenamiento de material congelado").align-content-center
            p.mb-3 Se utiliza cuando los objetivos del estudio requieren mantener determinadas muestras a temperaturas inferiores al punto de congelación.
            p.mb-0 #[strong Ejemplo:] conservar tejidos destinados a análisis genéticos en congeladores especializados.

          .tarjeta.color-acento-botones--borde.p-4(titulo="Almacenamiento transitorio").align-content-center
            p.mb-3 Se establece para materiales que permanecen temporalmente bajo custodia mientras se completa su revisión, preparación o incorporación a la colección.
            p.mb-0 #[strong Ejemplo:] ubicar especímenes recién recibidos en contenedores identificados, dentro de un área de recepción acondicionada.



    .row.justify-content-center.mb-5
      .col-lg-10.mb-lg-0
        .cajon.bg-color-c1.px-5.py-4.h-100.align-content-center
          p.mb-0 Estas modalidades no son necesariamente excluyentes. Por ejemplo, una muestra de tejido puede conservarse inicialmente bajo refrigeración y posteriormente trasladarse a congelación, siempre que el protocolo lo permita. De igual manera, el almacenamiento transitorio puede aplicarse a diferentes grupos biológicos antes de su ubicación definitiva.


    .container
      .titulo-con-imagen.mb-5(data-aos="fade-right")
        .titulo-con-imagen__fondo
          img.titulo-con-imagen__imagen(src="@/assets/curso/img-subtitulo.svg")
          h3.titulo-con-imagen__texto Transporte de especímenes biológicos

    .bloque-texto-g.bg-color-08.p-3.p-sm-4.p-md-5.mb-5
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require_src('@/assets/curso/tema3/img18.png')})`}"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 El traslado de especímenes biológicos desde los lugares de recolección hasta laboratorios, centros de investigación o colecciones científicas constituye una etapa fundamental para mantener la calidad del material obtenido. Durante este recorrido, las muestras pueden estar expuestas a movimientos, golpes, cambios de temperatura y otros factores que comprometen sus características físicas, químicas o biológicas.

    .row.mb-lg-5.mb-5.justify-content-center
      .col-lg-7.col-md-12.mb-4.mb-lg-0.order-1.order-lg-1.h-100
        //- .container.h-100
        //- .bg-color-02.p-4.br-15
        p.mb-0 El transporte de especímenes biológicos comprende las actividades de preparación, movilización, seguimiento y entrega del material recolectado, mediante procedimientos que permiten mantener su integridad y las condiciones de conservación requeridas. Para desarrollarlo adecuadamente, es necesario considerar el grupo biológico, el método de preservación, el tiempo de desplazamiento, los riesgos asociados y los requisitos establecidos por la institución receptora.

      .col-lg-5.order-2.order-lg-2.mb-0.mb-lg-0
        .container.h-100
          .row.align-items-center.bg-color-02.p-2.mb-0.br-15.h-100
            .col-lg-auto.d-none.d-lg-flex
              img.d-none.d-lg-flex(src="@/assets/curso/tema3/img19.svg", style="max-width: 90px").mx-auto
            .col-lg
              p.mb-0 La movilización del material puede realizarse mediante diferentes modalidades, seleccionadas según las características de los especímenes, las condiciones del recorrido y los requerimientos técnicos del estudio.


    .row.mb-5.justify-content-center.align-items-center
      .col-lg-12
        .titulo-sexto.color-acento-contenido.mb-3
          h5.text-bold.mb-2 Tabla 4.
          span Modalidades de transporte
        .tabla-a.tb-custom.mb-0
          table
            thead
              tr
                th Modalidad
                th Descripción y ejemplo de aplicación
            tbody
              tr
                td Transporte terrestre
                td
                  p.mb-1 Permite movilizar especímenes mediante vehículos acondicionados para protegerlos de golpes, vibraciones y condiciones ambientales desfavorables.
                  p.mb-0 Ejemplo: trasladar muestras botánicas desde una estación de campo hasta un herbario universitario.
              tr
                td Transporte aéreo
                td
                  p.mb-1 Facilita el desplazamiento de material biológico entre lugares distantes, sujeto a los requisitos de la aerolínea y las regulaciones aplicables.
                  p.mb-0 Ejemplo: enviar ejemplares científicos a una institución especializada ubicada en otra región del país.
              tr
                td Transporte fluvial
                td
                  p.mb-1 Se utiliza en territorios donde los ríos constituyen una vía principal de desplazamiento. Requiere proteger las muestras frente a humedad, movimientos y posibles salpicaduras.
                  p.mb-0 Ejemplo: movilizar especímenes desde una zona de muestreo en la Amazonía colombiana hasta una estación de investigación.
              tr
                td Transporte con control térmico
                td
                  p.mb-1 Permite mantener las temperaturas requeridas por determinadas muestras mediante contenedores aislantes y sistemas de refrigeración apropiados.
                  p.mb-0 Ejemplo: trasladar tejidos destinados a estudios genéticos en una nevera portátil con control de temperatura.
              tr
                td Transporte interno
                td
                  p.mb-1 Comprende el desplazamiento de especímenes entre áreas de una misma institución, manteniendo las medidas de protección y registro correspondientes.
                  p.mb-0 Ejemplo: trasladar ejemplares desde el laboratorio de preparación hasta el área de almacenamiento de una colección biológica.


    p.mb-4 Estas modalidades pueden combinarse. Por ejemplo, una muestra puede movilizarse por vía terrestre y aérea, manteniendo el control térmico durante todo el recorrido cuando el protocolo lo requiera.



    .container
      .titulo-con-imagen.mb-5(data-aos="fade-right")
        .titulo-con-imagen__fondo
          img.titulo-con-imagen__imagen(src="@/assets/curso/img-subtitulo.svg")
          h3.titulo-con-imagen__texto Condiciones necesarias para el transporte

    p.mb-4 Antes de iniciar el desplazamiento, se deben evaluar los factores que pueden afectar la estabilidad de los especímenes y establecer las medidas necesarias para protegerlos.
    
    .bg-full-width.bg-fondo-02.px-5.py-4.mb-5
      .row.justify-content-center.align-items-center.mb-0
        .col-lg-3.mb-4.mb-lg-0.col-md-8.order-1.order-lg-2
          figure
            img(src="@/assets/curso/tema3/img20.png", data-aos="zoom-in", alt="").w-md-75.mx-auto
        .col-lg-9.order-2.order-lg-1.col-md-12.mb-0.mb-lg-0
          SlyderF(columnas="col-lg-12 p-3").bg-color-white.br-15
            .tarjeta.p-4.h-100.br-15
              h4.mb-2 Temperatura
              p.mb-2 Mantener las condiciones térmicas establecidas para el material, evitando variaciones que puedan afectar su integridad.
              p.mb-0 #[strong Ejemplo:] verificar la temperatura de una nevera portátil durante el traslado de muestras refrigeradas.

            .tarjeta.p-4.h-100.br-15
              h4.mb-2 Protección física
              p.mb-2 Evitar golpes, presión y vibraciones mediante recipientes y materiales de embalaje adecuados.
              p.mb-0 #[strong Ejemplo:] utilizar separadores para impedir el contacto entre frascos de vidrio.

            .tarjeta.p-4.h-100.br-15
              h4.mb-2 Control de humedad
              p.mb-2 Proteger los especímenes frente a la exposición excesiva o la pérdida de humedad, según sus características.
              p.mb-0 #[strong Ejemplo:] mantener ejemplares botánicos secos dentro de embalajes protegidos de la lluvia.

            .tarjeta.p-4.h-100.br-15
              h4.mb-2 Estabilidad del embalaje
              p.mb-2 Asegurar los recipientes para evitar desplazamientos, aperturas accidentales o derrames.
              p.mb-0 #[strong Ejemplo:] inmovilizar cajas de muestras dentro del vehículo.

            .tarjeta.p-4.h-100.br-15
              h4.mb-2 Tiempo de desplazamiento
              p.mb-2 Planificar el recorrido considerando la estabilidad del material y las condiciones que deben mantenerse.
              p.mb-0 #[strong Ejemplo:] organizar la entrega oportuna de muestras que requieren procesamiento inmediato.

            .tarjeta.p-4.h-100.br-15
              h4.mb-2 Identificación y documentación
              p.mb-2 Mantener los códigos, registros y documentos correspondientes a los especímenes transportados.
              p.mb-0 #[strong Ejemplo:] acompañar el envío con una relación de las muestras y sus códigos de identificación.

            .tarjeta.p-4.h-100.br-15
              h4.mb-2 Seguridad
              p.mb-2 Aplicar medidas de prevención acordes con los riesgos biológicos, químicos y físicos del material.
              p.mb-0 #[strong Ejemplo:] verificar las restricciones de transporte aplicables a soluciones preservantes inflamables.


    separador
    
    #t_3_3.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 3.3 Requisitos normativos, control ambiental y estabilidad del material biológico


    .container
      .row.mb-lg-5.mb-5.justify-content-center.align-items-center.bg-color-01
        .col-lg-5.col-md-12.mb-2.mb-lg-0.order-1.order-lg-1.p-0
          figure
            img(src="@/assets/curso/tema3/img21.png", data-aos="zoom-in").mx-auto
        .col-lg-7.order-2.order-lg-2.mb-0.mb-lg-0.bg-color-01.p-lg-2.p-4
          p.mb-0 El manejo adecuado de los especímenes biológicos requiere adoptar prácticas responsables que garanticen la calidad del material recolectado durante las diferentes etapas de su conservación. Para ello, es fundamental considerar las características de cada organismo, los procedimientos técnicos establecidos y los posibles factores que puedan afectar su integridad. Estas acciones permiten prevenir alteraciones, reducir riesgos durante la manipulación y favorecer la disponibilidad de muestras confiables para su identificación, análisis e incorporación a las colecciones científicas.

    .row.mb-lg-5.mb-5.justify-content-center.align-items-center
      .col-lg-3.col-md-8.mb-4.mb-lg-0.order-1.order-lg-2
        figure
          img(src="@/assets/curso/tema3/img22.png", data-aos="zoom-in").mx-auto
      .col-lg-9.order-2.order-lg-1.mb-0.mb-lg-0
        p.mb-3 En Colombia, el manejo de especímenes biológicos está sujeto a disposiciones ambientales, técnicas y de seguridad que buscan proteger la biodiversidad, garantizar la procedencia legal del material recolectado y prevenir riesgos durante su conservación y movilización. Su cumplimiento permite que las actividades desarrolladas por laboratorios, centros de investigación y colecciones científicas se realicen de manera responsable, organizada y conforme a las autorizaciones correspondientes.

        .container
          .row.align-items-center.bg-color-02-degrade.mb-0.p-4.br-15
            .col-lg-auto.d-none.d-lg-flex
              img.d-none.d-lg-flex(src="@/assets/curso/tema3/img23.svg", style="max-width: 90px").mx-auto
            .col-lg
              p.mb-0 Los requisitos aplicables varían según el grupo biológico, la finalidad de la recolección, la procedencia del espécimen, el método de preservación y el medio de transporte utilizado. Por esta razón, antes de almacenar o movilizar una muestra, es necesario verificar las condiciones establecidas por la autoridad competente y los protocolos de la institución responsable.



    .container
      .titulo-con-imagen.mb-5(data-aos="fade-right")
        .titulo-con-imagen__fondo
          img.titulo-con-imagen__imagen(src="@/assets/curso/img-subtitulo.svg")
          h3.titulo-con-imagen__texto Marco normativo aplicable en Colombia

    p.mb-4 La siguiente tabla presenta las principales disposiciones relacionadas con el almacenamiento, la documentación y el transporte de especímenes biológicos, así como su aplicación en las actividades técnicas de las colecciones científicas.

    .row.mb-5.justify-content-center.align-items-center
      .col-lg-12
        .titulo-sexto.color-acento-contenido.mb-3
          h5.text-bold.mb-2 Tabla 5.
          span Marco normativo en Colombia
        .tabla-a.tb-custom.mb-0
          table
            thead
              tr
                th Norma
                th Aspecto regulado
                th Aplicación en el manejo de especímenes biológicos
            tbody
              tr
                td Decreto 1076 de 2015 — sector Ambiente y Desarrollo Sostenible
                td Compila, entre otras disposiciones, las relacionadas con permisos de recolección, movilización y colecciones biológicas.
                td Verificar que los especímenes tengan una procedencia autorizada y que su manejo corresponda a las condiciones del permiso aplicable.
              tr
                td Decreto 1076 de 2015
                td Regula la recolección de especímenes silvestres para investigación científica no comercial.
                td Consultar el permiso, mantener los registros de procedencia y cumplir las condiciones de movilización autorizadas.
              tr
                td Resolución 1909 de 2017
                td Establece el Salvoconducto Único Nacional en Línea (SUNL) para la movilización de especímenes en los casos comprendidos en su ámbito de aplicación.
                td Verificar si el traslado requiere salvoconducto o se encuentra amparado por otra autorización legal.
              tr
                td Decreto 1079 de 2015 — sector Transporte
                td Establece requisitos técnicos y de seguridad para el transporte terrestre de mercancías peligrosas.
                td Aplicar las exigencias correspondientes cuando se transporten preservantes o materiales clasificados como mercancías peligrosas.
              tr
                td Decreto 1496 de 2018
                td Adopta el Sistema Globalmente Armonizado de Clasificación y Etiquetado de Productos Químicos (SGA).
                td Identificar los peligros asociados a sustancias preservantes y consultar su etiquetado y fichas de datos de seguridad.
              tr
                td Resolución 773 de 2021
                td Establece acciones para aplicar el SGA en los lugares de trabajo.
                td Implementar medidas de información, identificación y prevención cuando se manipulen sustancias químicas peligrosas.

    .container
      .titulo-con-imagen.mb-5(data-aos="fade-right")
        .titulo-con-imagen__fondo
          img.titulo-con-imagen__imagen(src="@/assets/curso/img-subtitulo.svg")
          h3.titulo-con-imagen__texto Control ambiental y estabilidad del material biológico

    .bg-full-width.bg-fondo-00.px-5.py-4
      img(src="@/assets/curso/tema3/img24.png", alt="")
    .row.justify-content-center.align-items-center.z-2.mb-4
      .col-lg-10(data-aos="fade-right")
        p.banner-text Las condiciones del entorno influyen directamente en la conservación de los especímenes biológicos, especialmente cuando deben permanecer almacenados durante periodos prolongados. Las variaciones de temperatura, humedad, iluminación y otros factores pueden provocar alteraciones en sus estructuras, afectar sus características originales y disminuir su utilidad para posteriores investigaciones.


    .row.align-items-center.mb-5
      .col-lg-auto.d-none.d-lg-block
        img.d-none.d-lg-flex(src="@/assets/curso/tema3/img25.svg", style="max-width: 80px").mx-auto
      .col-lg
        p.mb-0 El control ambiental comprende las actividades de vigilancia, medición y regulación de las condiciones del espacio donde se almacenan o manipulan los especímenes, con el propósito de prevenir su deterioro. Por su parte, la estabilidad del material biológico hace referencia a la capacidad de los especímenes para mantener las características físicas, químicas, morfológicas o moleculares de interés científico durante su conservación, de acuerdo con el método de preservación aplicado.


    .container
      .titulo-con-imagen.mb-5(data-aos="fade-right")
        .titulo-con-imagen__fondo
          img.titulo-con-imagen__imagen(src="@/assets/curso/img-subtitulo.svg")
          h3.titulo-con-imagen__texto Instrumentos utilizados para el control ambiental

    p.mb-4 Para verificar las condiciones de conservación, las colecciones biológicas emplean equipos e instrumentos que permiten obtener información sobre los factores que pueden afectar el material.
    
    
    .row.justify-content-center.align-items-center.mb-5
      .col-lg-12
        SlyderF(columnas="col-lg-6 col-xl-4 col-md-12 col-sm-12 p-3")
          .tarjeta.bg-color-02.p-4.h-100.br-15
            img(src='@/assets/curso/tema3/img31.png', alt='', style="max-width: 90px;").mx-auto.mb-3
            h4.text-center.mb-2 Termómetro
            p.mb-2.text-center Medir la temperatura del ambiente o de los equipos de conservación.
            p.mb-0.text-center #[strong Ejemplo de lectura:] 25.3 °C.

          .tarjeta.bg-color-02.p-4.h-100.br-15
            img(src='@/assets/curso/tema3/img30.png', alt='', style="max-width: 90px;").mx-auto.mb-3
            h4.text-center.mb-2 Higrómetro
            p.mb-2.text-center Medir la humedad relativa del aire.
            p.mb-0.text-center #[strong Unidad:] % HR.

          .tarjeta.bg-color-02.p-4.h-100.br-15
            img(src='@/assets/curso/tema3/img29.png', alt='', style="max-width: 90px;").mx-auto.mb-3
            h4.text-center.mb-2 Termohigrómetro
            p.mb-2.text-center Medir simultáneamente la temperatura y la humedad relativa.
            p.mb-0.text-center #[strong Ejemplo de lectura:] 22.6 °C / 54 % HR.

          .tarjeta.bg-color-02.p-4.h-100.br-15
            img(src='@/assets/curso/tema3/img27.png', alt='', style="max-width: 90px;").mx-auto.mb-3
            h4.text-center.mb-2 Registrador de datos (#[em data logger])
            p.mb-2.text-center Registrar automáticamente las variaciones de las condiciones ambientales durante un periodo.
            p.mb-0.text-center #[strong Ejemplo de lectura:] #[em Data Logger] −20.0 °C.

          .tarjeta.bg-color-02.p-4.h-100.br-15
            img(src='@/assets/curso/tema3/img26.png', alt='', style="max-width: 90px;").mx-auto.mb-3
            h4.text-center.mb-2 Luxómetro
            p.mb-2.text-center Medir la intensidad de iluminación de un espacio.
            p.mb-0.text-center #[strong Ejemplo de lectura:] 520 lx.

          .tarjeta.bg-color-02.p-4.h-100.br-15
            img(src='@/assets/curso/tema3/img28.png', alt='', style="max-width: 90px;").mx-auto.mb-3
            h4.text-center.mb-2 Sistemas de alarma y monitoreo
            p.mb-0.text-center Detectar variaciones que superan los límites establecidos y generar avisos al personal responsable.



    .container
      .titulo-con-imagen.mb-5(data-aos="fade-right")
        .titulo-con-imagen__fondo
          img.titulo-con-imagen__imagen(src="@/assets/curso/img-subtitulo.svg")
          h3.titulo-con-imagen__texto Estabilidad del material biológico

    .bloque-texto-g.bg-color-06.p-3.p-sm-4.p-md-5.mb-4
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require_src('@/assets/curso/tema3/img32.png')})`}"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 La estabilidad de los especímenes depende tanto de las características del organismo como de los procedimientos utilizados durante su preservación y almacenamiento. Un material puede conservar adecuadamente su apariencia externa y, al mismo tiempo, presentar alteraciones en componentes internos importantes para determinados análisis científicos.

    p.mb-5 Por esta razón, la valoración de la estabilidad debe considerar las características que se pretende mantener y el objetivo de la investigación.

    .row.mb-3.justify-content-center.align-items-center
      .col-lg-12
        .titulo-sexto.color-acento-contenido.mb-3
          h5.text-bold.mb-2 Tabla 6.
          span Principales aspectos de la estabilidad del material biológico
        .tabla-a.tb-custom.mb-0
          table
            thead
              tr
                th Aspectos
                th Descripción
            tbody
              tr
                td Estabilidad física
                td Mantener la forma, estructura y condiciones generales del espécimen, evitando fracturas, deformaciones o desprendimientos.
              tr
                td Estabilidad morfológica
                td Preservar las características externas e internas necesarias para reconocer y comparar organismos.
              tr
                td Estabilidad química
                td Reducir las alteraciones de los componentes químicos relevantes para el estudio.
              tr
                td Estabilidad molecular
                td Mantener la integridad de moléculas de interés científico, como el ADN o el ARN, según el análisis previsto.
              tr
                td Estabilidad del medio preservante
                td Mantener las condiciones adecuadas de las sustancias utilizadas para proteger determinados especímenes.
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
