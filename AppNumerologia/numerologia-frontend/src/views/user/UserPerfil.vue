<template>
  <div class="cosmic-user-perfil">
    <!-- Fondo cósmico animado MEJORADO -->
    <div class="cosmic-bg">
      <div class="cosmic-bg__stars"></div>
      <div class="cosmic-bg__stars-layer"></div>
      <div class="cosmic-bg__nebula"></div>
      <div class="cosmic-bg__aurora"></div>
      <div class="cosmic-bg__orbs">
        <div class="orb orb-1"></div>
        <div class="orb orb-2"></div>
        <div class="orb orb-3"></div>
      </div>
    </div>

    <div class="page-header">
      <div class="header-badge">
        <span class="badge-dot"></span>
        <span>✦ EXPEDIENTE CÓSMICO ✦</span>
        <span class="badge-dot"></span>
      </div>
      <h1 class="page-header__title">
        <span class="title-gradient glitch-text" data-text="Expediente Personal">Expediente Personal</span>
        <span class="title-emoji">📜</span>
      </h1>
      <p class="page-header__desc">Gestión de la ficha técnica del alumno/investigador.</p>
      <div class="header-divider">
        <div class="divider-line"></div>
        <div class="divider-star">✨</div>
        <div class="divider-line"></div>
      </div>
    </div>

    <div class="glass-card perfil-card">
      <!-- Orbe decorativo mejorado -->
      <div class="card-orb">
        <div class="orb-inner">
          <div class="orb-ring"></div>
          <span class="orb-emoji">🔮</span>
        </div>
      </div>

      <div class="perfil-avatar">
        <div class="avatar-container">
          <div class="avatar-aura"></div>
          <div class="avatar-ring"></div>
          <div class="avatar-circle">
            <span class="avatar-initials">{{ initials }}</span>
          </div>
        </div>
        <div class="perfil-avatar__info">
          <h2 class="perfil-avatar__name">{{ authStore.nombreUsuario }}</h2>
          <div class="perfil-avatar__badge" :class="isActive ? 'badge-premium' : 'badge-free'">
            <span class="badge-dot-small" :class="isActive ? 'dot-premium' : 'dot-free'"></span>
            {{ isActive ? '✦ MEMBRESÍA PREMIUM ✦' : '○ PLAN BÁSICO' }}
          </div>
        </div>
      </div>

      <q-form @submit.prevent="handleSave" class="perfil-form-container">
        <div class="perfil-form">
          <CosmicInput
            v-model="nombre"
            icon="person"
            label="Nombre Completo"
            type="text"
            placeholder="Ingrese su nombre"
            :error="errors.nombre"
            @update:model-value="errors.nombre = ''"
          />

          <CosmicInput
            v-model="email"
            icon="alternate_email"
            label="Correo Electrónico"
            type="email"
            placeholder="correo@ejemplo.com"
            :error="errors.email"
            @update:model-value="errors.email = ''"
          />

          <CosmicInput
            v-model="fechaNacimiento"
            icon="event"
            label="Fecha de Registro/Nacimiento"
            type="date"
            :error="errors.fechaNacimiento"
            @update:model-value="errors.fechaNacimiento = ''"
          />
        </div>

        <div class="perfil-actions">
          <CosmicButton
            label="ACTUALIZAR EXPEDIENTE ✦"
            variant="primary"
            :loading="saving"
            loading-text="GUARDANDO..."
            @click="handleSave"
          />
        </div>
      </q-form>

      <!-- Barra de energía mejorada -->
      <div class="energy-section">
        <div class="energy-header">
          <span class="energy-label">
            <span class="energy-icon">⚡</span>
            Nivel de completitud
          </span>
          <span class="energy-value">{{ energyLevel }}%</span>
        </div>
        <div class="energy-track">
          <div class="energy-fill" :style="{ width: energyLevel + '%' }">
            <div class="energy-glow"></div>
            <div class="energy-particle"></div>
          </div>
        </div>
      </div>
    </div>

    <p class="perfil-back">
      <router-link :to="isActive ? '/usuario/premium' : '/usuario'" class="back-link">
        <q-icon name="arrow_back" size="16px" />
        Regresar a la oficina principal
      </router-link>
    </p>
  </div>
