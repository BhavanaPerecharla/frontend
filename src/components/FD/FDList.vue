<!-- filepath: src/components/FD/FDList.vue -->
<template>
  <div class="fd-list-container">
    <h2>Your Fixed Deposits</h2>
    <button @click="goToCreate" class="create-btn">+ New Fixed Deposit</button>
    <div v-if="error" class="error">{{ error }}</div>
    <div v-if="fds.length === 0 && !error" class="empty">No fixed deposits found.</div>
    <table v-if="fds.length > 0">
      <thead>
        <tr>
          <th>ID</th>
          <th>Principal</th>
          <th>Interest Rate</th>
          <th>Tenure (months)</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="fd in fds" :key="fd.fdId">
          <td>{{ fd.fdId }}</td>
          <td>{{ fd.principal }}</td>
          <td>{{ fd.interestRate }}%</td>
          <td>{{ fd.tenureMonths }}</td>
          <td>{{ fd.status }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import api from '../../axios';
import { useRouter } from 'vue-router';

const fds = ref([]);
const error = ref('');
const router = useRouter();

const fetchFDs = async () => {
  error.value = '';
  try {
    const token = localStorage.getItem('token');
    const res = await api.get('/fd', {
      headers: { Authorization: `Bearer ${token}` }
    });
    fds.value = res.data;
  } catch (e) {
    error.value = e.response?.data?.message || 'Failed to fetch fixed deposits';
  }
};

const goToCreate = () => {
  router.push('/fds/create');
};

onMounted(fetchFDs);
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap');

.fd-list-container {
  max-width: 900px;
  margin: 60px auto;
  padding: 2.5rem 2rem;
  background: rgba(245, 247, 250, 0.92);
  border-radius: 22px;
  box-shadow: 0 8px 32px 0 rgba(44,62,80,0.12), 0 2px 12px 0 #3b599855;
  color: #222;
  font-family: 'Inter', 'Segoe UI', Arial, sans-serif;
  position: relative;
  animation: fadein-pop 1.1s cubic-bezier(.4,0,.2,1);
  backdrop-filter: blur(8px) saturate(1.2);
}
.fd-list-container h2 {
  font-size: 2.1rem;
  font-weight: 800;
  color: #2d3a4a;
  margin-bottom: 1.7rem;
  text-align: center;
  letter-spacing: 1.2px;
  text-shadow: 0 2px 16px #3b599855;
  animation: slidein-down 1.1s cubic-bezier(.4,0,.2,1);
}
.create-btn {
  background: #3b5998;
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
  background: #2d4373;
}
table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 1.2rem;
  background: rgba(255,255,255,0.95);
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 12px #3b599822;
  animation: fadein 1.2s cubic-bezier(.4,0,.2,1);
}
th, td {
  padding: 1rem 0.7rem;
  text-align: left;
  border-bottom: 1px solid #e3e8ee;
  font-size: 1.08rem;
}
th {
  background: #e3e8ee;
  color: #2d3a4a;
  font-weight: 700;
}
tr:hover {
  background: #f0f4fa;
  transition: background 0.2s;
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
@keyframes fadein {
  from { opacity: 0; transform: translateY(30px) scale(0.98); }
  to { opacity: 1; transform: none; }
}
@keyframes fadein-pop {
  from { opacity: 0; transform: scale(0.96); }
  to { opacity: 1; transform: none; }
}
@keyframes slidein-down {
  from { opacity: 0; transform: translateY(-60px) scale(0.98); }
  to { opacity: 1; transform: none; }
}
</style>