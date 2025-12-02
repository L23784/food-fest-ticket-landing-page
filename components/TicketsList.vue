<template>
  <div class="tickets-list">
    <h2>Choose Your Festival Pass</h2>
    <div class="cards-container">
      <TicketCard
        v-for="ticket in tickets"
        :key="ticket.id"
        :ticket="ticket"
        @toggle-favourite="toggleFavourite"
      />
    </div>
  </div>
</template>
<script setup>
import { ref } from '../../food-fest-ticket-landing-page/node_modules/vue/dist/vue';
import { eventTickets } from '@/data/tickets'; // Ensure this path is correct
import TicketCard from './TicketCard.vue';
const tickets = ref(eventTickets);
function toggleFavourite(ticketId) {
  const ticket = tickets.value.find(t => t.id === ticketId);
  if (ticket) {
    ticket.isFavourited = !ticket.isFavourited;
  }
}
</script>
<style scoped>
.tickets-list {
  padding: 2rem 1rem;
}
.tickets-list h2 {
    text-align: center;
    margin-bottom: 2.5rem;
    color: #333;
    font-size: 2rem;
}
.cards-container {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 1.5rem;
    max-width: 1000px;
    margin: 0 auto;
}
</style>