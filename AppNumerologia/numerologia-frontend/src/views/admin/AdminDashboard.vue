<template>
  <div class="cosmic-admin-dashboard">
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
    <div class="dashboard-header">
      <div class="header-badge">
        <span class="badge-dot"></span>
        <span>PORTAL DE CONTROL</span>
      </div>
      <h1 class="dashboard-header__title">
        <span class="title-gradient">Portal del Administrador</span>
        <span class="title-emoji">⚡</span>
      </h1>
      <p class="dashboard-header__desc">
        Bienvenido al nexo de control. Gestiona el destino de la plataforma desde aquí.
      </p>
      <div class="dashboard-header__line"></div>
    </div>

    <!-- Cards de acceso rápido -->
    <div class="dashboard-cards glass-shell">
      <router-link to="/admin/pagos" class="glass-card dashboard-card dashboard-card--pagos">
        <div class="card-glow"></div>
        <span class="dashboard-card__chip">Acceso rapido</span>
        <div class="dashboard-card__icon">
          <q-icon name="payments" size="32px" />
        </div>
        <h3 class="dashboard-card__title">Ver Pagos</h3>
        <p class="dashboard-card__desc">Historial de transacciones y ofrendas digitales.</p>
        <div class="dashboard-card__arrow">
          <span>→</span>
        </div>
      </router-link>

      <router-link to="/admin/usuarios" class="glass-card dashboard-card dashboard-card--usuarios">
        <div class="card-glow"></div>
        <span class="dashboard-card__chip">Acceso rapido</span>
        <div class="dashboard-card__icon">
          <q-icon name="people" size="32px" />
        </div>
        <h3 class="dashboard-card__title">Ver Usuarios</h3>
        <p class="dashboard-card__desc">Almas registradas y perfiles astrales.</p>
        <div class="dashboard-card__arrow">
          <span>→</span>
        </div>
      </router-link>
    </div>

    <!-- Stats footer -->
    <div class="dashboard-stats" v-if="stats">
      <div class="stat-card stat-card--usuarios">
        <div class="stat-card__glow"></div>
        <div class="stat-card__content">
          <span class="stat-card__value">{{ stats.usuarios?.total || 0 }}</span>
          <span class="stat-card__label">Total Almas</span>
          <span class="stat-card__trend">✦ registradas</span>
        </div>
      </div>

      <div class="stat-card stat-card--pagos">
        <div class="stat-card__glow"></div>
        <div class="stat-card__content">
          <span class="stat-card__value">{{ stats.pagos?.total || 0 }}</span>
          <span class="stat-card__label">Transacciones</span>
          <span class="stat-card__trend">📊 completadas</span>
        </div>
      </div>

      <div class="stat-card stat-card--ingresos">
        <div class="stat-card__glow"></div>
        <div class="stat-card__content">
          <span class="stat-card__value">${{ formatNumber(stats.pagos?.ingresoTotal || 0) }}</span>
          <span class="stat-card__label">Ingresos Totales</span>
          <span class="stat-card__trend">💰 acumulados</span>
        </div>
      </div>
    </div>

    <p v-if="stats" class="stats-footnote">Resumen administrativo en tiempo real</p>

    <!-- Loading -->
    <div v-if="loading" class="cosmic-loading">
      <div class="loading-orb">
        <q-spinner-dots color="#8b5cf6" size="40px" />
      </div>
      <p>Consultando el cosmos...</p>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { getData } from "@/services/apiClient.js";

const stats = ref(null);
const loading = ref(true);

const formatNumber = (num) => {
  return new Intl.NumberFormat('es-CO').format(num);
};

onMounted(async () => {
  try {
    const res = await getData("admin/dashboard");
    stats.value = res.estadisticas;
  } catch (error) {
    console.error("Error al cargar dashboard:", error);
  } finally {
    loading.value = false;
  }
});
</script>

<style scoped>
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

