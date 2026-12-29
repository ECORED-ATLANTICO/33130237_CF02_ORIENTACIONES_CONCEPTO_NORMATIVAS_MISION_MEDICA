<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span 5
      h1 Acciones de mejora en la aplicación de las medidas de seguridad

    //- .px-5.py-4
    img(src="@/assets/curso/tema5/img01.png", alt="")
    .row.justify-content-center.align-items-center.z-2.mb-4
      .col-lg-10(data-aos="fade-right")
        p.banner-text La protección del personal sanitario y la continuidad de los servicios de salud en contextos de violencia requieren un compromiso permanente con la prevención y el fortalecimiento de los procedimientos institucionales. Los resultados obtenidos durante la verificación permiten reconocer dificultades, identificar sus posibles causas y establecer prioridades de intervención. A partir de esta información, las instituciones pueden tomar decisiones fundamentadas, optimizar el uso de sus recursos y fortalecer sus prácticas de seguridad, procurando reducir la exposición a situaciones de riesgo y garantizar condiciones más seguras para el desarrollo de las actividades sanitarias.

    separador

    #t_5_1.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 5.1 Concepto y características

    .row.mb-lg-5.mb-5.justify-content-center.align-items-center
      .col-lg-5.col-md-12.mb-4.mb-lg-0.order-1.order-lg-1
        figure
          img(src="@/assets/curso/tema5/img02.png", data-aos="zoom-in", alt="").mx-auto
      .col-lg-7.order-2.order-lg-2.mb-0.mb-lg-0
        p.mb-4.mb-lg-3 Las acciones de mejora en la aplicación de las medidas de seguridad en Misión Médica son intervenciones planificadas que buscan corregir deficiencias, fortalecer los procedimientos institucionales y reducir los riesgos identificados durante las actividades sanitarias. Se establecen a partir de los resultados de la verificación y el análisis de hallazgos, considerando las necesidades de la institución, los recursos disponibles y las condiciones del entorno.

        .container
          .row.align-items-center.bg-color-01.mb-0.p-3.br-15
            .col-lg-12
              p.mb-0 Su propósito es fortalecer la protección del personal sanitario, los pacientes, las instalaciones y los medios de transporte, procurando prevenir la repetición de incidentes y favorecer la continuidad de los servicios de salud en contextos de conflicto armado y violencia.

    .container
      .titulo-con-imagen.mb-5(data-aos="fade-right")
        .titulo-con-imagen__fondo
          img.titulo-con-imagen__imagen(src="@/assets/curso/img-subtitulo.svg", alt="")
          h3.titulo-con-imagen__texto Características de las acciones de mejora

    .bloque-texto-g.bg-color-03.p-3.p-sm-4.p-md-5.mb-5
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require_src('@/assets/curso/tema5/img03.png')})`}"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 Las acciones de mejora deben reunir características que permitan responder a las necesidades identificadas durante la verificación, facilitar su aplicación y comprobar los resultados obtenidos. Estos aspectos orientan la formulación de medidas concretas, oportunas y adaptadas a las condiciones del entorno, contribuyendo al fortalecimiento de la seguridad y la protección del personal sanitario.

    .bg-full-width.bg-fondo-01.p-lg-5.p-5.mb-5
      SlyderA(tipo="b").bg-color-white.p-2.p-lg-3.tarjeta
        .tarjeta.p-lg-4.p-3.h-100.mb-0
          .row.align-items-center.justify-content-center.mb-0
            .col-lg-5.col-md-10.mb-0.mb-lg-0.order-2.order-lg-2
              figure
                img(src="@/assets/curso/tema5/img04.png", data-aos="zoom-in", alt="").mx-auto
            .col-lg-7.order-1.order-lg-1.mb-4.mb-lg-0
              h4.mb-2 Pertinencia
              p.mb-2 Responder a una necesidad o dificultad identificada durante la verificación.
              p.mb-0 #[strong Ejemplo:] establecer un canal alternativo de comunicación ante las dificultades de conectividad en zonas rurales.

        .tarjeta.p-lg-4.p-3.h-100.mb-0
          .row.align-items-center.justify-content-center.mb-0
            .col-lg-5.col-md-10.mb-0.mb-lg-0.order-2.order-lg-2
              figure
                img(src="@/assets/curso/tema5/img05.png", data-aos="zoom-in", alt="").mx-auto
            .col-lg-7.order-1.order-lg-1.mb-4.mb-lg-0
              h4.mb-2 Viabilidad
              p.mb-2 Considerar los recursos humanos, técnicos y financieros disponibles para ejecutar las acciones.
              p.mb-0 #[strong Ejemplo:] utilizar equipos de comunicación existentes para fortalecer la notificación de incidentes.

        .tarjeta.p-lg-4.p-3.h-100.mb-0
          .row.align-items-center.justify-content-center.mb-0
            .col-lg-5.col-md-10.mb-0.mb-lg-0.order-2.order-lg-2
              figure
                img(src="@/assets/curso/tema5/img06.png", data-aos="zoom-in", alt="").mx-auto
            .col-lg-7.order-1.order-lg-1.mb-4.mb-lg-0
              h4.mb-2 Claridad
              p.mb-2 Definir de manera precisa qué se realizará, quién será responsable y qué resultado se espera alcanzar.
              p.mb-0 #[strong Ejemplo:] asignar a la coordinación de urgencias la revisión semanal de los reportes recibidos.

        .tarjeta.p-lg-4.p-3.h-100.mb-0
          .row.align-items-center.justify-content-center.mb-0
            .col-lg-5.col-md-10.mb-0.mb-lg-0.order-2.order-lg-2
              figure
                img(src="@/assets/curso/tema5/img07.png", data-aos="zoom-in", alt="").mx-auto
            .col-lg-7.order-1.order-lg-1.mb-4.mb-lg-0
              h4.mb-2 Oportunidad
              p.mb-2 Implementar las acciones dentro de plazos acordes con la gravedad y urgencia de los hallazgos.
              p.mb-0 #[strong Ejemplo:] actualizar inmediatamente un procedimiento de comunicación ante una falla que comprometa la seguridad del personal sanitario.

        .tarjeta.p-lg-4.p-3.h-100.mb-0
          .row.align-items-center.justify-content-center.mb-0
            .col-lg-5.col-md-10.mb-0.mb-lg-0.order-2.order-lg-2
              figure
                img(src="@/assets/curso/tema5/img08.png", data-aos="zoom-in", alt="").mx-auto
            .col-lg-7.order-1.order-lg-1.mb-4.mb-lg-0
              h4.mb-2 Medición
              p.mb-2 Establecer criterios que permitan comprobar el cumplimiento y los resultados de las acciones implementadas.
              p.mb-0 #[strong Ejemplo:] verificar el porcentaje de reportes remitidos con la información requerida.

        .tarjeta.p-lg-4.p-3.h-100.mb-0
          .row.align-items-center.justify-content-center.mb-0
            .col-lg-5.col-md-10.mb-0.mb-lg-0.order-2.order-lg-2
              figure
                img(src="@/assets/curso/tema5/img09.png", data-aos="zoom-in", alt="").mx-auto
            .col-lg-7.order-1.order-lg-1.mb-4.mb-lg-0
              h4.mb-2 Seguimiento
              p.mb-2 Revisar periódicamente los avances para identificar dificultades y determinar si se requieren ajustes.
              p.mb-0 #[strong Ejemplo:] comprobar mensualmente la aplicación de las medidas correctivas establecidas para las jornadas extramurales.

        .tarjeta.p-lg-4.p-3.h-100.mb-0
          .row.align-items-center.justify-content-center.mb-0
            .col-lg-5.col-md-10.mb-0.mb-lg-0.order-2.order-lg-2
              figure
                img(src="@/assets/curso/tema5/img10.png", data-aos="zoom-in", alt="").mx-auto
            .col-lg-7.order-1.order-lg-1.mb-4.mb-lg-0
              h4.mb-2 Adaptabilidad
              p.mb-2 Ajustar las acciones a las condiciones de seguridad, las características del territorio y los cambios del entorno.
              p.mb-0 #[strong Ejemplo:] modificar la programación de una brigada sanitaria cuando se identifican nuevas amenazas en la zona de atención.

    .container.mb-4
      .row.align-items-center.bg-color-01.mb-0.p-3.br-15
        .col-lg-12
          p.mb-0 Estas características permiten que las acciones de mejora sean concretas, realizables y verificables, evitando que se limiten a recomendaciones generales sin responsables ni mecanismos para comprobar su efectividad.

    separador

    #t_5_2.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 5.2 Formulación de acciones de mejora

    .row.mb-lg-5.mb-5.justify-content-center.align-items-center
      .col-lg-5.col-md-12.mb-4.mb-lg-0.order-1.order-lg-1
        figure
          img(src="@/assets/curso/tema5/img11.png", data-aos="zoom-in", alt="").mx-auto
      .col-lg-7.order-2.order-lg-2.mb-0.mb-lg-0
        p.mb-4.mb-lg-3 La formulación de acciones de mejora en Misión Médica permite transformar los hallazgos identificados durante la verificación en medidas concretas que contribuyan a fortalecer la seguridad del personal sanitario y la continuidad de los servicios de salud. Para ello, es necesario analizar las causas de las dificultades detectadas, establecer soluciones viables y definir las actividades, los responsables, los recursos y los plazos necesarios para su ejecución.

        .container
          .row.align-items-center.bg-color-01.mb-0.p-3.br-15
            .col-lg-12
              p.mb-0 Estas acciones deben responder a las condiciones particulares de cada institución y del entorno donde se desarrollan las actividades sanitarias, especialmente en situaciones de conflicto armado y violencia. Su adecuada formulación permite corregir deficiencias, prevenir la repetición de incidentes y comprobar posteriormente la efectividad de las medidas implementadas.

    .row.justify-content-center.align-items-center.mb-3
      .col-lg-5.mb-4.mb-lg-0.col-md-8.order-1.order-lg-2
        figure
          img(src="@/assets/curso/tema5/img12.png", data-aos="zoom-in", alt="")
      .col-lg-7.order-2.order-lg-1.mb-0.mb-lg-0
        LineaTiempoD.color-acento-contenido
          .row(numero="1" titulo="Revisar los hallazgos")
            .col-12
              p.mb-0 Examinar los resultados de la verificación.

          .row(numero="2" titulo="Identificar las causas")
            .col-12
              p.mb-0 Analizar los factores que originan las dificultades.

          .row(numero="3" titulo="Definir las acciones")
            .col-12
              p.mb-0 Establecer medidas correctivas o preventivas.

          .row(numero="4" titulo="Asignar responsables y recursos")
            .col-12
              p.mb-0 Determinar quién ejecuta y qué se necesita.

          .row(numero="5" titulo="Establecer plazos e indicadores")
            .col-12
              p.mb-0 Definir tiempos y criterios de seguimiento.

          .row(numero="6" titulo="Documentar las acciones propuestas")
            .col-12
              p.mb-0 Registrar actividades, responsables y resultados esperados.

    separador

    #t_5_3.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 5.3 Planes de mejora y listas de chequeo

    .bloque-texto-g.bg-color-03.p-3.p-sm-4.p-md-5.mb-5
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require_src('@/assets/curso/tema5/img13.png')})`}"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 Para fortalecer la seguridad durante las actividades de Misión Médica, es necesario contar con instrumentos que permitan organizar las acciones correctivas y preventivas, comprobar el cumplimiento de los procedimientos y realizar seguimiento a las situaciones identificadas durante la verificación. Los planes de mejora y las listas de chequeo cumplen funciones complementarias, ya que facilitan la planificación de las intervenciones y proporcionan información para evaluar su aplicación.

    .container
      .titulo-con-imagen.mb-5(data-aos="fade-right")
        .titulo-con-imagen__fondo
          img.titulo-con-imagen__imagen(src="@/assets/curso/img-subtitulo.svg", alt="")
          h3.titulo-con-imagen__texto Planes de mejora

    //- .px-5.py-4
    img(src="@/assets/curso/tema5/img14.png", alt="")
    .row.justify-content-center.align-items-center.z-2.mb-5
      .col-lg-10(data-aos="fade-right")
        .banner-text.bg-color-04
          p.mb-2 Un plan de mejora en Misión Médica es un instrumento de planificación que organiza las acciones destinadas a corregir deficiencias, atender las causas de los hallazgos y fortalecer las medidas de seguridad institucionales. Establece las actividades que deben desarrollarse, los responsables de su ejecución, los recursos necesarios, los plazos y los indicadores que permitirán comprobar los resultados.
          p.mb-0 Su aplicación contribuye a prevenir la repetición de incidentes, mejorar los mecanismos de reporte y favorecer condiciones más seguras para el personal sanitario y los pacientes.

    .bg-full-width.bg-fondo-1
      .row.justify-content-center.align-items-center.z-2.mb-4.mb-lg-4
        .col-lg-12.col-xl-10
          .titulo-sexto.color-acento-contenido.mb-4
            h5.text-bold Figura 5.
            span Elementos de un plan de mejora
          img(data-aos="fade-up", src="@/assets/curso/tema5/img15.png", alt="La figura muestra una representación gráfica de los elementos necesarios para estructurar un plan de mejora. A la izquierda, una tablilla con símbolos de verificación introduce el tema principal, mientras que, a la derecha, siete recuadros conectados organizan la información de manera clara y ordenada. Cada apartado incorpora un ícono, un color diferenciador y una breve descripción que facilita su interpretación. En conjunto, el diseño permite comprender cómo se relacionan los elementos para orientar la planificación, ejecución y evaluación de acciones de mejoramiento institucional.")

    .container.mb-5
      .row.align-items-center.bg-color-01.mb-0.p-3.br-15
        .col-lg-12
          p.mb-0 #[strong Ejemplo de aplicación:] una institución de salud identifica retrasos recurrentes en la notificación de amenazas durante las jornadas extramurales. Para atender esta situación, formula un plan de mejora que contempla establecer medios alternativos de comunicación, capacitar al personal y verificar periódicamente la oportunidad de los reportes.

    .container
      .titulo-con-imagen.mb-5(data-aos="fade-right")
        .titulo-con-imagen__fondo
          img.titulo-con-imagen__imagen(src="@/assets/curso/img-subtitulo.svg", alt="")
          h3.titulo-con-imagen__texto Listas de chequeo

    .row.mb-lg-5.mb-5.justify-content-center.align-items-center
      .col-lg-5.col-md-12.mb-4.mb-lg-0.order-1.order-lg-1
        figure
          img(src="@/assets/curso/tema5/img16.png", data-aos="zoom-in", alt="").mx-auto
      .col-lg-7.order-2.order-lg-2.mb-0.mb-lg-0
        p.mb-4.mb-lg-3 Las listas de chequeo en Misión Médica son instrumentos de verificación que permiten revisar de manera ordenada el cumplimiento de las medidas de seguridad, los protocolos y los procedimientos de reporte. Están conformadas por criterios previamente definidos que se evalúan mediante opciones de respuesta, como cumple, no cumple o no aplica, y pueden incorporar observaciones para documentar las situaciones identificadas.

        .container
          .row.align-items-center.bg-color-02.mb-0.p-3.br-15
            .col-lg-12
              p.mb-0 Las listas de chequeo pueden utilizarse en diferentes momentos de las actividades de Misión Médica para comprobar el cumplimiento de los procedimientos establecidos. Su aplicación facilita la revisión de las condiciones de seguridad, los mecanismos de reporte, la disponibilidad de recursos y el seguimiento de las acciones implementadas, contribuyendo a identificar dificultades y fortalecer la protección del personal sanitario y la continuidad de los servicios de salud.

    .bg-full-width.bg-fondo-01.p-lg-5.p-5.mb-5
      SlyderA(tipo="b").bg-color-white.p-2.p-lg-3.tarjeta
        .tarjeta.p-lg-4.p-3.h-100.mb-0
          .row.align-items-center.justify-content-center.mb-0
            .col-lg-5.col-md-10.mb-0.mb-lg-0.order-2.order-lg-2
              figure
                img(src="@/assets/curso/tema5/img17.png", data-aos="zoom-in", alt="").mx-auto
            .col-lg-7.order-1.order-lg-1.mb-4.mb-lg-0
              h4.mb-2 Verificación de medidas de seguridad
              p.mb-2 Comprobar el cumplimiento de los protocolos establecidos.
              p.mb-0 #[strong Ejemplo:] revisar si el equipo sanitario realizó la evaluación de riesgos antes de un desplazamiento.

        .tarjeta.p-lg-4.p-3.h-100.mb-0
          .row.align-items-center.justify-content-center.mb-0
            .col-lg-5.col-md-10.mb-0.mb-lg-0.order-2.order-lg-2
              figure
                img(src="@/assets/curso/tema5/img18.png", data-aos="zoom-in", alt="").mx-auto
            .col-lg-7.order-1.order-lg-1.mb-4.mb-lg-0
              h4.mb-2 Revisión de mecanismos de reporte
              p.mb-2 Confirmar que los incidentes se registren y comuniquen correctamente.
              p.mb-0 #[strong Ejemplo:] verificar que los reportes incluyan la información requerida.

        .tarjeta.p-lg-4.p-3.h-100.mb-0
          .row.align-items-center.justify-content-center.mb-0
            .col-lg-5.col-md-10.mb-0.mb-lg-0.order-2.order-lg-2
              figure
                img(src="@/assets/curso/tema5/img19.png", data-aos="zoom-in", alt="").mx-auto
            .col-lg-7.order-1.order-lg-1.mb-4.mb-lg-0
              h4.mb-2 Control de recursos
              p.mb-2 Revisar la disponibilidad de elementos necesarios para desarrollar las actividades sanitarias.
              p.mb-0 #[strong Ejemplo:] comprobar el funcionamiento de los equipos de comunicación.

        .tarjeta.p-lg-4.p-3.h-100.mb-0
          .row.align-items-center.justify-content-center.mb-0
            .col-lg-5.col-md-10.mb-0.mb-lg-0.order-2.order-lg-2
              figure
                img(src="@/assets/curso/tema5/img20.png", data-aos="zoom-in", alt="").mx-auto
            .col-lg-7.order-1.order-lg-1.mb-4.mb-lg-0
              h4.mb-2 Seguimiento de acciones
              p.mb-2 Evaluar si las medidas propuestas se han implementado.
              p.mb-0 #[strong Ejemplo:] verificar que el personal conozca el procedimiento alternativo de notificación.

    separador

    #t_5_4.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 5.4 Aplicación de acciones de mejora en contextos de violencia

    .row.mb-lg-5.mb-5.justify-content-center.align-items-center
      .col-lg-5.col-md-12.mb-4.mb-lg-0.order-1.order-lg-2
        figure
          img(src="@/assets/curso/tema5/img21.png", data-aos="zoom-in", alt="").mx-auto
      .col-lg-7.order-2.order-lg-1.mb-0.mb-lg-0
        p.mb-4.mb-lg-3 En escenarios de conflicto armado y violencia, las instituciones de salud enfrentan situaciones que pueden afectar la seguridad del personal sanitario, limitar el acceso a las comunidades e interrumpir la prestación de servicios. Frente a estas condiciones, la aplicación de acciones de mejora permite fortalecer los procedimientos de protección, corregir las dificultades identificadas y adaptar las medidas institucionales a las características y riesgos de cada territorio.

        .container
          .row.align-items-center.bg-color-02.mb-0.p-3.br-15
            .col-lg-12
              p.mb-0 Estas acciones deben responder a los hallazgos obtenidos durante la verificación, considerar las causas que originan las dificultades y desarrollarse de manera coordinada, priorizando la vida, la integridad de las personas y la continuidad de la atención sanitaria.

    .container
      .titulo-con-imagen.mb-5(data-aos="fade-right")
        .titulo-con-imagen__fondo
          img.titulo-con-imagen__imagen(src="@/assets/curso/img-subtitulo.svg", alt="")
          h3.titulo-con-imagen__texto Principales acciones de mejora en contextos de violencia

    p.mb-4 Las acciones de mejora deben responder a las condiciones de seguridad identificadas en cada territorio, fortaleciendo los procedimientos institucionales y la protección del personal sanitario. A continuación, se presentan las principales acciones, sus descripciones y ejemplos de aplicación en el contexto de Misión Médica.

    .row.mb-5.justify-content-center.align-items-center
      .col-lg-10
        .titulo-sexto.color-acento-contenido.mb-3
          h5.text-bold.mb-2 Tabla 2.
          span Acciones de mejora en contextos de violencia
        .tabla-a.tb-custom.mb-0
          table
            thead
              tr
                th Acción de mejora
                th Descripción
                th Ejemplo de aplicación
            tbody
              tr
                td Fortalecer los protocolos de seguridad
                td Actualizar los procedimientos institucionales de acuerdo con los riesgos identificados.
                td Establecer criterios para suspender una jornada extramural cuando existan amenazas contra el personal sanitario.
              tr
                td Mejorar los mecanismos de comunicación
                td Disponer de medios y procedimientos alternativos que faciliten la comunicación durante situaciones de riesgo.
                td Implementar un sistema de comunicación por radio cuando las comunidades no cuenten con cobertura telefónica.
              tr
                td Capacitar al personal sanitario
                td Desarrollar actividades de formación que fortalezcan el reconocimiento de amenazas y la aplicación de procedimientos de protección.
                td Realizar simulacros de actuación ante situaciones de intimidación durante una jornada de atención.
              tr
                td Fortalecer el reporte de incidentes
                td Ajustar los procedimientos de registro, notificación y conservación de evidencias para mejorar la calidad y oportunidad de la información.
                td Establecer una ruta alternativa para comunicar incidentes cuando falle el acceso a internet.
              tr
                td Mejorar la coordinación institucional
                td Promover la articulación entre las instituciones de salud y las entidades competentes para facilitar la atención de situaciones de riesgo.
                td Coordinar con la autoridad sanitaria territorial las medidas de protección y continuidad del servicio después de una amenaza.
              tr
                td Adaptar la prestación de servicios
                td Ajustar las actividades sanitarias según las condiciones de seguridad, procurando mantener el acceso a la atención sin exponer innecesariamente a las personas.
                td Reprogramar una brigada de salud en una comunidad donde no existan condiciones seguras para el desplazamiento.
              tr
                td Realizar seguimiento a las medidas implementadas
                td Verificar si las acciones adoptadas reducen las dificultades identificadas y determinar la necesidad de nuevos ajustes.
                td Revisar periódicamente los reportes y las condiciones de seguridad de las jornadas extramurales.

    .container
      .titulo-con-imagen.mb-5(data-aos="fade-right")
        .titulo-con-imagen__fondo
          img.titulo-con-imagen__imagen(src="@/assets/curso/img-subtitulo.svg", alt="")
          h3.titulo-con-imagen__texto Ejemplo práctico aplicado a Misión Médica

    .bloque-texto-g.bg-color-03.p-3.p-sm-4.p-md-5.mb-5
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require_src('@/assets/curso/tema5/img22.png')})`}"
      )
      .bloque-texto-g__texto.p-4
        p.mb-2 Una institución de salud que presta servicios en comunidades rurales identifica amenazas recurrentes contra sus equipos sanitarios, dificultades de comunicación y retrasos en la notificación de incidentes.
        p.mb-2 Ante esta situación, la institución revisa sus protocolos de seguridad, establece medios alternativos de comunicación, fortalece la capacitación del personal y coordina con las autoridades sanitarias territoriales las condiciones necesarias para continuar la atención.
        p.mb-0 Posteriormente, verifica el cumplimiento de las medidas adoptadas y analiza los resultados obtenidos para determinar si es necesario realizar nuevos ajustes.

    separador

    #t_5_5.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 5.5 Seguimiento y evaluación de resultados

    .row.mb-lg-5.mb-5.justify-content-center.align-items-center
      .col-lg-5.col-md-12.mb-4.mb-lg-0.order-1.order-lg-2
        figure
          img(src="@/assets/curso/tema5/img23.png", data-aos="zoom-in", alt="").mx-auto
      .col-lg-7.order-2.order-lg-1.mb-0.mb-lg-0
        p.mb-4.mb-lg-3 Una vez implementadas las acciones de mejora, es necesario comprobar si los cambios realizados están dando los resultados esperados. El seguimiento y la evaluación de resultados en Misión Médica permiten revisar los avances, verificar el cumplimiento de las actividades y determinar si las medidas adoptadas contribuyen a reducir los riesgos y fortalecer la seguridad del personal sanitario, los pacientes y las instalaciones de salud.

        .container
          .row.align-items-center.bg-color-02.mb-0.p-3.br-15
            .col-lg-12
              p.mb-0 Mientras el seguimiento permite conocer cómo avanzan las acciones durante su ejecución, la evaluación analiza los resultados alcanzados y su efectividad frente a los problemas identificados. Ambos procesos proporcionan información para tomar decisiones, realizar ajustes y fortalecer la continuidad de los servicios de salud en contextos de violencia.

    .container
      .titulo-con-imagen.mb-5(data-aos="fade-right")
        .titulo-con-imagen__fondo
          img.titulo-con-imagen__imagen(src="@/assets/curso/img-subtitulo.svg", alt="")
          h3.titulo-con-imagen__texto Indicadores para evaluar los resultados

    .row.mb-lg-5.mb-5.justify-content-center.align-items-center
      .col-lg-5.col-md-12.mb-4.mb-lg-0.order-1.order-lg-1
        figure
          img(src="@/assets/curso/tema5/img24.png", data-aos="zoom-in", alt="").mx-auto
      .col-lg-7.order-2.order-lg-2.mb-0.mb-lg-0
        p.mb-4.mb-lg-3 Los indicadores facilitan la medición de los avances y permiten comparar los resultados obtenidos con las metas institucionales. Para su aplicación, es importante definir previamente qué se medirá, cómo se recopilará la información y con qué frecuencia se realizará la evaluación.

        .container
          .row.align-items-center.bg-color-02.mb-0.p-3.br-15
            .col-lg-12
              p.mb-0 Para conocer el impacto de las acciones de mejora implementadas, es importante contar con indicadores que permitan medir los avances, verificar el cumplimiento de los objetivos y valorar los resultados obtenidos. Su aplicación facilita la identificación de dificultades, orienta la toma de decisiones y contribuye al fortalecimiento de las medidas de seguridad y los mecanismos de reporte en Misión Médica.

    .row.mb-5.justify-content-center.align-items-center
      .col-lg-10
        .titulo-sexto.color-acento-contenido.mb-3
          h5.text-bold.mb-2 Tabla 3.
          span Indicadores más comunes para medir resultados
        .tabla-a.tb-custom.mb-0
          table
            thead
              tr
                th Indicador
                th ¿Qué permite evaluar?
                th Ejemplo de medición
            tbody
              tr
                td Cumplimiento del plan de mejora
                td El porcentaje de acciones ejecutadas frente a las programadas.
                td Acciones ejecutadas / acciones programadas × 100.
              tr
                td Oportunidad de los reportes
                td La proporción de reportes comunicados dentro del plazo institucional establecido.
                td Reportes oportunos / total de reportes evaluados × 100.
              tr
                td Calidad del diligenciamiento
                td El cumplimiento de los requisitos de información establecidos para los reportes.
                td Reportes completos / total de reportes revisados × 100.
              tr
                td Cumplimiento de protocolos
                td La aplicación de las medidas de seguridad verificadas mediante listas de chequeo.
                td Requisitos cumplidos / requisitos aplicables evaluados × 100.
              tr
                td Efectividad de las acciones correctivas
                td La proporción de acciones cuya efectividad se ha comprobado frente al hallazgo que buscaban corregir.
                td Acciones eficaces verificadas / acciones evaluadas × 100.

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
                texto="Del hallazgo a la acción: proteger la Misión Médica"
                tiempo
                :audio="require_src('@/assets/curso/podcast/33130237_CF02_podcast_02.mp3')"
              )
  















</template>

<script>
export default {
  name: 'Tema5',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
