<template lang="pug">
.curso-main-container.introduccion
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span
          i.fas.fa-info
      h1 Introducción

    .row.mb-lg-4.mb-4.justify-content-center.align-items-center
      .col-lg-4.col-md-8.mb-4.mb-lg-0.order-1.order-lg-1
        figure
          img(src="@/assets/curso/intro/img01.png", data-aos="zoom-in", alt="").mx-auto
      .col-lg-8.order-2.order-lg-2.mb-0.mb-lg-0
        p.mb-4.mb-lg-3 La protección del personal sanitario y la continuidad de los servicios de salud requieren una revisión permanente de los procedimientos utilizados para prevenir riesgos y responder ante situaciones que puedan afectar la atención. En contextos de conflicto armado y violencia, esta labor adquiere especial importancia, pues permite reconocer dificultades, fortalecer la capacidad de respuesta institucional y promover condiciones más seguras para quienes desarrollan actividades sanitarias.

        .container
          .row.align-items-center.bg-color-01.mb-0.p-3.br-15
            .col-lg-12
              p.mb-0 El componente formativo Verificación de mecanismos de reporte y determinación de acciones de mejora según contexto orienta al aprendiz en el uso de herramientas y procedimientos para documentar incidentes e infracciones contra la Misión Médica, verificar el cumplimiento de las medidas de seguridad y analizar los resultados obtenidos. Asimismo, aborda la identificación de hallazgos y factores de riesgo, la formulación de acciones de mejora y el seguimiento de su aplicación, teniendo en cuenta las condiciones particulares del entorno.

    p.mb-0 A través de estos conocimientos, se busca fortalecer la toma de decisiones fundamentadas, la prevención de nuevas afectaciones y el mejoramiento continuo de las prácticas institucionales, contribuyendo al respeto por la labor humanitaria y a la protección de la vida.  


    //- .container
    //-   .row.mb-lg-5.mb-4.justify-content-center.align-items-center.bg-color-01
    //-     .col-lg-5.col-md-8.mb-4.mb-lg-0.order-1.order-lg-1.p-0
    //-       figure
    //-         img(src="@/assets/curso/intro/img01.png", data-aos="zoom-in").mx-auto
    //-     .col-lg-7.order-2.order-lg-2.mb-0.mb-lg-0.bg-color-01.p-lg-2.p-4
    //-       p.mb-0 El componente formativo Gestión de información, preservación y control de integridad de especímenes biológicos aborda los conocimientos y procedimientos necesarios para gestionar la información asociada a los especímenes biológicos, aplicar métodos de preservación y conservación, y verificar las condiciones que permiten mantener su integridad durante las actividades de recolección, identificación, almacenamiento y transporte.


    //- .row.mb-lg-3.mb-4.justify-content-center.align-items-center
    //-   .col-lg-6.col-md-12.mb-4.mb-lg-0.order-1.order-lg-1.h-100
    //-     p.mb-0 A lo largo del componente se desarrollan contenidos relacionados con la recolección, registro, organización y sistematización de datos; el uso de formatos y herramientas para gestionar la información; los métodos de preservación y conservación de especímenes; las técnicas de rotulado e identificación; y los requisitos para su movilización y transporte. Asimismo, se estudian las variables y los procedimientos de monitoreo que permiten evaluar la integridad de los especímenes y de sus datos asociados.

    //-   .col-lg-6.order-2.order-lg-2.mb-0.mb-lg-0
    //-     .container.h-100
    //-       .row.align-items-center.bg-color-02-degrade.p-3.mb-0.br-15.h-100
    //-         .col-lg-auto.d-none.d-lg-flex
    //-           img.d-none.d-lg-flex(src="@/assets/curso/intro/img02.svg", style="max-width: 90px").mx-auto
    //-         .col-lg
    //-           p.mb-0 De esta manera, el componente proporciona elementos conceptuales y técnicos para desarrollar procedimientos organizados de gestión de información y manejo de especímenes biológicos, contribuyendo a la conservación de sus características y a la confiabilidad de los registros asociados.
</template>

<script>
export default {
  name: 'Introduccion',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
