<template>
  <div class="loteria-view-container">
    <!-- Fondo cósmico mejorado -->
    <div class="cosmic-bg">
      <div class="cosmic-bg__stars"></div>
      <div class="cosmic-bg__stars-layer"></div>
      <div class="cosmic-bg__nebula"></div>
      <div class="cosmic-bg__aurora"></div>
    </div>

    <!-- Navegación mejorada -->
    <nav class="cosmic-top-nav">
      <router-link to="/usuario/premium" class="floating-back-btn">
        <div class="btn-glow"></div>
        <q-icon name="arrow_back" size="20px" />
        <span>Regresar al Portal</span>
      </router-link>
    </nav>

    <main class="loteria-main">
      <!-- Header mejorado -->
      <header class="loteria-header-section">
        <div class="welcome-badge">
          <span class="badge-dot"></span>
          <span>✦ CENTRO DE SUERTE ✦</span>
          <span class="badge-dot"></span>
        </div>
        <h1 class="animate-title glitch-text" data-text="Centro de Suerte Santander">Centro de Suerte Santander</h1>
        <div class="title-decoration">
          <div class="deco-line"></div>
          <div class="deco-star">⭐</div>
          <div class="deco-line"></div>
        </div>
        <p class="animate-subtitle">🌟 Vibraciones de fortuna para hoy 🌟</p>
      </header>

      <!-- Grid de Loterías mejorado -->
      <section class="results-grid-section">
        <div class="section-badge">
          <span class="badge-icon">🎰</span>
          <span class="badge-text">RESULTADOS OFICIALES</span>
          <span class="badge-icon">🎲</span>
        </div>
        <div class="loterias-grid">
          <div v-for="(lot, index) in loteriasMock" :key="index" class="result-mini-card">
            <div class="card-glow"></div>
            <div class="card-shine"></div>
            <div class="card-rank">#{{ index + 1 }}</div>
            <h3 class="lot-name">{{ lot.nombre }}</h3>
            <div class="lot-number">
              <span v-for="(digit, i) in (lot.numero || '----').split('')" :key="i" class="mini-digit">{{ digit }}</span>
            </div>
            <div class="lot-extra">
              <div class="serie-tag">
                <span class="tag-icon">🎲</span>
                SERIE {{ lot.serie || '---' }}
              </div>
              <span class="mini-date">
                <span class="date-dot"></span>
                Sorteo de Hoy
              </span>
            </div>
            <div class="card-footer-glow"></div>
          </div>
        </div>
      </section>

      <!-- Contenido principal mejorado -->
      <div class="loteria-content-grid">
        <div class="fortune-column full-width">
          <!-- Ruleta mejorada -->
          <div class="wheel-section card-glass">
            <div class="section-header">
              <div class="header-icon-wrapper">
                <div class="header-icon-pulse"></div>
                <q-icon name="auto_awesome" size="28px" color="amber" />
              </div>
              <h3 class="section-title">Invocación de Números Sugeridos</h3>
              <div class="header-line"></div>
            </div>
            
            <div class="wheel-display">
              <div class="wheel-orb" :class="{ 'is-spinning': spinning }">
                <div v-if="spinning" class="spinning-effect">
                  <div class="spin-ring"></div>
                  <div class="spin-ring"></div>
                  <div class="spin-ring"></div>
                </div>
                <div class="orb-content">
                  <span v-if="!lastGenerated" class="orb-emoji">🔮</span>
                  <div v-else class="generated-display">
                    <div class="gen-num">{{ lastGenerated.numero }}</div>
                    <div class="gen-serie">Serie {{ lastGenerated.serie }}</div>
                  </div>
                </div>
                <div class="orb-aura"></div>
              </div>
            </div>

            <q-btn 
              @click="generateLuckyNumber" 
              :loading="spinning" 
              :disabled="history.length > 0"
              color="purple" 
              rounded 
              unelevated 
              class="spin-button"
              :label="spinning ? 'Girando...' : (history.length > 0 ? '✨ NÚMERO REVELADO ✨' : '✨ GIRAR EL DESTINO ✨')"
            />
          </div>

          <!-- Tabla de historial mejorada -->
          <div class="history-section card-glass q-mt-lg">
            <div class="history-header">
              <div class="history-header-left">
                <span class="history-icon">📜</span>
                <h4>Tu Número de la Suerte</h4>
              </div>
              <div class="history-count">
                <span class="count-number">{{ history.length }}</span>
                <span class="count-max">/1</span>
              </div>
            </div>
            <q-table
              :rows="history"
              :columns="columns"
              row-key="id"
              dark 
              flat 
              bordered 
              dense
              :pagination="{ rowsPerPage: 1 }"
              class="cosmic-table"
              hide-bottom
            >
              <template v-slot:no-data>
                <div class="empty-state">
                  <div class="empty-icon">🎲</div>
                  <span>Gira la ruleta para revelar tu número...</span>
                  <span class="empty-sub">¡El destino te espera!</span>
                </div>
              </template>
              <template v-slot:body-cell-id="props">
                <q-td :props="props">
                  <span class="id-badge">#{{ props.value }}</span>
                </q-td>
              </template>
              <template v-slot:body-cell-numero="props">
                <q-td :props="props">
                  <span class="neon-number">{{ props.value }}</span>
                </q-td>
              </template>
              <template v-slot:body-cell-serie="props">
                <q-td :props="props">
                  <span class="serie-badge">{{ props.value }}</span>
                </q-td>
              </template>
              <template v-slot:body-cell-hora="props">
                <q-td :props="props">
                  <span class="time-badge">{{ props.value }}</span>
                </q-td>
              </template>
            </q-table>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { getData } from '@/services/apiClient';
