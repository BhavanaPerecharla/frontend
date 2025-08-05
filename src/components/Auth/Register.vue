<!-- filepath: src/components/Auth/Register.vue -->
<template>
  <div class="auth-bg">
    <div class="auth-wrapper">
      <div class="auth-left">
        <div class="slide-headline animate-fadein">
          {{ slides[currentImage].headline }}
        </div>
        <div class="auth-image-slider-full"
          @touchstart="onTouchStart"
          @touchmove="onTouchMove"
          @touchend="onTouchEnd"
        >
          <transition name="slide-fade" mode="out-in">
            <img
              :src="slides[currentImage].image"
              :key="slides[currentImage].image"
              class="auth-img-full"
              :alt="`Register Visual ${currentImage+1}`"
            />
          </transition>
        </div>
        
      </div>
      <div class="auth-right animate-slidein">
        <h1 class="main-heading animate-fadein">Digital Fixed Deposit System</h1>
        <h2 class="animate-slidein">Register</h2>
<form @submit.prevent="register" class="animate-fadein">

  <input v-model="userName" type="text" placeholder="Username" required class="animate-input" maxlength="30" />

  <input v-model="email" type="email" placeholder="Email" required class="animate-input" maxlength="254" />
  <div class="password-input-wrapper">
    <input
      v-model="password"
      :type="showPassword ? 'text' : 'password'"
      placeholder="Password"
      required
      class="animate-input password-input"
      minlength="8"
      style="padding-right: 3.2rem; width: 100%;"

      @focus="showPasswordRules = true"
      @blur="showPasswordRules = false"
    />
    <button type="button" class="eye-btn" @click="togglePasswordVisibility" :aria-label="showPassword ? 'Hide password' : 'Show password'">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z"/>
        <circle cx="12" cy="12" r="3"/>
        <line v-if="!showPassword" x1="4" y1="4" x2="20" y2="20" />
      </svg>
    </button>
  </div>
  <div v-if="showPasswordRules" class="password-rules animate-fadein">
    <div :class="{'rule-met': passwordLength}">
      <span v-if="passwordLength">✔</span><span v-else>✖</span> At least 8 characters
    </div>
    <div :class="{'rule-met': passwordUpper}">
      <span v-if="passwordUpper">✔</span><span v-else>✖</span> Uppercase letter
    </div>
    <div :class="{'rule-met': passwordLower}">
      <span v-if="passwordLower">✔</span><span v-else>✖</span> Lowercase letter
    </div>
    <div :class="{'rule-met': passwordNumber}">
      <span v-if="passwordNumber">✔</span><span v-else>✖</span> Number
    </div>
    <div :class="{'rule-met': passwordSpecial}">
      <span v-if="passwordSpecial">✔</span><span v-else>✖</span> Special character
    </div>
  </div>
  <div class="password-input-wrapper">
    <input
      v-model="confirmPassword"
      :type="showConfirmPassword ? 'text' : 'password'"
      placeholder="Confirm Password"
      required
      class="animate-input password-input"
      minlength="8"
      style="padding-right: 3.2rem; width: 100%;"
    />
    <button type="button" class="eye-btn" @click="toggleConfirmPasswordVisibility" :aria-label="showConfirmPassword ? 'Hide password' : 'Show password'">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z"/>
        <circle cx="12" cy="12" r="3"/>
        <line v-if="!showConfirmPassword" x1="4" y1="4" x2="20" y2="20" />
      </svg>
    </button>
  </div>
  <button type="submit" class="animate-btn">Register</button>
  <p v-if="error" class="error animate-fadein">{{ error }}</p>
  <p v-if="success" class="success animate-fadein">{{ success }}</p>
</form>
        <div class="auth-footer animate-fadein">
          <span>Already have an account?</span>
          <router-link to="/login" class="register-link">Login</router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import api from '../../axios';
import { useRouter } from 'vue-router';

const userName = ref('');
const email = ref('');
const password = ref('');
const confirmPassword = ref('');

const error = ref('');
const success = ref('');
const router = useRouter();

// Password visibility for both fields
const showPassword = ref(false);
const showConfirmPassword = ref(false);
const showPasswordRules = ref(false);
const togglePasswordVisibility = () => {
  showPassword.value = !showPassword.value;
};
const toggleConfirmPasswordVisibility = () => {
  showConfirmPassword.value = !showConfirmPassword.value;
};

