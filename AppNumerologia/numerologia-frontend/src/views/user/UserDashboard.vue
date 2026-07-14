<template>
  <div class="cosmic-user-dashboard">
    <!-- Capa de Fondo Estelar Dinámica -->
    <div class="stars-container">
      <div class="stars"></div>
      <div class="stars2"></div>
      <div class="stars3"></div>
      <div class="nebula"></div>
    </div>

    <!-- Contenido Principal -->
    <div class="dashboard-content animate-fade-in">
      
      <!-- Cabecera de Bienvenida -->
      <header class="welcome-header">
        <div class="date-badge">
          <q-icon name="event" size="14px" />
          <span>{{ currentDate }}</span>
        </div>
        <h1 class="text-mystical main-title">
          Bienvenido, <span class="name-gradient">{{ authStore.nombreUsuario }}</span>
        </h1>
        <p class="subtitle">Descubre lo que los astros han escrito para ti hoy.</p>
        <div class="header-divider"></div>
      </header>

      <!-- Sección de Orbes de Lectura -->
      <section class="orbs-section" v-if="!lecturaPrincipal && !lecturaSecundaria">
        <div class="orbs-container">
          <!-- Orbe Principal -->
          <div 
            class="mystic-orb-wrapper principal" 
            @click="handleLecturaPrincipal"
            :class="{ 'is-loading': generando }"
          >
            <div class="orb-aura"></div>
            <div class="orb-inner">
              <div class="orb-content">
                <div v-if="!generando" class="orb-icon">🔮</div>
                <q-spinner-orbit v-else size="48px" color="white" />
                <span class="orb-label">LECTURA<br>PRINCIPAL</span>
                <div class="orb-badge">GRATUITA</div>
              </div>
            </div>
          </div>

          <!-- Orbe Secundario (Premium) -->
          <div 
            class="mystic-orb-wrapper secondary" 
            @click="handleLecturaSecundaria"
            :class="{ 'is-loading': generandoSec }"
          >
            <div class="orb-aura"></div>
            <div class="orb-inner">
              <div class="orb-content">
                <div v-if="!generandoSec" class="orb-icon">✨</div>
                <q-spinner-orbit v-else size="48px" color="white" />
                <span class="orb-label">LECTURA<br>SECUNDARIA</span>
                <div class="orb-badge premium">PREMIUM</div>
              </div>
            </div>
          </div>
        </div>
        <p class="orbs-hint">Haz clic en un orbe para canalizar tu energía</p>
      </section>

      <!-- Grid de Dashboard -->
      <div class="dashboard-grid">
        
        <!-- Columna Izquierda: Lecturas y Actividad -->
        <div class="main-column">
          <!-- Lecturas Recientes -->
          <section class="readings-section" v-if="lecturasDisponibles.length > 0">
            <div class="section-title-group">
              <q-icon name="auto_awesome" color="amber" size="24px" />
              <h2 class="section-title">Tus Lecturas Activas</h2>
            </div>

            <div class="readings-list">
              <div 
                v-for="lectura in lecturasDisponibles" 
                :key="lectura.id" 
                class="reading-artifact glass-card"
                @click="openModal(lectura)"
              >
                <div class="artifact-glow"></div>
                <div class="artifact-icon">
                  <span>{{ lectura.tipo === 'principal' ? '🔮' : '✨' }}</span>
                </div>
                <div class="artifact-body">
                  <div class="artifact-header">
                    <span class="artifact-type">{{ lectura.tipo === 'principal' ? 'Esencia Vital' : 'Camino Mágico' }}</span>
                    <span class="artifact-date">Revelada hoy</span>
                  </div>
                  <p class="artifact-preview">{{ lectura.contenido?.substring(0, 120) }}...</p>
                  <div class="artifact-footer">
                    <span class="read-more">Continuar leyendo ✦</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <!-- Estado de Membresía / Promo -->
          <section v-if="!isActive" class="promo-section glass-card">
            <div class="promo-content">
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

        <!-- Columna Derecha: Perfil y Stats -->
        <aside class="side-column">
          <div class="profile-plate glass-card">
            <div class="plate-decoration top"></div>
            <div class="profile-avatar">
              <div class="avatar-ring"></div>
              <span class="avatar-initial">{{ authStore.nombreUsuario?.[0] }}</span>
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
                <span class="detail-value text-gold">Activa ✦</span>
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
            <div class="plate-decoration bottom"></div>
          </div>

          <!-- Mini Tip Cósmico -->
          <div class="cosmic-tip glass-card">
            <q-icon name="lightbulb" color="amber" size="20px" />
            <p>"Tus números no definen tu destino, lo iluminan."</p>
          </div>
        </aside>

      </div>
    </div>

    <!-- Modal de Lectura (Artifact Viewer) -->
    <q-dialog 
      v-model="showReadingModal" 
      maximized
      transition-show="scale" 
      transition-hide="scale"
    >
      <q-card class="reading-viewer">
        <div class="viewer-bg"></div>
        
        <div class="viewer-header">
          <q-btn flat round icon="close" color="white" v-close-popup class="close-viewer" />
          <div class="viewer-title-group">
            <div class="viewer-badge">{{ lecturaModal?.tipo === 'principal' ? 'SAGRADO' : 'MÍSTICO' }}</div>
            <h2 class="viewer-title">{{ lecturaModal?.tipo === 'principal' ? 'Tu Mapa Esencial' : 'Revelación Secundaria' }}</h2>
          </div>
        </div>

        <div class="viewer-content-container">
          <div class="scroll-artifact">
            <div class="scroll-header"></div>
            <div class="scroll-body" v-html="formattedModalContent"></div>
            <div class="scroll-footer"></div>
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

  // Formateo místico de markdown básico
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
/* ── Layout Base ── */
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

