<template lang="pug">
.curso-main-container.pb-3
  BannerInterno(icono="fas fa-sitemap" titulo="Síntesis")
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5

    p.mb-3 El componente formativo Verificación de mecanismos de reporte y determinación de acciones de mejora según contexto aborda las herramientas, los procedimientos y los mecanismos utilizados para registrar y reportar incidentes e infracciones contra la Misión Médica, incluyendo el diligenciamiento de formatos, el uso de herramientas digitales y la activación de rutas de atención.

    p.mb-5 Asimismo, desarrolla conocimientos sobre los criterios y procedimientos para verificar la aplicación de las medidas de seguridad y los mecanismos de reporte, identificar y clasificar hallazgos, analizar sus causas y priorizar los riesgos. Además, fortalece las capacidades para formular, implementar y evaluar acciones de mejora mediante planes de trabajo, listas de chequeo e indicadores de seguimiento, considerando las condiciones particulares de los contextos de conflicto armado y violencia, con el propósito de contribuir a la protección del personal sanitario y los pacientes, al mejoramiento continuo de los procedimientos institucionales y a la continuidad de los servicios de salud.


    .row.justify-content-center
      .col-lg-12.mb-5.bgs.p-4.brad
        figure
          img(src="@/assets/curso/sintesis.svg" alt="La figura presenta la estructura temática del componente formativo, organizada en cinco ejes que permiten comprender los procedimientos relacionados con el reporte de incidentes e infracciones contra la Misión Médica. Su contenido aborda las herramientas de registro, las orientaciones para el diligenciamiento de reportes, la verificación de medidas de seguridad y la identificación de hallazgos y riesgos. Finalmente, incorpora la formulación, aplicación y evaluación de acciones de mejora, orientadas a fortalecer la protección del personal sanitario y la continuidad de los servicios de salud.")
      .col-auto
        a.anexo.mb-5(:href="obtenerLink('/downloads/Sintesis.pdf')" target="_blank")
          .anexo__icono
            img(src="@/assets/bullets/icono-pdf.svg")
          .anexo__texto
            p Anexo. Síntesis

</template>

<script>
export default {
  name: 'Sintesis',
  data: () => ({}),
  mounted() {
    this.$nextTick(() => {
      this.$aosRefresh()
    })
  },
  updated() {
    this.$aosRefresh()
  },
}
</script>

<style lang="sass"></style>
