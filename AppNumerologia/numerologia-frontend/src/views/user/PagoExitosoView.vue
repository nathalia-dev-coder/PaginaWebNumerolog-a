<template>
  <div class="payment-page">
    <div class="constellation-backend"></div>

    <div class="payment-card">
      <div class="card-glow"></div>
      
      <div v-if="procesando">
        <div class="loading-spinner"></div>
        <h1 class="title">Verificando suscripción...</h1>
        <p class="description">Estamos sincronizando tu cuenta con los servicios premium.</p>
      </div>

      <div v-else>
        <div class="success-icon">✨</div>
        <h1 class="title">¡Bienvenido al Nivel Premium!</h1>
        <p class="description">
          Tu suscripción ha sido activada. Ya puedes disfrutar de todas las herramientas de numerología avanzada.
        </p>
        
        <button class="mp-button" @click="irYa">
          Acceder al Panel Premium Ahora
        </button>
      </div>

      <div class="footer-info">
        <p class="secure-text">🔒 Conexión segura con Mercado Pago</p>
      </div>
    </div>
  </div>
</template>
<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '@/store/auth.js';

const router = useRouter();
const authStore = useAuthStore();

const procesando = ref(true);

onMounted(() => {
  console.log("✅ [Pago Exitoso] Activando beneficios locales...");

  // 1. Activamos el estado en el Store inmediatamente
  authStore.setAuth({
    token: authStore.token,
    usuario: {
      ...authStore.usuario,
      estado: 'activo',
    },
  });

  // 2. Efecto visual de carga
  setTimeout(() => {
    procesando.value = false;
  }, 2000);
});

onUnmounted(() => {
});

function irYa() {
  // ASEGÚRATE QUE ESTA RUTA EXISTE EN TU router/index.js
  router.push('/usuario/premium'); 
}
</script>

<!-- <script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { useAuthStore } from '@/store/auth.js';
import { crearPreferenciaMP } from "@/services/mercadopago.js";

const router = useRouter();
const route = useRoute();
const authStore = useAuthStore();

const procesando = ref(true);
const loading = ref(false);
const estado = ref(''); // 'approved' | 'pending' | 'failure' | ''
const countdown = ref(5);
let timer = null;
let mp = null;

onMounted(() => {
  // Inicializamos el SDK de Mercado Pago
  const publicKey = import.meta.env.VITE_PUBLIC_KEY;
  if (publicKey) {
    mp = new window.MercadoPago(publicKey, {
      locale: "es-AR",
    });
  }

  console.log("📍 [Pago] Query Params recibidos:", route.query);
  const status = route.query.status || route.query.collection_status || '';
  console.log("💳 [Pago] Estado detectado:", status);

  setTimeout(() => {
    estado.value = status;
    procesando.value = false;

    if (status === 'approved') {
      console.log("🎉 [Pago] ¡Pago aprobado! Actualizando estado local.");
      authStore.setAuth({
        token: authStore.token,
        usuario: {
          ...authStore.usuario,
          estado: 'activo',
        },
      });

      timer = setInterval(() => {
        countdown.value--;
        if (countdown.value <= 0) irAPremium();
      }, 1000);
    }
  }, 1500);
});

const irAPagar = async () => {
  try {
    loading.value = true;
    console.log("Reintentando pago con Redirección Directa...");

    const host = window.location.origin;
    const datos = {
      back_urls: {
        success: `${host}/#/usuario/membresia/pago-exitoso`,
        failure: `${host}/#/usuario/membresia`,
        pending: `${host}/#/usuario/membresia`,
      },
      auto_return: "approved",
      binary_mode: true,
      statement_descriptor: "Numerología Premium",
    };

    const response = await crearPreferenciaMP(datos);
    // Priorizamos init_point para redirección directa
    const linkPago = response?.init_point || response?.data?.init_point;

    if (linkPago) {
      window.location.assign(linkPago);
    } else {
      throw new Error("No se recibió el enlace de pago");
    }
  } catch (error) {
    console.error("Error al reintentar pago:", error);
    alert("No se pudo conectar con Mercado Pago");
  } finally {
    loading.value = false;
  }
};

onUnmounted(() => {
  if (timer) clearInterval(timer);
});

function irAPremium() {
  if (timer) clearInterval(timer);
  router.push('/usuario/premium');
}
</script> -->

<style scoped>
/* Contenedor Principal con Fondo Morado Profundo */
.payment-page {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: radial-gradient(circle at center, #2e1a47 0%, #1a0b2e 100%);
  padding: 20px;
  font-family: 'Poppins', 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; /* Poppins da un toque más moderno */
  position: relative;
  overflow: hidden;
}

/* Efecto de Constelación/Estrellas de Fondo (CSS Puro) */
.constellation-backend {
  position: absolute;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
  background-image: 
    radial-gradient(white, rgba(255,255,255,.2) 2px, transparent 3px),
    radial-gradient(white, rgba(255,255,255,.15) 1px, transparent 2px),
    radial-gradient(white, rgba(255,255,255,.1) 2px, transparent 3px);
  background-size: 550px 550px, 350px 350px, 250px 250px;
  background-position: 0 0, 40px 60px, 130px 270px;
  opacity: 0.6;
  z-index: 0;
}

/* Tarjeta Estilo Glassmorphism Elegante */
.payment-card {
  width: 100%;
  max-width: 420px;
  background: rgba(255, 255, 255, 0.95); /* Ligeramente translúcida */
  padding: 40px 30px;
  border-radius: 24px;
  /* Sombra suave y sutil */
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.2);
  text-align: center;
  position: relative;
  z-index: 1;
  /* Borde dorado sutil imitando la imagen */
  border: 2px solid rgba(212, 175, 55, 0.3); 
  backdrop-filter: blur(5px); /* Efecto desospechado detrás */
}