</template>

<script setup>
// TODO EL SCRIPT QUEDA IGUAL, NO CAMBIA NADA
import { ref, computed, onMounted } from "vue";
import { useAuthStore } from "@/store/auth.js";
import { getData, putData } from "@/services/apiClient.js";
import { useNotifications } from "@/composables/useNotifications.js";
import CosmicInput from "@/components/Auth/CosmicInput.vue";
import CosmicButton from "@/components/Auth/CosmicButton.vue";

const authStore = useAuthStore();
const notify = useNotifications();

const nombre = ref("");
const email = ref("");
const fechaNacimiento = ref("");
const saving = ref(false);
const errors = ref({ nombre: "", email: "", fechaNacimiento: "" });

const isActive = computed(() => authStore.usuario?.estado === "activo");

const initials = computed(() => {
  const name = authStore.nombreUsuario;
  if (!name) return "?";
  const parts = name.split(" ");
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
  return name.substring(0, 2).toUpperCase();
});

const energyLevel = computed(() => {
  let total = 3;
  let completed = 0;
  if (nombre.value?.trim()) completed++;
  if (email.value?.trim()) completed++;
  if (fechaNacimiento.value) completed++;
  return Math.round((completed / total) * 100);
});

onMounted(async () => {
  nombre.value = authStore.nombreUsuario || "";
  email.value = authStore.usuario?.email || "";

  try {
    const res = await getData("usuarios/perfil");
    const perfil = res.usuario || res;
    if (perfil.fechaNacimiento) {
      fechaNacimiento.value = new Date(perfil.fechaNacimiento).toISOString().split("T")[0];
    }
    if (perfil.nombre) nombre.value = perfil.nombre;
    if (perfil.email) email.value = perfil.email;
  } catch (e) {
    const fecha = authStore.usuario?.fechaNacimiento;
    if (fecha) {
      fechaNacimiento.value = new Date(fecha).toISOString().split("T")[0];
    }
  }
});

async function handleSave() {
  errors.value = { nombre: "", email: "", fechaNacimiento: "" };

  if (!nombre.value.trim()) {
    errors.value.nombre = "El nombre es obligatorio";
    return;
  }

  if (!email.value.trim() || !/\S+@\S+\.\S+/.test(email.value)) {
    errors.value.email = "Ingresa un correo válido";
    return;
  }

  if (!fechaNacimiento.value) {
    errors.value.fechaNacimiento = "La fecha de nacimiento es obligatoria";
    return;
  }

  const year = new Date(fechaNacimiento.value).getFullYear();
  if (year > 2026) {
    errors.value.fechaNacimiento = "La fecha no puede ser posterior a 2026";
    return;
  }

  const userId = authStore.usuario?.id || authStore.usuario?._id;
  if (!userId) return;

  saving.value = true;

  try {
    await putData(`usuarios/${userId}`, {
      nombre: nombre.value.trim(),
      email: email.value.trim(),
      fechaNacimiento: fechaNacimiento.value,
    });

    authStore.setAuth({
      token: authStore.token,
      usuario: {
        ...authStore.usuario,
        nombre: nombre.value.trim(),
        email: email.value.trim(),
        fechaNacimiento: fechaNacimiento.value,
      },
    });

    notify.success("Perfil actualizado exitosamente ✦");
  } catch (error) {
    notify.error(
      error.response?.data?.msg ||
      error.response?.data?.error ||
      "Error al actualizar perfil"
    );
  } finally {
    saving.value = false;
  }
}
</script>

