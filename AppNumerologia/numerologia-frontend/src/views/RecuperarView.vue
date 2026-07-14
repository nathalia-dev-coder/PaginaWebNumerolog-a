<template>
  <div class="cosmic-recuperar-view">
    <!-- Fondo cósmico animado -->
    <div class="cosmic-bg">
      <div class="cosmic-bg__stars"></div>
      <div class="cosmic-bg__nebula"></div>
      <div class="cosmic-bg__orbs">
        <div class="orb orb-1"></div>
        <div class="orb orb-2"></div>
        <div class="orb orb-3"></div>
      </div>
    </div>

    <!-- ═══ PASO 1: Ingresar Email ═══ -->
    <div v-if="step === 1" class="step-container">
      <AuthHeader title="Restaura Tu " highlight="Conexión"
        subtitle="Ingresa el correo asociado a tu carta astral para recibir un código de recuperación." />

      <div class="glass-card recovery-card">
        <div class="card-orb">
          <div class="orb-inner">
            <span class="orb-emoji">🔮</span>
          </div>
        </div>

        <h2 class="recovery-card__title">Recuperar Acceso</h2>

        <q-form @submit.prevent="handleSendCode">
          <CosmicInput v-model="email" icon="alternate_email" label="Correo Electrónico" type="email"
            placeholder="tu@cosmos.com" :error="errors.email" @update:model-value="errors.email = ''" />

          <CosmicButton label="Enviar Código →" variant="primary" :loading="loading" loading-text="Enviando..." />
        </q-form>

        <div class="cosmic-divider"><span>✦</span></div>

        <p class="recovery-card__link">
          <router-link to="/login" class="back-link">← Volver al Login</router-link>
        </p>
      </div>
    </div>

    <!-- ═══ PASO 2: Verificar Código ═══ -->
    <div v-if="step === 2" class="step-container">
      <AuthHeader title="Verifica Tu " highlight="Esencia"
        subtitle="Hemos enviado un código celestial a tu correo. Ingrésalo a continuación." />

      <div class="glass-card recovery-card">
        <div class="card-orb">
          <div class="orb-inner">
            <span class="orb-emoji">✨</span>
          </div>
        </div>

        <h2 class="recovery-card__title">Código de Verificación</h2>

        <q-form @submit.prevent="handleVerifyCode">
          <!-- 6 inputs individuales -->
          <div class="code-inputs">
            <input v-for="(digit, index) in codeDigits" :key="index" :ref="el => codeRefs[index] = el" type="text"
              maxlength="1" class="code-input" :class="{ 'code-input--filled': digit }" :value="digit"
              @input="handleCodeInput(index, $event)" @keydown="handleCodeKeydown(index, $event)"
              @paste="handleCodePaste($event)" inputmode="numeric" />
          </div>

          <!-- Timer -->
          <div class="code-timer" :class="{ 'code-timer--expired': timerSeconds === 0 }">
            <span class="timer-icon">⏳</span>
            <p v-if="timerSeconds > 0">
              Las estrellas se alinean por los próximos
              <strong class="timer-value">{{ formatTimer }}</strong>
            </p>
            <p v-else>
              El código ha expirado.
              <a href="#" class="resend-link" @click.prevent="handleResend">Reenviar código</a>
            </p>
          </div>

          <CosmicButton label="Validar Código →" variant="primary" :loading="loading" loading-text="Verificando..." />
        </q-form>

        <div class="recovery-card__footer">
          <p>
            ¿No recibiste el código?
            <a href="#" class="resend-link" @click.prevent="handleResend">Reenviar</a>
          </p>
        </div>
      </div>
    </div>

    <!-- ═══ PASO 3: Nueva Contraseña ═══ -->
    <div v-if="step === 3" class="step-container">
      <AuthHeader title="Forja Un " highlight="Nuevo Camino" subtitle="Alinea tu destino con una nueva clave segura." />

      <div class="glass-card recovery-card">
        <div class="card-orb">
          <div class="orb-inner">
            <span class="orb-emoji">🔒</span>
          </div>
        </div>

        <q-form @submit.prevent="handleChangePassword">
          <CosmicInput v-model="newPassword" icon="lock" label="Nueva Contraseña" type="password" placeholder="••••••••"
            :error="errors.password" @update:model-value="errors.password = ''" />

          <CosmicInput v-model="confirmPassword" icon="lock_reset" label="Confirmar Contraseña" type="password"
            placeholder="••••••••" :error="errors.confirm" @update:model-value="errors.confirm = ''" />

          <!-- Indicador de fuerza mejorado -->
          <div class="strength-container" v-if="newPassword">
            <div class="strength-header">
              <span class="strength-label">Nivel de seguridad</span>
              <span class="strength-value" :class="`strength-text--${passwordStrength}`">{{ strengthText }}</span>
            </div>
            <div class="strength-bars">
              <div v-for="level in 4" :key="level" class="strength-bar"
                :class="{ 'strength-bar--active': passwordStrength >= level }"></div>
            </div>
          </div>

          <CosmicButton label="Restablecer Contraseña ✦" variant="primary" :loading="loading"
            loading-text="Actualizando..." />
        </q-form>

        <p class="recovery-card__link">
          <router-link to="/login" class="back-link">Volver al Login</router-link>
        </p>
      </div>
    </div>

    <!-- ═══ PASO 4: Éxito ═══ -->
    <div v-if="step === 4" class="step-container">
      <div class="glass-card recovery-card success-card">
        <div class="success-orb">
          <div class="orb-inner">
            <span class="orb-emoji">✨</span>
          </div>
        </div>

        <h2 class="success-title">Tu Destino Está Asegurado</h2>
        <p class="success-desc">
          Tu contraseña ha sido actualizada exitosamente en las estrellas.
          El cosmos está alineado para tu regreso.
        </p>

        <CosmicButton label="Volver al Login →" variant="primary" @click="$router.push('/login')" />

        <div class="cosmic-divider"><span>✦</span></div>

        <p class="success-footer">
          NUMEROLOGÍA CÓSMICA © 2025
        </p>
      </div>
    </div>

    <!-- Footer -->
    <div class="cosmic-footer" v-if="step !== 4">
      <span>NUMEROLOGÍA</span>
      <span class="footer-dot">✦</span>
      <span>DESTINO</span>
      <span class="footer-dot">✦</span>
      <span>CONEXIÓN</span>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onUnmounted, nextTick } from "vue";
