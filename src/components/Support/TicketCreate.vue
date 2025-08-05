
<template>
  <div class="ticket-create-container">
    <h2>Create Support Ticket</h2>
    <form @submit.prevent="createTicket">
      <input v-model="subject" type="text" placeholder="Subject" required />
      <textarea v-model="description" placeholder="Description" required rows="5"></textarea>
      <button type="submit">Submit Ticket</button>
      <p v-if="error" class="error">{{ error }}</p>
      <p v-if="success" class="success">{{ success }}</p>
    </form>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import api from '../../axios';
import { useRouter } from 'vue-router';

const subject = ref('');
const description = ref('');
const error = ref('');
const success = ref('');
const router = useRouter();

const createTicket = async () => {
  error.value = '';
  success.value = '';
  try {
    const token = localStorage.getItem('token');
    await api.post('/support', {
      subject: subject.value,
      description: description.value,
    }, {
      headers: { Authorization: `Bearer ${token}` }
    });
    success.value = 'Ticket created successfully!';
    subject.value = '';
    description.value = '';
    setTimeout(() => router.push('/tickets'), 1200);
  } catch (e) {
    error.value = e.response?.data?.message || 'Failed to create ticket';
  }
};
</script>

<style scoped>
.ticket-create-container {
  max-width: 400px;
  margin: 80px auto;
  padding: 2rem;
  background: linear-gradient(135deg, #7928ca 0%, #ff00cc 100%);
  border-radius: 16px;
  box-shadow: 0 0 24px #7928ca88;
  color: #fff;
}
input, textarea {
  display: block;
  width: 100%;
  margin: 1rem 0;
  padding: 0.7rem;
  border: none;
  border-radius: 8px;
  background: #fff2;
  color: #fff;
  font-size: 1rem;
}
button {
  width: 100%;
  padding: 0.7rem;
  background: #7928ca;
  color: #fff;
  border: none;
  border-radius: 8px;
  font-weight: bold;
  font-size: 1.1rem;
  cursor: pointer;
  transition: background 0.2s;
}
button:hover {
  background: #ff00cc;
}
.error {
  color: #fff;
  background: #ff3333;
  padding: 0.5rem;
  border-radius: 8px;
  margin-top: 1rem;
  text-align: center;
}
.success {
  color: #fff;
  background: #00c853;
  padding: 0.5rem;
  border-radius: 8px;
  margin-top: 1rem;
  text-align: center;
}
</style>
