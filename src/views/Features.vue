<template>
   
  <div class="features-page">
    <h1 class="features-heading animate__animated animate__fadeInDown">🚀 Digital Fixed Deposit System - Features</h1>

    <div class="features-grid">
      <div v-for="feature in features" :key="feature.title" class="feature-card animate__animated animate__zoomIn">
        <h2>{{ feature.title }}</h2>
        <p>{{ feature.description }}</p>
      </div>
    </div>

     <section>
     <div class="back-button-container">
       <router-link to="/login" class="end-login-btn">← Back to Login</router-link>
    </div>
    </section>
  </div>
</template>

<script setup>
const features = [
  {
    title: '👤 User Registration & Authentication',
    description: 'Secure user registration, login, and token-based authentication to access all services.'
  },
  {
    title: '🏦 Book Fixed Deposits',
    description: 'Users can create new fixed deposits with custom amount, tenure, and interest options.'
  },
  {
    title: '📄 View FD Details',
    description: 'Get detailed information about all your FDs including status, interest, and maturity date.'
  },
  {
    title: '💸 Interest Calculation Engine',
    description: 'Automatically calculates accrued interest monthly/yearly and tracks FD status updates.'
  },
  {
    title: '⏳ Maturity & Status Management',
    description: 'System marks FDs as MATURED or ACTIVE based on their tenure and start date.'
  },
  {
    title: '🛑 Premature Withdrawal',
    description: 'Break FD early and get real-time previews of interest loss and penalties.'
  },
  {
    title: '📬 Support Ticket System',
    description: 'Raise and track support queries related to your Fixed Deposits seamlessly.'
  },
  {
    title: '🔐 Secure Backend APIs',
    description: 'Robust backend APIs secured with JWT, password hashing, and input validations.'
  },
  {
    title: '🐳 Dockerized Deployment',
    description: 'Backend and Frontend packaged with Docker & Docker Compose for easy deployment.'
  }
]
</script>

<style scoped>
@import 'https://cdnjs.cloudflare.com/ajax/libs/animate.css/4.1.1/animate.min.css';

.features-page {
  min-height: 100vh;
  background: linear-gradient(135deg, #410270, #660066);
  color: #ffffff;
  padding: 3rem 2rem;
  font-family: 'Segoe UI', 'Roboto', sans-serif;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.features-heading {
  font-size: 2.8rem;
  font-weight: bold;
  text-align: center;
  margin-bottom: 2rem;
  color: #ffccff;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  width: 100%;
  max-width: 1200px;
}

.feature-card {
  background: linear-gradient(135deg, #3a006e, #1a002e);
  border-radius: 15px;
  padding: 2rem;
  text-align: center;
  box-shadow: 0 6px 20px rgba(107, 3, 3, 0.4);
  transition: transform 0.3s ease;
  font-size: 1.1rem;
}

.feature-card:hover {
  transform: scale(1.05);
  box-shadow: 0 10px 25px rgba(238, 83, 205, 0.5);
}

.feature-card h2 {
  font-size: 1.5rem;
  margin-bottom: 1rem;
  color: #ffd6ff;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.feature-card p {
  color: #f0e5ff;
  line-height: 1.6;
}



.end-login-btn {
  background: linear-gradient(90deg, #a259ff, #ff0080);
  padding: 1rem 2rem;
  color: white;
  font-weight: 500;
  font-size: 1.4rem;
  text-decoration: none;
  font-family: 'Inter', 'Segoe UI', sans-serif;
  box-shadow: 0 8px 24px rgba(255, 0, 128, 0.3);
  transition: all 0.3s ease;
  justify-content: center;
}
.back-button-container {
  display: flex;
  justify-content: center;
  margin-top: 3rem;
  margin-bottom: 3rem;
  width: 100%;
}

.end-login-btn:hover {
  background: linear-gradient(90deg, #ff0080, #a259ff);
  transform: translateY(-2px);
}

</style>