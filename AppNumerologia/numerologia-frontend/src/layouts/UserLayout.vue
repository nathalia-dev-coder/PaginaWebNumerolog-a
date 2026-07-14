<template>
  <div class="cosmic-user-layout">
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
    <header class="user-header">
      <div class="user-header__left">
        <router-link :to="isActive ? '/usuario/premium' : '/usuario'" class="user-header__logo">
          <div class="logo-orb">
            <span class="logo-emoji">🔮</span>
          </div>
          <span class="logo-text">Portal<span class="logo-highlight">Cósmico</span></span>
        </router-link>
      </div>

      <div class="user-header__right">
        <!-- Badge de plan -->
        <div class="plan-badge" :class="{ 'plan-badge--active': isActive }">
          <span class="badge-icon">{{ isActive ? '✨' : '🌙' }}</span>
          <span>{{ isActive ? 'Alma Premium' : 'Espíritu Libre' }}</span>
        </div>

        <!-- Nombre usuario -->
        <div class="user-header__user" @click="showMenu = !showMenu">
          <span class="user-header__name">{{ authStore.nombreUsuario }}</span>
          <div class="user-header__avatar">
            <div class="avatar-aura"></div>
            <span class="avatar-initials">{{ initials }}</span>
          </div>
        </div>

        <!-- Mini menu -->
        <transition name="fade">
          <div v-if="showMenu" class="user-menu">
            <button v-if="!isActive" class="user-menu__item" @click="goTo('/usuario')">
              <q-icon name="dashboard" size="16px" />
              Dashboard
            </button>
            <button v-if="!isActive" class="user-menu__item user-menu__item--premium" @click="goTo('/usuario/membresia')">
              <span class="menu-icon">✨</span>
              Ser Premium
            </button>
            <button v-if="isActive" class="user-menu__item user-menu__item--premium" @click="goTo('/usuario/premium')">
              <span class="menu-icon">⭐</span>
              Mi Portal Premium
            </button>
            <button v-if="isAdmin" class="user-menu__item user-menu__item--admin" @click="goTo('/admin')">
              <q-icon name="admin_panel_settings" size="16px" />
              Panel Admin
            </button>
            <button class="user-menu__item" @click="goTo('/usuario/perfil')">
              <q-icon name="person" size="16px" />
              Mi Perfil
            </button>
            <div class="user-menu__divider"></div>
            <button class="user-menu__item user-menu__item--logout" @click="handleLogout">
              <q-icon name="logout" size="16px" />
              Cerrar Sesión
            </button>
          </div>
        </transition>
      </div>
    </header>

    <!-- Contenido -->
    <main class="user-content">
      <router-view />
    </main>

    <!-- Footer -->
    <footer class="user-footer">
      <div class="footer-content">
        <div class="footer-orb">
          <span class="footer-emoji">✨</span>
        </div>
        <span class="footer-text">Portal Cósmico</span>
        <span class="footer-dot">•</span>
        <span class="footer-text">Numerología Mística</span>
        <span class="footer-dot">•</span>
        <span class="footer-text">© 2025</span>
        <div class="footer-orb footer-orb--right">
          <span class="footer-emoji">🌙</span>
        </div>
      </div>
    </footer>

    <!-- Overlay para cerrar menú -->
    <div v-if="showMenu" class="menu-overlay" @click="showMenu = false"></div>
  </div>
</template>

<script setup>
import { ref, computed } from "vue";
import { useRouter } from "vue-router";
import { useAuthStore } from "@/store/auth.js";

const router = useRouter();
const authStore = useAuthStore();
const showMenu = ref(false);

const isActive = computed(() => authStore.usuario?.estado === "activo");
const isAdmin = computed(() => {
  const rol = authStore.usuario?.rol?.toLowerCase();
  return rol === "administrador" || rol === "admin";
});

const initials = computed(() => {
  const name = authStore.nombreUsuario;
  if (!name) return "?";
  const parts = name.split(" ");
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
  return name.substring(0, 2).toUpperCase();
});

function goTo(path) {
  showMenu.value = false;
  router.push(path);
}

function handleLogout() {
  authStore.logout();
  router.push("/login");
}
</script>

