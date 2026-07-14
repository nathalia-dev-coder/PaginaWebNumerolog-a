<template>
  <div class="cosmic-register-view">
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
    <AuthHeader title="PORTAL " highlight="ASTRAL" subtitle="Descubre el destino escrito en tus números" />

    <!-- Card Registro -->
    <div class="glass-card register-card">
      <!-- Orbe decorativo -->
      <div class="card-orb">
        <div class="orb-inner">
          <span class="orb-emoji">✨</span>
        </div>
      </div>

      <h2 class="register-card__title">Comienza tu viaje</h2>
      <p class="register-card__desc">
        Ingresa tus datos.
      </p>

      <!-- Formulario -->
      <q-form @submit.prevent="handleRegister" class="register-form">
        <CosmicInput v-model="nombre" icon="person_outline" label="Nombre Completo"
          placeholder="Ej. Jefferson Rojas Toledo" :error="errors.nombre"
          @update:model-value="clearError('nombre')" />

        <CosmicInput v-model="email" icon="alternate_email" label="Correo Electrónico" type="email"
          placeholder="tu@cosmos.com" :error="errors.email" @update:model-value="clearError('email')" />

        <CosmicInput v-model="password" icon="lock" label="Contraseña" type="password" placeholder="six characters"
          :error="errors.password" @update:model-value="clearError('password')" />

        <div class="register-card__date-field">
          <label class="date-label">
            <span class="label-icon"></span>
            Fecha de Nacimiento
          </label>
          <q-input v-model="fechaNacimiento" type="date" outlined dark class="cosmic-date-input"
            :class="{ 'cosmic-date-input--error': !!errors.fechaNacimiento }" :error="!!errors.fechaNacimiento"
            :error-message="errors.fechaNacimiento" hide-bottom-space
            @update:model-value="clearError('fechaNacimiento')">
            <template #prepend>
              <q-icon name="calendar_today" class="date-icon" />
            </template>
          </q-input>
          <p class="date-hint">
            <span class="hint-icon">✨</span>
            La precisión es clave para tu carta natal.
          </p>
        </div>

        <!-- Botón Registro -->
        <CosmicButton label="Crear Cuenta" variant="primary" :loading="loading" loading-text="Creando portal..." />
      </q-form>

      <!-- Separador -->
      <div class="register-card__divider">
        <span>✦</span>
      </div>

      <!-- Link a login -->
      <p class="register-card__login">
        ¿Ya tienes una cuenta?
        <router-link to="/login" class="login-link">Iniciar sesión <span class="link-arrow">→</span></router-link>
      </p>
    </div>

    <!-- Footer -->
    <div class="register-footer">
      <span>PRIVACIDAD</span>
      <span class="footer-dot">✦</span>
      <span>TÉRMINOS</span>
      <span class="footer-dot">✦</span>
      <span>SOPORTE</span>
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
const { errors, setErrors, clearError, validateRequired, validateRequiredEmail, validateFechaNacimiento } = useAuthForm();
const notify = useNotifications();

const nombre = ref("");
const email = ref("");
const password = ref("");
const fechaNacimiento = ref("");
const loading = ref(false);