// Password rules for live feedback
import { computed } from 'vue';
const passwordLength = computed(() => password.value.length >= 8);
const passwordUpper = computed(() => /[A-Z]/.test(password.value));
const passwordLower = computed(() => /[a-z]/.test(password.value));
const passwordNumber = computed(() => /[0-9]/.test(password.value));
const passwordSpecial = computed(() => /[@$!%*?&]/.test(password.value));


// Slides: each with image and headline
const slides = [
  {
    image: '/login1.png',
    headline: '💡 Secure your future with Fixed Deposits',
  },
  {
    image: '/login2.png',
    headline: '📈 Grow your wealth with guaranteed returns',
  },
  {
    image: '/login3.png',
    headline: '🔒 Safe, reliable, and easy to manage',
  },
  {
    image: '/login4.png',
    headline: '🚀 Start investing today for a better tomorrow',
  },
];
const currentImage = ref(0);
let sliderInterval = null;

// Touch swipe logic
let touchStartX = 0;
let touchEndX = 0;
const onTouchStart = (e) => {
  touchStartX = e.touches[0].clientX;
};
const onTouchMove = (e) => {
  touchEndX = e.touches[0].clientX;
};
const onTouchEnd = () => {
  const diff = touchEndX - touchStartX;
  if (Math.abs(diff) > 40) {
    if (diff < 0) nextSlide();
    else prevSlide();
  }
};
const nextSlide = () => {
  currentImage.value = (currentImage.value + 1) % slides.length;
};
const prevSlide = () => {
  currentImage.value = (currentImage.value - 1 + slides.length) % slides.length;
};
const goToSlide = (idx) => {
  currentImage.value = idx;
};

onMounted(() => {
  sliderInterval = setInterval(() => {
    nextSlide();
  }, 5000);
});

const register = async () => {
  error.value = '';
  success.value = '';
  // Only check for empty fields
  if (!userName.value.trim() || !email.value.trim() || !password.value || !confirmPassword.value) {
    error.value = 'All fields are required';
    return;
  }
  try {
    await api.post('/auth/register', {
      userName: userName.value,
      email: email.value,
      password: password.value,
      confirmPassword: confirmPassword.value,
    });
    success.value = "Registration successful! Redirecting to login...";
    setTimeout(() => router.push('/login'), 1500);
  } catch (e) {
    error.value = e.response?.data?.message || 'Registration failed';
  }
};
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap');

