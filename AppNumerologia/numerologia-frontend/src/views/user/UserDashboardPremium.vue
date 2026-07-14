<template>
  <div class="cosmic-premium-dashboard">
    <!-- Fondo cósmico animado -->
    <div class="cosmic-bg">
      <div class="cosmic-bg__stars"></div>
      <div class="cosmic-bg__stars-layer"></div>
      <div class="cosmic-bg__nebula"></div>
      <div class="cosmic-bg__aurora"></div>
    </div>

    <!-- ═══ Navegación Superior Flotante ═══ -->
    <nav class="cosmic-top-nav">
      <router-link to="/usuario" class="floating-back-btn">
        <q-icon name="arrow_back" size="20px" />
        <span>Volver al Portal</span>
      </router-link>

      <div class="floating-profile-trigger" @click="showProfileModal = true">
        <div class="trigger-avatar">
          <span class="avatar-initials">{{ initials }}</span>
          <div class="avatar-aura"></div>
        </div>
        <div class="trigger-info">
          <span class="trigger-name">{{ authStore.nombreUsuario }}</span>
          <span class="trigger-badge">Premium ✨</span>
        </div>
      </div>
    </nav>

    <!-- ═══ Bienvenida Premium ═══ -->
    <section class="premium-welcome">
      <div class="welcome-badge">
        <span class="badge-dot"></span>
        <span>✦ MIEMBRO PREMIUM ✦</span>
      </div>
      <p class="premium-welcome__date">{{ currentDate }}</p>
      <h1 class="premium-welcome__title">
        Bienvenido a tu Portal,
        <span class="premium-welcome__name">{{ authStore.nombreUsuario }}.</span>
      </h1>
      <p class="premium-welcome__desc">
        Tu alineación cósmica diaria te espera. Explora las energías del universo
        y descubre lo que los números revelan para ti hoy.
      </p>
    </section>

    <section class="premium-insight-bar">
      <div class="premium-insight-bar__badge">
        <span class="insight-dot"></span>
        Ya eres Premium
      </div>
      <p class="premium-insight-bar__text">Conoce todo lo que haces en tu portal: lectura diaria, analisis completo, historial cosmico y compartir tus mensajes del dia.</p>
      <div class="premium-insight-bar__chips">
        <span v-for="item in premiumHighlights" :key="item" class="insight-chip">{{ item }}</span>
      </div>
    </section>

    <section class="premium-content-grid">
      <div class="premium-content-grid__main">
        <!-- ═══ Lectura Diaria (Principal) ═══ -->
        <section class="daily-reading">
          <div class="section-header">
            <div class="header-left">
              <span class="section-icon">☀️</span>
              <h2 class="section-header__title">Lectura del Día</h2>
            </div>
            <p class="section-header__desc">Tu guía numerológica para hoy</p>
          </div>

          <!-- Botón generar/ver lectura -->
          <div class="daily-generate">
            <div class="daily-orb" @click="handleGenerarDiaria" :class="{ 'daily-orb--loading': generandoDiaria }">
              <div class="daily-orb__glow"></div>
              <div class="daily-orb__ring"></div>
              <div class="daily-orb__inner">
                <span v-if="!generandoDiaria" class="daily-orb__emoji">✨</span>
                <q-spinner-orbit v-else size="32px" color="#a78bfa" />
                <span class="daily-orb__text">
                  {{ lecturaDiaria ? 'VER LECTURA HOY' : (generandoDiaria ? 'CONSULTANDO...' : 'OBTENER LECTURA') }}
                </span>
                <span class="daily-orb__sub">PREMIUM ✦</span>
              </div>
            </div>
          </div>

          <!-- Lectura diaria generada -->
          <div v-if="lecturaDiaria" class="glass-card daily-card" @click="openReading(lecturaDiaria)">
            <div class="card-glow"></div>
            <div class="daily-card__content">
              <div class="daily-card__header">
                <div class="daily-card__badge">
                  <span class="badge-icon">☀️</span>
                  Lectura del Día
                </div>
                <span class="daily-card__date">{{ formatDate(lecturaDiaria.fecha_lectura, 'short') }}</span>
              </div>
              <p class="daily-card__preview">{{ getReadingPreview(lecturaDiaria.contenido, 180) }}</p>
              <div class="daily-card__footer">
                <span class="daily-card__cta">Leer lectura completa →</span>
              </div>
            </div>
          </div>
        </section>

        <!-- ═══ Lectura Principal (Análisis Completo) ═══ -->
        <section v-if="lecturaPrincipal" class="principal-section">
          <div class="section-header">
            <div class="header-left">
              <span class="section-icon">🔮</span>
              <h2 class="section-header__title">Tu Análisis Completo</h2>
            </div>
            <p class="section-header__desc">El mapa numerológico de tu alma</p>
          </div>

          <div class="glass-card principal-card" @click="openReading(lecturaPrincipal)">
            <div class="card-glow gold-glow"></div>
            <div class="principal-card__content">
              <div class="principal-card__badge">
                <span class="badge-icon">🌟</span>
                Análisis Principal
              </div>
              <p class="principal-card__preview">{{ getReadingPreview(lecturaPrincipal.contenido, 120) }}</p>
              <div class="principal-card__footer">
                <span class="principal-card__cta">Ver análisis completo →</span>
              </div>
            </div>
          </div>
        </section>

        <!-- ═══ Mística de la Fortuna (Acceso a Lotería) ═══ -->
        <section class="fortune-section">
          <div class="section-header">
            <div class="header-left">
              <span class="section-icon">🎰</span>
              <h2 class="section-header__title">Mística de la Fortuna</h2>
            </div>
            <p class="section-header__desc">Resultados y vibraciones ganadoras</p>
          </div>

          <router-link to="/usuario/loteria" class="fortune-access-card">
            <div class="fortune-card-bg"></div>
            <div class="fortune-card-glow"></div>
            <div class="fortune-content">
              <div class="fortune-icon-box">
                <q-icon name="auto_awesome" size="35px" color="amber" />
                <div class="icon-pulse"></div>
              </div>
              <div class="fortune-text">
                <h3 class="fortune-title">Centro de Suerte Santander</h3>
                <p class="fortune-subtitle">Consulta los números sagrados del último sorteo</p>
              </div>
              <div class="fortune-arrow">
                <q-icon name="chevron_right" size="30px" />
              </div>
            </div>
          </router-link>
        </section>

        <!-- ═══ BOTÓN PARA ABRIR MODAL DE HISTORIAL MEJORADO ═══ -->
        <div class="all-readings-btn-container" v-if="historial.length > 1">
          <button class="all-readings-btn" @click="openHistoryModal = true">
            <div class="btn-cosmic-ring"></div>
            <span class="btn-icon">📖</span>
            <div class="btn-text-group">
              <span class="btn-main-text">Explora tu Viaje Cósmico</span>
              <span class="btn-sub-text">{{ historial.length }} lecturas disponibles</span>
            </div>
            <span class="btn-arrow">✦</span>
          </button>
        </div>
      </div>
    </section>

    <!-- ═══ MODAL DE PERFIL (BOOTSTRAP STYLE) ═══ -->
    <q-dialog v-model="showProfileModal">
      <div class="profile-modal-card">
        <div class="modal-header">
          <div class="modal-avatar">
            <span class="initials-large">{{ initials }}</span>
            <div class="avatar-glow"></div>
          </div>
          <h3 class="modal-user-name">{{ authStore.nombreUsuario }}</h3>
          <span class="modal-user-email">{{ authStore.usuario?.email }}</span>
          <button class="modal-close-btn" @click="showProfileModal = false">✕</button>
        </div>

        <div class="modal-body">
          <div class="profile-stat-grid">
            <div class="stat-item">
              <span class="stat-val">{{ historial.length }}</span>
              <span class="stat-lab">Lecturas</span>
            </div>
            <div class="stat-item">
              <span class="stat-val">30</span>
              <span class="stat-lab">Días Restantes</span>
            </div>
            <div class="stat-item">
              <span class="stat-val">Activo</span>
              <span class="stat-lab">Estado</span>
            </div>
          </div>

          <div class="modal-actions">
            <router-link to="/usuario/perfil" class="modal-btn modal-btn--primary">
              <q-icon name="edit" />
              Configurar mi Perfil
            </router-link>
            <router-link to="/usuario/membresia" class="modal-btn">
              <q-icon name="card_membership" />
              Ver mi Membresía
            </router-link>
          </div>
        </div>
      </div>
    </q-dialog>

    <!-- ═══ MODAL DE HISTORIAL MEJORADO - TIMELINE STYLE ═══ -->
    <q-dialog v-model="openHistoryModal" maximized>
      <div class="history-modal">
        <div class="history-modal__header">
          <div class="history-header-content">
            <div class="history-header-icon">📜</div>
            <div>
              <h2 class="history-modal__title">Tu Viaje Cósmico</h2>
              <p class="history-modal__subtitle">{{ historial.length }} mensajes del universo</p>
            </div>
          </div>
          <button class="history-modal__close" @click="openHistoryModal = false">
            <span>✕</span>
          </button>
        </div>
        
        <div class="history-modal__content">
          <div v-if="historial.length === 0" class="history-empty">
            <div class="empty-cosmic-icon">🌙</div>
            <p>Aún no tienes lecturas. ¡Genera tu primera lectura!</p>
          </div>
          
          <div v-else class="history-timeline">
            <!-- Agrupar por mes -->
            <div v-for="(group, month) in groupedReadings" :key="month" class="timeline-group">
              <div class="timeline-group-header">
                <span class="timeline-group-icon">✨</span>
                <h3 class="timeline-group-title">{{ month }}</h3>
              </div>
              
              <div class="timeline-cards">
                <div v-for="lectura in group" :key="lectura._id" 
                     class="timeline-card" 
                     :class="{ 'is-principal': lectura.tipo === 'principal' }"
                     @click="openReading(lectura); openHistoryModal = false">
                  
                  <div class="timeline-card-marker">
                    <div class="marker-dot" :class="lectura.tipo === 'principal' ? 'marker-gold' : 'marker-purple'"></div>
                    <div class="marker-line"></div>
                  </div>
                  
                  <div class="timeline-card-content">
                    <div class="card-header-tag">
                      <span class="tag-icon">{{ lectura.tipo === 'principal' ? '🔮' : '☀️' }}</span>
                      <span class="tag-text">{{ lectura.tipo === 'principal' ? 'Análisis Completo' : 'Lectura Diaria' }}</span>
                      <span class="tag-date">{{ formatDate(lectura.fecha_lectura, 'time') }}</span>
                    </div>
                    
                    <h4 class="card-title">
                      {{ lectura.tipo === 'principal' ? 'El Mapa de Tu Alma' : 'Mensaje del Día' }}
                    </h4>
                    
                    <p class="card-preview">{{ getReadingPreview(lectura.contenido, 120) }}</p>
                    
                    <div class="card-footer">
                      <span class="card-read-more">
                        Leer mensaje
                        <span class="read-more-arrow">→</span>
                      </span>
                      <span class="card-energy" v-if="lectura.tipo === 'diaria'">
                        <span class="energy-dot"></span>
                        Energía activa
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </q-dialog>

    <!-- ═══ Modal Lectura (Fondo claro, letra negra) ═══ -->
    <q-dialog v-model="showReadingDialog" persistent maximized transition-show="scale" transition-hide="scale">
      <div class="reading-modal-light">
        <div class="reading-modal-light__header">
          <div class="reading-modal-light__badge">
            {{ selectedReading?.tipo === 'principal' ? 'ANÁLISIS COMPLETO' : 'LECTURA DIARIA' }}
          </div>
          <button class="reading-modal-light__close" @click="showReadingDialog = false">
            <span>✕</span>
          </button>
          <h2 class="reading-modal-light__title">
            {{ selectedReading?.tipo === 'principal' ? 'El Mapa de Tu Alma' : 'Tu Energía del Día' }}
          </h2>
          <p class="reading-modal-light__date">
            {{ formatDate(selectedReading?.fecha_lectura, 'full') }}
          </p>
        </div>

        <div class="reading-modal-light__content">
          <div class="reading-content-light" v-html="formattedReadingContentLight"></div>
        </div>

        <div class="reading-modal-light__footer">
          <button class="reading-modal-light__button reading-modal-light__button--share" @click="handleCompartirLectura">
            COMPARTIR LECTURA
          </button>
          <button class="reading-modal-light__button" @click="showReadingDialog = false">
            CERRAR LECTURA
          </button>
        </div>
      </div>
    </q-dialog>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from "vue";
