<template>
  <div class="profile-page">
    <div class="tabs">
      <button :class="{ active: activeTab === 'profile' }" @click="activeTab = 'profile'">Profile</button>
      <button :class="{ active: activeTab === 'fds' }" @click="activeTab = 'fds'">Fixed Deposits</button>
      <button :class="{ active: activeTab === 'tickets' }" @click="activeTab = 'tickets'">Support Tickets</button>
    </div>

    <div class="tab-content">
      <!-- Profile -->
      <div v-if="activeTab === 'profile' && user" class="tab-panel">
        <h2>Welcome, {{ user.userName }}</h2>
        <div class="card">
          <p><strong>User ID:</strong> {{ user.userId }}</p>
          <p><strong>Email:</strong> {{ user.email }}</p>
          <p><strong>Role:</strong> {{ user.role }}</p>
          <p><strong>Account Created:</strong> {{ user.userCreatedAt }}</p>
          <p><strong>Active FDs:</strong> {{ fdStats.active }}</p>
          <p><strong>Matured FDs:</strong> {{ fdStats.matured }}</p>
          <p><strong>Broken FDs:</strong> {{ fdStats.broken }}</p>
        </div>
      </div>

      <!-- FDs -->
      <div v-if="activeTab === 'fds'" class="tab-panel">
        <div class="fd-header">
          <h2>Your Fixed Deposits</h2>
        </div>

        <div id="fd-export-section">
          <div v-if="user?.fixedDeposits?.length > 0" class="card-group">
            <div v-for="fd in user.fixedDeposits" :key="fd.fdId" class="card fd-card-export">
              <p><strong>FD ID:</strong> {{ fd.fdId }}</p>
              <p><strong>Amount:</strong> ₹{{ fd.amount }}</p>
              <p><strong>Interest Rate:</strong> {{ fd.interestRate }}%</p>
              <p><strong>Tenure:</strong> {{ fd.tenureMonths }} months</p>
              <p><strong>Start Date:</strong> {{ fd.startDate }}</p>
              <p><strong>Maturity Date:</strong> {{ fd.maturityDate }}</p>
              <p><strong>Status:</strong> {{ fd.status }}</p>
              <p><strong>Accrued Interest:</strong> ₹{{ fd.accruedInterest }}</p>
              <p><strong>Maturity Amount:</strong> ₹{{ fd.maturityAmount }}</p>
              <p><strong>FD Type:</strong> {{ fd.fdType }}</p>
              <p v-if="fd.breakDate"><strong>Break Date:</strong> {{ fd.breakDate }}</p>
              <p v-if="fd.breakPenalty"><strong>Break Penalty:</strong> ₹{{ fd.breakPenalty }}</p>
              <p><strong>Created:</strong> {{ fd.createdAt }}</p>
              <p><strong>Updated:</strong> {{ fd.updatedAt }}</p>
            </div>
          </div>
          <p v-else class="no-fd-text">No Fixed Deposits found.</p>
        </div>
      </div>

      <!-- Tickets -->
      <div v-if="activeTab === 'tickets'" class="tab-panel">
        <h2>Support Tickets</h2>
        <div v-if="user?.supportTickets?.length > 0" class="card-group">
          <div v-for="ticket in user.supportTickets" :key="ticket.ticketId" class="card ticket-card">
            <p><strong>Subject:</strong> {{ ticket.subject }}</p>
            <p><strong>Description:</strong> {{ ticket.description }}</p>
            <p><strong>Status:</strong> {{ ticket.ticketStatus }}</p>
            <p><strong>Response:</strong> {{ ticket.ticketResponse || 'Pending' }}</p>
            <p><strong>Created:</strong> {{ ticket.createdAt }}</p>
            <p><strong>Updated:</strong> {{ ticket.updatedAt }}</p>
            <p><strong>FD ID:</strong> {{ ticket.fdId || 'N/A' }}</p>
          </div>
        </div>
        <p v-else>No Support Tickets found.</p>
      </div>
    </div>

    <p v-if="error" class="error">{{ error }}</p>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import api from '../axios';
import jsPDF from 'jspdf';
import 'jspdf-autotable';
import html2canvas from 'html2canvas';

const user = ref(null);
const error = ref('');
const activeTab = ref('profile');
const fdStats = ref({ active: 0, matured: 0, broken: 0 });

