<template>
  <div class="fd-break-container">
    <h2>Break Fixed Deposit</h2>
    <form @submit.prevent="previewBreak">
      <input v-model="fdId" type="number" placeholder="Enter FD ID" required />
      <button type="submit">Preview Break</button>
    </form>
    <div v-if="preview" class="preview">
      <h3>Break Preview</h3>
      <p><strong>Principal:</strong> {{ preview.principal }}</p>
      <p><strong>Interest If Not Broken:</strong> {{ preview.interestIfNotBroken }}</p>
      <p><strong>Interest Now:</strong> {{ preview.interestNow }}</p>
      <p><strong>Penalty Amount:</strong> {{ preview.penaltyAmount }}</p>
      <p><strong>Payout Amount:</strong> {{ preview.payoutAmount }}</p>
      <p><strong>Message:</strong> {{ preview.message }}</p>
      <button @click="breakFD">Confirm Break</button>
    </div>
    <p v-if="error" class="error">{{ error }}</p>
    <p v-if="success" class="success">{{ success }}</p>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import api from '../../axios';

const fdId = ref('');
const preview = ref(null);
const error = ref('');
const success = ref('');

const previewBreak = async () => {
  error.value = '';
  success.value = '';
  preview.value = null;
  try {
    const token = localStorage.getItem('token');
    const res = await api.get(`/premature/${fdId.value}/preview`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    preview.value = res.data;
  } catch (e) {
    error.value = e.response?.data?.message || 'Failed to fetch break preview';
  }
};

const breakFD = async () => {
  error.value = '';
  success.value = '';
  try {
    const token = localStorage.getItem('token');
    await api.post(`/premature/${fdId.value}/break`, {}, {
      headers: { Authorization: `Bearer ${token}` }
    });
    success.value = 'FD broken successfully!';
    preview.value = null;
    fdId.value = '';
  } catch (e) {
    error.value = e.response?.data?.message || 'Failed to break FD';
  }
};
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap');

.fd-break-container {
  max-width: 420px;
  margin: 90px auto;
  padding: 2.5rem 2rem 2.2rem 2rem;
  background: rgba(34, 17, 51, 0.92);
  border-radius: 22px;
  box-shadow: 0 8px 32px 0 rgba(255,0,128,0.18), 0 2px 12px 0 #ff008055;
  color: #fff;
  font-family: 'Inter', 'Segoe UI', Arial, sans-serif;
  position: relative;
  animation: fadein-pop 1.1s cubic-bezier(.4,0,.2,1);
  backdrop-filter: blur(8px) saturate(1.2);
}
.fd-break-container h2 {
  font-size: 2.1rem;
  font-weight: 800;
  color: #ff0080;
  margin-bottom: 1.7rem;
  text-align: center;
  letter-spacing: 1.2px;
  text-shadow: 0 2px 16px #ff008055;
  animation: slidein-down 1.1s cubic-bezier(.4,0,.2,1);
}
form {
  display: flex;
  flex-direction: column;
  gap: 1.1rem;
  margin-bottom: 1.2rem;
  animation: fadein 1.2s cubic-bezier(.4,0,.2,1);
}
input[type="number"] {
  display: block;
  width: 100%;
  margin: 0.2rem 0 0.7rem 0;
  padding: 1rem 1.2rem;
  border: 1.5px solid #ff008077;
  border-radius: 12px;
  background: rgba(255,255,255,0.08);
  color: #fff;
  font-size: 1.13rem;
  font-family: 'Inter', 'Segoe UI', Arial, sans-serif;
  transition: border-color 0.3s, background 0.3s, box-shadow 0.3s;
  box-shadow: 0 1px 6px #ff008022;
  outline: none;
}
input[type="number"]:focus {
  border-color: #ff0080;
  background: rgba(255,255,255,0.16);
  box-shadow: 0 2px 12px #ff008044;
}
button {
  width: 100%;
  padding: 1rem;
  background: linear-gradient(90deg, #ff0080 0%, #a259ff 100%);
  color: #fff;
  border: none;
  border-radius: 12px;
  font-weight: 700;
  font-size: 1.18rem;
  font-family: 'Inter', 'Segoe UI', Arial, sans-serif;
  cursor: pointer;
  box-shadow: 0 2px 12px #ff008033;
  letter-spacing: 0.7px;
  margin-top: 0.2rem;
  transition: background 0.2s, box-shadow 0.2s, transform 0.18s;
  animation: fadein 1.2s cubic-bezier(.4,0,.2,1);
}
button:hover {
  background: linear-gradient(90deg, #a259ff 0%, #ff0080 100%);
  box-shadow: 0 4px 20px #ff008044;
  transform: translateY(-2px) scale(1.03);
}
.preview {
  background: rgba(255,255,255,0.09);
  padding: 1.2rem 1rem 1.3rem 1rem;
  border-radius: 14px;
  margin-top: 1.2rem;
  box-shadow: 0 2px 16px #ff008022;
  animation: fadein-pop 1.1s cubic-bezier(.4,0,.2,1);
  border: 1.5px solid #ff008033;
}
.preview h3 {
  color: #a259ff;
  font-size: 1.25rem;
  font-weight: 700;
  margin-bottom: 0.7rem;
  letter-spacing: 0.5px;
  text-shadow: 0 2px 8px #a259ff33;
}
.preview p {
  margin: 0.3rem 0;
  font-size: 1.08rem;
  letter-spacing: 0.1px;
  animation: fadein 1.2s cubic-bezier(.4,0,.2,1);
}
.preview button {
  margin-top: 1.2rem;
  background: linear-gradient(90deg, #ff3333 0%, #ff00cc 100%);
  font-size: 1.13rem;
  font-weight: 700;
  border-radius: 10px;
  box-shadow: 0 2px 12px #ff008033;
  transition: background 0.2s, box-shadow 0.2s, transform 0.18s;
  animation: fadein 1.2s cubic-bezier(.4,0,.2,1);
}
.preview button:hover {
  background: linear-gradient(90deg, #ff00cc 0%, #ff3333 100%);
  box-shadow: 0 4px 20px #ff008044;
  transform: translateY(-2px) scale(1.03);
}
.error {
  color: #fff;
  background: linear-gradient(90deg, #ff0080 0%, #e53935 100%);
  padding: 0.9rem;
  border-radius: 12px;
  margin-top: 1.2rem;
  font-size: 1.05rem;
  text-align: center;
  font-family: 'Inter', 'Segoe UI', Arial, sans-serif;
  box-shadow: 0 1px 10px #a259ff33;
  z-index: 1;
  position: relative;
  animation: fadein 1.2s cubic-bezier(.4,0,.2,1);
}
.success {
  color: #fff;
  background: #00c853;
  padding: 0.9rem;
  border-radius: 12px;
  margin-top: 1.2rem;
  font-size: 1.05rem;
  text-align: center;
  font-family: 'Inter', 'Segoe UI', Arial, sans-serif;
  box-shadow: 0 1px 10px #00c85333;
  z-index: 1;
  position: relative;
  animation: fadein 1.2s cubic-bezier(.4,0,.2,1);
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