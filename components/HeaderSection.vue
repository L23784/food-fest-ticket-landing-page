<template>
  <header class="event-header">
    <h1>{{ eventTitle }}</h1>
    <h2 class="sub-heading">{{ eventAdress }}</h2>
    <p class="description">{{eventDescription }}</p>
  </header>
</template>
<script setup>
const eventTitle = "The Good Life Show 2025";
const eventAdress = "Cape Town: 26 - 28 Dec 2025 | CTICC";
const eventDescription = "Discover the best of plant-based living and sustainability! Featuring international chefs, conscious brands, and expert discussions on health and eco-friendly choices.";
</script>
<style scoped>
.event-header {
  text-align: center;
  padding: 3rem 1rem;
  background-color: #E8F5E9;
  border-bottom: 2px solid #2E7D32;
}
.event-header h1 {
  font-size: 2.8rem;
  color: #333;
  margin-bottom: 0.5rem;
}
.sub-heading {
    font-size: 1.2rem;
    color: #2E7D32; /* Deep green text */
    font-weight: bold;
    margin-bottom: 1.5rem;
}
.description {
  font-size: 1.1rem;
  color: #555;
  max-width: 800px;
  margin: 0.5rem auto 0;
}
</style>