.auth-bg {
  min-height: 100vh;
  min-width: 100vw;
  display: flex;
  align-items: center;
  justify-content: center;
  background: radial-gradient(ellipse at 60% 40%, #a259ff 0%, #6a11cb 60%, #1a0036 100%);
}

.auth-wrapper {
  display: flex;
  flex-direction: row;
  background: rgba(34, 17, 51, 0.98);
  border-radius: 28px;
  box-shadow: 0 8px 32px 0 rgba(106,17,203,0.18), 0 2px 12px 0 #a259ff55;
  max-width: 1150px;
  width: 150%;
  min-height: 540px;
  overflow: hidden;
}

.auth-left {
  position: relative;
  flex: 1;
  background: linear-gradient(135deg, #1a0036 0%, #6a11cb 100%);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 2.5rem 1.5rem 2rem 1.5rem;
  min-width: 400px;
  border-right: 1.5px solid #a259ff33;
}



.auth-catchlines {
  color: #ffffff;
  font-size: 2.9rem;
  font-family: 'Poppins', 'Raleway', 'Segoe UI', sans-serif;
  font-weight: 700;
  letter-spacing: 1px;
  text-align: left;
  margin-bottom: 2rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  align-items: flex-start;
  line-height: 3;
  background: linear-gradient(90deg, #ffffff, #a259ff, #ff75b5);
  background-clip: text;
  -webkit-background-clip: text;
  color: transparent;
  -webkit-text-fill-color: transparent;
  animation: shimmerText 3s ease-in-out infinite;
}

.catchline {
  font-size: 4 rem;
  font-weight: 700;
  letter-spacing: 0.9px;
  opacity: 0.95;
  animation: fadeInSlide 1.5s ease-out;
  transition: all 0.4s ease;
  color: #e4fb17;
  text-shadow: 0 2px 8px rgba(239, 64, 146, 0.2);
}

/* Gradient shimmer animation */
@keyframes shimmerText {
  0% {
    background-position: 0% center;
  }
  50% {
    background-position: 100% center;
  }
  100% {
    background-position: 0% center;
  }
}

/* Smooth slide + fade-in */
@keyframes fadeInSlide {
  from {
    opacity: 0;
    transform: translateY(25px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}


.auth-image-slider-full {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  margin-top: 1.9rem;
  margin-bottom: 1.2rem;
  position: relative;
  width: 100%;
  height: 750px;
  overflow: hidden;
}

.auth-img-full {
  width: 100%;
  height: 100;
  object-fit: cover;
  border-radius: 18px;
  box-shadow: 0 4px 24px #a259ff33;
  border: 2px solid #a259ff33;
  background: #fff1;
  position: absolute;
  left: 0;
  top: 50px;
  transition: opacity 0.5s ease-in-out;
}



.auth-image-slider {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 1.2rem;
  position: relative;
  width: 180px;
  height: 80px;
  overflow: hidden;
}

.auth-img {
  width: 180px;
  height: 100px;
  object-fit: cover;
  border-radius: 14px;
  box-shadow: 0 2px 12px #a259ff33;
  border: 1.5px solid #a259ff33;
  background: #fff1;
  position: absolute;
  left: 0;
  top: 0;
}

.auth-img-row {
  display: flex;
  flex-direction: row;
  gap: 0.7rem;
  align-items: center;
  justify-content: center;
  margin-top: 1.2rem;
}
.auth-img-thumb {
  width: 38px;
  height: 28px;
  object-fit: cover;
  border-radius: 6px;
  border: 1.2px solid #a259ff33;
  background: #fff1;
  opacity: 0.7;
  transition: opacity 0.2s;
}
.auth-img-thumb:hover {
  opacity: 1;
  border-color: #ff0080;
}


.auth-right {
  flex: 1.2;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 2.5rem 2.5rem 2rem 2.5rem;
  min-width: 340px;
  background: rgba(34, 17, 51, 0.98);
}

.auth-right h2 {
  margin-bottom: 2rem;
  font-size: 2.3rem;
  color: #fff;
  font-family: 'Inter', 'Segoe UI', Arial, sans-serif;
  font-weight: 700;
  letter-spacing: 1.2px;
  text-shadow: 0 2px 16px #a259ff55;
  z-index: 1;
  position: relative;
}

.main-heading {
  font-size: 2.8rem;
  font-family: 'Iowan Old Style', 'Palatino Linotype', 'URW Palladio L', P052, serif;
  font-weight: normal;
  color: #ff0080;
  text-align: center;
  margin-bottom: 1.5rem;
  position: relative;
  z-index: 1;
  letter-spacing: 1.2px;
  text-shadow: 0 1px 0 #fff,
               0 2px 6px rgba(255, 0, 128, 0.3),
               0 4px 12px rgba(255, 0, 128, 0.2);
  animation: pulseGlow 3s ease-in-out infinite;
}

/* Glow pulse effect */
@keyframes pulseGlow {
  0%, 100% {
    text-shadow: 0 1px 0 #fff,
                 0 2px 6px rgba(255, 0, 128, 0.3),
                 0 4px 12px rgba(255, 0, 128, 0.2);
  }
  50% {
    text-shadow: 0 1px 0 #fff,
                 0 3px 10px rgba(255, 0, 128, 0.6),
                 0 6px 18px rgba(255, 0, 128, 0.4);
  }
}



.auth-right form {
  display: flex;
  flex-direction: column;
  gap: 1.1rem;
  width: 100%;
  z-index: 1;
  position: relative;
}

.auth-right input {
  padding: 1rem 1.2rem;
  border: 1.5px solid #a259ff77;
  border-radius: 12px;
  font-size: 1.1rem;
  background: #2a1740;
  color: #fff;
  font-family: 'Inter', 'Segoe UI', Arial, sans-serif;
  transition: border-color 0.3s, background 0.3s;
  box-shadow: 0 1px 6px #a259ff22;
}

.auth-right input:focus {
  outline: none;
  border-color: #ff0080;
  background: #3a1a52;
}

.auth-right button {
  padding: 1rem;
  background: linear-gradient(90deg, #ff0080 0%, #a259ff 100%);
  color: #fff;
  font-size: 1.18rem;
  font-weight: 700;
  border: none;
  border-radius: 12px;
  cursor: pointer;
  font-family: 'Inter', 'Segoe UI', Arial, sans-serif;
  box-shadow: 0 2px 12px #a259ff33;
  letter-spacing: 0.7px;
  margin-top: 0.5rem;
  transition: background 0.2s, box-shadow 0.2s;
}

.auth-right button:hover {
  background: linear-gradient(90deg, #a259ff 0%, #ff0080 100%);
  box-shadow: 0 4px 20px #ff008044;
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
}
.auth-footer {
  margin-top: 2.2rem;
  color: #bdbdbd;
  font-size: 1.01rem;
  font-family: 'Inter', 'Segoe UI', Arial, sans-serif;
  text-align: center;
}
.register-link {
  color: #a259ff;
  margin-left: 0.4rem;
  font-weight: 600;
  text-decoration: none;
  transition: color 0.2s;
}
.register-link:hover {
  color: #ff0080;
  text-decoration: underline;
}
/* Animations */
@keyframes fadein {
  from { opacity: 0; transform: translateY(30px) scale(0.98); }
  to { opacity: 1; transform: none; }
}
@keyframes bg-fadein {
  from { opacity: 0; }
  to { opacity: 1; }
}
@keyframes wrapper-pop {
  from { opacity: 0; transform: scale(0.96); }
  to { opacity: 1; transform: none; }
}
@keyframes slidein-left {
  from { opacity: 0; transform: translateX(-60px) scale(0.98); }
  to { opacity: 1; transform: none; }
}
@keyframes slidein-right {
  from { opacity: 0; transform: translateX(60px) scale(0.98); }
  to { opacity: 1; transform: none; }
}
.animate-fadein {
  animation: fadein 1.2s cubic-bezier(.4,0,.2,1);
}
.animate-slidein {
  animation: slidein-right 1s cubic-bezier(.4,0,.2,1);
}
.slide-fade-enter-active, .slide-fade-leave-active {
  transition: opacity 0.7s cubic-bezier(.4,0,.2,1), transform 0.7s cubic-bezier(.4,0,.2,1);
}
.slide-fade-enter-from {
  opacity: 0;
  transform: translateX(40px) scale(0.98);
}
.slide-fade-leave-to {
  opacity: 0;
  transform: translateX(-40px) scale(0.98);
}

.password-input-wrapper {
  position: relative;
  width: 100%;
  display: flex;
  align-items: center;
}
.eye-btn {
  position: absolute;
  right: 0.7rem;
  top: 50%;
  transform: translateY(-50%);
  background: transparent !important;
  border: none;
  cursor: pointer;
  padding: 0;
  display: flex;
  align-items: center;
  z-index: 2;
  height: 100%;
  box-shadow: none !important;
}
.eye-btn:focus {
  outline: none;
}
.eye-btn svg {
  width: 22px;
  height: 22px;
  stroke: #fff;
  background: transparent !important;
  box-shadow: none !important;
  display: block;
}
</style>
<style scoped>
.password-rules {
  margin-top: 0.5rem;
  margin-bottom: 0.5rem;
  font-size: 0.98rem;
  color: #fff;
  background: #2a1740;
  border-radius: 10px;
  padding: 0.7rem 1rem;
  box-shadow: 0 1px 6px #a259ff22;
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  width: 100%;
}
.password-rules div {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-family: 'Inter', 'Segoe UI', Arial, sans-serif;
}
.rule-met {
  color: #00c853;
  font-weight: 600;
}
.password-rules span {
  font-size: 1.1rem;
}
/* 🔷 Slide headline positioned top-left of the image */
.slide-headline {
  position: absolute;
  top: 1.2rem;
  left: 1.0rem;
  bottom: 0.5;
  background: rgba(0, 0, 0, 0.5);
  padding: 0.7rem 1.0rem;
  border-radius: 0.6rem;
  color: #fff;
  font-size: 1.5rem;
  font-family: 'Raleway', 'Segoe UI', sans-serif;
  font-weight: 600;
  box-shadow: 0 0 10px rgba(206, 242, 246, 0.4);
  z-index: 9;
  animation: fadeInSlide 1s ease-in-out forwards;
}

@keyframes fadeInSlide {
  from {
    opacity: 0;
    transform: translateY(-8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

</style>
