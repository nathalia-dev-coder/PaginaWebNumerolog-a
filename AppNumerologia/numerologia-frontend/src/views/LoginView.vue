<template>
  <div class="cosmic-login-view">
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

    <!-- Header -->
    <AuthHeader title="PORTAL DE " highlight="USUARIO" subtitle="Ingresa a tu lectura numerológica" />

    <!-- Card Login -->
    <div class="glass-card login-card">
      <!-- Orbe decorativo -->
      <div class="card-orb">
        <div class="orb-inner">
          <span class="orb-emoji"></span>
        </div>
      </div>

      <h2 class="login-card__title">Acceso al Portal</h2>
      <p class="login-card__desc">Ingresa tus credenciales para continuar tu viaje.</p>

      <!-- Formulario -->
      <q-form @submit.prevent="handleLogin" class="login-form">
        <CosmicInput v-model="email" icon="alternate_email" label="Correo Electrónico" type="email"
          placeholder="tu@correo.com" :error="errors.email" @update:model-value="clearError('email')" />

        <CosmicInput v-model="password" icon="lock" label="Contraseña" type="password" placeholder="password"
          :error="errors.password" @update:model-value="clearError('password')" />

        <!-- Olvidé contraseña -->
        <div class="login-card__forgot">
          <router-link to="/recuperar" class="forgot-link">
            <span class="link-icon">✨</span>
            ¿forget your password?
          </router-link>
        </div>

        <!-- Botón Login -->
        <CosmicButton label="Iniciar Sesión" variant="primary" :loading="loading" loading-text="Verificando..." />
      </q-form>

      <!-- Separador -->
      <div class="login-card__divider">
        <span>✦</span>
      </div>

      <!-- Link a registro -->
      <p class="login-card__register">
        ¿Aún no tienes cuenta?
        <router-link to="/registro" class="register-link">Registrarse <span class="link-arrow">→</span></router-link>
      </p>
    </div>

    <!-- Footer -->
    <div class="login-footer">
      <span>DESTINO</span>
      <span class="footer-dot">✦</span>
      <span>ENERGÍA</span>
      <span class="footer-dot">✦</span>
      <span>CONEXIÓN</span>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import { useAuthStore } from "@/store/auth.js";
import { useAuthForm } from "@/composables/useAuthForm.js";
import { useNotifications } from "@/composables/useNotifications.js";
import { postData } from "@/services/apiClient.js";
import AuthHeader from "@/components/Auth/AuthHeader.vue";
import CosmicInput from "@/components/Auth/CosmicInput.vue";
import CosmicButton from "@/components/Auth/CosmicButton.vue";

const router = useRouter();
const authStore = useAuthStore();
const { errors, setErrors, clearError, validateRequiredEmail, validateRequired } = useAuthForm();
const notify = useNotifications();

const email = ref("");
const password = ref("");
const loading = ref(false);

