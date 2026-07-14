<template>
  <div class="payment-page">
    <div class="payment-card">
      <div class="premium-badge">Acceso Ilimitado</div>
      
      <h1 class="title">Suscripción Premium</h1>
      <p class="description">
        Desbloquea el poder de los números y descubre lo que el destino tiene preparado para ti.
      </p>

      <div class="price-box">
        <span class="currency">$</span>
        <span class="amount">4.999</span>
        <span class="period">/ mes</span>
      </div>

      <ul class="benefits-list">
        <li>
          <span class="icon">✨</span>
          <div class="benefit-text">
            <strong>Lectura diaria personalizada</strong>
            <p>Tu guía numerológica cada mañana.</p>
          </div>
        </li>
        <li>
          <span class="icon">🎰</span>
          <div class="benefit-text">
            <strong>Predicción de lotería</strong>
            <p>Números de la suerte basados en tu vibración.</p>
          </div>
        </li>
        <li>
          <span class="icon">♾️</span>
          <div class="benefit-text">
            <strong>Consultas sin límites</strong>
            <p>Acceso total a todas las herramientas.</p>
          </div>
        </li>
      </ul>

      <button
        class="mp-button"
        :disabled="loading"
        @click="irAPagar"
      >
        <img src="https://http2.mlstatic.com/frontend-assets/sdk/mp-logo.svg" alt="MP" class="mp-logo" v-if="!loading"/>
        <span>{{ loading ? "Procesando..." : "Activar Premium" }}</span>
      </button>

      <div class="manual-validation">
        <div class="separator">
          <span>O si ya pagaste</span>
        </div>
        
        <p class="manual-text">Ingresa el # de operación para activar:</p>
        
        <div class="input-group">
          <input 
            v-model="paymentIdManual" 
            type="text"
            placeholder="Ej: 153743163957"
            class="id-input"
            :disabled="loadingValidar"
          />
          <button 
            class="verify-button" 
            @click="validarManual" 
            :disabled="loadingValidar || !paymentIdManual"
          >
            {{ loadingValidar ? '...' : 'Activar' }}
          </button>
        </div>
      </div>

      <div class="footer-info">
        <p class="secure-text">🔒 Pago seguro vía Mercado Pago</p>
        <p class="cancel-anytime">Cancela cuando quieras</p>
      </div>
    </div>
  </div>
</template>

<script setup>
// TODO EL SCRIPT QUEDA IGUAL, NO CAMBIA NADA
import { ref } from "vue";
import { useRouter } from "vue-router";
import { useAuthStore } from "@/store/auth.js";
import { crearPreferenciaMP, validarPagoManualAPI } from "@/services/mercadopago.js";
import { useNotifications } from "@/composables/useNotifications.js";

const router = useRouter();
const authStore = useAuthStore();
const notify = useNotifications();

const loading = ref(false);
const loadingValidar = ref(false);
const paymentIdManual = ref("");

const irAPagar = async () => {
  const nuevaVentana = window.open('', '_blank');
  nuevaVentana.document.write('<p style="font-family: sans-serif; text-align: center; margin-top: 50px;">Cargando pasarela segura...</p>');

  try {
    loading.value = true;
    const host = window.location.origin;
    
    const datos = {
      back_urls: {
        success: `${host}/#/usuario/pago-exitoso`, 
        failure: `${host}/#/usuario/membresia`,
        pending: `${host}/#/usuario/membresia`,
      },
      auto_return: "approved",
      binary_mode: true
    };

    const response = await crearPreferenciaMP(datos);
    const linkPago = response?.init_point || response?.data?.init_point;

    if (linkPago) {
      nuevaVentana.location.href = linkPago;
    } else {
      nuevaVentana.close();
      throw new Error("No se recibió el enlace de pago");
    }
  } catch (error) {
    if (nuevaVentana) nuevaVentana.close();
    console.error("Error al iniciar pago:", error);
    notify.error("No se pudo conectar con Mercado Pago");
  } finally {
    loading.value = false;
  }
};

