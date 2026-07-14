<template>
  <div class="cosmic-user-dashboard">
    <!-- Capa de Fondo Estelar Dinámica MEJORADA -->
    <div class="stars-container">
      <div class="stars"></div>
      <div class="stars2"></div>
      <div class="stars3"></div>
      <div class="nebula"></div>
      <div class="aurora"></div>
    </div>

    <!-- Contenido Principal -->
    <div class="dashboard-content animate-fade-in">
      
      <!-- Cabecera de Bienvenida MEJORADA -->
      <header class="welcome-header">
        <div class="date-badge">
          <div class="badge-glow"></div>
          <q-icon name="event" size="14px" />
          <span>{{ currentDate }}</span>
        </div>
        <h1 class="text-mystical main-title glitch-text" data-text="Bienvenido,">
          Bienvenido, <span class="name-gradient">{{ authStore.nombreUsuario }}</span>
          <span class="title-cursor">.</span>
        </h1>
        <p class="subtitle">🌟 Descubre lo que los astros han escrito para ti hoy 🌟</p>
        <div class="header-divider">
          <div class="divider-line"></div>
          <div class="divider-star">✨</div>
          <div class="divider-line"></div>
        </div>
      </header>

      <!-- Sección de Orbes de Lectura MEJORADA -->
      <section class="orbs-section" v-if="!lecturaPrincipal && !lecturaSecundaria">
        <div class="orbs-container">
          <!-- Orbe Principal -->
          <div 
            class="mystic-orb-wrapper principal" 
            @click="handleLecturaPrincipal"
            :class="{ 'is-loading': generando }"
          >
            <div class="orb-aura"></div>
            <div class="orb-ring"></div>
            <div class="orb-inner">
              <div class="orb-content">
                <div v-if="!generando" class="orb-icon">🔮</div>
                <q-spinner-orbit v-else size="48px" color="white" />
                <span class="orb-label">LECTURA<br>PRINCIPAL</span>
                <div class="orb-badge">GRATUITA</div>
              </div>
            </div>
            <div class="orb-glow"></div>
          </div>

          <!-- Orbe Secundario (Premium) -->
          <div 
            class="mystic-orb-wrapper secondary" 
            @click="handleLecturaSecundaria"
            :class="{ 'is-loading': generandoSec }"
          >
            <div class="orb-aura secondary"></div>
            <div class="orb-ring secondary"></div>
            <div class="orb-inner secondary">
              <div class="orb-content">
                <div v-if="!generandoSec" class="orb-icon">✨</div>
                <q-spinner-orbit v-else size="48px" color="white" />
                <span class="orb-label">LECTURA<br>SECUNDARIA</span>
                <div class="orb-badge premium">PREMIUM</div>
              </div>
            </div>
            <div class="orb-glow secondary"></div>
          </div>
        </div>
        <p class="orbs-hint">
          <span class="hint-icon">⚡</span>
          Haz clic en un orbe para canalizar tu energía
          <span class="hint-icon">⚡</span>
        </p>
      </section>

      <!-- Grid de Dashboard -->
      <div class="dashboard-grid">
        
        <!-- Columna Izquierda: Lecturas y Actividad -->
        <div class="main-column">
          <!-- Lecturas Recientes MEJORADAS -->
          <section class="readings-section" v-if="lecturasDisponibles.length > 0">
            <div class="section-title-group">
              <div class="title-icon-wrapper">
                <q-icon name="auto_awesome" color="amber" size="24px" />
                <div class="title-icon-pulse"></div>
              </div>
              <h2 class="section-title">Tus Lecturas Activas</h2>
              <div class="title-line"></div>
            </div>

            <div class="readings-list">
              <div 
                v-for="lectura in lecturasDisponibles" 
                :key="lectura.id" 
                class="reading-artifact glass-card"
                @click="openModal(lectura)"
              >
                <div class="artifact-glow"></div>
                <div class="artifact-shine"></div>
                <div class="artifact-icon">
                  <span>{{ lectura.tipo === 'principal' ? '🔮' : '✨' }}</span>
                </div>
                <div class="artifact-body">
                  <div class="artifact-header">
                    <span class="artifact-type">
                      <span class="type-dot"></span>
                      {{ lectura.tipo === 'principal' ? 'Esencia Vital' : 'Camino Mágico' }}
                    </span>
                    <span class="artifact-date">
                      <span class="date-icon">📅</span>
                      Revelada hoy
                    </span>
                  </div>
                  <p class="artifact-preview">{{ lectura.contenido?.substring(0, 120) }}...</p>
                  <div class="artifact-footer">
                    <span class="read-more">
                      Continuar leyendo ✦
                    </span>
                  </div>
                </div>
                <div class="artifact-border"></div>
              </div>
            </div>
          </section>

          <!-- Estado de Membresía / Promo MEJORADO -->
          <section v-if="!isActive" class="promo-section glass-card">
            <div class="promo-glow"></div>
            <div class="promo-content">
              <div class="promo-icon">💎</div>
              <div class="promo-text">
                <h3>Desbloquea tu Destino Completo</h3>
                <p>Las lecturas secundarias y el historial extendido solo están disponibles para miembros Premium.</p>
              </div>
              <q-btn 
                unelevated 
                class="promo-btn"
                label="Hacerse Premium" 
                icon="workspace_premium"
                @click="router.push('/usuario/membresia')"
              />
            </div>
          </section>
        </div>

        <!-- Columna Derecha: Perfil y Stats MEJORADA -->
        <aside class="side-column">
          <div class="profile-plate glass-card">
            <div class="plate-decoration top">
              <div class="deco-sparkle"></div>
            </div>
            <div class="profile-avatar">
              <div class="avatar-ring"></div>
              <div class="avatar-ring-secondary"></div>
              <span class="avatar-initial">{{ authStore.nombreUsuario?.[0] }}</span>
              <div class="avatar-glow"></div>
            </div>
            <div class="profile-info">
              <h3 class="profile-name">{{ authStore.nombreUsuario }}</h3>
              <div class="profile-status" :class="{ 'is-premium': isActive }">
                <span class="status-dot"></span>
                {{ isActive ? 'Miembro Premium' : 'Comprar Premium' }}
              </div>
            </div>
            
            <div class="profile-details">
              <div class="detail-item">
                <span class="detail-label">Email</span>
                <span class="detail-value">{{ authStore.usuario?.email }}</span>
              </div>
              <div class="detail-item">
                <span class="detail-label">Vibración Numérica</span>
                <span class="detail-value text-gold">
                  <span class="vibration-dot"></span>
                  Activa ✦
                </span>
              </div>
            </div>

            <q-btn 
              flat 
              dense 
              class="edit-profile-btn" 
              label="Editar Perfil" 
              icon="settings"
              to="/usuario/perfil"
            />
            <div class="plate-decoration bottom">
              <div class="deco-sparkle"></div>
            </div>
          </div>

          <!-- Mini Tip Cósmico MEJORADO -->
          <div class="cosmic-tip glass-card">
            <div class="tip-glow"></div>
            <div class="tip-icon">💡</div>
            <p>"Tus números no definen tu destino, <span class="tip-highlight">lo iluminan</span>."</p>
          </div>
        </aside>

      </div>
    </div>

    <!-- Modal de Lectura (Artifact Viewer) MEJORADO -->
    <q-dialog 
      v-model="showReadingModal" 
      maximized
      transition-show="scale" 
      transition-hide="scale"
    >
      <q-card class="reading-viewer">
        <div class="viewer-bg"></div>
        <div class="viewer-stars"></div>
        
        <div class="viewer-header">
          <q-btn flat round icon="close" color="white" v-close-popup class="close-viewer" />
          <div class="viewer-title-group">
            <div class="viewer-badge">
              <span class="badge-icon">🔮</span>
              {{ lecturaModal?.tipo === 'principal' ? 'SAGRADO' : 'MÍSTICO' }}
              <span class="badge-icon">✨</span>
            </div>
            <h2 class="viewer-title">{{ lecturaModal?.tipo === 'principal' ? 'Tu Mapa Esencial' : 'Revelación Secundaria' }}</h2>
            <div class="viewer-divider"></div>
          </div>
        </div>

        <div class="viewer-content-container">
          <div class="scroll-artifact">
            <div class="scroll-header">
              <div class="scroll-header-line"></div>
              <div class="scroll-header-symbol">☾</div>
              <div class="scroll-header-line"></div>
            </div>
            <div class="scroll-body" v-html="formattedModalContent"></div>
            <div class="scroll-footer">
              <div class="scroll-footer-line"></div>
              <div class="scroll-footer-symbol">☽</div>
              <div class="scroll-footer-line"></div>
            </div>
          </div>
        </div>

        <div class="viewer-actions">
          <q-btn 
            unelevated 
            class="action-btn share" 
            icon="share" 
            label="Compartir" 
          />
          <q-btn 
            outline 
            class="action-btn close" 
            label="Cerrar Revelación" 
            v-close-popup 
          />
        </div>
      </q-card>
    </q-dialog>
  </div>
