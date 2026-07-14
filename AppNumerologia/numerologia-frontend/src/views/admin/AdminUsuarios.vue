<template>
  <div class="cosmic-admin-usuarios">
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
    <div class="page-header">
      <div class="header-badge">
        <span class="badge-dot"></span>
        <span>ALMAS CONECTADAS</span>
      </div>
      <h1 class="page-header__title">
        <span class="title-gradient">Gestión de Usuarios</span>
        <span class="title-emoji">👥</span>
      </h1>
      <p class="page-header__desc">Almas registradas y perfiles astrales.</p>
      <div class="page-header__line"></div>
    </div>

    <!-- Stats -->
    <div class="stats-grid">
      <div class="stat-card stat-card--total">
        <div class="stat-card__glow"></div>
        <div class="stat-card__content">
          <span class="stat-card__label">Total Almas</span>
          <span class="stat-card__value">{{ usuarios.length }}</span>
          <span class="stat-card__trend">✦ conectadas</span>
        </div>
      </div>

      <div class="stat-card stat-card--activos">
        <div class="stat-card__glow"></div>
        <div class="stat-card__content">
          <span class="stat-card__label">Almas Activas</span>
          <span class="stat-card__value">{{ usuarios.filter(u => u.estado === 'activo').length }}</span>
          <span class="stat-card__trend">✨ energía positiva</span>
        </div>
      </div>

      <div class="stat-card stat-card--admins">
        <div class="stat-card__glow"></div>
        <div class="stat-card__content">
          <span class="stat-card__label">Administradores</span>
          <span class="stat-card__value">{{ usuarios.filter(u => u.rol === 'administrador' || u.rol === 'admin').length }}</span>
          <span class="stat-card__trend">⚡ guardianes</span>
        </div>
      </div>
    </div>

    <!-- Búsqueda y filtros -->
    <div class="filters-section glass-shell">
      <div class="search-wrapper">
        <q-input
          v-model="searchQuery"
          placeholder="Buscar por nombre o correo..."
          outlined
          dense
          dark
          class="cosmic-search"
        >
          <template #prepend>
            <q-icon name="search" class="search-icon" />
          </template>
        </q-input>
      </div>

      <div class="filter-wrapper">
        <q-select
          v-model="filterEstado"
          :options="estadoOptions"
          outlined
          dense
          dark
          class="cosmic-filter"
          emit-value
          map-options
        >
          <template #prepend>
            <q-icon name="filter_list" class="filter-icon" />
          </template>
        </q-select>
      </div>
    </div>

    <div class="results-meta" v-if="!loading">
      Mostrando {{ paginatedUsuarios.length }} de {{ filteredUsuarios.length }} almas
    </div>

    <!-- Loading -->
    <div v-if="loading" class="cosmic-loading">
      <div class="loading-orb">
        <q-spinner-dots color="#8b5cf6" size="40px" />
      </div>
      <p>Buscando almas...</p>
    </div>

    <!-- Grid de usuarios -->
    <div v-else class="usuarios-grid">
      <div
        v-for="usuario in paginatedUsuarios"
        :key="usuario._id"
        class="glass-card usuario-card"
        :class="{ 'usuario-card--admin': esAdmin(usuario) }"
      >
        <!-- Acciones -->
        <div class="usuario-card__actions" v-if="!isCurrentAdmin(usuario)">
          <button
            class="action-btn action-btn--edit"
            @click="toggleRol(usuario)"
            :title="esAdmin(usuario) ? 'Hacer usuario' : 'Elevar a admin'"
          >
            <q-icon name="edit" size="16px" />
          </button>
          <button
            class="action-btn action-btn--delete"
            @click="confirmDelete(usuario)"
            title="Liberar alma"
          >
            <q-icon name="block" size="16px" />
          </button>
        </div>
        <div class="usuario-card__actions" v-else>
          <span class="self-badge">
            <span class="badge-dot-small"></span>
            Tú
          </span>
        </div>

        <!-- Avatar -->
        <div class="usuario-avatar" :class="{ 'usuario-avatar--admin': esAdmin(usuario) }">
          <div class="avatar-aura"></div>
          <div class="avatar-circle">
            {{ getInitials(usuario.nombre) }}
          </div>
        </div>

        <!-- Info -->
        <h3 class="usuario-name">{{ usuario.nombre }}</h3>
        <span class="user-role-chip" :class="{ 'user-role-chip--admin': esAdmin(usuario) }">
          {{ formatearRol(usuario.rol) }}
        </span>
        <p class="usuario-email">
          <q-icon name="alternate_email" size="12px" class="email-icon" />
          {{ usuario.email }}
        </p>

        <!-- Detalles -->
        <div class="usuario-details">
          <div class="detail-item">
            <span class="detail-label">Llegada</span>
            <span class="detail-value">{{ formatDate(usuario.fechaNacimiento) }}</span>
          </div>
          <div class="detail-item">
            <span class="detail-label">Rol</span>
            <span class="detail-value" :class="{ 'role-admin': esAdmin(usuario) }">
              {{ formatearRol(usuario.rol) }}
            </span>
          </div>
        </div>

        <!-- Badge estado -->
        <span class="usuario-badge" :class="'badge--' + usuario.estado">
          <span class="badge-dot-energy" :class="'dot--' + usuario.estado"></span>
          {{ formatearEstado(usuario.estado) }}
        </span>
      </div>
    </div>

    <!-- Sin resultados -->
    <div v-if="!loading && filteredUsuarios.length === 0" class="no-results">
      <div class="no-results__orb">
        <span class="no-results__emoji">🌙</span>
      </div>
      <p>No se encontraron almas con esos criterios.</p>
    </div>

    <!-- Paginación -->
    <div v-if="totalPages > 1" class="cosmic-pagination">
      <button
        class="pagination-btn"
        :class="{ 'pagination-btn--disabled': currentPage === 1 }"
        :disabled="currentPage === 1"
        @click="currentPage--"
      >
        <q-icon name="chevron_left" />
      </button>
      
      <div class="pagination-numbers">
        <button
          v-for="page in visiblePages"
          :key="page"
          class="pagination-number"
          :class="{ 'pagination-number--active': page === currentPage }"
          @click="currentPage = page"
        >
          {{ page }}
        </button>
      </div>
      
      <button
        class="pagination-btn"
        :class="{ 'pagination-btn--disabled': currentPage === totalPages }"
        :disabled="currentPage === totalPages"
        @click="currentPage++"
      >
        <q-icon name="chevron_right" />
      </button>
    </div>

    <!-- Dialog confirmar eliminación -->
    <q-dialog v-model="showDeleteDialog">
      <q-card class="delete-dialog" dark>
        <div class="delete-dialog__orb">
          <span class="delete-dialog__emoji">⚠️</span>
        </div>
        
        <q-card-section class="delete-dialog__content">
          <h3 class="delete-dialog__title">Liberar alma</h3>
          <p class="delete-dialog__text">
            ¿Estás seguro de liberar a <strong>{{ userToDelete?.nombre }}</strong>?
            Esta acción es irreversible.
          </p>
        </q-card-section>
        
        <q-card-actions align="center" class="delete-dialog__actions">
          <button class="dialog-btn dialog-btn--cancel" v-close-popup>
            Cancelar
          </button>
          <button 
            class="dialog-btn dialog-btn--delete" 
            @click="executeDelete"
            :disabled="deleting"
          >
            <span v-if="deleting" class="btn-spinner">
              <q-spinner-dots color="white" size="16px" />
            </span>
            <span v-else>Liberar alma</span>
          </button>
        </q-card-actions>
      </q-card>
    </q-dialog>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import { useAuthStore } from "@/store/auth.js";
