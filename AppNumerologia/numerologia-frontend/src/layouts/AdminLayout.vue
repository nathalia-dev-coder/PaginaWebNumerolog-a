<template>
  <div class="cosmic-admin-layout">
    <!-- Sidebar -->
    <aside class="admin-sidebar" :class="{ 'admin-sidebar--collapsed': sidebarCollapsed }">
      <!-- Logo Cósmico -->
      <div class="sidebar-logo">
        <div class="sidebar-logo__orb">
          <span class="logo-emoji">🔮</span>
        </div>
        <span v-if="!sidebarCollapsed" class="sidebar-logo__text">PORTAL ADMIN</span>
      </div>

      <!-- Navegación -->
      <nav class="sidebar-nav">
        <router-link 
          to="/admin" 
          class="sidebar-nav__item"
          :class="{ active: $route.path === '/admin' }"
        >
          <q-icon name="dashboard" size="20px" />
          <span v-if="!sidebarCollapsed">Dashboard</span>
          <span class="nav-glow"></span>
        </router-link>

        <router-link 
          to="/admin/usuarios" 
          class="sidebar-nav__item"
          :class="{ active: $route.path === '/admin/usuarios' }"
        >
          <q-icon name="people" size="20px" />
          <span v-if="!sidebarCollapsed">Almas Conectadas</span>
          <span class="nav-glow"></span>
        </router-link>

        <router-link 
          to="/admin/pagos" 
          class="sidebar-nav__item"
          :class="{ active: $route.path === '/admin/pagos' }"
        >
          <q-icon name="payments" size="20px" />
          <span v-if="!sidebarCollapsed">Flujo Energético</span>
          <span class="nav-glow"></span>
        </router-link>
      </nav>

      <!-- Usuario logueado -->
      <div class="sidebar-user">
        <div class="sidebar-user__avatar">
          <div class="avatar-aura"></div>
          <span class="avatar-initials">{{ userInitials }}</span>
        </div>
        <div v-if="!sidebarCollapsed" class="sidebar-user__info">
          <p class="sidebar-user__name">{{ authStore.nombreUsuario }}</p>
          <p class="sidebar-user__role">
            <span class="role-dot"></span>
            Guardián Cósmico
          </p>
        </div>
      </div>
    </aside>

    <!-- Contenido principal -->
    <div class="admin-main">
      <!-- Header -->
      <header class="admin-header">
        <button class="admin-header__toggle" @click="sidebarCollapsed = !sidebarCollapsed">
          <q-icon :name="sidebarCollapsed ? 'menu' : 'menu_open'" size="22px" />
        </button>

        <div class="admin-header__right">
          <div class="admin-header__status">
            <span class="status-orb"></span>
            <span>Conexión Cósmica: Activa</span>
          </div>
          <button class="admin-header__logout" @click="handleLogout" title="Cerrar sesión">
            <q-icon name="logout" size="20px" />
            <span class="logout-text">Salir</span>
          </button>
        </div>
      </header>

      <!-- Vista actual -->
      <main class="admin-content">
        <router-view />
      </main>

      <!-- Footer -->
      <footer class="admin-footer">
        <span class="footer-energy">✦</span>
        <span>Sistema V.1.0</span>
        <span class="footer-dot">•</span>
        <span>Portal Cósmico</span>
        <span class="footer-dot">•</span>
        <span>© 2025 Numerología Mística</span>
        <span class="footer-energy">✨</span>
      </footer>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from "vue";
import { useRouter } from "vue-router";
import { useAuthStore } from "@/store/auth.js";

const router = useRouter();
const authStore = useAuthStore();
const sidebarCollapsed = ref(false);

const userInitials = computed(() => {
  const nombre = authStore.nombreUsuario || "A";
  const parts = nombre.split(" ");
  if (parts.length >= 2) {
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }
  return nombre.substring(0, 2).toUpperCase();
});

function handleLogout() {
  authStore.logout();
  router.push("/login");
}
</script>