const exportToPDF = () => {
  const doc = new jsPDF();
  doc.setFont('times', 'normal');
  doc.setFontSize(20);
  doc.text('Fixed Deposit Details', 14, 22);
  const headers = [['FD ID', 'Amount', 'Rate', 'Tenure', 'Start', 'Maturity', 'Status']];
  const rows = user.value.fixedDeposits.map(fd => [
    fd.fdId,
    `₹${fd.amount}`,
    `${fd.interestRate}%`,
    `${fd.tenureMonths}m`,
    fd.startDate,
    fd.maturityDate,
    fd.status
  ]);
  doc.autoTable({ head: headers, body: rows, startY: 30 });
  doc.save('FD_Details.pdf');
};

onMounted(async () => {
  try {
    const res = await api.get('/auth/me');
    if (res.data?.user) {
      user.value = res.data.user;
      const stats = { active: 0, matured: 0, broken: 0 };
      for (const fd of user.value.fixedDeposits || []) {
        if (fd.status === 'ACTIVE') stats.active++;
        else if (fd.status === 'MATURED') stats.matured++;
        else if (fd.status === 'BROKEN') stats.broken++;
      }
      fdStats.value = stats;
    } else {
      error.value = res.data?.message || 'Failed to load profile';
    }
  } catch (e) {
    if (e.response?.status === 401) {
      localStorage.removeItem('token');
      error.value = 'Session expired. Redirecting...';
      setTimeout(() => {
        window.location.href = '/login';
      }, 1800);
    } else {
      error.value = e.response?.data?.message || 'Failed to load profile';
    }
  }
});
</script>

<style scoped>
.profile-page {
  max-width: 80%;
  margin: 50px auto;
  padding: 4rem;
  background: #eba728;
  border-radius: 16px;
  font-family: 'Garamond', 'Georgia', 'Times New Roman', serif;
  color: #2e2e2e;
  box-shadow: 0 8px 28px rgba(75, 0, 130, 0.2);
  font-size: 1.3rem;
}

.tabs {
  display: flex;
  justify-content: center;
  gap: 2rem;
  margin-bottom: 3rem;
}

.tabs button {
  background: #e0d3ff;
  border: none;
  padding: 1.2rem 2.4rem;
  border-radius: 14px;
  font-size: 1.2rem;
  font-weight: 700;
  color: #4b0082;
  cursor: pointer;
  transition: all 0.3s ease;
  font-family: 'Papyrus', 'Copperplate', 'Segoe UI', sans-serif;
}

.tabs button.active,
.tabs button:hover {
  background: #4b0082;
  color: white;
}

h2 {
  text-align: center;
  color: #4b0082;
  font-size: 3rem;
  font-weight: 800;
  margin-bottom: 2rem;
  font-family: 'Georgia', 'Times New Roman', serif;
}

.tab-content {
  animation: fade-slide 0.6s ease-out;
}

.card-group {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 2rem;
}

.card {
  background: white;
  border-left: 6px solid #4b0082;
  padding: 2rem;
  border-radius: 16px;
  box-shadow: 0 6px 16px rgba(75, 0, 130, 0.1);
  font-size: 1.7rem;
  font-family: 'Garamond', serif;
  line-height: 1.8;
}

.card:hover {
  transform: translateY(-5px);
}

.error {
  background: #ffe3ea;
  color: #b00020;
  padding: 1.2rem;
  border-radius: 14px;
  margin-top: 2rem;
  text-align: center;
  font-size: 1.2rem;
}

.fd-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
}

.export-btn {
  background: #4b0082;
  color: white;
  border: none;
  padding: 1rem 1.5rem;
  border-radius: 10px;
  font-size: 1.1rem;
  cursor: pointer;
  font-family: 'Copperplate', 'Papyrus', sans-serif;
}

@keyframes fade-slide {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.fd-export {
  padding: 2.5rem;
  font-family: 'Times New Roman', 'Garamond', serif;
  color: #222;
  background: #ffffff;
}

.fd-heading {
  font-size: 3rem;
  color: #4b0082;
  font-weight: bold;
  text-align: center;
  margin-bottom: 2.5rem;
  font-family: 'Georgia', 'Times New Roman', serif;
}

.fd-card-export {
  font-size: 1.4rem;
  margin-bottom: 2rem;
  padding: 2rem;
  border: 2px solid #4b0082;
  border-radius: 14px;
  background: #f9f5ff;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.1);
  font-family: 'Garamond', 'Georgia', serif;
}
</style>