import AuthHeader from "@/components/Auth/AuthHeader.vue";
import CosmicInput from "@/components/Auth/CosmicInput.vue";
import CosmicButton from "@/components/Auth/CosmicButton.vue";
import { postData } from "@/services/apiClient.js";
import { useNotifications } from "@/composables/useNotifications.js";

// Estado general
const step = ref(1);
const loading = ref(false);
const notify = useNotifications();
const errors = ref({ email: "", password: "", confirm: "" });

// Paso 1
const email = ref("");

// Paso 2
const codeDigits = ref(["", "", "", "", "", ""]);
const codeRefs = ref([]);
const timerSeconds = ref(600); // 10 minutos
let timerInterval = null;

// Paso 3
const newPassword = ref("");
const confirmPassword = ref("");

// Timer
const formatTimer = computed(() => {
  const min = Math.floor(timerSeconds.value / 60);
  const sec = timerSeconds.value % 60;
  return `${String(min).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
});

// Fuerza de contraseña
const passwordStrength = computed(() => {
  const p = newPassword.value;
  if (!p) return 0;
  let score = 0;
  if (p.length >= 6) score++;
  if (p.length >= 10) score++;
  if (/[A-Z]/.test(p) && /[a-z]/.test(p)) score++;
  if (/[0-9]/.test(p)) score++;
  if (/[^A-Za-z0-9]/.test(p)) score++;
  return Math.min(score, 4);
});

const strengthText = computed(() => {
  const labels = ["", "Débil", "Moderada", "Fuerte", "Muy Fuerte"];
  return labels[passwordStrength.value] || "";
});

function startTimer() {
  clearInterval(timerInterval);
  timerSeconds.value = 600;
  timerInterval = setInterval(() => {
    if (timerSeconds.value > 0) {
      timerSeconds.value--;
    } else {
      clearInterval(timerInterval);
    }
  }, 1000);
}

onUnmounted(() => clearInterval(timerInterval));

// ═══ Paso 1: Enviar código ═══
async function handleSendCode() {
  errors.value.email = "";

  if (!email.value.trim()) {
    errors.value.email = "El correo es obligatorio";
    return;
  }
  if (!/\S+@\S+\.\S+/.test(email.value)) {
    errors.value.email = "Ingresa un correo válido";
    return;
  }

  loading.value = true;
  try {
    await postData("usuarios/olvide-contrasena", { email: email.value });
    notify.success("Código enviado a tu correo ✦");
    step.value = 2;
    startTimer();
    await nextTick();
    codeRefs.value[0]?.focus();
  } catch (error) {
    notify.error(error.response?.data?.msg || "Error al enviar código");
  } finally {
    loading.value = false;
  }
}

// ═══ Paso 2: Verificar código ═══
function handleCodeInput(index, event) {
  const value = event.target.value.replace(/\D/g, "");
  codeDigits.value[index] = value;

  if (value && index < 5) {
    codeRefs.value[index + 1]?.focus();
  }
}

function handleCodeKeydown(index, event) {
  if (event.key === "Backspace" && !codeDigits.value[index] && index > 0) {
    codeRefs.value[index - 1]?.focus();
  }
}

function handleCodePaste(event) {
  const paste = event.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
  paste.split("").forEach((char, i) => {
    codeDigits.value[i] = char;
  });
  const focusIndex = Math.min(paste.length, 5);
  codeRefs.value[focusIndex]?.focus();
  event.preventDefault();
}

async function handleVerifyCode() {
  const code = codeDigits.value.join("");

  if (code.length < 6) {
    notify.warning("Ingresa el código completo de 6 dígitos");
    return;
  }

  loading.value = true;
  try {
    await postData("usuarios/verificar-codigo", { email: email.value, codigo: code });
    notify.success("Código verificado correctamente ✦");
    step.value = 3;
  } catch (error) {
    notify.error(error.response?.data?.msg || "Código inválido o expirado");
  } finally {
    loading.value = false;
  }
}

async function handleResend() {
  codeDigits.value = ["", "", "", "", "", ""];
  loading.value = true;
  try {
    await postData("usuarios/olvide-contrasena", { email: email.value });
    notify.success("Código reenviado a tu correo ✦");
    startTimer();
    await nextTick();
    codeRefs.value[0]?.focus();
  } catch (error) {
    notify.error("Error al reenviar código");
  } finally {
    loading.value = false;
  }
}

// ═══ Paso 3: Nueva contraseña ═══
async function handleChangePassword() {
  errors.value.password = "";
  errors.value.confirm = "";

  if (!newPassword.value) {
    errors.value.password = "La contraseña es obligatoria";
    return;
  }
  if (newPassword.value.length < 6) {
    errors.value.password = "Mínimo 6 caracteres";
    return;
  }
  if (newPassword.value !== confirmPassword.value) {
    errors.value.confirm = "Las contraseñas no coinciden";
    return;
  }

  const code = codeDigits.value.join("");
  loading.value = true;
  try {
    await postData("usuarios/cambiar-contrasena", { 
      email: email.value, 
      codigo: code, 
      nueva_contraseña: newPassword.value 
    });
    notify.success("¡Contraseña actualizada exitosamente! ✦");
    step.value = 4;
    clearInterval(timerInterval);
  } catch (error) {
    notify.error(error.response?.data?.msg || "Error al cambiar contraseña");
  } finally {
    loading.value = false;
  }
}
</script>

<style>
/* Paleta Morada Suave y Elegante */
:root {
  --purple-soft: #4c1d95;
  --purple-mid: #6d28d9;
  --purple-light: #8b5cf6;
  --purple-glow-soft: rgba(107, 70, 193, 0.25);
  --purple-surface: rgba(20, 15, 45, 0.75);
  --accent-gold: #d97706;
  --accent-gold-light: #f59e0b;
  --success-green: #22c55e;
  --text-white: #f3f4f6;
  --text-soft: #c4b5fd;
  --text-muted: #9ca3af;
  --border-soft: rgba(139, 92, 246, 0.25);
  --border-radius: 24px;
  --transition: all 0.3s ease;
}

.cosmic-recuperar-view {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 2rem;
  position: relative;
  overflow: hidden;
  background: radial-gradient(circle at 20% 30%, #0f0a1f, #050510);
}

/* Fondo cósmico animado */
.cosmic-bg {
  position: fixed;
  inset: 0;
  z-index: 0;
  overflow: hidden;
}

.cosmic-bg__stars {
  position: absolute;
  inset: 0;
  background-image: 
    radial-gradient(2px 2px at 20px 30px, rgba(139, 92, 246, 0.5), rgba(0,0,0,0)),
    radial-gradient(1.5px 1.5px at 40px 70px, rgba(139, 92, 246, 0.4), rgba(0,0,0,0)),
    radial-gradient(2px 2px at 80px 120px, rgba(139, 92, 246, 0.3), rgba(0,0,0,0));
  background-repeat: repeat;
  background-size: 200px 200px;
  opacity: 0.4;
  animation: stars 20s linear infinite;
}

.cosmic-bg__nebula {
  position: absolute;
  inset: 0;
  background: 
    radial-gradient(circle at 30% 50%, rgba(107, 70, 193, 0.12) 0%, transparent 50%),
    radial-gradient(circle at 70% 30%, rgba(217, 119, 6, 0.06) 0%, transparent 50%);
  filter: blur(50px);
}

.cosmic-bg__orbs .orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(70px);
  opacity: 0.2;
  animation: float 20s infinite;
}

.orb-1 {
  top: 20%;
  left: 10%;
  width: 300px;
  height: 300px;
  background: var(--purple-mid);
}

.orb-2 {
  bottom: 10%;
  right: 10%;
  width: 350px;
  height: 350px;
  background: var(--accent-gold);
  animation-delay: -5s;
}

.orb-3 {
  top: 50%;
  left: 50%;
  width: 400px;
  height: 400px;
  background: var(--purple-light);
  animation-delay: -10s;
}

@keyframes float {
  0%, 100% { transform: translate(0, 0) scale(1); }
  33% { transform: translate(30px, -30px) scale(1.05); }
  66% { transform: translate(-20px, 20px) scale(0.95); }
}

@keyframes stars {
  from { transform: translateY(0); }
  to { transform: translateY(-200px); }
}

/* Card principal */
.glass-card.recovery-card {
  position: relative;
  width: 100%;
  max-width: 460px;
  padding: 2rem;
  background: var(--purple-surface);
  backdrop-filter: blur(12px);
  border: 1px solid var(--border-soft);
  border-radius: var(--border-radius);
  box-shadow: 0 20px 35px -15px rgba(0, 0, 0, 0.3);
  margin-bottom: 1.5rem;
  transition: var(--transition);
  z-index: 2;
}

.glass-card.recovery-card:hover {
  border-color: var(--purple-light);
  box-shadow: 0 25px 40px -18px rgba(139, 92, 246, 0.2);
}

/* Orbe decorativo */
.card-orb {
  position: absolute;
  top: -15px;
  right: -15px;
  width: 80px;
  height: 80px;
  pointer-events: none;
  z-index: 1;
  opacity: 0.6;
}

.orb-inner {
  width: 100%;
  height: 100%;
  background: radial-gradient(circle, rgba(139, 92, 246, 0.2), transparent 70%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  animation: orbPulse 4s infinite;
}

.orb-emoji {
  font-size: 1.6rem;
  filter: drop-shadow(0 0 12px rgba(139, 92, 246, 0.4));
}

@keyframes orbPulse {
  0%, 100% { transform: scale(1); opacity: 0.7; }
  50% { transform: scale(1.05); opacity: 1; }
}

/* Título */
.recovery-card__title {
  font-size: 1.4rem;
  font-weight: 700;
  text-align: center;
  margin: 0 0 1.5rem;
  background: linear-gradient(135deg, #fff, var(--purple-light));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  position: relative;
  z-index: 2;
}

/* Inputs de código */
.code-inputs {
  display: flex;
  justify-content: center;
  gap: 0.75rem;
  margin-bottom: 1.5rem;
}

.code-input {
  width: 52px;
  height: 60px;
  background: rgba(0, 0, 0, 0.25);
  border: 2px solid var(--border-soft);
  border-radius: 14px;
  color: white;
  font-size: 1.6rem;
  font-weight: 700;
  text-align: center;
  transition: var(--transition);
}

.code-input:focus {
  border-color: var(--purple-light);
  outline: none;
  box-shadow: 0 0 15px var(--purple-glow-soft);
  background: rgba(0, 0, 0, 0.35);
}

.code-input--filled {
  border-color: var(--purple-light);
  background: rgba(139, 92, 246, 0.1);
}

/* Timer */
.code-timer {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  text-align: center;
  font-size: 0.8rem;
  color: var(--text-muted);
  margin-bottom: 1.5rem;
  padding: 0.5rem 1rem;
  background: rgba(0, 0, 0, 0.2);
  border-radius: 30px;
  border: 1px solid var(--border-soft);
}

.timer-icon {
  font-size: 1rem;
}

.timer-value {
  color: var(--purple-light);
  font-weight: 600;
}

.code-timer--expired {
  color: var(--accent-gold-light);
  border-color: rgba(245, 158, 11, 0.3);
}

.resend-link {
  color: var(--purple-light);
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;
  transition: var(--transition);
}

.resend-link:hover {
  color: var(--accent-gold-light);
  text-decoration: underline;
}

/* Indicador de seguridad */
.strength-container {
  margin: 0.5rem 0 1rem;
  padding: 0.75rem;
  background: rgba(0, 0, 0, 0.2);
  border-radius: 12px;
  border: 1px solid var(--border-soft);
}

.strength-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.5rem;
}

.strength-label {
  color: var(--text-muted);
  font-size: 0.7rem;
}

.strength-value {
  font-size: 0.7rem;
  font-weight: 600;
}

.strength-text--1 { color: #ef4444; }
.strength-text--2 { color: var(--accent-gold-light); }
.strength-text--3 { color: var(--success-green); }
.strength-text--4 { color: var(--success-green); }

.strength-bars {
  display: flex;
  gap: 6px;
}

.strength-bar {
  flex: 1;
  height: 4px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 2px;
  transition: var(--transition);
}

.strength-bar--active {
  background: linear-gradient(90deg, var(--purple-mid), var(--purple-light));
}

/* Footer de card */
.recovery-card__footer {
  text-align: center;
  margin-top: 1.5rem;
  padding-top: 1rem;
  border-top: 1px solid var(--border-soft);
}

.recovery-card__footer p {
  margin: 0;
  color: var(--text-muted);
  font-size: 0.8rem;
}

.recovery-card__link {
  text-align: center;
  margin-top: 1rem;
}

/* Divider */
.cosmic-divider {
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 1.5rem 0;
  color: var(--purple-light);
  font-size: 0.7rem;
}

.cosmic-divider::before,
.cosmic-divider::after {
  content: "";
  flex: 1;
  height: 1px;
  background: linear-gradient(90deg, transparent, var(--border-soft), transparent);
}

.cosmic-divider span {
  padding: 0 1rem;
}

/* Back link */
.back-link {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  color: var(--text-muted);
  text-decoration: none;
  font-size: 0.8rem;
  transition: var(--transition);
}

.back-link:hover {
  color: var(--purple-light);
  transform: translateX(-3px);
}

/* Success card */
.success-card {
  text-align: center;
  padding: 2rem;
}

.success-orb {
  width: 80px;
  height: 80px;
  margin: 0 auto 1.5rem;
}

.success-orb .orb-inner {
  background: radial-gradient(circle, rgba(34, 197, 94, 0.2), transparent 70%);
}

.success-orb .orb-emoji {
  filter: drop-shadow(0 0 15px rgba(34, 197, 94, 0.5));
}

.success-title {
  font-size: 1.6rem;
  font-weight: 700;
  background: linear-gradient(135deg, #fff, var(--success-green));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-bottom: 0.75rem;
}

.success-desc {
  color: var(--text-soft);
  font-size: 0.9rem;
  line-height: 1.6;
  margin-bottom: 1.5rem;
}

.success-footer {
  color: var(--text-muted);
  font-size: 0.7rem;
  margin-top: 1rem;
}

/* Footer general */
.cosmic-footer {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  margin-top: 1rem;
  font-size: 0.6rem;
  font-weight: 500;
  letter-spacing: 1px;
  text-transform: uppercase;
  color: var(--text-muted);
  position: relative;
  z-index: 2;
}

.footer-dot {
  color: var(--purple-light);
  font-size: 0.5rem;
}

/* Estilos para inputs dentro de la card */
.recovery-card :deep(.cosmic-input-wrapper) {
  width: 100%;
}

.recovery-card :deep(.cosmic-input .q-field__control) {
  background: rgba(0, 0, 0, 0.25) !important;
  border: 1px solid var(--border-soft) !important;
  border-radius: 14px !important;
  min-height: 48px !important;
  transition: var(--transition) !important;
}

.recovery-card :deep(.cosmic-input .q-field--focused .q-field__control) {
  border-color: var(--purple-light) !important;
  box-shadow: 0 0 15px var(--purple-glow-soft) !important;
  background: rgba(0, 0, 0, 0.35) !important;
}

.recovery-card :deep(.cosmic-input .q-field__native) {
  color: white !important;
  font-size: 0.9rem !important;
  padding: 0 0.8rem !important;
}

.recovery-card :deep(.cosmic-input .q-field__native::placeholder) {
  color: rgba(156, 163, 175, 0.5) !important;
}

.recovery-card :deep(.cosmic-input__label) {
  color: var(--purple-light) !important;
  font-size: 0.65rem !important;
  letter-spacing: 1px !important;
  margin-bottom: 0.4rem !important;
}

.recovery-card :deep(.cosmic-input__icon) {
  color: var(--purple-light) !important;
  font-size: 1.1rem !important;
}

/* Estilos para el botón */
.recovery-card :deep(.cosmic-btn) {
  background: linear-gradient(135deg, var(--purple-mid), var(--purple-soft)) !important;
  border-radius: 14px !important;
  min-height: 48px !important;
  font-size: 0.85rem !important;
  box-shadow: 0 8px 18px -8px rgba(107, 70, 193, 0.3) !important;
  margin-top: 0.5rem !important;
}

.recovery-card :deep(.cosmic-btn:hover) {
  transform: translateY(-1px) !important;
  box-shadow: 0 12px 24px -10px rgba(107, 70, 193, 0.4) !important;
}

/* Responsive */
@media (max-width: 520px) {
  .cosmic-recuperar-view {
    padding: 1rem;
  }

  .glass-card.recovery-card {
    padding: 1.5rem;
  }

  .code-input {
    width: 42px;
    height: 50px;
    font-size: 1.3rem;
  }

  .code-inputs {
    gap: 0.5rem;
  }

  .card-orb {
    width: 60px;
    height: 60px;
  }

  .orb-emoji {
    font-size: 1.2rem;
  }

  .success-title {
    font-size: 1.3rem;
  }
}
</style>