const validarManual = async () => {
  try {
    loadingValidar.value = true;
    const res = await validarPagoManualAPI(paymentIdManual.value);
    
    if (res.success) {
      authStore.setAuth({
        token: authStore.token,
        usuario: { ...authStore.usuario, estado: 'activo' }
      });
      
      notify.success("¡Pago verificado! Tu cuenta ahora es Premium.");
      router.push('/usuario/pago-exitoso');
    }
  } catch (error) {
    console.error(error);
    const msg = error.response?.data?.msg || error.msg || "El ID de operación no es válido o el pago aún no se acredita.";
    notify.error(msg);
  } finally {
    loadingValidar.value = false;
  }
};
</script>

<style scoped>
/* ==================== CONTENEDOR PRINCIPAL ==================== */
.payment-page {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
  font-family: 'Segoe UI', 'Inter', sans-serif;
  position: relative;
  background: linear-gradient(135deg, #0a0a2a 0%, #1a0f2e 50%, #0a0a2a 100%);
  overflow: hidden;
}

/* Fondo con estrellas */
.payment-page::before {
  content: '';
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
  opacity: 0.4;
  pointer-events: none;
  animation: starsFloat 60s linear infinite;
}

@keyframes starsFloat {
  from { transform: translateY(0); }
  to { transform: translateY(-200px); }
}

/* ==================== TARJETA PRINCIPAL ==================== */
.payment-card {
  width: 100%;
  max-width: 450px;
  background: rgba(15, 15, 26, 0.85);
  backdrop-filter: blur(20px);
  padding: 40px 35px;
  border-radius: 32px;
  text-align: center;
  position: relative;
  border: 1px solid rgba(139, 92, 246, 0.3);
  box-shadow: 0 25px 50px rgba(0, 0, 0, 0.5), 0 0 30px rgba(139, 92, 246, 0.2);
  transition: all 0.3s ease;
  z-index: 1;
}

.payment-card:hover {
  border-color: rgba(139, 92, 246, 0.6);
  box-shadow: 0 30px 60px rgba(0, 0, 0, 0.6), 0 0 50px rgba(139, 92, 246, 0.3);
  transform: translateY(-5px);
}

/* ==================== BADGE PREMIUM ==================== */
.premium-badge {
  display: inline-block;
  background: linear-gradient(135deg, rgba(139, 92, 246, 0.2), rgba(236, 72, 153, 0.1));
  color: #c4b5fd;
  padding: 8px 20px;
  border-radius: 50px;
  font-size: 11px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 2px;
  margin-bottom: 25px;
  border: 1px solid rgba(139, 92, 246, 0.4);
  position: relative;
  overflow: hidden;
}

.premium-badge::before {
  content: '';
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

/* ==================== TÍTULO ==================== */
.title {
  font-size: 28px;
  font-weight: 900;
  background: linear-gradient(135deg, #fff, #a78bfa, #ec4899);
  background-size: 200% 200%;
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-bottom: 15px;
  letter-spacing: -0.5px;
  animation: gradientShift 5s ease infinite;
}

@keyframes gradientShift {
  0%, 100% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
}

/* ==================== DESCRIPCIÓN ==================== */
.description {
  font-size: 14px;
  color: #b0b0c0;
  line-height: 1.6;
  margin-bottom: 30px;
}

/* ==================== CAJA DE PRECIO ==================== */
.price-box {
  background: rgba(139, 92, 246, 0.08);
  border: 1px solid rgba(139, 92, 246, 0.3);
  border-radius: 20px;
  padding: 25px;
  margin-bottom: 30px;
  display: flex;
  justify-content: center;
  align-items: baseline;
  gap: 4px;
  position: relative;
  overflow: hidden;
}

.price-box::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(139, 92, 246, 0.1), transparent);
  animation: priceShine 4s infinite;
}

@keyframes priceShine {
  0% { left: -100%; }
  50% { left: 100%; }
  100% { left: 100%; }
}

.currency {
  font-size: 22px;
  font-weight: 700;
  color: #a78bfa;
}

.amount {
  font-size: 48px;
  font-weight: 900;
  background: linear-gradient(135deg, #fbbf24, #ec4899);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

.period {
  font-size: 16px;
  color: #888;
}

/* ==================== LISTA DE BENEFICIOS ==================== */
.benefits-list {
  list-style: none;
  padding: 0;
  margin: 0 0 35px 0;
  text-align: left;
}

.benefits-list li {
  display: flex;
  align-items: flex-start;
  gap: 15px;
  margin-bottom: 20px;
  padding: 8px;
  border-radius: 16px;
  transition: all 0.3s ease;
}

.benefits-list li:hover {
  background: rgba(139, 92, 246, 0.08);
  transform: translateX(5px);
}

.icon {
  font-size: 22px;
  background: linear-gradient(135deg, rgba(139, 92, 246, 0.2), rgba(236, 72, 153, 0.1));
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 14px;
  border: 1px solid rgba(139, 92, 246, 0.3);
}

.benefit-text strong {
  display: block;
  font-size: 15px;
  background: linear-gradient(135deg, #e0e0e0, #c4b5fd);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-bottom: 4px;
}

.benefit-text p {
  margin: 0;
  font-size: 12px;
  color: #888;
}

/* ==================== BOTÓN MERCADO PAGO ==================== */
.mp-button {
  width: 100%;
  padding: 16px;
  background: linear-gradient(45deg, #009ee3, #00d4ff);
  color: white;
  border: none;
  border-radius: 50px;
  font-size: 16px;
  font-weight: 800;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  position: relative;
  overflow: hidden;
  text-transform: uppercase;
  letter-spacing: 1px;
  box-shadow: 0 4px 15px rgba(0, 158, 227, 0.3);
}

.mp-button::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
  transition: left 0.5s;
}

.mp-button:hover::before {
  left: 100%;
}

.mp-button:hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 30px rgba(0, 158, 227, 0.5);
}

.mp-logo {
  width: 28px;
  height: auto;
  filter: brightness(0) invert(1);
}

/* ==================== VALIDACIÓN MANUAL ==================== */
.manual-validation {
  margin-top: 30px;
  padding-top: 25px;
  border-top: 1px solid rgba(139, 92, 246, 0.2);
}

.separator {
  display: flex;
  align-items: center;
  text-align: center;
  margin-bottom: 20px;
}

.separator::before,
.separator::after {
  content: '';
  flex: 1;
  border-bottom: 1px solid rgba(139, 92, 246, 0.3);
}

.separator span {
  padding: 0 15px;
  font-size: 11px;
  color: #a78bfa;
  text-transform: uppercase;
  letter-spacing: 1px;
  font-weight: 600;
}

.manual-text {
  font-size: 13px;
  color: #b0b0c0;
  margin-bottom: 12px;
}

.input-group {
  display: flex;
  gap: 10px;
}

.id-input {
  flex: 1;
  padding: 12px 16px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(139, 92, 246, 0.3);
  border-radius: 50px;
  font-size: 14px;
  color: #fff;
  outline: none;
  transition: all 0.3s ease;
}

.id-input:focus {
  border-color: #a78bfa;
  box-shadow: 0 0 15px rgba(139, 92, 246, 0.3);
}

.id-input::placeholder {
  color: #666;
}

.id-input:disabled {
  opacity: 0.5;
}

.verify-button {
  padding: 12px 24px;
  background: linear-gradient(135deg, rgba(139, 92, 246, 0.2), rgba(236, 72, 153, 0.1));
  color: #c4b5fd;
  border: 1px solid rgba(139, 92, 246, 0.4);
  border-radius: 50px;
  font-weight: 700;
  font-size: 13px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.verify-button:hover:not(:disabled) {
  background: linear-gradient(135deg, rgba(139, 92, 246, 0.4), rgba(236, 72, 153, 0.2));
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(139, 92, 246, 0.3);
  color: #fff;
}

.verify-button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* ==================== FOOTER ==================== */
.footer-info {
  margin-top: 25px;
}

.secure-text {
  font-size: 12px;
  color: #888;
  margin-bottom: 6px;
}

.cancel-anytime {
  font-size: 10px;
  color: #666;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

/* ==================== RESPONSIVE ==================== */
@media (max-width: 480px) {
  .payment-card {
    padding: 30px 20px;
  }
  
  .title {
    font-size: 24px;
  }
  
  .amount {
    font-size: 38px;
  }
  
  .price-box {
    padding: 18px;
  }
  
  .mp-button {
    font-size: 14px;
    padding: 14px;
  }
  
  .icon {
    width: 38px;
    height: 38px;
    font-size: 18px;
  }
}
</style>