async function handleLogin() {
  const newErrors = {};
  if (validateRequiredEmail(email.value)) newErrors.email = validateRequiredEmail(email.value);
  if (validateRequired(password.value, "Contraseña")) newErrors.password = validateRequired(password.value, "Contraseña");

  if (Object.keys(newErrors).length > 0) {
    setErrors(newErrors);
    return;
  }

  loading.value = true;

  try {
    const res = await postData("usuarios/login", { email: email.value, password: password.value });

    authStore.setAuth({
      token: res.token,
      usuario: res.usuario,
    });

    notify.success(`Bienvenido, ${res.usuario.nombre}`);

    const rol = res.usuario.rol?.toLowerCase();
    if (rol === "administrador" || rol === "admin") {
      router.push("/admin");
    } else if (res.usuario.estado === "activo") {
      router.push("/usuario/premium");
    } else {
      router.push("/usuario");
    }
  } catch (error) {
    const msg = error.response?.data?.msg || error.response?.data?.error || "Error al conectar con el servidor";
    notify.error(msg);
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
  --text-white: #f3f4f6;
  --text-soft: #c4b5fd;
  --text-muted: #9ca3af;
  --border-soft: rgba(139, 92, 246, 0.25);
  --border-radius: 24px;
  --transition: all 0.3s ease;
}

.cosmic-login-view {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 2rem;
  position: relative;
  overflow: hidden;
  background: radial-gradient(circle at 20% 30%, #0f0a1f, #050510);
  z-index: 1;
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

.orb-1 { top: 20%; left: 10%; width: 300px; height: 300px; background: var(--purple-mid); }
.orb-2 { bottom: 10%; right: 10%; width: 350px; height: 350px; background: var(--accent-gold); animation-delay: -5s; }
.orb-3 { top: 50%; left: 50%; width: 400px; height: 400px; background: var(--purple-light); animation-delay: -10s; }

@keyframes float {
  0%, 100% { transform: translate(0, 0) scale(1); }
  33% { transform: translate(30px, -30px) scale(1.05); }
  66% { transform: translate(-20px, 20px) scale(0.95); }
}

@keyframes stars {
  from { transform: translateY(0); }
  to { transform: translateY(-200px); }
}

/* Card Login */
.glass-card.login-card {
  position: relative;
  width: 100%;
  max-width: 420px;
  padding: 2.5rem 2rem;
  background: var(--purple-surface);
  backdrop-filter: blur(12px);
  border: 1px solid var(--border-soft);
  border-radius: var(--border-radius);
  box-shadow: 0 20px 35px -15px rgba(0, 0, 0, 0.3);
  margin-bottom: 1.5rem;
  transition: var(--transition);
  z-index: 2;
}

/* Títulos */
.login-card__title {
  font-size: 1.6rem;
  font-weight: 700;
  text-align: center;
  margin: 0 0 0.5rem;
  background: linear-gradient(135deg, #fff, var(--purple-light));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  letter-spacing: 1px;
}

.login-card__desc {
  text-align: center;
  color: var(--text-soft);
  font-size: 0.85rem;
  margin-bottom: 2rem;
}

/* Formulario */
.login-form {
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
}

/* --- ESTILOS DE INPUT (EL CORAZÓN DEL PROBLEMA) --- */

.login-card :deep(.cosmic-input .q-field__control) {
  background: rgba(0, 0, 0, 0.3) !important;
  border: 1px solid var(--border-soft) !important;
  border-radius: 14px !important;
  min-height: 52px !important;
}

/* REGLA MAESTRA PARA EL COLOR BLANCO */
/* Usamos selectores ultra-específicos para ganarle a Quasar */
.login-card :deep(.q-field__native),
.login-card :deep(.q-field__input),
.login-card :deep(.q-field__native span),
.login-card :deep(input) {
  color: #ffffff !important;
  -webkit-text-fill-color: #ffffff !important;
  opacity: 1 !important;
}

/* Placeholder */
.login-card :deep(.q-field__native::placeholder),
.login-card :deep(input::placeholder) {
  color: rgba(255, 255, 255, 0.4) !important;
  -webkit-text-fill-color: rgba(255, 255, 255, 0.4) !important;
}

.login-card :deep(.cosmic-input__label) {
  color: var(--text-soft) !important;
  font-size: 0.7rem !important;
  text-transform: uppercase;
}

/* Botón y otros */
.login-card :deep(.cosmic-btn) {
  background: linear-gradient(135deg, var(--purple-mid), var(--purple-soft)) !important;
  border-radius: 14px !important;
  min-height: 52px !important;
  color: white !important;
}

.login-card__divider {
  display: flex;
  align-items: center;
  margin: 1.5rem 0;
  color: var(--purple-light);
}

.login-card__divider::before, .login-card__divider::after {
  content: ""; flex: 1; height: 1px; background: linear-gradient(90deg, transparent, var(--border-soft), transparent);
}

.login-footer {
  display: flex;
  gap: 1rem;
  margin-top: 2rem;
  font-size: 0.65rem;
  color: var(--text-muted);
}
</style>