import { getData, putData, deleteData } from "@/services/apiClient.js";
import { useNotifications } from "@/composables/useNotifications.js";

const authStore = useAuthStore();
const notify = useNotifications();

function isCurrentAdmin(usuario) {
  return usuario._id === authStore.usuario?.id || usuario._id === authStore.usuario?._id;
}

function esAdmin(usuario) {
  return usuario.rol === "administrador" || usuario.rol === "admin";
}

function formatearRol(rol) {
  if (rol === "administrador" || rol === "admin") return "Guardián";
  return "Alma";
}

function formatearEstado(estado) {
  return estado === "activo" ? "Activa" : "Inactiva";
}

const usuarios = ref([]);
const loading = ref(true);
const searchQuery = ref("");
const filterEstado = ref("todos");
const currentPage = ref(1);
const perPage = 6;

const showDeleteDialog = ref(false);
const userToDelete = ref(null);
const deleting = ref(false);

const estadoOptions = [
  { label: "Todas las almas", value: "todos" },
  { label: "Activas", value: "activo" },
  { label: "Inactivas", value: "inactivo" },
];

onMounted(async () => {
  await loadUsuarios();
});

async function loadUsuarios() {
  loading.value = true;
  try {
    const res = await getData("admin/usuarios");
    usuarios.value = res.usuarios || [];
  } catch (error) {
    notify.error("Error al cargar almas");
  } finally {
    loading.value = false;
  }
}