</template>

<script setup>
// TODO EL SCRIPT QUEDA IGUAL, NO CAMBIA NADA
import { ref, computed, onMounted } from "vue";
import { useRouter } from "vue-router";
import { useAuthStore } from "@/store/auth.js";
import { getData, postData } from "@/services/apiClient.js";
import { useNotifications } from "@/composables/useNotifications.js";

const router = useRouter();
const authStore = useAuthStore();
const notify = useNotifications();

const lecturaPrincipal = ref(null);
const lecturaSecundaria = ref(null);
const generando = ref(false);
const generandoSec = ref(false);
const showReadingModal = ref(false);
const lecturaModal = ref(null);

const lecturasDisponibles = computed(() => {
  const arr = [];
  if (lecturaPrincipal.value) arr.push({ ...lecturaPrincipal.value, id: 'principal' });
  if (lecturaSecundaria.value) arr.push({ ...lecturaSecundaria.value, id: 'secundaria' });
  return arr;
});

const isActive = ref(false);

const currentDate = computed(() => {
  return new Date().toLocaleDateString("es-CO", {
    weekday: "long", year: "numeric", month: "long", day: "numeric",
  }).toUpperCase();
});

async function handleLecturaPrincipal() {
  if (generando.value) return;
  const userId = authStore.usuario?.id || authStore.usuario?._id;
  if (!userId) return notify.error("Inicia sesión para continuar.");
  
  generando.value = true;
  try {
    const res = await getData(`lecturas/usuario/${userId}`);
    const existing = res.data?.find(l => l.tipo === "principal");
    if (existing) {
      lecturaPrincipal.value = existing;
      openModal(existing);
    } else {
      const newRes = await postData(`lecturas/principal/${userId}`);
      lecturaPrincipal.value = newRes.data;
      openModal(newRes.data);
      notify.success("✦ Tu mapa esencial ha sido revelado");
    }
  } catch (err) {
    notify.error("Las estrellas están nubladas. Intenta de nuevo.");
  } finally { generando.value = false; }
}

