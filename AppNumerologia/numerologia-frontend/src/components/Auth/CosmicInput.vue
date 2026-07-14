<template>
  <div class="cosmic-input-wrapper">
    <label v-if="label" class="cosmic-input__label">
      <span class="label-icon" v-if="labelIcon">{{ labelIcon }}</span>
      {{ label }}
    </label>
    <q-input 
      :model-value="modelValue" 
      @update:model-value="handleInput" 
      :type="computedType" 
      :placeholder="placeholder"
      :error="!!error" 
      :error-message="error" 
      hide-bottom-space 
      outlined 
      class="cosmic-input"
      :class="{ 'cosmic-input--has-error': !!error }"
    >
      <template #prepend>
        <q-icon :name="icon" class="cosmic-input__icon" />
      </template>
      <template v-if="type === 'password'" #append>
        <q-icon 
          :name="showPassword ? 'visibility_off' : 'visibility'" 
          class="cosmic-input__toggle"
          @click="showPassword = !showPassword" 
        />
      </template>
    </q-input>
  </div>
</template>

<script setup>
import { ref, computed } from "vue";

const props = defineProps({
  modelValue: { type: [String, null], default: "" },
  icon: { type: String, default: "person" },
  label: { type: String, default: "" },
  labelIcon: { type: String, default: "" },
  type: { type: String, default: "text" },
  placeholder: { type: String, default: "" },
  error: { type: String, default: "" },
});

const emit = defineEmits(["update:modelValue"]);
const showPassword = ref(false);

const computedType = computed(() =>
  props.type === 'password' ? (showPassword.value ? 'text' : 'password') : props.type
);

const handleInput = (value) => {
  emit("update:modelValue", value);
};
</script>

<style scoped>
/* Paleta Morada Elegante */
/* Paleta Morada Elegante - CORREGIDA */
.cosmic-input-wrapper {
  --purple-primary: #a855f7;
  --purple-primary-light: #c084fc;
  --purple-glow: rgba(168, 85, 247, 0.3);
  /* FONDO OSCURO PARA QUE SE VEA LA LETRA BLANCA */
  --input-bg: rgba(15, 10, 31, 0.6); 
  --input-bg-focus: rgba(30, 20, 60, 0.8);
  --text-white: #ffffff;
  --text-placeholder: rgba(196, 181, 253, 0.5);
  --error-color: #f87171;
  margin-bottom: 1.2rem;
}

.cosmic-input__label {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 1px;
  color: var(--purple-primary-light);
  margin-bottom: 0.6rem;
}

/* Estilos base del q-input */
.cosmic-input :deep(.q-field__control) {
  background: var(--input-bg) !important;
  border: 1px solid rgba(168, 85, 247, 0.2) !important;
  border-radius: 16px !important;
  transition: all 0.3s ease;
  min-height: 54px !important;
}

/* Hover y Focus */
.cosmic-input :deep(.q-field__control:hover),
.cosmic-input :deep(.q-field--focused .q-field__control) {
  border-color: var(--purple-primary) !important;
  background: var(--input-bg-focus) !important;
}

.cosmic-input :deep(.q-field--focused .q-field__control) {
  box-shadow: 0 0 15px var(--purple-glow) !important;
}

/* TEXTO DE ENTRADA */
.cosmic-input :deep(.q-field__native), 
.cosmic-input :deep(input) {
  color: var(--text-white) !important;
  -webkit-text-fill-color: var(--text-white) !important; /* Fuerza blanco en Chrome */
  background-color: transparent !important;
  font-size: 0.95rem !important;
  padding: 0 8px !important;
}

/* Placeholder */
.cosmic-input :deep(.q-field__native::placeholder) {
  color: var(--text-placeholder) !important;
  -webkit-text-fill-color: var(--text-placeholder) !important;
}

/* Quitar bordes extra de Quasar */
.cosmic-input :deep(.q-field--outlined .q-field__control::before) {
  border: none !important;
}

/* Iconos */
.cosmic-input__icon, 
.cosmic-input__toggle {
  color: var(--purple-primary-light) !important;
  font-size: 1.2rem !important;
}

/* Error */
.cosmic-input--has-error :deep(.q-field__control) {
  border-color: var(--error-color) !important;
  box-shadow: 0 0 10px rgba(248, 113, 113, 0.2) !important;
}

.cosmic-input :deep(.q-field__bottom) {
  color: var(--error-color) !important;
  font-size: 0.75rem !important;
  font-weight: 500;
}

/* =============================== */
/* AUTOFILL: Quitar todo color extra */
/* =============================== */
.cosmic-input :deep(input:-webkit-autofill),
.cosmic-input :deep(input:-webkit-autofill:hover),
.cosmic-input :deep(input:-webkit-autofill:focus),
.cosmic-input :deep(input:-webkit-autofill:active),
.cosmic-input :deep(.q-field__native:-webkit-autofill) {
  -webkit-box-shadow: 0 0 0 1000px transparent inset !important;
  box-shadow: 0 0 0 1000px transparent inset !important;
  background-color: transparent !important;
  -webkit-background-clip: text !important;
  background-clip: text !important;
  -webkit-text-fill-color: var(--text-white, #ffffff) !important;
  color: var(--text-white, #ffffff) !important;
  caret-color: var(--text-white, #ffffff) !important;
  transition: background-color 5000s ease-in-out 0s;
}
</style>