import { useNotifications } from '@/composables/useNotifications';

const notify = useNotifications();
const loading = ref(true);
const spinning = ref(false);
const lastGenerated = ref(null);
const history = ref([]);

const loteriasMock = ref([
  { nombre: 'Cargando...', numero: '----', serie: '---' }
]);

const columns = [
  { name: 'id', label: '#', field: 'id', align: 'left' },
  { name: 'numero', label: 'NÚMERO', field: 'numero', align: 'center' },
  { name: 'serie', label: 'SERIE', field: 'serie', align: 'center' },
  { name: 'hora', label: 'HORA', field: 'hora', align: 'right' }
];

const fetchLoterias = async () => {
  loading.value = true;
  try {
    const res = await getData('loteria/todas');
    if (res.success && res.data) {
      loteriasMock.value = res.data;
    }
  } catch (e) {
    console.error('[LOTERIA] Error al obtener datos:', e.message);
  } finally {
    loading.value = false;
  }
};

const generateLuckyNumber = async () => {
  if (history.value.length > 0) {
    notify.info('Ya has revelado tu número de la suerte.');
    return;
  }

  spinning.value = true;
  
  try {
    // Consultamos al backend por el número de la suerte
    const res = await getData('loteria/suerte');
    
    setTimeout(() => {
      let numero, serie;
      
      if (res.success && res.numero) {
        numero = res.numero.numero;
        serie = res.numero.serie;
      } else {
        // Fallback en caso de error de red
        numero = Math.floor(Math.random() * 9000 + 1000).toString();
        serie = Math.floor(Math.random() * 900 + 100).toString();
      }

      const hora = new Date().toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit' });
      const newEntry = { id: 1, numero, serie, hora };
      
      lastGenerated.value = newEntry;
      history.value = [newEntry]; // Solo guardamos un número
      
      spinning.value = false;
      notify.success(`✨ ¡Número ${numero} revelado! ✨`);
    }, 1200);
  } catch (error) {
    spinning.value = false;
    notify.error('No se pudo conectar con el oráculo cosmico.');
  }
};

onMounted(() => {
  fetchLoterias();
});
</script>

<style scoped>
/* ==================== CONTENEDOR PRINCIPAL ==================== */
.loteria-view-container {
  min-height: 100vh;
  position: relative;
  color: #fff;
  padding-bottom: 50px;
  overflow-x: hidden;
}

/* ==================== FONDO CÓSMICO MEJORADO ==================== */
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

/* ==================== NAVEGACIÓN ==================== */
.cosmic-top-nav {
  position: absolute;
  top: 1.5rem;
  left: 2rem;
  right: 2rem;
  z-index: 100;
}

.floating-back-btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 0.7rem 1.5rem;
  background: rgba(139, 92, 246, 0.15);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(139, 92, 246, 0.4);
  border-radius: 50px;
  color: #fff;
  text-decoration: none;
  font-size: 0.85rem;
  font-weight: 600;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  overflow: hidden;
}

.floating-back-btn .btn-glow {
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
  transition: left 0.5s;
}