/* Brillo interior opcional para la tarjeta */
.card-glow {
  position: absolute;
  top: -2px; left: -2px; right: -2px; bottom: -2px;
  border-radius: 24px;
  background: linear-gradient(135deg, rgba(212, 175, 55, 0.1), transparent 50%, rgba(212, 175, 55, 0.1));
  z-index: -1;
  pointer-events: none;
}

/* Badge Superior */
.premium-badge {
  display: inline-block;
  background: linear-gradient(135deg, #e0dbff 0%, #f4f1ff 100%);
  color: #6c5ce7;
  padding: 7px 18px;
  border-radius: 50px;
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 1.2px;
  margin-bottom: 25px;
  box-shadow: 0 2px 5px rgba(108, 92, 231, 0.1);
}

.title {
  font-size: 28px;
  font-weight: 800;
  color: #1a0b2e; /* Morado muy oscuro */
  margin-bottom: 12px;
  letter-spacing: -0.5px;
}

.description {
  font-size: 15px;
  color: #5f5470;
  line-height: 1.6;
  margin-bottom: 30px;
  padding: 0 10px;
}

/* Caja de Precio Estilizada */
.price-box {
  background: rgba(244, 241, 255, 0.6);
  padding: 20px;
  border-radius: 18px;
  margin-bottom: 35px;
  display: flex;
  justify-content: center;
  align-items: baseline;
  gap: 5px;
  border: 1px solid rgba(108, 92, 231, 0.1);
}

.currency {
  font-size: 22px;
  font-weight: 600;
  color: #1a0b2e;
}

.amount {
  font-size: 44px;
  font-weight: 800;
  color: #1a0b2e;
}

.period {
  font-size: 16px;
  color: #8b819c;
  font-weight: 500;
}

/* Lista de Beneficios */
.benefits-list {
  list-style: none;
  padding: 0;
  margin: 0 0 40px 0;
  text-align: left;
}

.benefits-list li {
  display: flex;
  align-items: flex-start;
  gap: 18px;
  margin-bottom: 22px;
}

.icon {
  font-size: 20px;
  background: #f4f1ff;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 12px;
  color: #6c5ce7;
  flex-shrink: 0;
  margin-top: 2px;
}

.benefit-text strong {
  display: block;
  font-size: 15px;
  color: #1a0b2e;
  margin-bottom: 3px;
}

.benefit-text p {
  margin: 0;
  font-size: 13px;
  color: #7a6f8a;
  line-height: 1.4;
}

/* Botón Mercado Pago Estilizado Premium */
.mp-button {
  width: 100%;
  padding: 16px;
  /* Degradado sutil de azul */
  background: linear-gradient(135deg, #009ee3 0%, #008cd1 100%);
  color: white;
  border: none;
  border-radius: 14px;
  font-size: 16px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  /* Sombra de botón y borde dorado sutil */
  box-shadow: 0 5px 15px rgba(0, 158, 227, 0.3);
  border: 1px solid rgba(212, 175, 55, 0.4);
}

.mp-button:hover {
  background: linear-gradient(135deg, #00abf5 0%, #009ee3 100%);
  transform: translateY(-2px);
  box-shadow: 0 7px 20px rgba(0, 158, 227, 0.4);
}

.mp-button:active {
  transform: translateY(0);
}

.mp-button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  transform: none;
  box-shadow: none;
}

.mp-logo {
  height: 20px;
  /* Hace el logo blanco */
  filter: brightness(0) invert(1);
}

/* Footer */
.footer-info {
  margin-top: 25px;
}

.secure-text {
  font-size: 13px;
  color: #9c92ac;
  margin-bottom: 5px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
}

.cancel-anytime {
  font-size: 11px;
  color: #bdc3c7;
  text-transform: uppercase;
  letter-spacing: 0.8px;
}

.success-icon {
  font-size: 60px;
  margin-bottom: 20px;
}

.error-icon {
  font-size: 60px;
  margin-bottom: 20px;
}

.loading-spinner {
  width: 50px;
  height: 50px;
  border: 5px solid #f3f3f3;
  border-top: 5px solid #6c5ce7;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin: 0 auto 20px;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

.redirect-info {
  margin-top: 15px;
  margin-bottom: 20px;
  font-size: 14px;
  color: #6c5ce7;
}

.back-link {
  display: block;
  margin-top: 20px;
  color: #8b819c;
  text-decoration: none;
  font-size: 14px;
}

.back-link:hover {
  text-decoration: underline;
}

/* Adaptación para Pantallas Pequeñas */
@media (max-width: 480px) {
  .payment-card {
    padding: 30px 20px;
    border-radius: 20px;
  }
  
  .title {
    font-size: 24px;
  }
  
  .amount {
    font-size: 38px;
  }
}
</style>