<style scoped>
/* ==================== VARIABLES ==================== */
:root {
  --purple-dark: #1a0a2e;
  --purple-soft: #4c1d95;
  --purple-mid: #6d28d9;
  --purple-light: #8b5cf6;
  --purple-glow: rgba(139, 92, 246, 0.4);
  --purple-glow-soft: rgba(107, 70, 193, 0.25);
  --purple-surface: rgba(20, 15, 45, 0.85);
  --accent-gold: #d97706;
  --accent-gold-light: #f59e0b;
  --accent-pink: #ec4899;
  --success-green: #22c55e;
  --text-white: #f3f4f6;
  --text-soft: #c4b5fd;
  --text-muted: #9ca3af;
  --border-soft: rgba(139, 92, 246, 0.3);
  --border-radius: 28px;
  --transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

/* ==================== CONTENEDOR PRINCIPAL ==================== */
.cosmic-user-perfil {
  max-width: 600px;
  margin: 0 auto;
  padding: 2rem;
  min-height: 100vh;
  position: relative;
}

/* ==================== FONDO CÓSMICO MEJORADO ==================== */
.cosmic-bg {
  position: fixed;
  inset: 0;
  z-index: 0;
  background: radial-gradient(circle at 20% 30%, #0f0a1f, #050510);
  overflow: hidden;
}

.cosmic-bg__stars {
  position: absolute;
  inset: 0;
  background-image: 
    radial-gradient(2px 2px at 15% 20%, #fff, rgba(0,0,0,0)),
    radial-gradient(1px 1px at 85% 45%, #fff, rgba(0,0,0,0)),
    radial-gradient(1.5px 1.5px at 45% 75%, #fff, rgba(0,0,0,0)),
    radial-gradient(1px 1px at 92% 15%, #fff, rgba(0,0,0,0));
  background-size: 200px 200px, 180px 180px, 220px 220px, 160px 160px;
  background-repeat: repeat;
  opacity: 0.5;
  animation: starsFloat 60s linear infinite;
}

.cosmic-bg__stars-layer {
  position: absolute;
  inset: 0;
  background-image: radial-gradient(1px 1px at 35% 50%, #a78bfa, rgba(0,0,0,0));
  background-size: 300px 300px;
  background-repeat: repeat;
  opacity: 0.3;
  animation: starsFloat 40s linear infinite reverse;
}

.cosmic-bg__nebula {
  position: absolute;
  inset: 0;
  background: 
    radial-gradient(circle at 20% 40%, rgba(139,92,246,0.15) 0%, transparent 50%),
    radial-gradient(circle at 80% 60%, rgba(236,72,153,0.1) 0%, transparent 50%),
    radial-gradient(circle at 50% 30%, rgba(59,130,246,0.08) 0%, transparent 60%);
  filter: blur(80px);
  animation: nebulaPulse 15s ease-in-out infinite;
}

.cosmic-bg__aurora {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 200px;
  background: linear-gradient(to top, rgba(139,92,246,0.1), transparent);
  filter: blur(40px);
  animation: auroraWave 10s ease-in-out infinite;
}

@keyframes starsFloat {
  from { transform: translateY(0); }
  to { transform: translateY(-200px); }
}

@keyframes nebulaPulse {
  0%, 100% { opacity: 0.5; transform: scale(1); }
  50% { opacity: 0.8; transform: scale(1.1); }
}

@keyframes auroraWave {
  0%, 100% { transform: translateY(0) scaleX(1); opacity: 0.4; }
  50% { transform: translateY(-20px) scaleX(1.1); opacity: 0.6; }
}

.cosmic-bg__orbs .orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  opacity: 0.25;
  animation: orbFloat 20s ease-in-out infinite;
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

@keyframes orbFloat {
  0%, 100% { transform: translate(0, 0) scale(1); }
  33% { transform: translate(30px, -30px) scale(1.05); }
  66% { transform: translate(-20px, 20px) scale(0.95); }
}

/* ==================== HEADER MEJORADO ==================== */
.page-header {
  position: relative;
  z-index: 2;
  margin-bottom: 2.5rem;
  text-align: center;
}

.header-badge {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 0.5rem 1.5rem;
  background: linear-gradient(135deg, rgba(139, 92, 246, 0.15), rgba(139, 92, 246, 0.05));
  backdrop-filter: blur(10px);
  border: 1px solid var(--border-soft);
  border-radius: 50px;
  color: var(--purple-light);
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 2px;
  margin-bottom: 1.5rem;
}

.badge-dot {
  width: 8px;
  height: 8px;
  background: var(--accent-gold-light);
  border-radius: 50%;
  box-shadow: 0 0 10px var(--accent-gold-light);
  animation: pulse 1.5s infinite;
}

.page-header__title {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  margin: 0 0 0.8rem;
}

.title-gradient {
  font-size: 2rem;
  font-weight: 800;
  background: linear-gradient(135deg, #fff, var(--purple-light), var(--accent-pink));
  background-size: 200% 200%;
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: gradientShift 5s ease infinite;
}

@keyframes gradientShift {
  0%, 100% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
}

.glitch-text {
  position: relative;
  animation: glitch 3s infinite;
}

@keyframes glitch {
  0%, 100% { transform: skew(0deg, 0deg); }
  95% { transform: skew(0deg, 0deg); }
  96% { transform: skew(5deg, 2deg); }
  97% { transform: skew(-3deg, -1deg); }
}

.title-emoji {
  font-size: 2rem;
  filter: drop-shadow(0 0 10px var(--purple-glow));
  animation: floatEmoji 3s ease-in-out infinite;
}

@keyframes floatEmoji {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-5px); }
}

.page-header__desc {
  color: var(--text-soft);
  font-size: 0.85rem;
  margin: 0 0 1rem;
}

.header-divider {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 15px;
}

.divider-line {
  width: 60px;
  height: 1px;
  background: linear-gradient(90deg, transparent, var(--purple-light), var(--accent-pink), transparent);
}

.divider-star {
  font-size: 0.8rem;
  animation: starRotate 3s linear infinite;
}

@keyframes starRotate {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

@keyframes pulse {
  0%, 100% { transform: scale(1); opacity: 1; }
  50% { transform: scale(1.2); opacity: 0.6; }
}

/* ==================== CARD PRINCIPAL MEJORADA ==================== */
.glass-card.perfil-card {
  position: relative;
  z-index: 2;
  padding: 2.5rem;
  background: var(--purple-surface);
  backdrop-filter: blur(15px);
  border: 1px solid var(--border-soft);
  border-radius: var(--border-radius);
  transition: var(--transition);
  overflow: hidden;
}

.glass-card.perfil-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.05), transparent);
  transition: left 0.5s;
}

.glass-card.perfil-card:hover::before {
  left: 100%;
}

.glass-card.perfil-card:hover {
  border-color: var(--purple-light);
  transform: translateY(-4px);
  box-shadow: 0 25px 45px -20px rgba(139, 92, 246, 0.3);
}

/* ==================== ORBE DECORATIVO MEJORADO ==================== */
.card-orb {
  position: absolute;
  top: -20px;
  right: -20px;
  width: 100px;
  height: 100px;
  pointer-events: none;
  z-index: 1;
}

.orb-inner {
  position: relative;
  width: 100%;
  height: 100%;
  background: radial-gradient(circle, rgba(139, 92, 246, 0.25), transparent 70%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.orb-ring {
  position: absolute;
  inset: -5px;
  border-radius: 50%;
  border: 1px solid rgba(139, 92, 246, 0.4);
  animation: ringRotate 8s linear infinite;
}

@keyframes ringRotate {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.orb-emoji {
  font-size: 2rem;
  filter: drop-shadow(0 0 15px rgba(139, 92, 246, 0.6));
  animation: orbPulse 2s ease-in-out infinite;
  z-index: 2;
}

@keyframes orbPulse {
  0%, 100% { transform: scale(1); opacity: 0.8; }
  50% { transform: scale(1.1); opacity: 1; }
}

/* ==================== AVATAR MEJORADO ==================== */
.perfil-avatar {
  display: flex;
  align-items: center;
  gap: 1.8rem;
  margin-bottom: 2rem;
  padding-bottom: 1.5rem;
  border-bottom: 1px solid var(--border-soft);
  position: relative;
  z-index: 2;
}

.avatar-container {
  position: relative;
  width: 90px;
  height: 90px;
}

.avatar-aura {
  position: absolute;
  inset: -8px;
  border-radius: 50%;
  background: radial-gradient(circle, var(--purple-glow), transparent 70%);
  animation: auraPulse 3s infinite;
}

.avatar-ring {
  position: absolute;
  inset: -12px;
  border-radius: 50%;
  border: 1px dashed rgba(139, 92, 246, 0.5);
  animation: ringRotateSlow 20s linear infinite;
}

@keyframes ringRotateSlow {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.avatar-circle {
  position: relative;
  width: 100%;
  height: 100%;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--purple-mid), var(--purple-soft));
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 0 30px rgba(139, 92, 246, 0.4);
  z-index: 2;
}

.avatar-initials {
  font-size: 1.8rem;
  font-weight: 800;
  color: white;
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
}

@keyframes auraPulse {
  0%, 100% { transform: scale(1); opacity: 0.5; }
  50% { transform: scale(1.15); opacity: 0.2; }
}

.perfil-avatar__name {
  font-size: 1.4rem;
  font-weight: 800;
  background: linear-gradient(135deg, #fff, var(--purple-light));
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  margin: 0 0 0.5rem;
}

.perfil-avatar__badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 0.3rem 1rem;
  border-radius: 30px;
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 1px;
}

.badge-premium {
  background: linear-gradient(135deg, rgba(139, 92, 246, 0.15), rgba(139, 92, 246, 0.05));
  border: 1px solid var(--purple-light);
  color: var(--purple-light);
  box-shadow: 0 0 10px rgba(139, 92, 246, 0.2);
}

.badge-free {
  background: rgba(156, 163, 175, 0.1);
  border: 1px solid var(--text-muted);
  color: var(--text-muted);
}

.badge-dot-small {
  width: 8px;
  height: 8px;
  border-radius: 50%;
}

.dot-premium {
  background: var(--purple-light);
  box-shadow: 0 0 8px var(--purple-light);
  animation: pulse 1.5s infinite;
}

.dot-free {
  background: var(--text-muted);
}

/* ==================== FORMULARIO MEJORADO ==================== */
.perfil-form-container {
  position: relative;
  z-index: 2;
}

.perfil-form {
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
  margin-bottom: 2rem;
}

.perfil-card :deep(.cosmic-input-wrapper) {
  width: 100%;
}

.perfil-card :deep(.cosmic-input .q-field__control) {
  background: rgba(0, 0, 0, 0.3) !important;
  border: 1px solid var(--border-soft) !important;
  border-radius: 16px !important;
  min-height: 50px !important;
  transition: var(--transition) !important;
}

.perfil-card :deep(.cosmic-input .q-field--focused .q-field__control) {
  border-color: var(--purple-light) !important;
  box-shadow: 0 0 20px var(--purple-glow) !important;
  background: rgba(0, 0, 0, 0.4) !important;
}

.perfil-card :deep(.cosmic-input .q-field__native) {
  color: white !important;
  font-size: 0.9rem !important;
  padding: 0 1rem !important;
}

.perfil-card :deep(.cosmic-input .q-field__native::placeholder) {
  color: rgba(156, 163, 175, 0.5) !important;
}

.perfil-card :deep(.cosmic-input__label) {
  color: var(--purple-light) !important;
  font-size: 0.7rem !important;
  letter-spacing: 1px !important;
  margin-bottom: 0.5rem !important;
  font-weight: 600 !important;
}

.perfil-card :deep(.cosmic-input__icon) {
  color: var(--purple-light) !important;
  font-size: 1.2rem !important;
}

/* ==================== BOTÓN MEJORADO ==================== */
.perfil-actions {
  margin-top: 0.5rem;
}

.perfil-actions :deep(.cosmic-btn) {
  background: linear-gradient(135deg, var(--purple-mid), var(--purple-soft)) !important;
  border-radius: 16px !important;
  min-height: 52px !important;
  font-size: 0.85rem !important;
  font-weight: 800 !important;
  letter-spacing: 1px !important;
  box-shadow: 0 10px 25px -8px rgba(107, 70, 193, 0.4) !important;
  transition: var(--transition) !important;
  position: relative;
  overflow: hidden;
}

.perfil-actions :deep(.cosmic-btn::before) {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
  transition: left 0.5s;
}

.perfil-actions :deep(.cosmic-btn:hover::before) {
  left: 100%;
}

.perfil-actions :deep(.cosmic-btn:hover) {
  transform: translateY(-2px) !important;
  box-shadow: 0 15px 30px -10px rgba(107, 70, 193, 0.5) !important;
}

/* ==================== ENERGY SECTION MEJORADA ==================== */
.energy-section {
  margin-top: 2rem;
  padding-top: 1.5rem;
  border-top: 1px solid var(--border-soft);
  position: relative;
  z-index: 2;
}

.energy-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.8rem;
}

.energy-label {
  display: flex;
  align-items: center;
  gap: 6px;
  color: var(--text-muted);
  font-size: 0.7rem;
  letter-spacing: 1px;
  font-weight: 600;
}

.energy-icon {
  font-size: 0.8rem;
  animation: energyPulse 2s infinite;
}

@keyframes energyPulse {
  0%, 100% { opacity: 0.5; }
  50% { opacity: 1; text-shadow: 0 0 5px #fbbf24; }
}

.energy-value {
  color: var(--purple-light);
  font-weight: 800;
  font-size: 1rem;
  text-shadow: 0 0 8px var(--purple-glow);
}

.energy-track {
  height: 8px;
  background: rgba(0, 0, 0, 0.4);
  border-radius: 4px;
  overflow: hidden;
  border: 1px solid var(--border-soft);
}

.energy-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--purple-mid), var(--purple-light), var(--accent-pink));
  border-radius: 4px;
  position: relative;
  transition: width 0.6s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 0 10px var(--purple-glow);
}

.energy-glow {
  position: absolute;
  top: 0;
  right: 0;
  width: 30px;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent);
  animation: glowMove 2s linear infinite;
}

.energy-particle {
  position: absolute;
  top: -2px;
  right: 0;
  width: 4px;
  height: 12px;
  background: white;
  border-radius: 2px;
  opacity: 0.8;
  filter: blur(2px);
  animation: particleMove 1.5s linear infinite;
}

@keyframes glowMove {
  from { transform: translateX(-100%); }
  to { transform: translateX(400%); }
}

@keyframes particleMove {
  0% { transform: translateX(0); opacity: 0.8; }
  100% { transform: translateX(50px); opacity: 0; }
}

/* ==================== BACK LINK MEJORADO ==================== */
.perfil-back {
  text-align: center;
  margin-top: 2rem;
  position: relative;
  z-index: 2;
}

.back-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: var(--text-muted);
  text-decoration: none;
  font-size: 0.8rem;
  padding: 0.6rem 1.2rem;
  border-radius: 40px;
  border: 1px solid var(--border-soft);
  transition: var(--transition);
  background: rgba(0, 0, 0, 0.2);
}

.back-link:hover {
  border-color: var(--purple-light);
  color: var(--purple-light);
  transform: translateX(-5px);
  box-shadow: 0 0 20px rgba(139, 92, 246, 0.2);
  background: rgba(139, 92, 246, 0.05);
}

/* ==================== RESPONSIVE ==================== */
@media (max-width: 520px) {
  .cosmic-user-perfil {
    padding: 1rem;
  }

  .glass-card.perfil-card {
    padding: 1.5rem;
  }

  .title-gradient {
    font-size: 1.5rem;
  }

  .title-emoji {
    font-size: 1.5rem;
  }

  .perfil-avatar {
    flex-direction: column;
    text-align: center;
  }

  .avatar-container {
    width: 80px;
    height: 80px;
  }

  .avatar-initials {
    font-size: 1.5rem;
  }

  .perfil-avatar__name {
    font-size: 1.2rem;
  }

  .card-orb {
    width: 70px;
    height: 70px;
    top: -10px;
    right: -10px;
  }

  .orb-emoji {
    font-size: 1.4rem;
  }

  .header-badge {
    font-size: 0.6rem;
    padding: 0.4rem 1rem;
  }

  .divider-line {
    width: 40px;
  }
}
</style>