.cosmic-admin-dashboard {
  max-width: 1000px;
  margin: 0 auto;
  padding: 2rem;
  background: radial-gradient(circle at 20% 30%, #0f0a1f, #050510);
  min-height: 100vh;
  position: relative;
}

.cosmic-admin-dashboard::before {
  content: "";
  position: absolute;
  top: 6.5rem;
  left: 50%;
  transform: translateX(-50%);
  width: min(820px, 92%);
  height: 240px;
  background: radial-gradient(circle, rgba(139, 92, 246, 0.14) 0%, rgba(139, 92, 246, 0) 70%);
  pointer-events: none;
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

/* Header */
.dashboard-header {
  position: relative;
  z-index: 2;
  text-align: center;
  margin-bottom: 3rem;
  padding-bottom: 1.15rem;
}

.header-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 0.4rem 1.2rem;
  background: rgba(139, 92, 246, 0.12);
  border: 1px solid var(--border-soft);
  border-radius: 40px;
  color: var(--purple-light);
  font-size: 0.7rem;
  font-weight: 500;
  letter-spacing: 1px;
  margin-bottom: 1rem;
}

.badge-dot {
  width: 6px;
  height: 6px;
  background: var(--accent-gold);
  border-radius: 50%;
  animation: pulse 1.5s infinite;
}

.dashboard-header__title {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  margin: 0 0 0.5rem;
}

.title-gradient {
  font-size: 2.2rem;
  font-weight: 700;
  background: linear-gradient(135deg, #fff, var(--purple-light));
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.title-emoji {
  font-size: 2rem;
  animation: float-emoji 3s infinite;
}

@keyframes float-emoji {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-4px); }
}

.dashboard-header__desc {
  color: var(--text-soft);
  font-size: 0.9rem;
  max-width: 500px;
  margin: 0 auto;
}

.dashboard-header__line {
  width: 90px;
  height: 3px;
  margin: 1rem auto 0;
  border-radius: 999px;
  background: linear-gradient(90deg, transparent, var(--purple-light), transparent);
}

/* Cards de acceso rápido */
.dashboard-cards {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 2rem;
  margin-bottom: 3rem;
  position: relative;
  z-index: 2;
}

.glass-shell {
  padding: 0.9rem;
  border-radius: 20px;
  border: 1px solid rgba(139, 92, 246, 0.2);
  background: linear-gradient(145deg, rgba(24, 16, 48, 0.68), rgba(12, 9, 28, 0.56));
  backdrop-filter: blur(12px);
}

/* Glass card base */
.glass-card {
  background: linear-gradient(155deg, rgba(30, 19, 58, 0.9), rgba(14, 10, 32, 0.84));
  backdrop-filter: blur(12px);
  border: 1px solid var(--border-soft);
  border-radius: var(--border-radius);
  transition: var(--transition);
  position: relative;
  overflow: hidden;
}

.glass-card:hover {
  border-color: var(--purple-light);
  box-shadow: 0 24px 42px -22px rgba(139, 92, 246, 0.45);
  transform: translateY(-3px);
}

.dashboard-card {
  padding: 1.8rem;
  text-align: center;
  text-decoration: none;
  display: flex;
  flex-direction: column;
  align-items: center;
  cursor: pointer;
}

.dashboard-card__chip {
  align-self: flex-start;
  font-size: 0.63rem;
  font-weight: 700;
  letter-spacing: 0.4px;
  color: var(--text-soft);
  border: 1px solid rgba(139, 92, 246, 0.3);
  background: rgba(139, 92, 246, 0.14);
  border-radius: 999px;
  padding: 0.2rem 0.6rem;
  margin-bottom: 0.95rem;
}

.card-glow {
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at 50% 0%, var(--purple-glow-soft), transparent 70%);
  opacity: 0;
  transition: opacity 0.3s;
}

.dashboard-card:hover .card-glow {
  opacity: 1;
}

.dashboard-card__icon {
  width: 80px;
  height: 80px;
  border-radius: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1.5rem;
  transition: transform 0.3s;
}

.dashboard-card--pagos .dashboard-card__icon {
  background: rgba(139, 92, 246, 0.15);
  border: 1px solid var(--border-soft);
  color: var(--purple-light);
}

.dashboard-card--usuarios .dashboard-card__icon {
  background: rgba(245, 158, 11, 0.15);
  border: 1px solid rgba(245, 158, 11, 0.3);
  color: var(--accent-gold-light);
}

.dashboard-card:hover .dashboard-card__icon {
  transform: scale(1.05) translateY(-2px);
}

.dashboard-card__title {
  font-size: 1.1rem;
  font-weight: 700;
  color: white;
  margin: 0 0 0.5rem;
  letter-spacing: 1px;
}

.dashboard-card__desc {
  font-size: 0.8rem;
  color: var(--text-soft);
  margin: 0 0 1rem;
  line-height: 1.5;
}