<style>
/* Paleta Morada Elegante */
:root {
  --purple-dark: #0a0a1a;
  --purple-deep: #1e1a3a;
  --purple-primary: #a855f7;
  --purple-primary-dark: #7e22ce;
  --purple-primary-light: #c084fc;
  --purple-secondary: #8b5cf6;
  --purple-accent: #f59e0b;
  --purple-glow: rgba(168, 85, 247, 0.4);
  --purple-surface: rgba(30, 25, 55, 0.95);
  --text-light: #ffffff;
  --text-muted: #c4b5fd;
  --border-purple: rgba(168, 85, 247, 0.3);
  --transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.cosmic-user-layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: radial-gradient(circle at 50% 50%, var(--purple-deep) 0%, var(--purple-dark) 100%);
  font-family: system-ui, -apple-system, 'Segoe UI', sans-serif;
  color: var(--text-light);
  position: relative;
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
    radial-gradient(2px 2px at 20px 30px, rgba(168, 85, 247, 0.6), rgba(0,0,0,0)),
    radial-gradient(1.5px 1.5px at 40px 70px, rgba(192, 132, 252, 0.5), rgba(0,0,0,0)),
    radial-gradient(2px 2px at 80px 120px, rgba(168, 85, 247, 0.4), rgba(0,0,0,0));
  background-repeat: repeat;
  background-size: 200px 200px;
  opacity: 0.4;
  animation: stars 20s linear infinite;
}

.cosmic-bg__nebula {
  position: absolute;
  inset: 0;
  background: 
    radial-gradient(circle at 30% 50%, rgba(168, 85, 247, 0.15) 0%, transparent 50%),
    radial-gradient(circle at 70% 30%, rgba(245, 158, 11, 0.08) 0%, transparent 50%);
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
  width: 350px;
  height: 350px;
  background: var(--purple-primary);
}

.orb-2 {
  bottom: 10%;
  right: 10%;
  width: 400px;
  height: 400px;
  background: var(--purple-accent);
  animation-delay: -5s;
}

.orb-3 {
  top: 50%;
  left: 50%;
  width: 500px;
  height: 500px;
  background: var(--purple-secondary);
  animation-delay: -10s;
}

@keyframes float {
  0%, 100% { transform: translate(0, 0) scale(1); }
  33% { transform: translate(30px, -30px) scale(1.1); }
  66% { transform: translate(-30px, 30px) scale(0.9); }
}

@keyframes stars {
  from { transform: translateY(0); }
  to { transform: translateY(-200px); }
}

/* ── Header ── */
.user-header {
  position: relative;
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem 2rem;
  background: rgba(18, 18, 42, 0.8);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--border-purple);
  position: sticky;
  top: 0;
}

.user-header__left {
  display: flex;
  align-items: center;
}

.user-header__logo {
  display: flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  transition: var(--transition);
}

.logo-orb {
  width: 36px;
  height: 36px;
  background: radial-gradient(circle at 30% 30%, var(--purple-glow), transparent 70%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  animation: pulse-orb 3s infinite;
}

.logo-emoji {
  font-size: 1.2rem;
  filter: drop-shadow(0 0 10px var(--purple-primary));
}

.logo-text {
  font-size: 1rem;
  font-weight: 600;
  color: var(--text-muted);
  letter-spacing: 1px;
}

.logo-highlight {
  background: linear-gradient(135deg, var(--purple-primary-light), var(--purple-primary));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-left: 4px;
}

.user-header__right {
  display: flex;
  align-items: center;
  gap: 1rem;
  position: relative;
}

/* Badge de Plan */
.plan-badge {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 0.7rem;
  font-weight: 600;
  padding: 0.4rem 1rem;
  border-radius: 30px;
  background: rgba(168, 85, 247, 0.1);
  border: 1px solid var(--border-purple);
  color: var(--text-muted);
}

.plan-badge--active {
  background: linear-gradient(135deg, var(--purple-primary), var(--purple-primary-dark));
  color: white;
  border-color: var(--purple-primary-light);
}

.badge-icon {
  font-size: 0.8rem;
}

/* Usuario */
.user-header__user {
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  padding: 0.5rem 1rem;
  border-radius: 30px;
  transition: var(--transition);
  border: 1px solid transparent;
}

.user-header__user:hover {
  background: rgba(168, 85, 247, 0.1);
  border-color: var(--border-purple);
}

.user-header__name {
  font-size: 0.85rem;
  font-weight: 500;
  color: var(--text-light);
}

.user-header__avatar {
  position: relative;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--purple-primary), var(--purple-primary-dark));
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 0 15px var(--purple-glow);
}