async function handleRegister() {
  const newErrors = {};
  if (validateRequired(nombre.value, "Nombre")) newErrors.nombre = validateRequired(nombre.value, "Nombre");
  if (validateRequiredEmail(email.value)) newErrors.email = validateRequiredEmail(email.value);
  if (validateRequired(password.value, "Contraseña")) newErrors.password = validateRequired(password.value, "Contraseña");
  if (validateFechaNacimiento(fechaNacimiento.value)) newErrors.fechaNacimiento = validateFechaNacimiento(fechaNacimiento.value);

  if (Object.keys(newErrors).length > 0) {
    setErrors(newErrors);
    return;
  }

  loading.value = true;

  try {
    const res = await postData("usuarios", {
      nombre: nombre.value,
      email: email.value,
      password: password.value,
      fechaNacimiento: fechaNacimiento.value,
    });

    authStore.setAuth({
      token: res.token,
      usuario: res.usuario,
    });

    notify.success("¡Cuenta creada exitosamente! Redirigiendo...");

    setTimeout(() => {
      router.push("/login");
    }, 2000);
  } catch (error) {
    if (error.response?.data?.error) {
      notify.error(error.response.data.error);
    } else if (error.response?.data?.errors) {
      const backendErrors = error.response.data.errors;
      if (Array.isArray(backendErrors) && backendErrors.length > 0) {
        notify.error(backendErrors[0].msg);
      }
    } else {
      notify.error("Error al conectar con el servidor");
    }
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

.cosmic-register-view {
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
.glass-card.register-card {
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

.glass-card.register-card:hover {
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

/* Títulos */
.register-card__title {
  font-size: 1.6rem;
  font-weight: 700;
  margin: 0 0 0.5rem;
  background: linear-gradient(135deg, #fff, var(--purple-light));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  letter-spacing: 1px;
  position: relative;
  z-index: 2;
}

.register-card__desc {
  color: var(--text-soft);
  font-size: 0.8rem;
  margin-bottom: 1.5rem;
  position: relative;
  z-index: 2;
}

/* Formulario */
.register-form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  position: relative;
  z-index: 2;
}

/* Campo de fecha */
.register-card__date-field {
  margin-bottom: 0.5rem;
}

.date-label {
  display: flex;
  align-items: center;
  gap: 6px;
  color: var(--purple-light);
  font-size: 0.65rem;
  letter-spacing: 1px;
  margin-bottom: 0.4rem;
}

.label-icon {
  font-size: 0.8rem;
}

/* Input de fecha */
.cosmic-date-input :deep(.q-field__control) {
  background: rgba(0, 0, 0, 0.25) !important;
  border: 1px solid var(--border-soft) !important;
  border-radius: 14px !important;
  min-height: 48px !important;
  transition: var(--transition) !important;
}

.cosmic-date-input :deep(.q-field--focused .q-field__control) {
  border-color: var(--purple-light) !important;
  box-shadow: 0 0 15px var(--purple-glow-soft) !important;
  background: rgba(0, 0, 0, 0.35) !important;
}

.cosmic-date-input :deep(.q-field__native) {
  color: white !important;
  font-size: 0.9rem !important;
  padding: 0 0.8rem !important;
}

.cosmic-date-input :deep(.q-field__native::placeholder) {
  color: rgba(156, 163, 175, 0.5) !important;
}

.cosmic-date-input--error :deep(.q-field__control) {
  border-color: #ef4444 !important;
}

.date-icon {
  color: var(--purple-light) !important;
  font-size: 1.1rem !important;
}

.date-hint {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 0.65rem;
  color: var(--text-muted);
  margin: 0.5rem 0 0 0;
}

.hint-icon {
  font-size: 0.7rem;
  color: var(--purple-light);
}

/* Divider */
.register-card__divider {
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 1.5rem 0;
  color: var(--purple-light);
  font-size: 0.7rem;
  position: relative;
  z-index: 2;
}

.register-card__divider::before,
.register-card__divider::after {
  content: "";
  flex: 1;
  height: 1px;
  background: linear-gradient(90deg, transparent, var(--border-soft), transparent);
}

.register-card__divider span {
  padding: 0 1rem;
}

/* Login link */
.register-card__login {
  text-align: center;
  font-size: 0.8rem;
  color: var(--text-muted);
  margin: 0;
  position: relative;
  z-index: 2;
}

.login-link {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-weight: 600;
  color: var(--purple-light);
  text-decoration: none;
  transition: var(--transition);
  margin-left: 4px;
}

.login-link:hover {
  color: var(--accent-gold-light);
}

.link-arrow {
  transition: transform 0.2s;
}

.login-link:hover .link-arrow {
  transform: translateX(3px);
}

/* Footer */
.register-footer {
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
.register-card :deep(.cosmic-input-wrapper) {
  width: 100%;
}

.register-card :deep(.cosmic-input .q-field__control) {
  background: rgba(0, 0, 0, 0.25) !important;
  border: 1px solid var(--border-soft) !important;
  border-radius: 14px !important;
  min-height: 48px !important;
  transition: var(--transition) !important;
}

.register-card :deep(.cosmic-input .q-field--focused .q-field__control) {
  border-color: var(--purple-light) !important;
  box-shadow: 0 0 15px var(--purple-glow-soft) !important;
  background: rgba(0, 0, 0, 0.35) !important;
}

.register-card :deep(.cosmic-input .q-field__native) {
  color: white !important;
  font-size: 0.9rem !important;
  padding: 0 0.8rem !important;
}

.register-card :deep(.cosmic-input .q-field__native::placeholder) {
  color: rgba(156, 163, 175, 0.5) !important;
}

.register-card :deep(.cosmic-input__label) {
  color: var(--purple-light) !important;
  font-size: 0.65rem !important;
  letter-spacing: 1px !important;
  margin-bottom: 0.4rem !important;
}

.register-card :deep(.cosmic-input__icon) {
  color: var(--purple-light) !important;
  font-size: 1.1rem !important;
}

/* Estilos para el botón */
.register-card :deep(.cosmic-btn) {
  background: linear-gradient(135deg, var(--purple-mid), var(--purple-soft)) !important;
  border-radius: 14px !important;
  min-height: 48px !important;
  font-size: 0.85rem !important;
  box-shadow: 0 8px 18px -8px rgba(107, 70, 193, 0.3) !important;
  margin-top: 0.5rem !important;
}

.register-card :deep(.cosmic-btn:hover) {
  transform: translateY(-1px) !important;
  box-shadow: 0 12px 24px -10px rgba(107, 70, 193, 0.4) !important;
}

/* Responsive */
@media (max-width: 520px) {
  .cosmic-register-view {
    padding: 1rem;
  }

  .glass-card.register-card {
    padding: 1.5rem;
  }

  .register-card__title {
    font-size: 1.3rem;
  }

  .card-orb {
    width: 60px;
    height: 60px;
  }

  .orb-emoji {
    font-size: 1.2rem;
  }
}
</style>