<!-- filepath: src/components/FD/FDCreate.vue -->
<template>
  <div class="fd-create-container">
    <h2>Open New Fixed Deposit</h2>
    <form @submit.prevent="createFD">
      <input v-model="principal" type="number" min="1000" placeholder="Principal Amount (min 1000)" required />
      <input v-model="tenureMonths" type="number" min="3" placeholder="Tenure (months)" required />
      <select v-model="fdType" required>
        <option disabled value="">Select FD Type</option>
        <option value="REINVESTMENT">Reinvestment</option>
        <option value="QUARTERLY_PAYOUT">Quarterly Payout</option>
        <option value="MONTHLY_PAYOUT">Monthly Payout</option>
      </select>
      <button type="submit">Create FD</button>
      <p v-if="error" class="error">{{ error }}</p>
      <p v-if="success" class="success">{{ success }}</p>
    </form>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import api from '../../axios';
import { useRouter } from 'vue-router';

const principal = ref('');
const tenureMonths = ref('');
const fdType = ref('');
const error = ref('');
const success = ref('');
const router = useRouter();

const createFD = async () => {
  error.value = '';
  success.value = '';
  try {
    const token = localStorage.getItem('token');
    await api.post('/fd', {
      principal: Number(principal.value),
      tenureMonths: Number(tenureMonths.value),
      fdType: fdType.value,
    }, {
      headers: { Authorization: `Bearer ${token}` }
    });
    success.value = "Fixed Deposit created!";
    setTimeout(() => router.push('/fds'), 1200);
  } catch (e) {
    error.value = e.response?.data?.message || 'Failed to create FD';
  }
};
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap');

.fd-create-container {
  max-width: 520px;
  margin: 90px auto;
  padding: 2.5rem 2rem 2.2rem 2rem;
  background: rgba(245, 247, 250, 0.92);
  border-radius: 22px;
  box-shadow: 0 8px 32px 0 rgba(44,62,80,0.12), 0 2px 12px 0 #3b599855;
  color: #222;
  font-family: 'Inter', 'Segoe UI', Arial, sans-serif;
  position: relative;
  animation: fadein-pop 1.1s cubic-bezier(.4,0,.2,1);
  backdrop-filter: blur(8px) saturate(1.2);
}
.fd-create-container h2 {
  font-size: 2.1rem;
  font-weight: 800;
  color: #2d3a4a;
  margin-bottom: 1.7rem;
  text-align: center;
  letter-spacing: 1.2px;
  text-shadow: 0 2px 16px #3b599855;
  animation: slidein-down 1.1s cubic-bezier(.4,0,.2,1);
}
form {
  display: flex;
  flex-direction: column;
  gap: 1.1rem;
  margin-bottom: 1.2rem;
  animation: fadein 1.2s cubic-bezier(.4,0,.2,1);
}
input, select {
  display: block;
  width: 100%;
  margin: 0.2rem 0 0.7rem 0;
  padding: 1rem 1.2rem;
  border: 1.5px solid #3b599877;
  border-radius: 12px;
  background: rgba(255,255,255,0.08);
  color: #222;
  font-size: 1.13rem;
  font-family: 'Inter', 'Segoe UI', Arial, sans-serif;
  transition: border-color 0.3s, background 0.3s, box-shadow 0.3s;
  box-shadow: 0 1px 6px #3b599822;
  outline: none;
}
input:focus, select:focus {
  border-color: #3b5998;
  background: rgba(255,255,255,0.16);
  box-shadow: 0 2px 12px #3b599844;
}
button {
  width: 100%;
  padding: 1rem;
  background: linear-gradient(90deg, #3b5998 0%, #2d3a4a 100%);
  color: #fff;
  border: none;
  border-radius: 12px;
  font-weight: 700;
  font-size: 1.18rem;
  font-family: 'Inter', 'Segoe UI', Arial, sans-serif;
  cursor: pointer;
  box-shadow: 0 2px 12px #3b599833;
  letter-spacing: 0.7px;
  margin-top: 0.2rem;
  transition: background 0.2s, box-shadow 0.2s, transform 0.18s;
  animation: fadein 1.2s cubic-bezier(.4,0,.2,1);
}
button:hover {
  background: linear-gradient(90deg, #2d3a4a 0%, #3b5998 100%);
  box-shadow: 0 4px 20px #3b599844;
  transform: translateY(-2px) scale(1.03);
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