/* ── Estrellas y Fondo ── */
.stars-container {
  position: fixed;
  inset: 0;
  z-index: 1;
  background: radial-gradient(circle at center, #1a0a2e 0%, #050510 100%);
}

.nebula {
  position: absolute;
  width: 100%;
  height: 100%;
  background: radial-gradient(circle at 20% 30%, rgba(124, 58, 237, 0.15) 0%, transparent 40%),
              radial-gradient(circle at 80% 70%, rgba(232, 132, 42, 0.1) 0%, transparent 40%);
  filter: blur(60px);
}

.stars, .stars2, .stars3 {
  position: absolute;
  top: 0; left: 0; right: 0; bottom: 0;
  background: transparent;
}

.stars {
  background-image: radial-gradient(1px 1px at 20px 30px, #eee, transparent),
                    radial-gradient(1px 1px at 40px 70px, #fff, transparent),
                    radial-gradient(1px 1px at 50px 160px, #ddd, transparent);
  background-size: 200px 200px;
  animation: starsMove 100s linear infinite;
}

@keyframes starsMove {
  from { transform: translateY(0); }
  to { transform: translateY(-2000px); }
}

/* ── Cabecera ── */
.welcome-header {
  text-align: center;
  margin-bottom: 4rem;
}

.date-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 16px;
  background: rgba(124, 58, 237, 0.15);
  border: 1px solid rgba(124, 58, 237, 0.3);
  border-radius: 40px;
  font-size: 0.75rem;
  letter-spacing: 1px;
  color: #c084fc;
  margin-bottom: 1.5rem;
}

.main-title {
  font-size: clamp(2rem, 5vw, 3.5rem);
  margin-bottom: 0.5rem;
}

.name-gradient {
  background: linear-gradient(135deg, #a855f7 0%, #f59e0b 100%);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.subtitle {
  color: rgba(255, 255, 255, 0.6);
  font-size: 1.1rem;
}

.header-divider {
  width: 60px;
  height: 3px;
  background: linear-gradient(90deg, transparent, #a855f7, transparent);
  margin: 1.5rem auto;
}

/* ── Orbes Místicos ── */
.orbs-section {
  margin-bottom: 5rem;
  text-align: center;
}

.orbs-container {
  display: flex;
  justify-content: center;
  gap: 3rem;
  flex-wrap: wrap;
  margin-bottom: 2rem;
}

.mystic-orb-wrapper {
  position: relative;
  width: 200px;
  height: 200px;
  cursor: pointer;
  transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}

.mystic-orb-wrapper:hover {
  transform: scale(1.1) translateY(-10px);
}

.orb-aura {
  position: absolute;
  inset: -15px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(168, 85, 247, 0.3) 0%, transparent 70%);
  animation: auraPulse 3s infinite;
}

.mystic-orb-wrapper.secondary .orb-aura {
  background: radial-gradient(circle, rgba(245, 158, 11, 0.2) 0%, transparent 70%);
}

.orb-inner {
  position: relative;
  width: 100%;
  height: 100%;
  border-radius: 50%;
  background: linear-gradient(135deg, #2d1b4e 0%, #1a0a2e 100%);
  border: 2px solid rgba(168, 85, 247, 0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 0 30px rgba(124, 58, 237, 0.2), inset 0 0 20px rgba(124, 58, 237, 0.2);
  overflow: hidden;
}

.mystic-orb-wrapper.secondary .orb-inner {
  border-color: rgba(245, 158, 11, 0.4);
  box-shadow: 0 0 30px rgba(245, 158, 11, 0.1), inset 0 0 20px rgba(245, 158, 11, 0.1);
}

.orb-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  z-index: 2;
}

.orb-icon {
  font-size: 3rem;
  filter: drop-shadow(0 0 10px rgba(255,255,255,0.3));
}

.orb-label {
  font-size: 0.75rem;
  font-weight: 800;
  letter-spacing: 2px;
  line-height: 1.2;
}

.orb-badge {
  font-size: 0.6rem;
  padding: 2px 8px;
  background: rgba(168, 85, 247, 0.2);
  border-radius: 10px;
  color: #c084fc;
}

.orb-badge.premium {
  background: rgba(245, 158, 11, 0.2);
  color: #f59e0b;
}

.is-loading .orb-inner {
  opacity: 0.8;
}

@keyframes auraPulse {
  0%, 100% { transform: scale(1); opacity: 0.3; }
  50% { transform: scale(1.2); opacity: 0.6; }
}

/* ── Dashboard Grid ── */
.dashboard-grid {
  display: grid;
  grid-template-columns: 1fr 340px;
  gap: 2rem;
}

.main-column {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

/* ── Artifact Cards ── */
.section-title-group {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 1.5rem;
}

.section-title {
  font-size: 1.4rem;
  font-weight: 700;
  margin: 0;
}

.readings-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.reading-artifact {
  position: relative;
  display: flex;
  gap: 1.5rem;
  padding: 1.5rem;
  cursor: pointer;
  overflow: hidden;
  transition: all 0.3s ease;
}

.reading-artifact:hover {
  transform: translateX(10px);
  border-color: rgba(168, 85, 247, 0.5);
}

.artifact-glow {
  position: absolute;
  top: 0; left: 0; width: 4px; height: 100%;
  background: linear-gradient(to bottom, #a855f7, #f59e0b);
}

.artifact-icon {
  width: 60px;
  height: 60px;
  border-radius: 16px;
  background: rgba(124, 58, 237, 0.1);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.8rem;
  flex-shrink: 0;
}

.artifact-body {
  flex: 1;
}

.artifact-header {
  display: flex;
  justify-content: space-between;
  margin-bottom: 0.5rem;
}

.artifact-type {
  font-weight: 700;
  color: #c084fc;
  font-size: 0.9rem;
}

.artifact-date {
  font-size: 0.75rem;
  color: rgba(255, 255, 255, 0.4);
}

.artifact-preview {
  font-size: 0.9rem;
  color: rgba(255, 255, 255, 0.7);
  line-height: 1.5;
  margin-bottom: 0.8rem;
}

.read-more {
  font-size: 0.8rem;
  font-weight: 600;
  color: #f59e0b;
}

/* ── Promo Section ── */
.promo-section {
  background: linear-gradient(135deg, rgba(45, 27, 78, 0.6) 0%, rgba(26, 10, 46, 0.6) 100%);
  padding: 2rem;
  border: 1px solid rgba(245, 158, 11, 0.3);
}

.promo-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 2rem;
}

.promo-text h3 {
  font-size: 1.3rem;
  font-weight: 700;
  margin: 0 0 0.5rem;
  color: #f59e0b;
}

.promo-text p {
  font-size: 0.95rem;
  color: rgba(255, 255, 255, 0.6);
  margin: 0;
}

.promo-btn {
  background: #f59e0b;
  color: #1a0a2e;
  font-weight: 800;
  padding: 0 2rem;
  height: 48px;
  border-radius: 12px;
}

/* ── Profile Plate ── */
.profile-plate {
  padding: 2rem;
  text-align: center;
  position: sticky;
  top: 2rem;
}

.plate-decoration {
  position: absolute;
  left: 20%; right: 20%; height: 1px;
  background: linear-gradient(90deg, transparent, rgba(168, 85, 247, 0.3), transparent);
}

.plate-decoration.top { top: 1rem; }
.plate-decoration.bottom { bottom: 1rem; }

.profile-avatar {
  position: relative;
  width: 100px;
  height: 100px;
  margin: 0 auto 1.5rem;
}

.avatar-ring {
  position: absolute;
  inset: -8px;
  border: 2px dashed rgba(168, 85, 247, 0.4);
  border-radius: 50%;
  animation: rotate 20s linear infinite;
}

.avatar-initial {
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, #7c3aed 0%, #4c1d95 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2.5rem;
  font-weight: 700;
  color: white;
  box-shadow: 0 0 20px rgba(124, 58, 237, 0.4);
}

.profile-name {
  font-size: 1.3rem;
  font-weight: 700;
  margin: 0 0 0.5rem;
}

.profile-status {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 0.75rem;
  padding: 4px 12px;
  background: rgba(255,255,255,0.05);
  border-radius: 20px;
  color: rgba(255,255,255,0.5);
}

.profile-status.is-premium {
  color: #f59e0b;
  background: rgba(245, 158, 11, 0.1);
}

.status-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: currentColor;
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
}

.detail-label {
  font-size: 0.65rem;
  text-transform: uppercase;
  color: rgba(255,255,255,0.3);
  letter-spacing: 1px;
}

.detail-value {
  font-size: 0.9rem;
  font-weight: 600;
}

.edit-profile-btn {
  width: 100%;
  color: rgba(255,255,255,0.5);
  font-size: 0.8rem;
  border: 1px solid rgba(255,255,255,0.1);
}

.cosmic-tip {
  margin-top: 1.5rem;
  padding: 1.2rem;
  display: flex;
  gap: 12px;
  align-items: center;
}

.cosmic-tip p {
  font-size: 0.8rem;
  font-style: italic;
  color: rgba(255, 255, 255, 0.6);
  margin: 0;
}

@keyframes rotate {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

/* ── Reading Viewer (Modal) ── */
.reading-viewer {
  background: #050510 !important;
  color: white;
  display: flex;
  flex-direction: column;
}

.viewer-bg {
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at center, #1a0a2e 0%, #050510 100%);
  opacity: 0.8;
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
  background: rgba(255,255,255,0.1);
}

.viewer-badge {
  display: inline-block;
  font-size: 0.7rem;
  font-weight: 800;
  letter-spacing: 2px;
  color: #f59e0b;
  margin-bottom: 0.5rem;
}

.viewer-title {
  font-size: 2.5rem;
  font-weight: 800;
  margin: 0;
  background: linear-gradient(to right, #fff, #c084fc);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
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
  border: 1px solid rgba(255, 255, 255, 0.05);
  border-radius: 40px;
  padding: 3rem;
  backdrop-filter: blur(20px);
}

.scroll-body {
  color: rgba(255, 255, 255, 0.85);
  line-height: 1.8;
  font-size: 1.1rem;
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
  padding: 0 2.5rem;
  height: 54px;
  border-radius: 30px;
  font-weight: 700;
}

.action-btn.share {
  background: linear-gradient(135deg, #7c3aed, #a855f7);
}

/* ── Estilos de Contenido Místico ── */
:deep(.mystic-content) {
  font-family: 'Inter', sans-serif;
}

:deep(.mystic-h2) {
  font-size: 2rem;
  color: #f59e0b;
  margin: 2rem 0 1rem;
  border-bottom: 1px solid rgba(245, 158, 11, 0.2);
  padding-bottom: 0.5rem;
}

:deep(.mystic-h3) {
  font-size: 1.4rem;
  color: #c084fc;
  margin: 1.5rem 0 1rem;
}

:deep(.mystic-p) {
  margin-bottom: 1.5rem;
}

:deep(.mystic-bold) {
  color: white;
  text-shadow: 0 0 10px rgba(255,255,255,0.2);
}

/* ── Responsive ── */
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
  }
  
  .profile-avatar { margin: 0; width: 80px; height: 80px; }
  .profile-details { display: none; }
  .plate-decoration { display: none; }
  .edit-profile-btn { width: auto; }
}

@media (max-width: 600px) {
  .welcome-header { margin-bottom: 2rem; }
  .orbs-container { gap: 1.5rem; }
  .mystic-orb-wrapper { width: 150px; height: 150px; }
  .orb-icon { font-size: 2.2rem; }
  .orb-label { font-size: 0.6rem; }
  .promo-content { flex-direction: column; text-align: center; gap: 1rem; }
  .viewer-title { font-size: 1.8rem; }
  .scroll-artifact { padding: 1.5rem; }
}
</style>