.floating-back-btn:hover {
  background: rgba(139, 92, 246, 0.3);
  border-color: rgba(139, 92, 246, 0.8);
  transform: translateX(-5px);
  box-shadow: 0 0 25px rgba(139, 92, 246, 0.4);
}

.floating-back-btn:hover .btn-glow {
  left: 100%;
}

/* ==================== HEADER MEJORADO ==================== */
.loteria-main {
  position: relative;
  z-index: 5;
  padding: 100px 20px 40px;
  max-width: 1400px;
  margin: 0 auto;
}

.loteria-header-section {
  text-align: center;
  margin-bottom: 50px;
}

.welcome-badge {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  padding: 0.5rem 1.8rem;
  background: linear-gradient(135deg, rgba(139,92,246,0.2), rgba(139,92,246,0.05));
  backdrop-filter: blur(10px);
  border: 1px solid rgba(139,92,246,0.5);
  border-radius: 50px;
  color: #c4b5fd;
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 2px;
  margin-bottom: 1.5rem;
}

.badge-dot {
  width: 8px;
  height: 8px;
  background: #c084fc;
  border-radius: 50%;
  box-shadow: 0 0 12px #c084fc;
  animation: pulse 2s infinite;
}

.animate-title {
  font-size: 3.5rem;
  font-weight: 900;
  background: linear-gradient(135deg, #fff, #a78bfa, #ec4899);
  background-size: 200% 200%;
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-bottom: 15px;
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

.title-decoration {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 20px;
  margin: 15px 0;
}

.deco-line {
  width: 80px;
  height: 2px;
  background: linear-gradient(90deg, transparent, #a78bfa, #ec4899, transparent);
}

.deco-star {
  font-size: 1.2rem;
  animation: starRotate 3s linear infinite;
}

@keyframes starRotate {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.animate-subtitle {
  font-size: 1.1rem;
  color: #c4b5fd;
  text-shadow: 0 0 10px rgba(139, 92, 246, 0.5);
  letter-spacing: 1px;
}

/* ==================== SECTION BADGE ==================== */
.section-badge {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  background: rgba(139, 92, 246, 0.15);
  backdrop-filter: blur(10px);
  padding: 8px 24px;
  border-radius: 50px;
  margin-bottom: 30px;
  border: 1px solid rgba(139, 92, 246, 0.4);
}

.badge-icon {
  font-size: 1.1rem;
}

.badge-text {
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 2px;
  color: #c4b5fd;
}

/* ==================== GRID DE LOTERÍAS ==================== */
.results-grid-section {
  margin-bottom: 60px;
}

.loterias-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 25px;
  justify-content: center;
}

.result-mini-card {
  position: relative;
  background: linear-gradient(135deg, rgba(30, 20, 50, 0.9), rgba(20, 10, 40, 0.8));
  backdrop-filter: blur(10px);
  border: 1px solid rgba(139, 92, 246, 0.3);
  border-radius: 24px;
  padding: 25px;
  text-align: center;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  overflow: hidden;
}

.result-mini-card:hover {
  transform: translateY(-8px);
  border-color: rgba(139, 92, 246, 0.7);
  box-shadow: 0 20px 40px -15px rgba(139, 92, 246, 0.4);
}

.card-glow {
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.08), transparent);
  transition: left 0.5s;
}

.result-mini-card:hover .card-glow {
  left: 100%;
}

.card-shine {
  position: absolute;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background: radial-gradient(circle, rgba(255,255,255,0.03), transparent 70%);
  opacity: 0;
  transition: opacity 0.4s;
}

.result-mini-card:hover .card-shine {
  opacity: 1;
}

.card-rank {
  position: absolute;
  top: 10px;
  right: 15px;
  font-size: 0.7rem;
  font-weight: 800;
  color: rgba(139, 92, 246, 0.5);
  letter-spacing: 1px;
}

.lot-name {
  font-size: 0.9rem;
  font-weight: 800;
  color: #c4b5fd;
  text-transform: uppercase;
  margin-bottom: 20px;
  letter-spacing: 1px;
}

.lot-number {
  display: flex;
  justify-content: center;
  gap: 10px;
  margin-bottom: 20px;
}

.mini-digit {
  width: 45px;
  height: 55px;
  background: linear-gradient(135deg, #8b5cf6, #6d28d9);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.6rem;
  font-weight: 900;
  box-shadow: 0 4px 15px rgba(139, 92, 246, 0.4);
  transition: all 0.3s ease;
  position: relative;
}

.result-mini-card:hover .mini-digit {
  transform: scale(1.05);
  box-shadow: 0 6px 20px rgba(139, 92, 246, 0.6);
}

.lot-extra {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.serie-tag {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-weight: 800;
  font-size: 0.7rem;
  background: linear-gradient(135deg, rgba(251, 191, 36, 0.15), rgba(251, 191, 36, 0.05));
  color: #fbbf24;
  padding: 5px 14px;
  border-radius: 50px;
  border: 1px solid rgba(251, 191, 36, 0.4);
}

.tag-icon {
  font-size: 0.7rem;
}

.mini-date {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 0.65rem;
  color: #888;
}

.date-dot {
  width: 4px;
  height: 4px;
  background: #a78bfa;
  border-radius: 50%;
}

.card-footer-glow {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(90deg, transparent, #8b5cf6, #a78bfa, #c084fc, transparent);
  transform: scaleX(0);
  transition: transform 0.4s;
}

.result-mini-card:hover .card-footer-glow {
  transform: scaleX(1);
}

/* ==================== SECCIÓN DE RULETA MEJORADA ==================== */
.loteria-content-grid {
  margin-top: 20px;
}

.fortune-column {
  width: 100%;
}

.card-glass {
  background: linear-gradient(135deg, rgba(30, 20, 50, 0.8), rgba(20, 10, 40, 0.7));
  backdrop-filter: blur(12px);
  border: 1px solid rgba(139, 92, 246, 0.3);
  border-radius: 28px;
  padding: 30px;
  transition: all 0.3s;
}

.card-glass:hover {
  border-color: rgba(139, 92, 246, 0.5);
  box-shadow: 0 10px 30px rgba(139, 92, 246, 0.2);
}

.section-header {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 15px;
  margin-bottom: 30px;
  flex-wrap: wrap;
}

.header-icon-wrapper {
  position: relative;
  width: 50px;
  height: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.header-icon-pulse {
  position: absolute;
  inset: -5px;
  border-radius: 50%;
  background: rgba(251, 191, 36, 0.3);
  animation: iconPulse 2s infinite;
}

@keyframes iconPulse {
  0% { transform: scale(0.8); opacity: 0.5; }
  100% { transform: scale(1.3); opacity: 0; }
}

.section-title {
  font-size: 1.5rem;
  font-weight: 800;
  background: linear-gradient(135deg, #a78bfa, #ec4899);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  margin: 0;
}

.header-line {
  width: 60px;
  height: 2px;
  background: linear-gradient(90deg, #a78bfa, #ec4899);
}

/* Ruleta */
.wheel-display {
  text-align: center;
  margin-bottom: 30px;
}

.wheel-orb {
  position: relative;
  width: 180px;
  height: 180px;
  border-radius: 50%;
  background: radial-gradient(circle at 30% 30%, #2e1065, #0a0a2a);
  border: 3px solid #8b5cf6;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto;
  box-shadow: 0 0 40px rgba(139, 92, 246, 0.5), inset 0 0 20px rgba(139, 92, 246, 0.2);
  transition: all 0.3s;
}

.wheel-orb:hover {
  transform: scale(1.02);
  box-shadow: 0 0 60px rgba(139, 92, 246, 0.7);
}

.orb-aura {
  position: absolute;
  inset: -20px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(139,92,246,0.2), transparent);
  filter: blur(15px);
  z-index: -1;
}

.is-spinning {
  animation: spinOrb 0.5s linear infinite;
}

@keyframes spinOrb {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.spinning-effect {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.spin-ring {
  position: absolute;
  width: 100%;
  height: 100%;
  border-radius: 50%;
  border: 2px solid transparent;
  border-top-color: #ec4899;
  animation: ringSpin 1s linear infinite;
}

.spin-ring:nth-child(2) {
  width: 80%;
  height: 80%;
  border-top-color: #a78bfa;
  animation-duration: 0.8s;
}

.spin-ring:nth-child(3) {
  width: 60%;
  height: 60%;
  border-top-color: #fbbf24;
  animation-duration: 0.6s;
}

@keyframes ringSpin {
  to { transform: rotate(360deg); }
}

.orb-content {
  position: relative;
  z-index: 2;
}

.orb-emoji {
  font-size: 4rem;
  animation: orbPulse 2s infinite;
}

@keyframes orbPulse {
  0%, 100% { opacity: 0.7; transform: scale(1); }
  50% { opacity: 1; transform: scale(1.1); }
}

.generated-display {
  text-align: center;
}

.gen-num {
  font-size: 2.2rem;
  font-weight: 900;
  background: linear-gradient(135deg, #fbbf24, #ec4899);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  letter-spacing: 2px;
}

.gen-serie {
  font-size: 0.8rem;
  color: #a78bfa;
  margin-top: 5px;
}

/* Botón */
.spin-button {
  width: 100%;
  max-width: 320px;
  display: block;
  margin: 0 auto;
  font-weight: 800;
  font-size: 1rem;
  padding: 12px 24px;
  background: linear-gradient(45deg, #8b5cf6, #ec4899);
  transition: all 0.3s ease;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.spin-button:hover {
  transform: translateY(-3px);
  box-shadow: 0 15px 30px -10px rgba(139, 92, 246, 0.5);
}

/* ==================== TABLA DE HISTORIAL MEJORADA ==================== */
.history-section {
  margin-top: 30px;
}

.history-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
  padding-bottom: 15px;
  border-bottom: 1px solid rgba(139, 92, 246, 0.3);
}

.history-header-left {
  display: flex;
  align-items: center;
  gap: 12px;
}

.history-icon {
  font-size: 1.5rem;
  filter: drop-shadow(0 0 8px rgba(139,92,246,0.5));
}

.history-header h4 {
  font-size: 1.1rem;
  font-weight: 700;
  background: linear-gradient(135deg, #a78bfa, #c084fc);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  margin: 0;
}

.history-count {
  display: flex;
  align-items: baseline;
  gap: 2px;
  background: rgba(139, 92, 246, 0.2);
  padding: 4px 12px;
  border-radius: 30px;
  border: 1px solid rgba(139, 92, 246, 0.4);
}

.count-number {
  font-size: 1.1rem;
  font-weight: 800;
  color: #fbbf24;
}

.count-max {
  font-size: 0.7rem;
  color: #888;
}

.cosmic-table {
  background: transparent !important;
}

.id-badge {
  color: #a78bfa;
  font-weight: 700;
}

.neon-number {
  font-size: 1.1rem;
  font-weight: 900;
  background: linear-gradient(135deg, #fbbf24, #f59e0b);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  text-shadow: 0 0 5px rgba(251, 191, 36, 0.3);
}

.serie-badge {
  background: linear-gradient(135deg, rgba(139, 92, 246, 0.2), rgba(139, 92, 246, 0.05));
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 0.75rem;
  font-weight: 700;
  color: #c084fc;
  border: 1px solid rgba(139, 92, 246, 0.3);
}

.time-badge {
  font-size: 0.7rem;
  color: #94a3b8;
  font-family: monospace;
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 40px;
  text-align: center;
}

.empty-icon {
  font-size: 3rem;
  opacity: 0.5;
  animation: floatIcon 3s ease-in-out infinite;
}

@keyframes floatIcon {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-5px); }
}

.empty-state span {
  color: #888;
  font-size: 0.85rem;
}

.empty-sub {
  font-size: 0.7rem;
  color: #a78bfa;
}

/* ==================== ANIMACIONES GLOBALES ==================== */
@keyframes pulse {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.5; transform: scale(1.2); }
}

/* ==================== RESPONSIVE ==================== */
@media (max-width: 768px) {
  .loteria-main {
    padding: 80px 15px 30px;
  }
  
  .animate-title {
    font-size: 2rem;
  }
  
  .animate-subtitle {
    font-size: 0.9rem;
  }
  
  .deco-line {
    width: 40px;
  }
  
  .section-title {
    font-size: 1.2rem;
  }
  
  .wheel-orb {
    width: 140px;
    height: 140px;
  }
  
  .gen-num {
    font-size: 1.5rem;
  }
  
  .mini-digit {
    width: 35px;
    height: 45px;
    font-size: 1.2rem;
  }
  
  .lot-name {
    font-size: 0.75rem;
  }
  
  .card-glass {
    padding: 20px;
  }
  
  .spin-button {
    font-size: 0.85rem;
    padding: 10px 20px;
  }
  
  .history-header h4 {
    font-size: 0.9rem;
  }
}

@media (max-width: 480px) {
  .loterias-grid {
    gap: 15px;
  }
  
  .result-mini-card {
    padding: 15px;
  }
  
  .mini-digit {
    width: 30px;
    height: 38px;
    font-size: 1rem;
  }
  
  .section-badge {
    padding: 5px 15px;
  }
  
  .badge-text {
    font-size: 0.65rem;
  }
}
</style>