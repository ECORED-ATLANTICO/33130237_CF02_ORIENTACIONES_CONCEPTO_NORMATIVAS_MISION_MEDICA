<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span 4
      h1 Análisis de hallazgos y factores de riesgo

    //- .px-5.py-4
    img(src="@/assets/curso/tema4/img01.png", alt="")
    .row.justify-content-center.align-items-center.z-2.mb-4
      .col-lg-10(data-aos="fade-right")
        p.banner-text La prestación de servicios de salud en contextos de conflicto armado y violencia exige una atención permanente a las situaciones que pueden comprometer la seguridad del personal sanitario, los pacientes y la continuidad de la atención. <br>En estos escenarios, es fundamental examinar cuidadosamente la información obtenida durante los procesos de verificación, reconocer las dificultades que afectan el cumplimiento de los procedimientos y comprender las circunstancias que pueden favorecer la aparición de nuevos incidentes.


    .container.mb-3
      .row.align-items-center.bg-color-01.mb-0.p-3.br-15
        .col-lg-12
          p.mb-0 Esta labor permite fortalecer la toma de decisiones, establecer prioridades de intervención y orientar medidas preventivas que respondan a las condiciones particulares del entorno, promoviendo una atención sanitaria más segura y organizada.

    separador

    #t_4_1.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 4.1 Concepto de hallazgo

    .row.mb-lg-4.mb-4.justify-content-center.align-items-center
      .col-lg-5.col-md-12.mb-4.mb-lg-0.order-1.order-lg-1
        figure
          img(src="@/assets/curso/tema4/img02.png", data-aos="zoom-in", alt="").mx-auto
      .col-lg-7.order-2.order-lg-2.mb-0.mb-lg-0
        p.mb-4.mb-lg-3 Un hallazgo en la verificación de las medidas de seguridad y mecanismos de reporte en Misión Médica es el resultado obtenido al revisar y comparar las evidencias recopiladas con los criterios, protocolos y procedimientos institucionales establecidos. Permite reconocer situaciones de cumplimiento, incumplimientos, inconsistencias o condiciones de riesgo que pueden afectar la protección del personal sanitario, los pacientes, las instalaciones y la continuidad de los servicios de salud.

        .container
          .row.align-items-center.bg-color-01.mb-0.p-3.br-15
            .col-lg-12
              p.mb-0 Los hallazgos deben sustentarse en información objetiva y verificable, facilitando la identificación de sus posibles causas y la determinación de acciones preventivas o correctivas. Su adecuada documentación contribuye a fortalecer la toma de decisiones, priorizar las necesidades de intervención y promover el mejoramiento continuo de la seguridad en contextos de conflicto armado y violencia.

    separador

    #t_4_2.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 4.2 Clasificación de hallazgos

    .bloque-texto-g.bloque-texto-g--inverso.bg-color-03.p-3.p-sm-4.p-md-5.mb-5
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require_src('@/assets/curso/tema4/img03.png')})`}"
      )
      .bloque-texto-g__texto.p-4
        p.mb-2 Permite organizar los resultados obtenidos durante la verificación de las medidas de seguridad y los mecanismos de reporte, según su naturaleza y las condiciones identificadas. Esta clasificación facilita el reconocimiento de prácticas adecuadas, incumplimientos, inconsistencias y situaciones que requieren intervención, proporcionando información para establecer prioridades y orientar acciones de mejora.
        p.mb-0 A continuación, se presentan las principales categorías de hallazgos, acompañadas de ejemplos relacionados con las actividades sanitarias en contextos de conflicto armado y violencia.

    .bg-full-width.bg-fondo-01.p-lg-5.p-5.mb-5
      SlyderA(tipo="b").bg-color-white.p-2.p-lg-3.tarjeta
        .tarjeta.p-lg-4.p-3.h-100.mb-0
          .row.align-items-center.justify-content-center.mb-0
            .col-lg-5.col-md-10.mb-0.mb-lg-0.order-2.order-lg-2
              figure
                img(src="@/assets/curso/tema4/img04.png", data-aos="zoom-in", alt="").mx-auto
            .col-lg-7.order-1.order-lg-1.mb-4.mb-lg-0
              h4.mb-2 Conformidades
              p.mb-2 Evidencian el cumplimiento de los requisitos y procedimientos establecidos.
              p.mb-0 #[strong Ejemplo:] verificar que una institución utiliza el formato oficial y conserva las constancias de envío de los reportes.

        .tarjeta.p-lg-4.p-3.h-100.mb-0
          .row.align-items-center.justify-content-center.mb-0
            .col-lg-5.col-md-10.mb-0.mb-lg-0.order-2.order-lg-2
              figure
                img(src="@/assets/curso/tema4/img05.png", data-aos="zoom-in", alt="").mx-auto
            .col-lg-7.order-1.order-lg-1.mb-4.mb-lg-0
              h4.mb-2 Incumplimientos o no conformidades
              p.mb-2 Se presentan cuando una medida de seguridad o procedimiento no cumple los requisitos establecidos.
              p.mb-0 #[strong Ejemplo:] identificar que un equipo sanitario realiza desplazamientos sin aplicar la evaluación previa de riesgos exigida por su institución.

        .tarjeta.p-lg-4.p-3.h-100.mb-0
          .row.align-items-center.justify-content-center.mb-0
            .col-lg-5.col-md-10.mb-0.mb-lg-0.order-2.order-lg-2
              figure
                img(src="@/assets/curso/tema4/img06.png", data-aos="zoom-in", alt="").mx-auto
            .col-lg-7.order-1.order-lg-1.mb-4.mb-lg-0
              h4.mb-2 Inconsistencias
              p.mb-2 Corresponden a diferencias, contradicciones o errores en los registros y evidencias revisados.
              p.mb-0 #[strong Ejemplo:] encontrar fechas de ocurrencia diferentes para un mismo incidente en dos documentos institucionales.

        .tarjeta.p-lg-4.p-3.h-100.mb-0
          .row.align-items-center.justify-content-center.mb-0
            .col-lg-5.col-md-10.mb-0.mb-lg-0.order-2.order-lg-2
              figure
                img(src="@/assets/curso/tema4/img07.png", data-aos="zoom-in", alt="").mx-auto
            .col-lg-7.order-1.order-lg-1.mb-4.mb-lg-0
              h4.mb-2 Condiciones de riesgo
              p.mb-2 Son circunstancias que pueden comprometer la seguridad del personal sanitario, los pacientes o la continuidad de la atención.
              p.mb-0 #[strong Ejemplo:] detectar fallas recurrentes en la comunicación con una brigada que presta servicios en una zona con antecedentes de violencia.

        .tarjeta.p-lg-4.p-3.h-100.mb-0
          .row.align-items-center.justify-content-center.mb-0
            .col-lg-5.col-md-10.mb-0.mb-lg-0.order-2.order-lg-2
              figure
                img(src="@/assets/curso/tema4/img08.png", data-aos="zoom-in", alt="").mx-auto
            .col-lg-7.order-1.order-lg-1.mb-4.mb-lg-0
              h4.mb-2 Oportunidades de mejora
              p.mb-2 Son aspectos que, aunque no necesariamente representan un incumplimiento, pueden fortalecerse para aumentar la efectividad de los procedimientos.
              p.mb-0 #[strong Ejemplo:] proponer un mecanismo de confirmación de recepción para mejorar el seguimiento de los reportes enviados.

    separador

    #t_4_3.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 4.3 Análisis de causas

    //- .px-5.py-4
    img(src="@/assets/curso/tema4/img09.png", alt="")
    .row.justify-content-center.align-items-center.z-2.mb-4
      .col-lg-10(data-aos="fade-right")
        p.banner-text Es un proceso que permite identificar y comprender los factores que originan incumplimientos, inconsistencias o situaciones de riesgo detectadas durante la verificación de las medidas de seguridad y los mecanismos de reporte. Su desarrollo requiere examinar las circunstancias del evento, revisar las evidencias disponibles y establecer relaciones entre los problemas identificados y sus posibles causas, evitando emitir conclusiones basadas únicamente en suposiciones.

    .container.mb-4
      .row.align-items-center.bg-color-01.mb-0.p-3.br-15
        .col-lg-12
          p.mb-2 Este análisis facilita la formulación de acciones correctivas y preventivas que respondan a las necesidades reales de las instituciones sanitarias y contribuyan a reducir la posibilidad de que se repitan situaciones que comprometan la seguridad y la continuidad de la atención.
          p.mb-0 Entre los principales factores que pueden originar los hallazgos son:

    //- .container.mb-3
    .row.align-items-center.justify-content-center.mb-5
      .col-lg-10
        TabsC.color-primario
          .py-3.py-md-4(titulo="Humanos")
            .row.p-4.justify-content-center.align-items-center
              .col-md-8.mb-4.mb-md-0
                p.mb-2 Se relacionan con los conocimientos, las habilidades y las actuaciones del personal sanitario.
                p.mb-0 #[strong Ejemplo:] identificar errores recurrentes en el diligenciamiento de reportes debido al desconocimiento de las instrucciones establecidas.
              .col-md-4
                figure
                  img(src='@/assets/curso/tema4/img10.png', alt='', style="max-width: 160px").mx-auto

          .py-3.py-md-4(titulo="Operativos")
            .row.p-4.justify-content-center.align-items-center
              .col-md-8.mb-4.mb-md-0
                p.mb-2 Corresponden a dificultades en la ejecución de actividades, la disponibilidad de recursos y el funcionamiento de los procedimientos.
                p.mb-0 #[strong Ejemplo:] detectar retrasos en la notificación de incidentes por fallas en los equipos de comunicación durante una jornada extramural.
              .col-md-4
                figure
                  img(src='@/assets/curso/tema4/img11.png', alt='', style="max-width: 160px").mx-auto

          .py-3.py-md-4(titulo="Organizacionales")
            .row.p-4.justify-content-center.align-items-center
              .col-md-8.mb-4.mb-md-0
                p.mb-2 Comprenden deficiencias en la asignación de responsabilidades, la coordinación y la aplicación de las disposiciones institucionales.
                p.mb-0 #[strong Ejemplo:] encontrar reportes sin seguimiento porque no se ha designado un responsable para verificar las actuaciones realizadas.
              .col-md-4
                figure
                  img(src='@/assets/curso/tema4/img13.png', alt='', style="max-width: 160px").mx-auto

          .py-3.py-md-4(titulo="Tecnológicos")
            .row.p-4.justify-content-center.align-items-center
              .col-md-8.mb-4.mb-md-0
                p.mb-2 Se deben a fallas o limitaciones de las herramientas utilizadas para registrar, transmitir y conservar información.
                p.mb-0 #[strong Ejemplo:] identificar dificultades para enviar reportes debido a interrupciones recurrentes del servicio de internet.
              .col-md-4
                figure
                  img(src='@/assets/curso/tema4/img14.png', alt='', style="max-width: 160px").mx-auto

          .py-3.py-md-4(titulo="Externos o del contexto")
            .row.p-4.justify-content-center.align-items-center
              .col-md-8.mb-4.mb-md-0
                p.mb-2 Son las circunstancias del entorno que pueden afectar las actividades sanitarias y el cumplimiento de los procedimientos.
                p.mb-0 #[strong Ejemplo:] reconocer que las restricciones de movilidad impuestas por actores armados impiden el desplazamiento seguro del personal y dificultan la comunicación oportuna.
              .col-md-4
                figure
                  img(src='@/assets/curso/tema4/img12.png', alt='', style="max-width: 160px").mx-auto

    .container
      .titulo-con-imagen.mb-5(data-aos="fade-right")
        .titulo-con-imagen__fondo
          img.titulo-con-imagen__imagen(src="@/assets/curso/img-subtitulo.svg", alt="")
          h3.titulo-con-imagen__texto Ejemplo práctico

    .row.mb-lg-4.mb-4.justify-content-center.align-items-center
      .col-lg-5.col-md-12.mb-4.mb-lg-0.order-1.order-lg-1
        figure
          img(src="@/assets/curso/tema4/img15.png", data-aos="zoom-in", alt="").mx-auto
      .col-lg-7.order-2.order-lg-2.mb-0.mb-lg-0
        p.mb-4.mb-lg-3 Una institución de salud identifica que varios reportes de amenazas contra sus equipos sanitarios fueron remitidos fuera de los tiempos establecidos. Al revisar los registros y consultar al personal responsable, encuentra que algunas comunidades presentan dificultades de conectividad y que no existe un procedimiento alternativo de comunicación cuando falla el acceso a internet.

        .container
          .row.align-items-center.bg-color-02.mb-0.p-3.br-15
            .col-lg-12
              p.mb-0 #[strong Consideración metodológica:] una misma situación puede tener varias causas relacionadas entre sí. Por ello, es importante distinguir entre las causas inmediatas, los factores que contribuyen al problema y las condiciones externas que no dependen directamente de la institución. Las conclusiones deben sustentarse en evidencias verificables y considerar las particularidades del contexto de violencia.

    separador

    #t_4_4.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 4.4 Priorización de hallazgos

    .row.mb-lg-5.mb-5.justify-content-center.align-items-center
      .col-lg-5.col-md-12.mb-4.mb-lg-0.order-1.order-lg-1
        figure
          img(src="@/assets/curso/tema4/img16.png", data-aos="zoom-in", alt="").mx-auto
      .col-lg-7.order-2.order-lg-2.mb-0.mb-lg-0
        p.mb-4.mb-lg-3 Durante la revisión de las medidas de seguridad y los mecanismos de reporte en Misión Médica, pueden identificarse diferentes situaciones que requieren atención. Sin embargo, no todas representan el mismo nivel de riesgo ni necesitan una respuesta con igual urgencia. Por ello, priorizar los hallazgos permite establecer un orden de atención, considerando la gravedad de cada situación, la exposición al peligro, sus posibles consecuencias y la necesidad de intervenir oportunamente.

        .container
          .row.align-items-center.bg-color-98.mb-3.p-3.br-15
            .col-lg-12
              p.mb-0 Esta valoración ayuda a concentrar los esfuerzos y recursos institucionales en los problemas más importantes, especialmente aquellos que pueden comprometer la vida del personal sanitario, la seguridad de los pacientes y la continuidad de los servicios de salud. Asimismo, facilita la planificación de acciones correctivas y preventivas acordes con las condiciones del entorno y las necesidades identificadas durante la verificación.

        p.mb-0 Los criterios de priorización de hallazgos permiten evaluar la gravedad, la exposición al riesgo, las consecuencias y la urgencia de intervención, facilitando decisiones oportunas para proteger al personal sanitario y garantizar la continuidad de los servicios de salud.

    .row.justify-content-center.align-items-center.mb-5
      .col-lg-4.mb-4.mb-lg-0.col-md-8.order-1.order-lg-2
        figure
          img(src="@/assets/curso/tema4/img17.png", data-aos="zoom-in", alt="")
      .col-lg-8.order-2.order-lg-1.mb-0.mb-lg-0
        TabsA.color-acento-botones
          .tarjeta.color-acento-botones--borde.p-4(titulo="Gravedad").align-content-center
            p.mb-3 Valorar la importancia del hallazgo según el daño que puede ocasionar.
            p.mb-0 #[strong Ejemplo:] identificar amenazas directas contra una ambulancia que transporta pacientes.

          .tarjeta.color-acento-botones--borde.p-4(titulo="Exposición al riesgo").align-content-center
            p.mb-3 Determinar la frecuencia o las circunstancias en las que el personal sanitario puede encontrarse expuesto a una situación peligrosa.
            p.mb-0 #[strong Ejemplo:] reconocer desplazamientos frecuentes por zonas con antecedentes de restricciones a la movilidad.

          .tarjeta.color-acento-botones--borde.p-4(titulo="Consecuencias").align-content-center
            p.mb-3 Analizar las posibles afectaciones sobre la integridad de las personas, los recursos sanitarios y la atención en salud.
            p.mb-0 #[strong Ejemplo:] evaluar las repercusiones de una interrupción prolongada del servicio de urgencias.

          .tarjeta.color-acento-botones--borde.p-4(titulo="Urgencia de intervención").align-content-center
            p.mb-3 Establecer la rapidez con la que debe atenderse el hallazgo para evitar daños o nuevas afectaciones.
            p.mb-0 #[strong Ejemplo:] priorizar una falla de comunicación que impide solicitar apoyo durante una emergencia sanitaria.

    separador

    #t_4_5.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 4.5 Niveles orientativos de prioridad

    .row.mb-lg-5.mb-5.justify-content-center.align-items-center
      .col-lg-5.col-md-12.mb-4.mb-lg-0.order-1.order-lg-1
        figure
          img(src="@/assets/curso/tema4/img18.png", data-aos="zoom-in", alt="").mx-auto
      .col-lg-7.order-2.order-lg-2.mb-0.mb-lg-0
        p.mb-4.mb-lg-3 Una vez valorados los hallazgos, es importante establecer su nivel de prioridad para determinar cuáles requieren una respuesta inmediata y cuáles pueden atenderse de manera programada. Esta clasificación permite organizar las acciones institucionales según la magnitud del riesgo, sus posibles consecuencias y la urgencia de intervención, dando especial atención a las situaciones que comprometan la vida, la seguridad del personal sanitario y la continuidad de los servicios de salud.

        .container
          .row.align-items-center.bg-color-02.mb-0.p-3.br-15
            .col-lg-12
              p.mb-0 La siguiente figura presenta tres niveles orientativos de prioridad que permiten clasificar los hallazgos según su gravedad y necesidad de intervención. Esta clasificación facilita la identificación de situaciones que requieren atención inmediata y aquellas que pueden abordarse mediante acciones de mejora programadas, contribuyendo a la protección del personal sanitario y la continuidad de los servicios de salud.

    .bg-full-width.bg-fondo-1
      .row.justify-content-center.align-items-center.z-2.mb-4.mb-lg-4
        .col-lg-12.col-xl-12
          .titulo-sexto.color-acento-contenido.mb-4
            h5.text-bold Figura 4.
            span Niveles orientativos de prioridad
          img(data-aos="zoom-in", src="@/assets/curso/tema4/img19.png", alt="La figura presenta una organización visual en tres niveles que permite clasificar situaciones según su importancia y la necesidad de respuesta. Cada nivel se representa mediante una escena en contexto real y se acompaña de una breve explicación que orienta su interpretación. La disposición vertical facilita comparar los distintos grados de atención requeridos y comprender cómo se establece un orden de intervención. En conjunto, la imagen apoya la toma de decisiones y la planificación de acciones frente a escenarios que demandan seguimiento y control.")


</template>

<script>
export default {
  name: 'Tema4',
  data: () => ({
    mostrarIndicador: true,
    mostrarIndicadorTarjetaAudio: true,
  }),
}
</script>

<style lang="sass"></style>