async function handleLecturaSecundaria() {
  if (generandoSec.value) return;
  if (!isActive.value) return router.push("/usuario/membresia");

  const userId = authStore.usuario?.id || authStore.usuario?._id;
  generandoSec.value = true;
  try {
    const res = await postData(`lecturas/secundaria/${userId}`);
    lecturaSecundaria.value = res.data;
    openModal(res.data);
    notify.success("✦ Nueva revelación desbloqueada");
  } catch (err) {
    notify.error("Error al canalizar la lectura secundaria.");
  } finally { generandoSec.value = false; }
}

function openModal(lectura) {
  lecturaModal.value = lectura;
  showReadingModal.value = true;
}

const formattedModalContent = computed(() => {
  if (!lecturaModal.value?.contenido) return "";
  let text = lecturaModal.value.contenido;

  text = text.replace(/\*\*(.+?)\*\*/g, '<strong class="mystic-bold">$1</strong>');
  text = text.replace(/^### (.+)$/gm, '<h3 class="mystic-h3">$1</h3>');
  text = text.replace(/^## (.+)$/gm, '<h2 class="mystic-h2">$1</h2>');
  text = text.replace(/\n\n/g, '</p><p class="mystic-p">');
  text = text.replace(/\n/g, '<br>');

  return `<div class="mystic-content"><p class="mystic-p">${text}</p></div>`;
});

onMounted(async () => {
  const userId = authStore.usuario?.id || authStore.usuario?._id;

  if (!userId) return;

  try {
    const [lecturasRes, membresiaRes] = await Promise.all([
      getData(`lecturas/usuario/${userId}`),
      getData(`pagos/estado/${userId}`),
    ]);

    lecturaPrincipal.value = lecturasRes.data?.find(l => l.tipo === "principal");
    lecturaSecundaria.value = lecturasRes.data?.filter(l => l.tipo === "secundaria").pop();
    isActive.value = membresiaRes.data?.estadoMembresia === "activo";
  } catch (e) {
    isActive.value = false;
    console.error(e);
  }
});
</script>

<style scoped>
/* ==================== LAYOUT BASE ==================== */
.cosmic-user-dashboard {
  min-height: 100vh;
  position: relative;
  background: #050510;
  color: white;
  padding: 2rem 1rem;
  overflow-x: hidden;
}

.dashboard-content {
  max-width: 1200px;
  margin: 0 auto;
  position: relative;
  z-index: 10;
}

/* ==================== FONDO CÓSMICO MEJORADO ==================== */
.stars-container {
  position: fixed;
  inset: 0;
  z-index: 1;
  background: radial-gradient(circle at center, #1a0a2e 0%, #050510 100%);
  overflow: hidden;
}

.nebula {
  position: absolute;
  width: 100%;
  height: 100%;
  background: radial-gradient(circle at 20% 30%, rgba(124, 58, 237, 0.15) 0%, transparent 40%),
              radial-gradient(circle at 80% 70%, rgba(232, 132, 42, 0.1) 0%, transparent 40%);
  filter: blur(60px);
  animation: nebulaPulse 15s ease-in-out infinite;
}

.aurora {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 200px;
  background: linear-gradient(to top, rgba(124, 58, 237, 0.1), transparent);
  filter: blur(40px);
  animation: auroraWave 10s ease-in-out infinite;
}

@keyframes nebulaPulse {
  0%, 100% { opacity: 0.5; transform: scale(1); }
  50% { opacity: 0.8; transform: scale(1.1); }
}

@keyframes auroraWave {
  0%, 100% { transform: translateY(0) scaleX(1); opacity: 0.4; }
  50% { transform: translateY(-20px) scaleX(1.1); opacity: 0.6; }
}

.stars, .stars2, .stars3 {
  position: absolute;
  top: 0; left: 0; right: 0; bottom: 0;
  background: transparent;
}

.stars {
  background-image: radial-gradient(2px 2px at 20px 30px, #fff, transparent),
                    radial-gradient(1px 1px at 40px 70px, #a78bfa, transparent),
                    radial-gradient(1.5px 1.5px at 50px 160px, #c084fc, transparent);
  background-size: 200px 200px;
  background-repeat: repeat;
  opacity: 0.6;
  animation: starsMove 100s linear infinite;
}

.stars2 {
  background-image: radial-gradient(1px 1px at 80px 120px, #fbbf24, transparent);
  background-size: 300px 300px;
  background-repeat: repeat;
  opacity: 0.4;
  animation: starsMove 80s linear infinite reverse;
}

.stars3 {
  background-image: radial-gradient(1px 1px at 150px 200px, #ec4899, transparent);
  background-size: 400px 400px;
  background-repeat: repeat;
  opacity: 0.3;
  animation: starsMove 120s linear infinite;
}

@keyframes starsMove {
  from { transform: translateY(0); }
  to { transform: translateY(-2000px); }
}

/* ==================== CABECERA MEJORADA ==================== */
.welcome-header {
  text-align: center;
  margin-bottom: 4rem;
}

.date-badge {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 8px 20px;
  background: rgba(124, 58, 237, 0.15);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(124, 58, 237, 0.4);
  border-radius: 50px;
  font-size: 0.75rem;
  letter-spacing: 1px;
  color: #c084fc;
  margin-bottom: 1.5rem;
  overflow: hidden;
}

.badge-glow {
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent);
  animation: badgeShine 4s infinite;
}

@keyframes badgeShine {
  0% { left: -100%; }
  50% { left: 100%; }
  100% { left: 100%; }
}

.main-title {
  font-size: clamp(2rem, 5vw, 3.8rem);
  margin-bottom: 0.5rem;
  font-weight: 800;
}

.glitch-text {
  position: relative;
  animation: glitch 3s infinite;
}

@keyframes glitch {
  0%, 100% { transform: skew(0deg, 0deg); text-shadow: none; }
  95% { transform: skew(0deg, 0deg); }
  96% { transform: skew(5deg, 2deg); text-shadow: -2px 0 #ff00de, 2px 0 #00ffff; }
  97% { transform: skew(-3deg, -1deg); text-shadow: 2px 0 #ff00de, -2px 0 #00ffff; }
}

.title-cursor {
  animation: blink 1s infinite;
}

@keyframes blink {
  0%, 50% { opacity: 1; }
  51%, 100% { opacity: 0; }
}

.name-gradient {
  background: linear-gradient(135deg, #a855f7 0%, #f59e0b 100%);
  background-size: 200% 200%;
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: gradientShift 5s ease infinite;
  display: inline-block;
}

@keyframes gradientShift {
  0%, 100% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
}

.subtitle {
  color: rgba(255, 255, 255, 0.7);
  font-size: 1.1rem;
  letter-spacing: 1px;
}

.header-divider {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 15px;
  margin: 1.5rem auto;
}

.divider-line {
  width: 80px;
  height: 1px;
  background: linear-gradient(90deg, transparent, #a855f7, #ec4899, transparent);
}

.divider-star {
  font-size: 1rem;
  animation: starRotate 3s linear infinite;
}

@keyframes starRotate {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

/* ==================== ORBES MEJORADOS ==================== */
.orbs-section {
  margin-bottom: 5rem;
  text-align: center;
}

.orbs-container {
  display: flex;
  justify-content: center;
  gap: 4rem;
  flex-wrap: wrap;
  margin-bottom: 2rem;
}

.mystic-orb-wrapper {
  position: relative;
  width: 220px;
  height: 220px;
  cursor: pointer;
  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}

.mystic-orb-wrapper:hover {
  transform: scale(1.08) translateY(-10px);
}

.orb-aura {
  position: absolute;
  inset: -20px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(168, 85, 247, 0.3) 0%, transparent 70%);
  animation: auraPulse 3s infinite;
  opacity: 0.6;
}

.orb-aura.secondary {
  background: radial-gradient(circle, rgba(245, 158, 11, 0.25) 0%, transparent 70%);
}

.orb-ring {
  position: absolute;
  inset: -8px;
  border-radius: 50%;
  border: 1px solid rgba(168, 85, 247, 0.4);
  animation: ringRotate 10s linear infinite;
}

.orb-ring.secondary {
  border-color: rgba(245, 158, 11, 0.4);
  animation-direction: reverse;
}

@keyframes ringRotate {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.orb-inner {
  position: relative;
  width: 100%;
  height: 100%;
  border-radius: 50%;
  background: linear-gradient(135deg, #2d1b4e 0%, #1a0a2e 100%);
  border: 2px solid rgba(168, 85, 247, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 0 40px rgba(124, 58, 237, 0.3), inset 0 0 20px rgba(124, 58, 237, 0.2);
  overflow: hidden;
  transition: all 0.3s;
}

.orb-inner.secondary {
  border-color: rgba(245, 158, 11, 0.5);
  box-shadow: 0 0 40px rgba(245, 158, 11, 0.2), inset 0 0 20px rgba(245, 158, 11, 0.1);
}

.orb-glow {
  position: absolute;
  inset: 0;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(168, 85, 247, 0.2), transparent);
  opacity: 0;
  transition: opacity 0.3s;
}

.mystic-orb-wrapper:hover .orb-glow {
  opacity: 1;
}

.orb-glow.secondary {
  background: radial-gradient(circle, rgba(245, 158, 11, 0.2), transparent);
}

.orb-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  z-index: 2;
}

.orb-icon {
  font-size: 3.5rem;
  filter: drop-shadow(0 0 15px rgba(168, 85, 247, 0.6));
  animation: orbFloat 3s ease-in-out infinite;
}

@keyframes orbFloat {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-5px); }
}

.orb-label {
  font-size: 0.75rem;
  font-weight: 800;
  letter-spacing: 2px;
  line-height: 1.3;
  color: #c4b5fd;
}

.orb-badge {
  font-size: 0.6rem;
  padding: 3px 12px;
  background: rgba(168, 85, 247, 0.2);
  border-radius: 20px;
  color: #c084fc;
  font-weight: 700;
}

.orb-badge.premium {
  background: rgba(245, 158, 11, 0.2);
  color: #fbbf24;
}

@keyframes auraPulse {
  0%, 100% { transform: scale(1); opacity: 0.3; }
  50% { transform: scale(1.15); opacity: 0.6; }
}

.orbs-hint {
  color: rgba(255, 255, 255, 0.4);
  font-size: 0.8rem;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
}

.hint-icon {
  font-size: 0.8rem;
  animation: hintPulse 2s infinite;
}

@keyframes hintPulse {
  0%, 100% { opacity: 0.5; }
  50% { opacity: 1; }
}

/* ==================== DASHBOARD GRID ==================== */
.dashboard-grid {
  display: grid;
  grid-template-columns: 1fr 360px;
  gap: 2rem;
}

.main-column {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

/* ==================== SECTION TITLE ==================== */
.section-title-group {
  display: flex;
  align-items: center;
  gap: 15px;
  margin-bottom: 1.5rem;
}

.title-icon-wrapper {
  position: relative;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.title-icon-pulse {
  position: absolute;
  inset: -5px;
  border-radius: 50%;
  background: rgba(245, 158, 11, 0.3);
  animation: iconPulse 2s infinite;
}

@keyframes iconPulse {
  0% { transform: scale(0.8); opacity: 0.5; }
  100% { transform: scale(1.3); opacity: 0; }
}

.section-title {
  font-size: 1.5rem;
  font-weight: 800;
  background: linear-gradient(135deg, #fff, #c4b5fd);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  margin: 0;
}

.title-line {
  flex: 1;
  height: 1px;
  background: linear-gradient(90deg, #a78bfa, transparent);
}

/* ==================== ARTIFACT CARDS MEJORADAS ==================== */
.readings-list {
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
}

.glass-card {
  background: linear-gradient(135deg, rgba(30, 20, 50, 0.7), rgba(20, 10, 40, 0.5));
  backdrop-filter: blur(12px);
  border: 1px solid rgba(139, 92, 246, 0.3);
  border-radius: 24px;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  overflow: hidden;
}

.glass-card:hover {
  border-color: rgba(139, 92, 246, 0.6);
  transform: translateY(-4px);
  box-shadow: 0 20px 40px -20px rgba(0, 0, 0, 0.5);
}

.reading-artifact {
  position: relative;
  display: flex;
  gap: 1.5rem;
  padding: 1.5rem;
  cursor: pointer;
  overflow: hidden;
}

.artifact-glow {
  position: absolute;
  top: 0;
  left: 0;
  width: 4px;
  height: 100%;
  background: linear-gradient(to bottom, #a855f7, #f59e0b, #ec4899);
}

.artifact-shine {
  position: absolute;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background: radial-gradient(circle, rgba(255,255,255,0.03), transparent);
  opacity: 0;
  transition: opacity 0.4s;
}

.reading-artifact:hover .artifact-shine {
  opacity: 1;
}

.artifact-border {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 2px;
  background: linear-gradient(90deg, transparent, #a78bfa, #ec4899, transparent);
  transform: scaleX(0);
  transition: transform 0.4s;
}

.reading-artifact:hover .artifact-border {
  transform: scaleX(1);
}

.artifact-icon {
  width: 65px;
  height: 65px;
  border-radius: 20px;
  background: linear-gradient(135deg, rgba(124, 58, 237, 0.15), rgba(124, 58, 237, 0.05));
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2rem;
  flex-shrink: 0;
  border: 1px solid rgba(168, 85, 247, 0.3);
}

.artifact-body {
  flex: 1;
}

.artifact-header {
  display: flex;
  justify-content: space-between;
  margin-bottom: 0.8rem;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.artifact-type {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-weight: 800;
  color: #c084fc;
  font-size: 0.8rem;
}

.type-dot {
  width: 6px;
  height: 6px;
  background: #c084fc;
  border-radius: 50%;
  box-shadow: 0 0 8px #c084fc;
}

.artifact-date {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 0.7rem;
  color: rgba(255, 255, 255, 0.4);
}

.artifact-preview {
  font-size: 0.9rem;
  color: rgba(255, 255, 255, 0.7);
  line-height: 1.6;
  margin-bottom: 1rem;
}

.artifact-footer {
  text-align: right;
}

.read-more {
  font-size: 0.8rem;
  font-weight: 700;
  color: #fbbf24;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  transition: gap 0.2s;
}

.reading-artifact:hover .read-more {
  gap: 10px;
  color: #fcd34d;
}

/* ==================== PROMO SECTION MEJORADA ==================== */
.promo-section {
  background: linear-gradient(135deg, rgba(45, 27, 78, 0.7), rgba(26, 10, 46, 0.5));
  border: 1px solid rgba(245, 158, 11, 0.3);
  position: relative;
  overflow: hidden;
}

.promo-glow {
  position: absolute;
  top: -50%;
  right: -20%;
  width: 200px;
  height: 200px;
  background: radial-gradient(circle, rgba(245, 158, 11, 0.15), transparent);
  filter: blur(30px);
}

.promo-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 2rem;
  position: relative;
  z-index: 2;
}

.promo-icon {
  font-size: 2.5rem;
  animation: promoFloat 3s ease-in-out infinite;
}

@keyframes promoFloat {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-5px); }
}

.promo-text h3 {
  font-size: 1.3rem;
  font-weight: 800;
  margin: 0 0 0.5rem;
  background: linear-gradient(135deg, #fbbf24, #f59e0b);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

.promo-text p {
  font-size: 0.9rem;
  color: rgba(255, 255, 255, 0.6);
  margin: 0;
}

.promo-btn {
  background: linear-gradient(135deg, #f59e0b, #d97706);
  color: #1a0a2e;
  font-weight: 800;
  padding: 0 2rem;
  height: 48px;
  border-radius: 30px;
  transition: all 0.3s;
}

.promo-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 25px -8px rgba(245, 158, 11, 0.4);
}

/* ==================== PROFILE PLATE MEJORADA ==================== */
.side-column {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.profile-plate {
  padding: 2rem;
  text-align: center;
  position: sticky;
  top: 2rem;
  background: linear-gradient(135deg, rgba(30, 20, 50, 0.8), rgba(20, 10, 40, 0.6));
}

.plate-decoration {
  position: absolute;
  left: 15%;
  right: 15%;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(168, 85, 247, 0.4), transparent);
}

.plate-decoration.top { top: 1rem; }
.plate-decoration.bottom { bottom: 1rem; }

.deco-sparkle {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  top: -8px;
  font-size: 0.6rem;
  color: #c084fc;
}

.profile-avatar {
  position: relative;
  width: 110px;
  height: 110px;
  margin: 0 auto 1.5rem;
}

.avatar-ring {
  position: absolute;
  inset: -8px;
  border: 2px dashed rgba(168, 85, 247, 0.5);
  border-radius: 50%;
  animation: rotate 20s linear infinite;
}

.avatar-ring-secondary {
  position: absolute;
  inset: -15px;
  border: 1px solid rgba(245, 158, 11, 0.3);
  border-radius: 50%;
  animation: rotateReverse 15s linear infinite;
}

@keyframes rotate {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

@keyframes rotateReverse {
  from { transform: rotate(360deg); }
  to { transform: rotate(0deg); }
}

.avatar-initial {
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, #7c3aed 0%, #4c1d95 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2.8rem;
  font-weight: 800;
  color: white;
  box-shadow: 0 0 30px rgba(124, 58, 237, 0.5);
  position: relative;
  z-index: 2;
}

.avatar-glow {
  position: absolute;
  inset: -10px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(124, 58, 237, 0.3), transparent);
  filter: blur(10px);
}

.profile-name {
  font-size: 1.4rem;
  font-weight: 800;
  margin: 0 0 0.5rem;
  background: linear-gradient(135deg, #fff, #c4b5fd);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

.profile-status {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 0.75rem;
  padding: 5px 15px;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 30px;
  color: rgba(255, 255, 255, 0.5);
}

.profile-status.is-premium {
  background: linear-gradient(135deg, rgba(245, 158, 11, 0.15), rgba(245, 158, 11, 0.05));
  color: #fbbf24;
  border: 1px solid rgba(245, 158, 11, 0.3);
}

.status-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: currentColor;
  animation: statusPulse 2s infinite;
}

@keyframes statusPulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.4; }
}

.profile-details {
  margin: 2rem 0;
  text-align: left;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.detail-item {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 8px 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
}

.detail-label {
  font-size: 0.65rem;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.4);
  letter-spacing: 1px;
}

.detail-value {
  font-size: 0.9rem;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 6px;
}

.text-gold {
  color: #fbbf24;
}

.vibration-dot {
  width: 6px;
  height: 6px;
  background: #fbbf24;
  border-radius: 50%;
  box-shadow: 0 0 8px #fbbf24;
}

.edit-profile-btn {
  width: 100%;
  color: rgba(255, 255, 255, 0.6);
  font-size: 0.8rem;
  font-weight: 600;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 30px;
  transition: all 0.3s;
}

.edit-profile-btn:hover {
  border-color: #a78bfa;
  color: #a78bfa;
  background: rgba(167, 139, 250, 0.1);
}

/* ==================== COSMIC TIP MEJORADA ==================== */
.cosmic-tip {
  padding: 1.2rem 1.5rem;
  display: flex;
  gap: 15px;
  align-items: center;
  position: relative;
  overflow: hidden;
}

.tip-glow {
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at 0% 50%, rgba(168, 85, 247, 0.1), transparent);
}

.tip-icon {
  font-size: 1.8rem;
  filter: drop-shadow(0 0 10px rgba(168, 85, 247, 0.5));
}

.cosmic-tip p {
  font-size: 0.85rem;
  font-style: italic;
  color: rgba(255, 255, 255, 0.6);
  margin: 0;
  line-height: 1.5;
}

.tip-highlight {
  color: #fbbf24;
  font-weight: 700;
  font-style: normal;
}

/* ==================== MODAL DE LECTURA MEJORADO ==================== */
.reading-viewer {
  background: #050510 !important;
  color: white;
  display: flex;
  flex-direction: column;
  position: relative;
}

.viewer-bg {
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at center, #1a0a2e 0%, #050510 100%);
  opacity: 0.9;
}

.viewer-stars {
  position: absolute;
  inset: 0;
  background-image: radial-gradient(1px 1px at 20px 30px, #fff, transparent);
  background-size: 200px 200px;
  opacity: 0.3;
  pointer-events: none;
}

.viewer-header {
  position: relative;
  padding: 2rem;
  text-align: center;
  z-index: 2;
}

.close-viewer {
  position: absolute;
  top: 1rem;
  right: 1rem;
  background: rgba(255, 255, 255, 0.1);
  transition: all 0.3s;
}

.close-viewer:hover {
  background: rgba(239, 68, 68, 0.2);
  transform: rotate(90deg);
}

.viewer-badge {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: 0.7rem;
  font-weight: 800;
  letter-spacing: 2px;
  color: #fbbf24;
  margin-bottom: 1rem;
  padding: 6px 16px;
  background: rgba(245, 158, 11, 0.1);
  border-radius: 50px;
  border: 1px solid rgba(245, 158, 11, 0.3);
}

.badge-icon {
  font-size: 0.8rem;
}

.viewer-title {
  font-size: 2.5rem;
  font-weight: 800;
  margin: 0;
  background: linear-gradient(135deg, #fff, #c084fc, #a78bfa);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

.viewer-divider {
  width: 100px;
  height: 2px;
  background: linear-gradient(90deg, transparent, #a78bfa, #ec4899, transparent);
  margin: 1rem auto 0;
}

.viewer-content-container {
  flex: 1;
  overflow-y: auto;
  padding: 2rem;
  position: relative;
  z-index: 2;
  display: flex;
  justify-content: center;
}

.scroll-artifact {
  max-width: 800px;
  width: 100%;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(168, 85, 247, 0.2);
  border-radius: 40px;
  padding: 3rem;
  backdrop-filter: blur(20px);
}

.scroll-header, .scroll-footer {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 15px;
  margin-bottom: 2rem;
}

.scroll-footer {
  margin-top: 2rem;
  margin-bottom: 0;
}

.scroll-header-line, .scroll-footer-line {
  width: 60px;
  height: 1px;
  background: linear-gradient(90deg, transparent, #a78bfa, transparent);
}

.scroll-header-symbol, .scroll-footer-symbol {
  font-size: 1rem;
  color: #a78bfa;
}

.scroll-body {
  color: rgba(255, 255, 255, 0.85);
  line-height: 1.8;
  font-size: 1rem;
}

.viewer-actions {
  padding: 2rem;
  display: flex;
  justify-content: center;
  gap: 1.5rem;
  position: relative;
  z-index: 2;
  background: linear-gradient(to top, #050510, transparent);
}

.action-btn {
  padding: 0 2rem;
  height: 50px;
  border-radius: 30px;
  font-weight: 700;
  font-size: 0.9rem;
}

.action-btn.share {
  background: linear-gradient(135deg, #7c3aed, #a855f7);
  color: white;
}

.action-btn.close {
  border-color: rgba(255, 255, 255, 0.2);
  color: rgba(255, 255, 255, 0.7);
}

/* ==================== ESTILOS DE CONTENIDO MÍSTICO ==================== */
:deep(.mystic-content) {
  font-family: 'Inter', sans-serif;
}

:deep(.mystic-h2) {
  font-size: 1.6rem;
  font-weight: 700;
  color: #c084fc;
  margin: 1.5rem 0 1rem;
  border-left: 3px solid #c084fc;
  padding-left: 1rem;
}

:deep(.mystic-h3) {
  font-size: 1.2rem;
  font-weight: 700;
  color: #a78bfa;
  margin: 1rem 0;
}

:deep(.mystic-p) {
  margin-bottom: 1.2rem;
  line-height: 1.8;
}

:deep(.mystic-bold) {
  color: #fbbf24;
  font-weight: 800;
}

/* ==================== RESPONSIVE ==================== */
@media (max-width: 1024px) {
  .dashboard-grid {
    grid-template-columns: 1fr;
  }
  
  .side-column {
    order: -1;
  }
  
  .profile-plate {
    position: static;
    display: flex;
    flex-direction: row;
    align-items: center;
    text-align: left;
    gap: 2rem;
    padding: 1.5rem;
    flex-wrap: wrap;
  }
  
  .profile-avatar { margin: 0; width: 80px; height: 80px; }
  .profile-details { display: none; }
  .plate-decoration { display: none; }
  .edit-profile-btn { width: auto; }
}

@media (max-width: 768px) {
  .cosmic-user-dashboard {
    padding: 1rem;
  }
  
  .welcome-header {
    margin-bottom: 2rem;
  }
  
  .orbs-container {
    gap: 2rem;
  }
  
  .mystic-orb-wrapper {
    width: 160px;
    height: 160px;
  }
  
  .orb-icon {
    font-size: 2.5rem;
  }
  
  .orb-label {
    font-size: 0.6rem;
  }
  
  .promo-content {
    flex-direction: column;
    text-align: center;
    gap: 1rem;
  }
  
  .viewer-title {
    font-size: 1.8rem;
  }
  
  .scroll-artifact {
    padding: 1.5rem;
  }
  
  .action-btn {
    padding: 0 1.5rem;
    font-size: 0.8rem;
  }
}

@media (max-width: 480px) {
  .profile-plate {
    flex-direction: column;
    text-align: center;
  }
  
  .edit-profile-btn {
    width: 100%;
  }
  
  .orbs-container {
    gap: 1.5rem;
  }
  
  .mystic-orb-wrapper {
    width: 130px;
    height: 130px;
  }
  
  .divider-line {
    width: 40px;
  }
}
</style>