.dashboard-card__arrow {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: rgba(139, 92, 246, 0.15);
  border: 1px solid var(--border-soft);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--purple-light);
  transition: var(--transition);
}

.dashboard-card:hover .dashboard-card__arrow {
  transform: translateX(4px);
  background: rgba(139, 92, 246, 0.25);
  border-color: var(--purple-light);
}

/* Stats cards */
.dashboard-stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
  position: relative;
  z-index: 2;
  margin-top: 1rem;
}

.stat-card {
  position: relative;
  padding: 1.5rem;
  border-radius: 20px;
  overflow: hidden;
  transition: var(--transition);
  background: linear-gradient(155deg, rgba(33, 21, 63, 0.9), rgba(15, 10, 31, 0.86));
  backdrop-filter: blur(12px);
  border: 1px solid var(--border-soft);
  text-align: center;
}

.stat-card:hover {
  border-color: var(--purple-light);
  box-shadow: 0 24px 44px -24px rgba(139, 92, 246, 0.45);
}

.stat-card__glow {
  position: absolute;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background: radial-gradient(circle, rgba(139, 92, 246, 0.1), transparent 70%);
  opacity: 0;
  transition: opacity 0.3s;
}

.stat-card:hover .stat-card__glow {
  opacity: 1;
}

.stat-card__content {
  position: relative;
  z-index: 1;
}

.stat-card__value {
  display: block;
  font-size: clamp(1.75rem, 2.8vw, 2.25rem);
  font-weight: 700;
  margin-bottom: 0.5rem;
}

.stats-footnote {
  position: relative;
  z-index: 2;
  margin-top: 0.85rem;
  text-align: center;
  color: var(--text-muted);
  font-size: 0.76rem;
  letter-spacing: 0.25px;
}

.stat-card--usuarios .stat-card__value {
  color: var(--purple-light);
  text-shadow: 0 0 20px rgba(139, 92, 246, 0.5);
}

.stat-card--pagos .stat-card__value {
  color: var(--accent-gold-light);
  text-shadow: 0 0 20px rgba(245, 158, 11, 0.5);
}

.stat-card--ingresos .stat-card__value {
  color: #22c55e;
  text-shadow: 0 0 20px rgba(34, 197, 94, 0.5);
}

.stat-card__label {
  display: block;
  color: var(--text-muted);
  font-size: 0.7rem;
  margin-bottom: 0.25rem;
  letter-spacing: 0.5px;
}

.stat-card__trend {
  font-size: 0.65rem;
  color: var(--text-muted);
  opacity: 0.7;
}

/* Loading */
.cosmic-loading {
  position: relative;
  z-index: 2;
  text-align: center;
  padding: 3rem;
  background: var(--purple-surface);
  backdrop-filter: blur(12px);
  border: 1px solid var(--border-soft);
  border-radius: var(--border-radius);
  margin-top: 2rem;
}

.loading-orb {
  width: 60px;
  height: 60px;
  margin: 0 auto 1rem;
  border-radius: 50%;
  background: rgba(139, 92, 246, 0.1);
  display: flex;
  align-items: center;
  justify-content: center;
  animation: orbPulse 2s infinite;
}

.cosmic-loading p {
  color: var(--text-muted);
  font-size: 0.85rem;
  margin: 0;
}

/* Animaciones */
@keyframes pulse {
  0%, 100% { transform: scale(1); opacity: 1; }
  50% { transform: scale(1.1); opacity: 0.6; }
}

@keyframes orbPulse {
  0%, 100% { transform: scale(1); opacity: 0.8; }
  50% { transform: scale(1.05); opacity: 1; }
}

/* Responsive */
@media (max-width: 768px) {
  .cosmic-admin-dashboard {
    padding: 1rem;
  }

  .title-gradient {
    font-size: 1.6rem;
  }

  .title-emoji {
    font-size: 1.5rem;
  }

  .dashboard-cards {
    grid-template-columns: 1fr;
    gap: 1rem;
    padding: 0.7rem;
  }

  .dashboard-stats {
    grid-template-columns: 1fr;
    gap: 1rem;
  }

  .dashboard-card {
    padding: 1.5rem;
  }

  .dashboard-card__icon {
    width: 60px;
    height: 60px;
  }

  .stat-card__value {
    font-size: 1.8rem;
  }
}
</style>