.avatar-aura {
  position: absolute;
  inset: -2px;
  border-radius: 50%;
  background: radial-gradient(circle, var(--purple-glow), transparent 70%);
  animation: pulse-aura 2s infinite;
}

.avatar-initials {
  font-size: 0.8rem;
  font-weight: 700;
  color: white;
  z-index: 1;
}

@keyframes pulse-aura {
  0%, 100% { transform: scale(1); opacity: 0.5; }
  50% { transform: scale(1.1); opacity: 0.2; }
}

/* Menú Desplegable */
.user-menu {
  position: absolute;
  top: 100%;
  right: 0;
  margin-top: 0.5rem;
  background: rgba(30, 25, 55, 0.98);
  backdrop-filter: blur(12px);
  border: 1px solid var(--border-purple);
  border-radius: 16px;
  padding: 0.5rem;
  min-width: 200px;
  box-shadow: 0 20px 40px -12px rgba(0, 0, 0, 0.5);
  z-index: 200;
}

.user-menu__item {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  padding: 0.75rem 1rem;
  border: none;
  background: transparent;
  color: var(--text-muted);
  font-size: 0.85rem;
  font-weight: 500;
  cursor: pointer;
  border-radius: 12px;
  transition: var(--transition);
}

.user-menu__item:hover {
  background: rgba(168, 85, 247, 0.1);
  color: var(--text-light);
}

.user-menu__item--premium {
  color: var(--purple-accent);
}

.user-menu__item--premium:hover {
  background: rgba(245, 158, 11, 0.1);
}

.user-menu__item--logout:hover {
  background: rgba(255, 107, 74, 0.1);
  color: #ff6b4a;
}

.user-menu__divider {
  height: 1px;
  background: var(--border-purple);
  margin: 0.5rem 0;
}

.menu-icon {
  font-size: 1rem;
}

/* Content */
.user-content {
  position: relative;
  z-index: 10;
  flex: 1;
  max-width: 1200px;
  width: 100%;
  margin: 0 auto;
  padding: 2rem;
}

/* Footer */
.user-footer {
  position: relative;
  z-index: 10;
  background: rgba(18, 18, 42, 0.6);
  backdrop-filter: blur(8px);
  border-top: 1px solid var(--border-purple);
  padding: 1rem 2rem;
}

.footer-content {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  font-size: 0.7rem;
  color: var(--text-muted);
}

.footer-orb {
  width: 24px;
  height: 24px;
  background: radial-gradient(circle at 30% 30%, var(--purple-glow), transparent 70%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  animation: pulse-orb 3s infinite;
}

.footer-orb--right {
  animation-delay: 1s;
}

.footer-emoji {
  font-size: 0.7rem;
}

.footer-text {
  letter-spacing: 0.5px;
}

.footer-dot {
  color: var(--purple-primary);
}

/* Overlay */
.menu-overlay {
  position: fixed;
  inset: 0;
  z-index: 99;
  background: transparent;
}

/* Animaciones */
@keyframes pulse-orb {
  0%, 100% { transform: scale(1); opacity: 1; }
  50% { transform: scale(1.05); opacity: 0.8; }
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s, transform 0.2s;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}

/* Responsive */
@media (max-width: 768px) {
  .user-header {
    padding: 0.75rem 1rem;
  }
  
  .logo-text {
    display: none;
  }
  
  .user-header__name {
    display: none;
  }
  
  .plan-badge span:last-child {
    display: none;
  }
  
  .plan-badge {
    padding: 0.4rem;
  }
  
  .user-content {
    padding: 1rem;
  }
  
  .footer-content {
    flex-wrap: wrap;
    gap: 0.5rem;
  }
}
</style>