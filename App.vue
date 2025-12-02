<template>
  <div id="app">
    <HeaderSection />
    <TicketsList />
  </div>
</template>
<script setup>
import HeaderSection from './components/HeaderSection.vue';
import TicketsList from './components/TicketsList.vue';
</script>
<style>
/* Global styles for the body/app */
body {
  font-family: 'Helvetica Neue', Arial, sans-serif;
  background-color: #F4F4F4;
  margin: 0;
}
#app {
  min-height: 100vh;
}
</style>