const filteredUsuarios = computed(() => {
  let result = [...usuarios.value];

  if (filterEstado.value !== "todos") {
    result = result.filter((u) => u.estado === filterEstado.value);
  }

  if (searchQuery.value.trim()) {
    const query = searchQuery.value.toLowerCase();
    result = result.filter(
      (u) =>
        (u.nombre && u.nombre.toLowerCase().includes(query)) ||
        (u.email && u.email.toLowerCase().includes(query))
    );
  }

  return result;
});

const totalPages = computed(() => Math.ceil(filteredUsuarios.value.length / perPage));

const paginatedUsuarios = computed(() => {
  const start = (currentPage.value - 1) * perPage;
  return filteredUsuarios.value.slice(start, start + perPage);
});

const visiblePages = computed(() => {
  const pages = [];
  const maxVisible = 5;
  let start = Math.max(1, currentPage.value - Math.floor(maxVisible / 2));
  let end = Math.min(totalPages.value, start + maxVisible - 1);
  start = Math.max(1, end - maxVisible + 1);

  for (let i = start; i <= end; i++) {
    pages.push(i);
  }
  return pages;
});

function getInitials(nombre) {
  if (!nombre) return "?";
  const parts = nombre.split(" ");
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
  return nombre.substring(0, 2).toUpperCase();
}