<style scoped>
/* Paleta Morada Elegante */
:root {
  --purple-dark: #1e1a3a;
  --purple-deep: #2e1a4a;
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

/* Contenedor principal */
.cosmic-admin-layout {
  display: flex;
  min-height: 100vh;
  background: linear-gradient(145deg, #0a0a1a, #12122a);
  font-family: system-ui, -apple-system, 'Segoe UI', sans-serif;
}

/* ═══════ SIDEBAR - Estilo Cósmico ═══════ */
.admin-sidebar {
  width: 260px;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: linear-gradient(180deg, var(--purple-deep), var(--purple-dark));
  border-right: 1px solid var(--border-purple);
  padding: 1.5rem 1rem;
  transition: var(--transition);
  position: fixed;
  top: 0;
  left: 0;
  z-index: 100;
  backdrop-filter: blur(10px);
}

.admin-sidebar--collapsed {
  width: 80px;
}

/* Logo */
.sidebar-logo {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  margin-bottom: 2rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid var(--border-purple);
}

.sidebar-logo__orb {
  width: 40px;
  height: 40px;
  background: radial-gradient(circle at 30% 30%, var(--purple-primary-glow), transparent 70%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  animation: pulse-orb 3s infinite;
}

.logo-emoji {
  font-size: 1.5rem;
  filter: drop-shadow(0 0 10px var(--purple-primary));
}

.sidebar-logo__text {
  font-size: 0.9rem;
  font-weight: 700;
  letter-spacing: 2px;
  color: var(--purple-primary-light);
  text-transform: uppercase;
  background: linear-gradient(135deg, #fff, var(--purple-primary-light));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

/* Navegación */
.sidebar-nav {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.sidebar-nav__item {
  position: relative;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  border-radius: 12px;
  color: var(--text-muted);
  font-size: 0.85rem;
  font-weight: 500;
  text-decoration: none;
  transition: var(--transition);
  overflow: hidden;
}

.sidebar-nav__item:hover {
  background: rgba(168, 85, 247, 0.1);
  color: var(--text-light);
  transform: translateX(4px);
}

.sidebar-nav__item.active {
  background: linear-gradient(135deg, rgba(168, 85, 247, 0.2), rgba(124, 58, 237, 0.1));
  color: var(--purple-primary-light);
  border-right: 3px solid var(--purple-primary);
}

.nav-glow {
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(168, 85, 247, 0.1), transparent);
  transition: left 0.5s;
}

.sidebar-nav__item:hover .nav-glow {
  left: 100%;
}

/* Usuario logueado */
.sidebar-user {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 1rem;
  margin-top: 1rem;
  border-top: 1px solid var(--border-purple);
}

.sidebar-user__avatar {
  position: relative;
  width: 42px;
  height: 42px;
  border-radius: 12px;
  background: linear-gradient(135deg, var(--purple-primary), var(--purple-primary-dark));
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 0 15px var(--purple-glow);
}

.avatar-aura {
  position: absolute;
  inset: -2px;
  border-radius: 14px;
  background: radial-gradient(circle, var(--purple-glow), transparent 70%);
  animation: pulse-aura 2s infinite;
}

.avatar-initials {
  font-size: 0.9rem;
  font-weight: 700;
  color: var(--text-light);
  z-index: 1;
}

.sidebar-user__name {
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--text-light);
  margin: 0;
}

.sidebar-user__role {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 0.65rem;
  color: var(--purple-primary-light);
  margin: 0;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.role-dot {
  width: 6px;
  height: 6px;
  background: var(--purple-primary-light);
  border-radius: 50%;
  animation: pulse 2s infinite;
}

/* ═══════ MAIN CONTENT ═══════ */
.admin-main {
  flex: 1;
  display: flex;
  flex-direction: column;
  margin-left: 260px;
  transition: margin-left 0.3s ease;
}

.admin-sidebar--collapsed ~ .admin-main {
  margin-left: 80px;
}

/* Header */
.admin-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem 2rem;
  background: rgba(18, 18, 42, 0.8);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--border-purple);
  position: sticky;
  top: 0;
  z-index: 50;
}

.admin-header__toggle {
  width: 40px;
  height: 40px;
  border-radius: 12px;
  background: rgba(168, 85, 247, 0.1);
  border: 1px solid var(--border-purple);
  color: var(--purple-primary-light);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: var(--transition);
}

.admin-header__toggle:hover {
  background: rgba(168, 85, 247, 0.2);
  transform: scale(1.05);
}

.admin-header__right {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.admin-header__status {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.75rem;
  font-weight: 500;
  color: var(--text-muted);
  background: rgba(168, 85, 247, 0.1);
  padding: 0.5rem 1rem;
  border-radius: 30px;
  border: 1px solid var(--border-purple);
}

.status-orb {
  width: 8px;
  height: 8px;
  background: #22c55e;
  border-radius: 50%;
  box-shadow: 0 0 10px #22c55e;
  animation: pulse 2s infinite;
}

.admin-header__logout {
  display: flex;
  align-items: center;
  gap: 6px;
  background: rgba(168, 85, 247, 0.1);
  border: 1px solid var(--border-purple);
  border-radius: 30px;
  padding: 0.5rem 1rem;
  color: var(--text-muted);
  font-size: 0.75rem;
  font-weight: 500;
  cursor: pointer;
  transition: var(--transition);
}

.admin-header__logout:hover {
  background: rgba(255, 107, 74, 0.2);
  color: #ff6b4a;
  border-color: #ff6b4a;
}

.logout-text {
  display: none;
}

.admin-header__logout:hover .logout-text {
  display: inline;
}

/* Área de trabajo */
.admin-content {
  flex: 1;
  padding: 2rem;
}

/* Footer */
.admin-footer {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  padding: 1rem 2rem;
  font-size: 0.7rem;
  font-weight: 500;
  color: var(--text-muted);
  border-top: 1px solid var(--border-purple);
  background: rgba(18, 18, 42, 0.6);
  backdrop-filter: blur(8px);
}

.footer-energy {
  font-size: 0.8rem;
  animation: sparkle 2s infinite;
  display: inline-block;
}

.footer-dot {
  color: var(--purple-primary);
}

/* Animaciones */
@keyframes pulse-orb {
  0%, 100% { transform: scale(1); opacity: 1; }
  50% { transform: scale(1.05); opacity: 0.8; }
}

@keyframes pulse-aura {
  0%, 100% { transform: scale(1); opacity: 0.5; }
  50% { transform: scale(1.1); opacity: 0.2; }
}

@keyframes pulse {
  0%, 100% { transform: scale(1); opacity: 1; }
  50% { transform: scale(1.2); opacity: 0.7; }
}

@keyframes sparkle {
  0%, 100% { opacity: 0.5; transform: scale(1); }
  50% { opacity: 1; transform: scale(1.2); }
}

/* Responsive */
@media (max-width: 768px) {
  .admin-sidebar {
    width: 70px;
    padding: 1rem 0.5rem;
  }
  
  .admin-main {
    margin-left: 70px;
  }
  
  .sidebar-logo__text,
  .sidebar-nav__item span,
  .sidebar-user__info {
    display: none;
  }
  
  .sidebar-logo {
    justify-content: center;
  }
  
  .admin-header {
    padding: 0.75rem 1rem;
  }
  
  .admin-content {
    padding: 1rem;
  }
  
  .admin-footer {
    padding: 0.75rem;
    font-size: 0.6rem;
    flex-wrap: wrap;
  }
}

@media (max-width: 480px) {
  .admin-header__status span:last-child {
    display: none;
  }
  
  .admin-header__status {
    padding: 0.5rem;
  }
  
  .admin-footer {
    gap: 0.5rem;
  }
}
</style>