import { useAuthStore } from "@/store/auth.js";
import { getData, postData } from "@/services/apiClient.js";
import { useNotifications } from "@/composables/useNotifications.js";

const authStore = useAuthStore();
const notify = useNotifications();

const showProfileModal = ref(false);
const lecturaPrincipal = ref(null);
const lecturaDiaria = ref(null);
const historial = ref([]);
const generandoDiaria = ref(false);
const loadingHistory = ref(true);
const selectedReading = ref(null);
const showReadingDialog = ref(false);
const openHistoryModal = ref(false);
const premiumHighlights = ["Lectura diaria", "Analisis completo", "Historial total", "Compartir insights"];
const destinoNumero = ref(null);
const destinoHistorial = ref([]);
const isDestinoLimitReached = computed(() => destinoHistorial.value.length >= 10);

const initials = computed(() => {
  const name = authStore.nombreUsuario;
  if (!name) return "?";
  const parts = name.split(" ");
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
  return name.substring(0, 2).toUpperCase();
});

// Agrupar lecturas por mes
const groupedReadings = computed(() => {
  const groups = {};
  
  historial.value.forEach(lectura => {
    const date = new Date(lectura.fecha_lectura);
    const monthYear = date.toLocaleDateString('es-CO', { month: 'long', year: 'numeric' }).replace(/^\w/, c => c.toUpperCase());
    
    if (!groups[monthYear]) {
      groups[monthYear] = [];
    }
    groups[monthYear].push(lectura);
  });
  
  return groups;
});

