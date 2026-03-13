<template>
  <div class="page-container">
    <HeaderNav />
    <HeroBanner />
    <MainContent />
    <Footer />
  </div>
</template>

<script>
import HeaderNav from './components/HeaderNav.vue'
import HeroBanner from './components/HeroBanner.vue'
import MainContent from './components/MainContent.vue'
import Footer from './components/Footer.vue'

export default {
  name: 'App',
  components: {
    HeaderNav,
    HeroBanner,
    MainContent,
    Footer
  }
}
</script>

<style scoped>
.page-container {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}
</style>
