<script setup lang="ts">
import AppNavbar from './components/AppNavbar.vue'
import AppFooter from './components/AppFooter.vue'
import HomeView from './views/HomeView.vue'
</script>

<template>
  <AppNavbar />
  <main>
    <HomeView />
  </main>
  <AppFooter />
</template>