watch(selectedReading, (val) => {
  showReadingDialog.value = !!val;
});

watch(showReadingDialog, (val) => {
  if (!val) selectedReading.value = null;
});

const currentDate = computed(() => {
  return new Date().toLocaleDateString("es-CO", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  }).replace(/^\w/, c => c.toUpperCase());
});

function formatDate(dateStr, format = 'short') {
  if (!dateStr) return "";
  const date = new Date(dateStr);
  if (format === 'short') {
    return date.toLocaleDateString("es-CO", { day: "numeric", month: "long", year: "numeric" });
  }
  if (format === 'time') {
    return date.toLocaleTimeString("es-CO", { hour: "2-digit", minute: "2-digit" });
  }
  return date.toLocaleDateString("es-CO", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  }).replace(/^\w/, c => c.toUpperCase());
}

function getReadingPreview(text, maxLength = 150) {
  if (!text) return "";
  return text.substring(0, maxLength) + "...";
}

// Formato para el modal con fondo claro y letra negra
const formattedReadingContentLight = computed(() => {
  if (!selectedReading.value?.contenido) return "";
  let text = selectedReading.value.contenido;
  
  text = text.replace(/\*\*(.+?)\*\*/g, '<strong class="reading-bold">$1</strong>');
  text = text.replace(/\*(.+?)\*/g, '<em class="reading-italic">$1</em>');
  text = text.replace(/^### (.+)$/gm, '<h4 class="reading-h4">$1</h4>');
  text = text.replace(/^## (.+)$/gm, '<h3 class="reading-h3">$1</h3>');
  text = text.replace(/^# (.+)$/gm, '<h2 class="reading-h2">$1</h2>');
  text = text.replace(/\n\n/g, '</p><p class="reading-paragraph">');
  text = text.replace(/\n/g, '<br>');
  text = `<div class="reading-content"><p class="reading-paragraph">${text}</p></div>`;
  
  return text;
});

function openReading(lectura) {
  selectedReading.value = lectura;
}

function handleRuedaDestino() {
  if (isDestinoLimitReached.value) {
    notify.info("Ya completaste 10 numeros en esta sesion. Sal y vuelve a entrar para reiniciar.");
    return;
  }

  const numero = Math.floor(Math.random() * 100).toString().padStart(2, "0");
  const hora = new Date().toLocaleTimeString("es-CO", {
    hour: "2-digit",
    minute: "2-digit",
  });

  destinoNumero.value = numero;
  destinoHistorial.value.unshift({ numero, hora });

  if (destinoHistorial.value.length > 10) {
    destinoHistorial.value = destinoHistorial.value.slice(0, 10);
  }

  notify.success(`Tu numero para loteria es ${numero}`);
}

async function handleCompartirLectura() {
  if (!selectedReading.value?.contenido) {
    notify.error("No hay lectura para compartir.");
    return;
  }

  const titulo = selectedReading.value?.tipo === "principal" ? "El Mapa de Tu Alma" : "Tu Energia del Dia";
  const textoPlano = String(selectedReading.value.contenido)
    .replace(/\*\*|\*/g, "")
    .replace(/^#{1,6}\s*/gm, "")
    .replace(/\s+/g, " ")
    .trim();

  const textoCompartir = `${titulo}\n\n${textoPlano}`;

  try {
    if (navigator.share) {
      await navigator.share({ title: titulo, text: textoCompartir });
      return;
    }

    await navigator.clipboard.writeText(textoCompartir);
    notify.success("Lectura copiada para compartir.");
  } catch (error) {
    notify.error("No se pudo compartir la lectura.");
  }
}

onMounted(async () => {
  const userId = authStore.usuario?.id || authStore.usuario?._id;
  if (!userId) return;

  try {
    const res = await getData(`lecturas/usuario/${userId}`);
    const lecturas = res.data || [];

    lecturaPrincipal.value = lecturas.find(l => l.tipo === "principal") || null;

    const hoy = new Date().toDateString();
    const diariaHoy = lecturas.find(l =>
      l.tipo === "diaria" && new Date(l.fecha_lectura).toDateString() === hoy
    );
    lecturaDiaria.value = diariaHoy || null;
    historial.value = lecturas.sort((a, b) => new Date(b.fecha_lectura) - new Date(a.fecha_lectura));
  } catch (error) {
    notify.error("Error al cargar tus lecturas");
  } finally {
    loadingHistory.value = false;
  }
});

async function handleGenerarDiaria() {
  if (generandoDiaria.value) return;

  if (lecturaDiaria.value) {
    selectedReading.value = lecturaDiaria.value;
    return;
  }

  const userId = authStore.usuario?.id || authStore.usuario?._id;
  generandoDiaria.value = true;

  try {
    const res = await postData(`lecturas/diaria/${userId}`);
    lecturaDiaria.value = res.data;
    historial.value.unshift(res.data);
    selectedReading.value = res.data;
    notify.success("✦ Lectura diaria revelada");
  } catch (error) {
    notify.error("Error al conectar con los astros.");
  } finally {
    generandoDiaria.value = false;
  }
}
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Playfair+Display:wght@400;500;600;700;800;900&display=swap');

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

.cosmic-premium-dashboard {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
  position: relative;
  z-index: 2;
  font-family: 'Inter', sans-serif;
}

/* Fondo mejorado */
.cosmic-bg {
  position: fixed;
  inset: 0;
  z-index: 0;
  background: linear-gradient(135deg, #0a0a2a 0%, #1a0f2e 50%, #0a0a2a 100%);
  overflow: hidden;
}

.cosmic-bg__stars {
  position: absolute;
  inset: 0;
  background-image: 
    radial-gradient(2px 2px at 15% 20%, #fff, rgba(0,0,0,0)),
    radial-gradient(1px 1px at 85% 45%, #fff, rgba(0,0,0,0)),
    radial-gradient(1.5px 1.5px at 45% 75%, #fff, rgba(0,0,0,0)),
    radial-gradient(1px 1px at 92% 15%, #fff, rgba(0,0,0,0)),
    radial-gradient(2px 2px at 8% 60%, #fff, rgba(0,0,0,0));
  background-size: 200px 200px, 180px 180px, 220px 220px, 160px 160px, 190px 190px;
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

/* Welcome Section */
.premium-welcome {
  text-align: center;
  margin-bottom: 3rem;
  position: relative;
}

.welcome-badge {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 0.5rem 1.5rem;
  background: rgba(139,92,246,0.2);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(139,92,246,0.4);
  border-radius: 50px;
  color: #c4b5fd;
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 1px;
  margin-bottom: 1.5rem;
}

.badge-dot {
  width: 8px;
  height: 8px;
  background: #c084fc;
  border-radius: 50%;
  box-shadow: 0 0 10px #c084fc;
  animation: pulse 2s infinite;
}

.premium-welcome__date {
  color: #a78bfa;
  font-size: 0.85rem;
  margin-bottom: 1rem;
  letter-spacing: 0.5px;
}

.premium-welcome__title {
  font-size: 2.5rem;
  font-weight: 800;
  font-family: 'Playfair Display', serif;
  background: linear-gradient(135deg, #fff, #c4b5fd, #a78bfa);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-bottom: 1rem;
}

.premium-welcome__name {
  background: linear-gradient(135deg, #f0f, #a855f7);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  display: inline-block;
}

.premium-welcome__desc {
  color: #cbd5e1;
  font-size: 0.95rem;
  max-width: 550px;
  margin: 0 auto;
  line-height: 1.6;
}

.premium-insight-bar {
  display: grid;
  gap: 0.7rem;
  margin: 0 auto 2rem;
  max-width: 980px;
  padding: 0.9rem 1rem;
  border: 1px solid rgba(139, 92, 246, 0.35);
  border-radius: 16px;
  background: linear-gradient(135deg, rgba(139, 92, 246, 0.16), rgba(76, 29, 149, 0.12));
  backdrop-filter: blur(10px);
}

.premium-insight-bar__badge {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  width: fit-content;
  padding: 0.2rem 0.65rem;
  border-radius: 999px;
  background: rgba(167, 139, 250, 0.18);
  color: #ddd6fe;
  font-size: 0.72rem;
  font-weight: 700;
}

.insight-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #c4b5fd;
  box-shadow: 0 0 8px #c4b5fd;
}

.premium-insight-bar__text {
  color: #e9d5ff;
  font-size: 0.85rem;
  line-height: 1.5;
  margin: 0;
}

.premium-insight-bar__chips {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.insight-chip {
  padding: 0.2rem 0.55rem;
  border-radius: 999px;
  font-size: 0.7rem;
  font-weight: 600;
  color: #c4b5fd;
  border: 1px solid rgba(139, 92, 246, 0.35);
  background: rgba(15, 10, 31, 0.35);
}

.premium-content-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.65fr) minmax(260px, 0.85fr);
  gap: 1.35rem;
  align-items: start;
}

.premium-content-grid__main {
  display: grid;
  gap: 1.35rem;
}

.premium-content-grid__side {
  position: sticky;
  top: 1.25rem;
}

/* Section Header */
.section-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-bottom: 1.5rem;
  flex-wrap: wrap;
  gap: 1rem;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 10px;
}

.section-icon {
  font-size: 1.5rem;
  filter: drop-shadow(0 0 10px rgba(139,92,246,0.5));
}

.daily-reading {
  background: linear-gradient(135deg, rgba(24, 14, 45, 0.6), rgba(14, 9, 30, 0.45));
  border: 1px solid rgba(139, 92, 246, 0.25);
  border-radius: 28px;
  padding: 1.25rem;
  backdrop-filter: blur(10px);
}

.section-header__title {
  font-size: 1.3rem;
  font-weight: 700;
  color: #fff;
  margin: 0;
}

.section-header__desc {
  color: #94a3b8;
  font-size: 0.85rem;
  margin: 0;
}

/* Daily Orb Mejorado */
.daily-generate {
  text-align: center;
  margin-bottom: 2rem;
}

.daily-orb {
  position: relative;
  width: 180px;
  height: 180px;
  margin: 0 auto;
  cursor: pointer;
}

.daily-orb__glow {
  position: absolute;
  inset: -15px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(139,92,246,0.4), transparent);
  filter: blur(20px);
  animation: orbPulse 2s ease-in-out infinite;
}

.daily-orb__ring {
  position: absolute;
  inset: -5px;
  border-radius: 50%;
  border: 2px solid rgba(139,92,246,0.6);
  animation: ringRotate 10s linear infinite;
}

.daily-orb__inner {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  background: linear-gradient(135deg, #6d28d9, #4c1d95);
  border: 2px solid rgba(167,139,250,0.6);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 0 30px rgba(139,92,246,0.3);
  position: relative;
  z-index: 2;
}

.daily-orb:hover .daily-orb__inner {
  transform: scale(1.05);
  box-shadow: 0 0 50px rgba(139,92,246,0.5);
  border-color: rgba(167,139,250,0.9);
}

.daily-orb__emoji {
  font-size: 2.5rem;
  filter: drop-shadow(0 0 15px rgba(139,92,246,0.8));
  margin-bottom: 5px;
}

.daily-orb__text {
  font-size: 0.7rem;
  font-weight: 800;
  letter-spacing: 1.5px;
  color: #fff;
  text-align: center;
  margin-top: 5px;
}

.daily-orb__sub {
  font-size: 0.6rem;
  color: #c084fc;
  font-weight: 600;
}

@keyframes orbPulse {
  0%, 100% { opacity: 0.5; transform: scale(1); }
  50% { opacity: 1; transform: scale(1.05); }
}

@keyframes ringRotate {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

/* Glass Card Mejorado */
.glass-card {
  background: rgba(15, 10, 31, 0.7);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(139,92,246,0.3);
  border-radius: 24px;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  overflow: hidden;
}

.glass-card:hover {
  border-color: rgba(139,92,246,0.6);
  transform: translateY(-4px);
  box-shadow: 0 20px 40px -20px rgba(0,0,0,0.5);
}

.card-glow {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(90deg, #8b5cf6, #a78bfa, #c084fc, #8b5cf6);
  background-size: 200% 100%;
  animation: gradientMove 3s linear infinite;
}

.gold-glow {
  background: linear-gradient(90deg, #f59e0b, #d97706, #fbbf24, #f59e0b);
}

@keyframes gradientMove {
  0% { background-position: 0% 0%; }
  100% { background-position: 200% 0%; }
}

/* Daily Card */
.daily-card {
  cursor: pointer;
  margin-top: 1rem;
}

.daily-card__content {
  padding: 1.5rem;
}

.daily-card__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1rem;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.daily-card__badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 0.3rem 0.8rem;
  background: rgba(139,92,246,0.2);
  border: 1px solid rgba(139,92,246,0.4);
  border-radius: 30px;
  color: #c084fc;
  font-size: 0.7rem;
  font-weight: 600;
}

.daily-card__date {
  color: #94a3b8;
  font-size: 0.7rem;
}

.daily-card__preview {
  color: #e2e8f0;
  font-size: 0.9rem;
  line-height: 1.6;
  margin: 0 0 1rem;
}

.daily-card__cta {
  color: #a78bfa;
  font-size: 0.8rem;
  font-weight: 600;
  transition: all 0.2s;
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.daily-card:hover .daily-card__cta {
  transform: translateX(5px);
  color: #c084fc;
}

/* ═══ BOTÓN VER TODAS LAS LECTURAS MEJORADO ═══ */
.all-readings-btn-container {
  text-align: center;
  margin: 2rem 0;
  position: relative;
}

.all-readings-btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem 2rem;
  background: linear-gradient(135deg, rgba(139,92,246,0.15), rgba(139,92,246,0.05));
  border: 1px solid rgba(139,92,246,0.4);
  border-radius: 60px;
  cursor: pointer;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  backdrop-filter: blur(12px);
  overflow: hidden;
}

.btn-cosmic-ring {
  position: absolute;
  inset: -2px;
  border-radius: 60px;
  background: linear-gradient(90deg, #8b5cf6, #a78bfa, #c084fc, #8b5cf6);
  background-size: 300% 100%;
  opacity: 0;
  transition: opacity 0.4s;
  pointer-events: none;
}

.all-readings-btn:hover {
  transform: translateY(-3px);
  border-color: rgba(139,92,246,0.8);
  box-shadow: 0 15px 35px -15px rgba(139,92,246,0.4);
}

.all-readings-btn:hover .btn-cosmic-ring {
  opacity: 0.5;
  animation: ringGlow 2s linear infinite;
}

.btn-icon {
  font-size: 1.5rem;
  filter: drop-shadow(0 0 8px rgba(139,92,246,0.6));
  transition: transform 0.3s;
}

.all-readings-btn:hover .btn-icon {
  transform: scale(1.1) rotate(5deg);
}

.btn-text-group {
  text-align: left;
}

.btn-main-text {
  display: block;
  font-size: 1rem;
  font-weight: 700;
  color: #fff;
  letter-spacing: 0.5px;
}

.btn-sub-text {
  display: block;
  font-size: 0.7rem;
  color: #a78bfa;
  margin-top: 2px;
}

.btn-arrow {
  font-size: 1.2rem;
  color: #c084fc;
  transition: transform 0.3s;
}

.all-readings-btn:hover .btn-arrow {
  transform: translateX(5px) rotate(5deg);
}

@keyframes ringGlow {
  0% { background-position: 0% 50%; }
  100% { background-position: 200% 50%; }
}

/* ═══ MODAL DE HISTORIAL MEJORADO - TIMELINE STYLE ═══ */
.history-modal {
  background: linear-gradient(135deg, #ffffff 0%, #fef9ff 100%);
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.history-modal__header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 2rem 2.5rem;
  background: linear-gradient(135deg, #faf5ff, #ffffff);
  border-bottom: 1px solid #e9d5ff;
  position: relative;
}

.history-header-content {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.history-header-icon {
  font-size: 2.5rem;
  filter: drop-shadow(0 4px 8px rgba(139,92,246,0.2));
  animation: floatIcon 3s ease-in-out infinite;
}

@keyframes floatIcon {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-5px); }
}

.history-modal__title {
  font-size: 1.8rem;
  font-weight: 800;
  background: linear-gradient(135deg, #5b21b6, #8b5cf6);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  margin: 0;
}

.history-modal__subtitle {
  font-size: 0.85rem;
  color: #8b5cf6;
  margin: 4px 0 0;
}

.history-modal__close {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: #f3e8ff;
  border: none;
  color: #7c3aed;
  font-size: 1.2rem;
  cursor: pointer;
  transition: all 0.3s;
  display: flex;
  align-items: center;
  justify-content: center;
}

.history-modal__close:hover {
  background: #e9d5ff;
  color: #ef4444;
  transform: rotate(90deg);
}

.history-modal__content {
  flex: 1;
  overflow-y: auto;
  padding: 2rem 2.5rem;
  background: #ffffff;
}

/* Timeline Style */
.history-timeline {
  max-width: 800px;
  margin: 0 auto;
}

.timeline-group {
  margin-bottom: 2.5rem;
}

.timeline-group-header {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 1.5rem;
  padding-bottom: 0.5rem;
  border-bottom: 2px solid #f3e8ff;
}

.timeline-group-icon {
  font-size: 1.2rem;
}

.timeline-group-title {
  font-size: 1.1rem;
  font-weight: 700;
  color: #5b21b6;
  margin: 0;
  letter-spacing: 0.5px;
}

.timeline-cards {
  position: relative;
  padding-left: 1.5rem;
}

/* Línea de tiempo vertical */
.timeline-cards::before {
  content: '';
  position: absolute;
  left: 8px;
  top: 0;
  bottom: 0;
  width: 2px;
  background: linear-gradient(to bottom, #e9d5ff, #c4b5fd, #e9d5ff);
}

.timeline-card {
  position: relative;
  margin-bottom: 1.5rem;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.timeline-card-marker {
  position: absolute;
  left: -1.5rem;
  top: 0;
  width: 1rem;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.marker-dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: #c4b5fd;
  border: 2px solid #fff;
  box-shadow: 0 0 0 2px #e9d5ff;
  transition: all 0.3s;
  z-index: 2;
}

.marker-dot.marker-purple {
  background: #8b5cf6;
  box-shadow: 0 0 0 2px #c4b5fd;
}

.marker-dot.marker-gold {
  background: linear-gradient(135deg, #f59e0b, #d97706);
  box-shadow: 0 0 0 2px #fed7aa;
}

.marker-line {
  position: absolute;
  top: 12px;
  width: 2px;
  height: calc(100% + 1rem);
  background: #e9d5ff;
}

.timeline-card:last-child .marker-line {
  display: none;
}

.timeline-card-content {
  background: #fef9ff;
  border: 1px solid #f3e8ff;
  border-radius: 20px;
  padding: 1.2rem;
  transition: all 0.3s;
}

.timeline-card:hover .timeline-card-content {
  transform: translateX(5px);
  border-color: #c4b5fd;
  box-shadow: 0 8px 20px -8px rgba(139,92,246,0.2);
}

.timeline-card:hover .marker-dot {
  transform: scale(1.2);
}

.card-header-tag {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  margin-bottom: 0.8rem;
  flex-wrap: wrap;
}

.tag-icon {
  font-size: 1rem;
}

.tag-text {
  font-size: 0.7rem;
  font-weight: 600;
  color: #8b5cf6;
  background: #f3e8ff;
  padding: 0.2rem 0.6rem;
  border-radius: 20px;
}

.tag-date {
  font-size: 0.65rem;
  color: #9ca3af;
}

.card-title {
  font-size: 1rem;
  font-weight: 700;
  color: #1f2937;
  margin: 0 0 0.5rem;
}

.card-preview {
  font-size: 0.85rem;
  color: #6b7280;
  line-height: 1.5;
  margin: 0 0 0.8rem;
}

.card-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.card-read-more {
  font-size: 0.75rem;
  font-weight: 600;
  color: #8b5cf6;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  transition: gap 0.2s;
}

.timeline-card:hover .card-read-more {
  gap: 8px;
}

.read-more-arrow {
  transition: transform 0.2s;
}

.timeline-card:hover .read-more-arrow {
  transform: translateX(3px);
}

.card-energy {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 0.65rem;
  color: #f59e0b;
  background: #fef3c7;
  padding: 0.2rem 0.6rem;
  border-radius: 20px;
}

.energy-dot {
  width: 6px;
  height: 6px;
  background: #f59e0b;
  border-radius: 50%;
  animation: pulse 1.5s infinite;
}

.history-empty {
  text-align: center;
  padding: 4rem;
}

.empty-cosmic-icon {
  font-size: 4rem;
  margin-bottom: 1rem;
  opacity: 0.5;
}

.history-empty p {
  color: #9ca3af;
  font-size: 0.9rem;
}

/* Principal Card */
.principal-section {
  margin-top: 2rem;
}

.principal-card {
  cursor: pointer;
}

.principal-card__content {
  padding: 1.5rem;
}

.principal-card__badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 0.3rem 0.8rem;
  background: rgba(217,119,6,0.2);
  border: 1px solid rgba(217,119,6,0.4);
  border-radius: 30px;
  color: #fbbf24;
  font-size: 0.7rem;
  font-weight: 600;
  margin-bottom: 1rem;
}

.principal-card__preview {
  color: #e2e8f0;
  font-size: 0.9rem;
  line-height: 1.6;
  margin: 0 0 1rem;
}

.principal-card__cta {
  color: #fbbf24;
  font-size: 0.8rem;
  font-weight: 600;
  transition: all 0.2s;
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.principal-card:hover .principal-card__cta {
  transform: translateX(5px);
  color: #fcd34d;
}

/* ═══ Navegación Superior Flotante ═══ */
.cosmic-top-nav {
  position: absolute;
  top: 1.5rem;
  left: 2rem;
  right: 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  z-index: 100;
}

.floating-back-btn {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 0.7rem 1.2rem;
  background: rgba(139, 92, 246, 0.15);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(139, 92, 246, 0.3);
  border-radius: 50px;
  color: #fff;
  text-decoration: none;
  font-size: 0.85rem;
  font-weight: 600;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.floating-back-btn:hover {
  background: rgba(139, 92, 246, 0.3);
  border-color: rgba(139, 92, 246, 0.6);
  transform: translateX(-5px);
  box-shadow: 0 0 20px rgba(139, 92, 246, 0.3);
}

.floating-profile-trigger {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 0.5rem 1rem 0.5rem 0.5rem;
  background: rgba(15, 10, 31, 0.6);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(139, 92, 246, 0.3);
  border-radius: 50px;
  cursor: pointer;
  transition: all 0.3s;
}

.floating-profile-trigger:hover {
  border-color: #a78bfa;
  background: rgba(139, 92, 246, 0.2);
  transform: scale(1.02);
}

.trigger-avatar {
  position: relative;
  width: 40px;
  height: 40px;
  background: linear-gradient(135deg, #7c3aed, #4c1d95);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.avatar-initials {
  color: #fff;
  font-weight: 800;
  font-size: 0.9rem;
  z-index: 1;
}

.avatar-aura {
  position: absolute;
  inset: 0;
  background: radial-gradient(circle, #c084fc, transparent);
  opacity: 0.3;
  animation: pulse 2s infinite;
}

.trigger-info {
  display: flex;
  flex-direction: column;
}

.trigger-name {
  color: #fff;
  font-size: 0.85rem;
  font-weight: 700;
}

.trigger-badge {
  color: #a78bfa;
  font-size: 0.65rem;
  font-weight: 600;
}

/* ═══ MODAL DE PERFIL ═══ */
.profile-modal-card {
  background: #fff;
  width: 100%;
  max-width: 400px;
  border-radius: 24px;
  overflow: hidden;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
}

.modal-header {
  position: relative;
  background: linear-gradient(135deg, #1e1b4b 0%, #312e81 100%);
  padding: 3rem 2rem 2rem;
  text-align: center;
  color: #fff;
}

.modal-avatar {
  position: relative;
  width: 90px;
  height: 90px;
  background: #4f46e5;
  border-radius: 50%;
  margin: 0 auto 1.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 4px solid #fff;
  box-shadow: 0 10px 20px rgba(0,0,0,0.2);
}

.initials-large {
  font-size: 2rem;
  font-weight: 800;
}

.avatar-glow {
  position: absolute;
  inset: -10px;
  background: radial-gradient(circle, rgba(79, 70, 229, 0.4), transparent);
  filter: blur(10px);
}

.modal-user-name {
  font-size: 1.5rem;
  font-weight: 800;
  margin: 0 0 0.25rem;
}

.modal-user-email {
  font-size: 0.9rem;
  opacity: 0.8;
}

.modal-close-btn {
  position: absolute;
  top: 1.25rem;
  right: 1.25rem;
  background: rgba(255,255,255,0.1);
  border: none;
  color: #fff;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  cursor: pointer;
  transition: all 0.2s;
}

.modal-close-btn:hover {
  background: rgba(255,255,255,0.2);
  transform: rotate(90deg);
}

.modal-body {
  padding: 2rem;
  background: #fff;
}

.profile-stat-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
  margin-bottom: 2rem;
}

.stat-item {
  text-align: center;
  padding: 1rem;
  background: #f8fafc;
  border-radius: 16px;
  border: 1px solid #f1f5f9;
}

.stat-val {
  display: block;
  font-size: 1.1rem;
  font-weight: 800;
  color: #4338ca;
}

.stat-lab {
  font-size: 0.65rem;
  color: #64748b;
  text-transform: uppercase;
  font-weight: 600;
  letter-spacing: 0.5px;
}

.modal-actions {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.modal-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 0.9rem;
  border-radius: 12px;
  text-decoration: none;
  font-size: 0.9rem;
  font-weight: 700;
  transition: all 0.2s;
  background: #f1f5f9;
  color: #1e293b;
}

.modal-btn--primary {
  background: #4f46e5;
  color: #fff;
}

.modal-btn:hover {
  transform: translateY(-2px);
  filter: brightness(1.05);
}

.destiny-wheel-section {
  /* margin-top removed */
}

.destiny-card {
  padding: 1rem;
}

.destiny-card__header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 0.6rem;
  margin-bottom: 0.65rem;
}

.destiny-card__title {
  margin: 0;
  color: #fff;
  font-size: 1rem;
  font-weight: 700;
}

.destiny-card__badge {
  font-size: 0.65rem;
  font-weight: 700;
  border-radius: 999px;
  padding: 0.18rem 0.55rem;
  color: #fbbf24;
  background: rgba(245, 158, 11, 0.18);
  border: 1px solid rgba(245, 158, 11, 0.35);
}

.destiny-card__desc {
  margin: 0 0 0.75rem;
  color: #cbd5e1;
  font-size: 0.8rem;
}

.destiny-card__result {
  border-radius: 12px;
  border: 1px solid rgba(139, 92, 246, 0.35);
  background: rgba(14, 9, 30, 0.5);
  color: #e9d5ff;
  font-size: 0.9rem;
  font-weight: 700;
  text-align: center;
  padding: 0.55rem 0.7rem;
  margin-bottom: 0.7rem;
}

.destiny-card__result.is-empty {
  color: #94a3b8;
  font-weight: 500;
}

.destiny-card__button {
  width: 100%;
  border: none;
  border-radius: 12px;
  padding: 0.62rem 0.8rem;
  background: linear-gradient(135deg, #8b5cf6, #6d28d9);
  color: #fff;
  font-size: 0.75rem;
  font-weight: 800;
  letter-spacing: 0.5px;
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s, opacity 0.2s;
}

.destiny-card__button:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 20px -12px rgba(124, 58, 237, 0.7);
}

.destiny-card__button:disabled {
  opacity: 0.55;
  cursor: not-allowed;
  transform: none;
  box-shadow: none;
}

.destiny-card__limit {
  margin: 0.55rem 0 0.65rem;
  text-align: right;
  color: #a78bfa;
  font-size: 0.72rem;
}

.destiny-table-wrap {
  border-radius: 12px;
  border: 1px solid rgba(139, 92, 246, 0.3);
  overflow: hidden;
}

.destiny-table {
  width: 100%;
  border-collapse: collapse;
  background: rgba(10, 6, 24, 0.45);
}

.destiny-table th,
.destiny-table td {
  padding: 0.45rem 0.4rem;
  text-align: center;
  border-bottom: 1px solid rgba(139, 92, 246, 0.2);
  font-size: 0.72rem;
}

.destiny-table th {
  color: #ddd6fe;
  background: rgba(76, 29, 149, 0.35);
  font-weight: 700;
}

.destiny-table td {
  color: #e2e8f0;
}

.destiny-table tbody tr:last-child td {
  border-bottom: none;
}

.destiny-table__empty {
  color: #94a3b8;
}

/* MODAL DE LECTURA - FONDO CLARO */
.reading-modal-light {
  background: #fff;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.reading-modal-light__header {
  text-align: center;
  padding: 2rem;
  border-bottom: 1px solid #e2e8f0;
  background: linear-gradient(135deg, #f8fafc, #fff);
  position: relative;
}

.reading-modal-light__badge {
  display: inline-block;
  padding: 0.3rem 1.2rem;
  background: linear-gradient(135deg, #ede9fe, #f5f3ff);
  border-radius: 30px;
  color: #7c3aed;
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 1px;
  margin-bottom: 1rem;
}

.reading-modal-light__close {
  position: absolute;
  top: 1rem;
  right: 1rem;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #f1f5f9;
  border: none;
  color: #64748b;
  font-size: 1.2rem;
  cursor: pointer;
  transition: all 0.2s;
}

.reading-modal-light__close:hover {
  background: #e2e8f0;
  color: #ef4444;
  transform: rotate(90deg);
}

.reading-modal-light__title {
  font-size: 1.8rem;
  font-weight: 800;
  font-family: 'Playfair Display', serif;
  background: linear-gradient(135deg, #0f172a, #7c3aed);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  margin: 0 0 0.5rem;
}

.reading-modal-light__date {
  color: #64748b;
  font-size: 0.85rem;
  margin: 0;
}

.reading-modal-light__content {
  flex: 1;
  overflow-y: auto;
  padding: 2rem;
  background: #fff;
}

.reading-content-light {
  max-width: 800px;
  margin: 0 auto;
}

.reading-content-light :deep(.reading-content) {
  color: #0f172a;
  font-family: 'Inter', sans-serif;
}

.reading-content-light :deep(.reading-paragraph) {
  color: #1e293b;
  font-size: 1rem;
  line-height: 1.75;
  margin: 0 0 1.2rem;
  text-align: left;
}

.reading-content-light :deep(.reading-h2) {
  font-size: 1.8rem;
  font-weight: 800;
  font-family: 'Playfair Display', serif;
  color: #5b21b6;
  margin: 1.5rem 0 1rem;
  text-align: center;
}

.reading-content-light :deep(.reading-h3) {
  font-size: 1.3rem;
  font-weight: 700;
  color: #b45309;
  margin: 1.2rem 0 0.8rem;
  border-left: 3px solid #8b5cf6;
  padding-left: 0.9rem;
}

.reading-content-light :deep(.reading-h4) {
  font-size: 1.08rem;
  font-weight: 700;
  color: #1e293b;
  margin: 1rem 0 0.6rem;
}

.reading-content-light :deep(.reading-bold) {
  color: #6d28d9;
  font-weight: 800;
}

.reading-content-light :deep(.reading-italic) {
  color: #374151;
  font-style: italic;
}

.reading-modal-light__footer {
  text-align: center;
  padding: 1.5rem;
  border-top: 1px solid #e2e8f0;
  background: #f8fafc;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  flex-wrap: wrap;
}

.reading-modal-light__button {
  padding: 0.7rem 2rem;
  background: linear-gradient(135deg, #7c3aed, #6d28d9);
  border: none;
  border-radius: 50px;
  color: #fff;
  font-size: 0.85rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s;
}

.reading-modal-light__button:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 20px -10px rgba(124,58,237,0.4);
}

.reading-modal-light__button--share {
  background: linear-gradient(135deg, #0ea5e9, #2563eb);
}

.reading-modal-light__button--share:hover {
  box-shadow: 0 10px 20px -10px rgba(37, 99, 235, 0.45);
}

/* Animaciones */
@keyframes pulse {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.6; transform: scale(1.2); }
}

/* Responsive */
@media (max-width: 768px) {
  .cosmic-premium-dashboard {
    padding: 1rem;
  }

  .premium-content-grid {
    grid-template-columns: 1fr;
    gap: 1rem;
  }

  .premium-content-grid__main {
    gap: 1rem;
  }

  .premium-content-grid__side {
    position: static;
  }

  .daily-reading,
  .principal-section {
    border-radius: 20px;
    padding: 1rem;
  }
  
  .premium-welcome__title {
    font-size: 1.8rem;
  }

  .premium-insight-bar {
    margin-bottom: 1.4rem;
    padding: 0.8rem;
  }
  
  .daily-orb {
    width: 140px;
    height: 140px;
  }
  
  .profile-grid {
    grid-template-columns: 1fr;
  }
  
  .reading-modal-light__title {
    font-size: 1.4rem;
  }
  
  .reading-modal-light__content {
    padding: 1rem;
  }
  
  .history-modal__header {
    padding: 1rem 1.5rem;
  }
  
  .history-modal__content {
    padding: 1rem 1.5rem;
  }
  
  .history-header-icon {
    font-size: 1.8rem;
  }
  
  .history-modal__title {
    font-size: 1.3rem;
  }
  
  .timeline-cards {
    padding-left: 1rem;
  }
  
  .timeline-card-marker {
    left: -1rem;
  }
  
  .card-header-tag {
    gap: 0.4rem;
  }
}

/* ═══ Fortune Access Card Styles ═══ */
.fortune-section {
  margin-top: 2rem;
}

.fortune-access-card {
  position: relative;
  display: block;
  text-decoration: none;
  background: rgba(15, 10, 31, 0.6);
  backdrop-filter: blur(15px);
  border: 1px solid rgba(139, 92, 246, 0.3);
  border-radius: 24px;
  padding: 1.5rem;
  overflow: hidden;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

.fortune-card-bg {
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, rgba(139, 92, 246, 0.1), rgba(30, 27, 75, 0.4));
  z-index: 0;
}

.fortune-card-glow {
  position: absolute;
  top: -50%;
  right: -20%;
  width: 150px;
  height: 150px;
  background: radial-gradient(circle, rgba(167, 139, 250, 0.2), transparent 70%);
  filter: blur(20px);
  z-index: 1;
  transition: all 0.5s ease;
}

.fortune-access-card:hover {
  transform: translateY(-5px) scale(1.02);
  border-color: rgba(167, 139, 250, 0.6);
  box-shadow: 0 20px 40px -15px rgba(139, 92, 246, 0.4);
}

.fortune-access-card:hover .fortune-card-glow {
  transform: translate(-30px, 30px);
  background: radial-gradient(circle, rgba(167, 139, 250, 0.4), transparent 70%);
}

.fortune-content {
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  gap: 1.5rem;
}

.fortune-icon-box {
  position: relative;
  width: 70px;
  height: 70px;
  background: rgba(139, 92, 246, 0.15);
  border-radius: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid rgba(139, 92, 246, 0.3);
}

.icon-pulse {
  position: absolute;
  inset: -5px;
  border-radius: 22px;
  border: 1px solid rgba(167, 139, 250, 0.3);
  animation: iconPulse 2s infinite;
}

@keyframes iconPulse {
  0% { transform: scale(1); opacity: 0.8; }
  100% { transform: scale(1.2); opacity: 0; }
}

.fortune-text {
  flex: 1;
}

.fortune-title {
  font-size: 1.25rem;
  font-weight: 800;
  color: #fff;
  margin: 0 0 0.25rem;
  background: linear-gradient(to right, #fff, #c4b5fd);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

.fortune-subtitle {
  font-size: 0.85rem;
  color: #a78bfa;
  margin: 0;
  opacity: 0.8;
}

.fortune-arrow {
  color: rgba(255, 255, 255, 0.3);
  transition: all 0.3s;
}

.fortune-access-card:hover .fortune-arrow {
  color: #fff;
  transform: translateX(5px);
}
</style>