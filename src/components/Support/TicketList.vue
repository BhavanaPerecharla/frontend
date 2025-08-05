
<template>
  <div class="ticket-list-container">
    <h2>Your Support Tickets</h2>
    <button @click="goToCreate" class="create-btn">+ New Ticket</button>
    <div v-if="error" class="error">{{ error }}</div>
    <div v-if="tickets.length === 0 && !error" class="empty">No support tickets found.</div>
    <table v-if="tickets.length > 0">
      <thead>
        <tr>
          <th>ID</th>
          <th>Subject</th>
          <th>Description</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="ticket in tickets" :key="ticket.id">
          <td>{{ ticket.id }}</td>
          <td>{{ ticket.subject }}</td>
          <td>{{ ticket.description }}</td>
          <td>{{ ticket.status }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import api from '../../axios';
import { useRouter } from 'vue-router';

const tickets = ref([]);
const error = ref('');
const router = useRouter();

const fetchTickets = async () => {
  error.value = '';
  try {
    const token = localStorage.getItem('token');
    // You may need to get userId from token or backend; here we assume /support returns user's tickets
    const res = await api.get('/support', {
      headers: { Authorization: `Bearer ${token}` }
    });
    tickets.value = res.data;
  } catch (e) {
    error.value = e.response?.data?.message || 'Failed to fetch tickets';
  }
};

const goToCreate = () => {
  router.push('/tickets/create');
};

onMounted(fetchTickets);
</script>

<style scoped>
.ticket-list-container {
  max-width: 900px;
  margin: 40px auto;
  padding: 2rem;
  background: linear-gradient(135deg, #7928ca 0%, #ff8c00 100%);
  border-radius: 16px;
  box-shadow: 0 0 24px #7928ca88;
  color: #fff;
}
.create-btn {
  background: #ff3333;
  color: #fff;
  border: none;
  border-radius: 8px;
  padding: 0.7rem 1.2rem;
  font-weight: bold;
  font-size: 1rem;
  margin-bottom: 1rem;
  cursor: pointer;
  transition: background 0.2s;
}
.create-btn:hover {
  background: #7928ca;
}
table {
  width: 100%;
  border-collapse: collapse;
  background: #fff1;
  margin-top: 1rem;
}
th, td {
  padding: 0.8rem;
  border-bottom: 1px solid #fff4;
  text-align: left;
}
th {
  background: #7928ca;
  color: #fff;
}
tr:nth-child(even) {
  background: #fff2;
}
.error {
  color: #fff;
  background: #ff3333;
  padding: 0.5rem;
  border-radius: 8px;
  margin: 1rem 0;
  text-align: center;
}
.empty {
  color: #fff;
  background: #333399;
  padding: 0.5rem;
  border-radius: 8px;
  margin: 1rem 0;
  text-align: center;
}
</style>
