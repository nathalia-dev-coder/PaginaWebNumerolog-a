<template>
  <q-btn
    :label="label"
    :loading="loading"
    :disable="loading"
    :type="type"
    no-caps
    unelevated
    class="cosmic-btn"
    :class="[`cosmic-btn--${variant}`]"
    @click="$emit('click')"
  >
    <template #loading>
      <div class="cosmic-btn__loader">
        <q-spinner-dots size="20px" />
        <span class="q-ml-sm">{{ loadingText }}</span>
      </div>
    </template>
    <template v-if="icon" #append>
      <q-icon :name="icon" class="cosmic-btn__icon" />
    </template>
  </q-btn>
</template>

<script setup>
defineProps({
  label: { type: String, required: true },
  loading: { type: Boolean, default: false },
  icon: { type: String, default: "" },
  variant: { type: String, default: "primary" }, // primary | secondary | accent
  loadingText: { type: String, default: "Cargando..." },
  type: { type: String, default: "submit" },
});

defineEmits(["click"]);
</script>

<style>
/* Paleta Morada Elegante */
:root {
  --purple-primary: #a855f7;
  --purple-primary-dark: #7e22ce;
  --purple-primary-light: #c084fc;
  --purple-secondary: #8b5cf6;
  --purple-accent: #f59e0b;
  --purple-accent-dark: #d97706;
  --purple-glow: rgba(168, 85, 247, 0.4);
  --purple-dark-bg: #2e1a4a;
  --text-light: #ffffff;
  --text-dark: #1e1a2f;
}

.cosmic-btn {
  width: 100%;
  padding: 14px 24px;
  font-family: system-ui, -apple-system, 'Segoe UI', sans-serif;
  font-size: 0.9rem;
  font-weight: 600;
  letter-spacing: 0.5px;
  border-radius: 12px;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  border: 1px solid transparent;
  position: relative;
  overflow: hidden;
  cursor: pointer;
}

/* Efecto shine al hover */
.cosmic-btn::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
  transition: left 0.5s;
}

.cosmic-btn:hover::before {
  left: 100%;
}

/* Variante primary → Morado principal */
.cosmic-btn--primary {
  background: linear-gradient(135deg, var(--purple-primary), var(--purple-primary-dark));
  color: var(--text-light);
  border: 1px solid rgba(192, 132, 252, 0.3);
  box-shadow: 0 8px 20px -5px var(--purple-glow);
}

.cosmic-btn--primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 12px 28px -6px var(--purple-glow);
}

.cosmic-btn--primary:active {
  transform: translateY(0);
}

/* Variante secondary → Morado más claro / Lavanda */
.cosmic-btn--secondary {
  background: linear-gradient(135deg, var(--purple-secondary), var(--purple-primary));
  color: var(--text-light);
  border: 1px solid rgba(192, 132, 252, 0.3);
  box-shadow: 0 4px 12px rgba(139, 92, 246, 0.2);
}

.cosmic-btn--secondary:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(139, 92, 246, 0.3);
}

/* Variante accent → Ámbar/Dorado (para acciones destacadas) */
.cosmic-btn--accent {
  background: linear-gradient(135deg, var(--purple-accent), var(--purple-accent-dark));
  color: var(--text-dark);
  border: 1px solid rgba(245, 158, 11, 0.4);
  box-shadow: 0 8px 20px -5px rgba(245, 158, 11, 0.3);
}

.cosmic-btn--accent:hover {
  transform: translateY(-2px);
  box-shadow: 0 12px 28px -6px rgba(245, 158, 11, 0.4);
}

/* Variante outline (para botones secundarios) */
.cosmic-btn--outline {
  background: transparent;
  color: var(--purple-primary);
  border: 2px solid var(--purple-primary);
  box-shadow: none;
}

.cosmic-btn--outline:hover {
  background: rgba(168, 85, 247, 0.1);
  transform: translateY(-2px);
  border-color: var(--purple-primary-light);
}

/* Loader */
.cosmic-btn__loader {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  font-weight: 600;
}

/* Ícono append */
.cosmic-btn__icon {
  font-size: 1.1rem;
  margin-left: 8px;
  transition: transform 0.2s;
}

.cosmic-btn:hover .cosmic-btn__icon {
  transform: translateX(4px);
}

/* Estado disabled */
.cosmic-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  transform: none;
  box-shadow: none;
}

.cosmic-btn:disabled::before {
  display: none;
}

/* Responsive */
@media (max-width: 520px) {
  .cosmic-btn {
    padding: 12px 20px;
    font-size: 0.85rem;
  }
}
</style>