function formatDate(dateStr) {
  if (!dateStr) return "—";
  const date = new Date(dateStr);
  return date.toLocaleDateString("es-CO", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

async function toggleRol(usuario) {
  const newRol = esAdmin(usuario) ? "usuario" : "administrador";
  try {
    await putData(`admin/usuario/${usuario._id}/rol`, { rol: newRol });
    usuario.rol = newRol;
    notify.success(`Rol actualizado a ${newRol === "administrador" ? "Guardián" : "Alma"}`);
  } catch (error) {
    notify.error("Error al cambiar rol");
  }
}

function confirmDelete(usuario) {
  userToDelete.value = usuario;
  showDeleteDialog.value = true;
}

async function executeDelete() {
  if (!userToDelete.value) return;
  deleting.value = true;
  try {
    await deleteData(`admin/usuario/${userToDelete.value._id}`);
    usuarios.value = usuarios.value.filter((u) => u._id !== userToDelete.value._id);
    showDeleteDialog.value = false;
    notify.success("Alma liberada correctamente");
  } catch (error) {
    notify.error("Error al liberar alma");
  } finally {
    deleting.value = false;
  }
}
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
  --success-green: #22c55e;
  --error-red: #ef4444;
  --text-white: #f3f4f6;
  --text-soft: #c4b5fd;
  --text-muted: #9ca3af;
  --border-soft: rgba(139, 92, 246, 0.25);
  --border-radius: 24px;
  --transition: all 0.3s ease;
}

.cosmic-admin-usuarios {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
  background: radial-gradient(circle at 20% 30%, #0f0a1f, #050510);
  min-height: 100vh;
  position: relative;
}

.cosmic-admin-usuarios::before {
  content: "";
  position: absolute;
  top: 7rem;
  left: 50%;
  transform: translateX(-50%);
  width: min(900px, 92%);
  height: 260px;
  background: radial-gradient(circle, rgba(139, 92, 246, 0.14) 0%, rgba(139, 92, 246, 0) 70%);
  pointer-events: none;
  z-index: 1;
}

/* Fondo cósmico */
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
.page-header {
  position: relative;
  z-index: 2;
  margin-bottom: 2.25rem;
  text-align: center;
  padding: 1.2rem 1rem;
  border: 1px solid rgba(139, 92, 246, 0.22);
  border-radius: 20px;
  background: linear-gradient(150deg, rgba(32, 20, 61, 0.7), rgba(14, 9, 30, 0.55));
  backdrop-filter: blur(10px);
}

.page-header__line {
  width: 86px;
  height: 3px;
  margin: 0.95rem auto 0;
  border-radius: 999px;
  background: linear-gradient(90deg, transparent, var(--purple-light), transparent);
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

.page-header__title {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  margin: 0 0 0.5rem;
}

.title-gradient {
  font-size: 2rem;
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

.page-header__desc {
  color: var(--text-soft);
  font-size: 0.9rem;
  max-width: 500px;
  margin: 0 auto;
}

/* Stats Grid */
.stats-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;
  margin-bottom: 2rem;
  position: relative;
  z-index: 2;
}

.stat-card {
  position: relative;
  padding: 1.15rem;
  border-radius: 20px;
  overflow: hidden;
  transition: var(--transition);
  background: linear-gradient(155deg, rgba(33, 21, 63, 0.9), rgba(15, 10, 31, 0.86));
  backdrop-filter: blur(12px);
  border: 1px solid var(--border-soft);
}

.stat-card:hover {
  border-color: var(--purple-light);
  box-shadow: 0 24px 44px -24px rgba(139, 92, 246, 0.45);
  transform: translateY(-3px);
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

.stat-card__label {
  display: block;
  color: var(--text-muted);
  font-size: 0.66rem;
  letter-spacing: 0.5px;
  margin-bottom: 0.5rem;
  text-transform: uppercase;
}

.stat-card__value {
  display: block;
  font-size: clamp(1.6rem, 2.5vw, 2.15rem);
  font-weight: 700;
  margin-bottom: 0.25rem;
}

.stat-card--total .stat-card__value {
  color: var(--purple-light);
  text-shadow: 0 0 20px rgba(139, 92, 246, 0.5);
}

.stat-card--activos .stat-card__value {
  color: var(--success-green);
  text-shadow: 0 0 20px rgba(34, 197, 94, 0.5);
}

.stat-card--admins .stat-card__value {
  color: var(--accent-gold-light);
  text-shadow: 0 0 20px rgba(245, 158, 11, 0.5);
}

.stat-card__trend {
  font-size: 0.65rem;
  color: var(--text-muted);
  opacity: 0.7;
}

/* Filtros */
.filters-section {
  display: flex;
  gap: 1rem;
  margin-bottom: 2rem;
  position: relative;
  z-index: 2;
}

.glass-shell {
  padding: 0.8rem;
  border-radius: 18px;
  border: 1px solid rgba(139, 92, 246, 0.18);
  background: linear-gradient(145deg, rgba(24, 16, 48, 0.72), rgba(12, 9, 28, 0.62));
  backdrop-filter: blur(12px);
}

.results-meta {
  display: inline-flex;
  align-items: center;
  position: relative;
  z-index: 2;
  margin: -1rem 0 1.35rem;
  padding: 0.34rem 0.92rem;
  border-radius: 999px;
  border: 1px solid rgba(139, 92, 246, 0.22);
  background: rgba(139, 92, 246, 0.1);
  color: var(--text-muted);
  font-size: 0.74rem;
  letter-spacing: 0.2px;
}

.search-wrapper {
  flex: 1;
}

.cosmic-search :deep(.q-field__control) {
  background: rgba(0, 0, 0, 0.25) !important;
  border: 1px solid var(--border-soft) !important;
  border-radius: 14px !important;
  min-height: 48px !important;
  transition: var(--transition) !important;
}

.cosmic-search :deep(.q-field--focused .q-field__control) {
  border-color: var(--purple-light) !important;
  box-shadow: 0 0 15px var(--purple-glow-soft) !important;
}

.cosmic-search :deep(.q-field__native) {
  color: white !important;
}

.search-icon {
  color: var(--purple-light) !important;
}

.filter-wrapper {
  width: 200px;
}

.cosmic-filter :deep(.q-field__control) {
  background: rgba(0, 0, 0, 0.25) !important;
  border: 1px solid var(--border-soft) !important;
  border-radius: 14px !important;
  min-height: 48px !important;
  transition: var(--transition) !important;
}

.cosmic-filter :deep(.q-field--focused .q-field__control) {
  border-color: var(--purple-light) !important;
  box-shadow: 0 0 15px var(--purple-glow-soft) !important;
}

.filter-icon {
  color: var(--purple-light) !important;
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

/* Grid de usuarios */
.usuarios-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.1rem;
  position: relative;
  z-index: 2;
}

.glass-card {
  background: linear-gradient(155deg, rgba(24, 16, 47, 0.88), rgba(11, 8, 26, 0.84));
  backdrop-filter: blur(12px);
  border: 1px solid var(--border-soft);
  border-radius: var(--border-radius);
  transition: var(--transition);
  position: relative;
  overflow: hidden;
}

.glass-card:hover {
  border-color: var(--purple-light);
  box-shadow: 0 25px 40px -24px rgba(139, 92, 246, 0.45);
  transform: translateY(-3px);
}

.usuario-card {
  padding: 1.45rem;
  border: 1px solid rgba(139, 92, 246, 0.16);
  border-radius: 18px;
}

.usuario-card::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(90deg, #8b5cf6, #a78bfa, #f59e0b);
  opacity: 0.85;
}

.usuario-card--admin:hover {
  border-color: var(--accent-gold-light);
}

/* Acciones */
.usuario-card__actions {
  position: absolute;
  top: 1rem;
  right: 1rem;
  display: flex;
  gap: 0.5rem;
  z-index: 3;
}

.action-btn {
  width: 32px;
  height: 32px;
  border-radius: 12px;
  border: 1px solid var(--border-soft);
  background: rgba(0, 0, 0, 0.3);
  color: var(--text-muted);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: var(--transition);
}

.action-btn:hover {
  transform: translateY(-2px);
}

.action-btn--edit:hover {
  background: rgba(139, 92, 246, 0.2);
  color: var(--purple-light);
  border-color: var(--purple-light);
}

.action-btn--delete:hover {
  background: rgba(239, 68, 68, 0.2);
  color: var(--error-red);
  border-color: var(--error-red);
}

.self-badge {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 0.65rem;
  font-weight: 600;
  padding: 0.25rem 0.75rem;
  background: rgba(139, 92, 246, 0.15);
  border: 1px solid var(--border-soft);
  border-radius: 30px;
  color: var(--purple-light);
}

.badge-dot-small {
  width: 6px;
  height: 6px;
  background: var(--purple-light);
  border-radius: 50%;
}

/* Avatar */
.usuario-avatar {
  position: relative;
  width: 68px;
  height: 68px;
  margin: 0 auto 0.9rem;
}

.avatar-aura {
  position: absolute;
  inset: -5px;
  border-radius: 50%;
  background: radial-gradient(circle, var(--purple-glow-soft), transparent 70%);
  animation: pulseAura 3s infinite;
}

.usuario-avatar--admin .avatar-aura {
  background: radial-gradient(circle, rgba(245, 158, 11, 0.2), transparent 70%);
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
  font-size: 1.2rem;
  font-weight: 700;
  color: white;
  box-shadow: 0 0 15px rgba(107, 70, 193, 0.4);
}

.usuario-avatar--admin .avatar-circle {
  background: linear-gradient(135deg, var(--accent-gold-light), var(--accent-gold));
  box-shadow: 0 0 15px rgba(245, 158, 11, 0.4);
}

.usuario-name {
  text-align: center;
  font-size: 1.08rem;
  font-weight: 700;
  color: white;
  margin: 0 0 0.4rem;
  line-height: 1.2;
}

.user-role-chip {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 0.6rem;
  padding: 0.18rem 0.62rem;
  border-radius: 999px;
  border: 1px solid rgba(139, 92, 246, 0.26);
  background: rgba(139, 92, 246, 0.12);
  color: var(--text-soft);
  font-size: 0.64rem;
  font-weight: 700;
  letter-spacing: 0.25px;
}

.user-role-chip--admin {
  border-color: rgba(245, 158, 11, 0.35);
  background: rgba(245, 158, 11, 0.14);
  color: var(--accent-gold-light);
}

.usuario-email {
  text-align: center;
  font-size: 0.78rem;
  color: var(--text-soft);
  margin: 0 0 0.9rem;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
}

.email-icon {
  color: var(--purple-light);
}

/* Detalles */
.usuario-details {
  display: flex;
  justify-content: center;
  gap: 1.5rem;
  margin-bottom: 1rem;
  padding: 0.8rem;
  background: rgba(0, 0, 0, 0.34);
  border-radius: 12px;
  border: 1px solid var(--border-soft);
}

.detail-item {
  text-align: center;
}

.detail-label {
  display: block;
  color: var(--text-muted);
  font-size: 0.6rem;
  margin-bottom: 2px;
}

.detail-value {
  font-size: 0.85rem;
  color: white;
  font-weight: 500;
}

.role-admin {
  color: var(--accent-gold-light) !important;
  font-weight: 700;
}

/* Badge estado */
.usuario-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  width: 100%;
  padding: 0.55rem;
  border-radius: 30px;
  font-size: 0.72rem;
  font-weight: 600;
  background: rgba(0, 0, 0, 0.2);
}

.badge--activo {
  color: var(--success-green);
  border: 1px solid rgba(34, 197, 94, 0.3);
}

.badge--inactivo {
  color: var(--error-red);
  border: 1px solid rgba(239, 68, 68, 0.3);
}

.badge-dot-energy {
  width: 8px;
  height: 8px;
  border-radius: 50%;
}

.dot--activo {
  background: var(--success-green);
  box-shadow: 0 0 5px var(--success-green);
}

.dot--inactivo {
  background: var(--error-red);
  box-shadow: 0 0 5px var(--error-red);
}

/* No results */
.no-results {
  position: relative;
  z-index: 2;
  text-align: center;
  padding: 3rem;
  background: var(--purple-surface);
  backdrop-filter: blur(12px);
  border: 1px solid var(--border-soft);
  border-radius: var(--border-radius);
}

.no-results__orb {
  width: 60px;
  height: 60px;
  margin: 0 auto 1rem;
  border-radius: 50%;
  background: rgba(139, 92, 246, 0.1);
  display: flex;
  align-items: center;
  justify-content: center;
}

.no-results__emoji {
  font-size: 1.8rem;
  filter: drop-shadow(0 0 10px rgba(139, 92, 246, 0.3));
}

.no-results p {
  color: var(--text-muted);
  font-size: 0.85rem;
  margin: 0;
}

/* Paginación */
.cosmic-pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 0.6rem;
  margin-top: 2rem;
  position: relative;
  z-index: 2;
}

.pagination-btn {
  width: 40px;
  height: 40px;
  border-radius: 14px;
  border: 1px solid var(--border-soft);
  background: rgba(0, 0, 0, 0.25);
  color: var(--purple-light);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: var(--transition);
}

.pagination-btn:hover:not(.pagination-btn--disabled) {
  border-color: var(--purple-light);
  background: rgba(139, 92, 246, 0.1);
  transform: translateY(-2px);
}

.pagination-btn--disabled {
  opacity: 0.3;
  cursor: not-allowed;
}

.pagination-numbers {
  display: flex;
  gap: 0.5rem;
}

.pagination-number {
  min-width: 40px;
  height: 40px;
  border-radius: 14px;
  border: 1px solid var(--border-soft);
  background: rgba(0, 0, 0, 0.25);
  color: var(--text-muted);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: var(--transition);
}

.pagination-number:hover {
  border-color: var(--purple-light);
  color: white;
}

.pagination-number--active {
  background: linear-gradient(135deg, var(--purple-mid), var(--purple-soft));
  border-color: transparent;
  color: white;
  box-shadow: 0 5px 15px rgba(107, 70, 193, 0.4);
}

/* Delete Dialog */
.delete-dialog {
  background: linear-gradient(145deg, #1a1a2a, #121220) !important;
  border: 1px solid var(--border-soft);
  border-radius: 24px;
  min-width: 360px;
  padding: 1.5rem;
}

.delete-dialog__orb {
  width: 60px;
  height: 60px;
  margin: 0 auto 1rem;
  border-radius: 50%;
  background: rgba(239, 68, 68, 0.1);
  display: flex;
  align-items: center;
  justify-content: center;
}

.delete-dialog__emoji {
  font-size: 2rem;
  filter: drop-shadow(0 0 15px rgba(239, 68, 68, 0.5));
}

.delete-dialog__content {
  text-align: center;
  padding: 1rem 0;
}

.delete-dialog__title {
  font-size: 1.3rem;
  font-weight: 700;
  color: white;
  margin: 0 0 0.5rem;
  background: linear-gradient(135deg, #fff, var(--error-red));
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.delete-dialog__text {
  color: var(--text-muted);
  font-size: 0.85rem;
  line-height: 1.5;
  margin: 0;
}

.delete-dialog__actions {
  display: flex;
  gap: 1rem;
  justify-content: center;
  padding: 1rem 0 0;
}

.dialog-btn {
  min-width: 120px;
  padding: 0.6rem 1.2rem;
  border-radius: 30px;
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
  transition: var(--transition);
  border: none;
}

.dialog-btn--cancel {
  background: rgba(255, 255, 255, 0.05);
  color: var(--text-muted);
  border: 1px solid var(--border-soft);
}

.dialog-btn--cancel:hover {
  background: rgba(255, 255, 255, 0.1);
  color: white;
  border-color: var(--purple-light);
}

.dialog-btn--delete {
  background: linear-gradient(135deg, var(--error-red), #b91c1c);
  color: white;
  box-shadow: 0 5px 15px -5px rgba(239, 68, 68, 0.4);
}

.dialog-btn--delete:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 10px 20px -5px rgba(239, 68, 68, 0.6);
}

.dialog-btn--delete:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

.btn-spinner {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
}

/* Animaciones */
@keyframes pulse {
  0%, 100% { transform: scale(1); opacity: 1; }
  50% { transform: scale(1.1); opacity: 0.6; }
}

@keyframes pulseAura {
  0%, 100% { transform: scale(1); opacity: 0.5; }
  50% { transform: scale(1.1); opacity: 0.2; }
}

@keyframes orbPulse {
  0%, 100% { transform: scale(1); opacity: 0.8; }
  50% { transform: scale(1.05); opacity: 1; }
}

/* Responsive */
@media (max-width: 768px) {
  .cosmic-admin-usuarios {
    padding: 1rem;
  }

  .stats-grid {
    grid-template-columns: 1fr;
    gap: 0.8rem;
  }

  .filters-section {
    flex-direction: column;
    padding: 0.7rem;
  }

  .filter-wrapper {
    width: 100%;
  }

  .title-gradient {
    font-size: 1.5rem;
  }

  .title-emoji {
    font-size: 1.5rem;
  }

  .usuarios-grid {
    grid-template-columns: 1fr;
    gap: 0.9rem;
  }

  .delete-dialog {
    min-width: 300px;
  }
}
</style>