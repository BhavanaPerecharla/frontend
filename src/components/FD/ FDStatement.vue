<template>
  <div class="fd-statement-container">
    <h2>Fixed Deposit Statement</h2>
    <form @submit.prevent="fetchStatement">
      <input v-model="fdId" type="number" placeholder="Enter FD ID" required />
      <select v-model="format">
        <option value="text">Text</option>
        <option value="pdf">PDF</option>
      </select>
      <button type="submit">Get Statement</button>
    </form>
    <div v-if="error" class="error">{{ error }}</div>
    <div v-if="statement && format === 'text'" class="statement-text">
      <pre>{{ statement }}</pre>
    </div>
    <a v-if="pdfUrl" :href="pdfUrl" download="fd-statement.pdf" class="download-link">Download PDF</a>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import api from '../../axios';

const fdId = ref('');
const format = ref('text');
const statement = ref('');
const pdfUrl = ref('');
const error = ref('');

const fetchStatement = async () => {
  error.value = '';
  statement.value = '';
  pdfUrl.value = '';
  try {
    const token = localStorage.getItem('token');
    if (format.value === 'text') {
      const res = await api.get(`/fd/${fdId.value}/statement?format=text`, {
        headers: { Authorization: `Bearer ${token}` },
        responseType: 'text',
      });
      statement.value = res.data;
    } else if (format.value === 'pdf') {
      const res = await api.get(`/fd/${fdId.value}/statement?format=pdf`, {
        headers: { Authorization: `Bearer ${token}` },
        responseType: 'blob',
      });
      const blob = new Blob([res.data], { type: 'application/pdf' });
      pdfUrl.value = URL.createObjectURL(blob);
    }
  } catch (e) {
    error.value = e.response?.data?.message || 'Failed to fetch statement';
  }
};
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap');

.fd-statement-container {
  max-width: 520px;
  margin: 90px auto;
  padding: 2.5rem 2rem 2.2rem 2rem;
  background: rgba(34, 17, 51, 0.92);
  border-radius: 22px;
  box-shadow: 0 8px 32px 0 rgba(255,0,204,0.18), 0 2px 12px 0 #ff00cc55;
  color: #fff;
  font-family: 'Inter', 'Segoe UI', Arial, sans-serif;
  position: relative;
  animation: fadein-pop 1.1s cubic-bezier(.4,0,.2,1);
  backdrop-filter: blur(8px) saturate(1.2);
}
.fd-statement-container h2 {
  font-size: 2.1rem;
  font-weight: 800;
  color: #ff00cc;
  margin-bottom: 1.7rem;
  text-align: center;
  letter-spacing: 1.2px;
  text-shadow: 0 2px 16px #ff00cc55;
  animation: slidein-down 1.1s cubic-bezier(.4,0,.2,1);
}
form {
  display: flex;
  flex-direction: column;
  gap: 1.1rem;
  margin-bottom: 1.2rem;
  animation: fadein 1.2s cubic-bezier(.4,0,.2,1);
}
input[type="number"], select {
  display: block;
  width: 100%;
  margin: 0.2rem 0 0.7rem 0;
  padding: 1rem 1.2rem;
  border: 1.5px solid #ff00cc77;
  border-radius: 12px;
  background: rgba(255,255,255,0.08);
  color: #fff;
  font-size: 1.13rem;
  font-family: 'Inter', 'Segoe UI', Arial, sans-serif;
  transition: border-color 0.3s, background 0.3s, box-shadow 0.3s;
  box-shadow: 0 1px 6px #ff00cc22;
  outline: none;
}
input[type="number"]:focus, select:focus {
  border-color: #ff00cc;
  background: rgba(255,255,255,0.16);
  box-shadow: 0 2px 12px #ff00cc44;
}
button {
  width: 100%;
  padding: 1rem;
  background: linear-gradient(90deg, #333399 0%, #ff00cc 100%);
  color: #fff;
  border: none;
  border-radius: 12px;
  font-weight: 700;
  font-size: 1.18rem;
  font-family: 'Inter', 'Segoe UI', Arial, sans-serif;
  cursor: pointer;
  box-shadow: 0 2px 12px #ff00cc33;
  letter-spacing: 0.7px;
  margin-top: 0.2rem;
  transition: background 0.2s, box-shadow 0.2s, transform 0.18s;
  animation: fadein 1.2s cubic-bezier(.4,0,.2,1);
}
button:hover {
  background: linear-gradient(90deg, #ff00cc 0%, #333399 100%);
  box-shadow: 0 4px 20px #ff00cc44;
  transform: translateY(-2px) scale(1.03);
}
.statement-text {
  background: rgba(255,255,255,0.09);
  padding: 1.2rem 1rem 1.3rem 1rem;
  border-radius: 14px;
  margin-top: 1.2rem;
  box-shadow: 0 2px 16px #ff00cc22;
  animation: fadein-pop 1.1s cubic-bezier(.4,0,.2,1);
  border: 1.5px solid #ff00cc33;
  color: #fff;
}
.statement-text pre {
  font-size: 1.08rem;
  font-family: 'Fira Mono', 'Consolas', 'Menlo', monospace;
  background: transparent;
  color: #fff;
  margin: 0;
  padding: 0;
  letter-spacing: 0.1px;
  animation: fadein 1.2s cubic-bezier(.4,0,.2,1);
}
.download-link {
  display: block;
  margin-top: 1.2rem;
  color: #fff;
  background: linear-gradient(90deg, #ff00cc 0%, #333399 100%);
  padding: 1rem;
  border-radius: 12px;
  text-align: center;
  text-decoration: none;
  font-weight: 700;
  font-size: 1.13rem;
  box-shadow: 0 2px 12px #ff00cc33;
  transition: background 0.2s, box-shadow 0.2s, transform 0.18s;
  animation: fadein 1.2s cubic-bezier(.4,0,.2,1);
}
.download-link:hover {
  background: linear-gradient(90deg, #333399 0%, #ff00cc 100%);
  box-shadow: 0 4px 20px #ff00cc44;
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
