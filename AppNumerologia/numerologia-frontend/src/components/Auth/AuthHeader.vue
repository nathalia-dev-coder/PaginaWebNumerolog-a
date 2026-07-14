<template>
  <div class="cosmic-auth-header">
    <!-- Orbe decorativo animado -->
    <div class="auth-orb">
      <div class="auth-orb__aura"></div>
      <div class="auth-orb__inner">
        <span class="auth-orb__emoji">✨</span>
      </div>
    </div>

    <!-- Título -->
    <h1 class="auth-header__title">
      {{ title }}
      <span class="auth-header__highlight">{{ highlight }}</span>
    </h1>

    <!-- Subtítulo -->
    <p v-if="subtitle" class="auth-header__subtitle">{{ subtitle }}</p>
  </div>
</template>

<script setup>
defineProps({
  title: { type: String, default: "PORTAL" },
  highlight: { type: String, default: "ASTRAL" },
  subtitle: { type: String, default: "" },
});
</script>

<style>
/* Paleta Morada Elegante */
:root {
  --purple-deep: #2e1a4a;
  --purple-primary: #a855f7;
  --purple-light: #c084fc;
  --purple-glow: rgba(168, 85, 247, 0.4);
  --purple-dark: #7e22ce;
  --accent-gold: #f59e0b;
  --accent-gold-glow: rgba(245, 158, 11, 0.3);
  --text-light: #ffffff;
  --text-muted: #c4b5fd;
  --text-soft: #d8b4fe;
}

.cosmic-auth-header {
  text-align: center;
  margin-bottom: 2rem;
  position: relative;
  z-index: 2;
}

/* Orbe decorativo */
.auth-orb {
  position: relative;
  width: 70px;
  height: 70px;
  margin: 0 auto 1.2rem;
  cursor: default;
}

.auth-orb__aura {
  position: absolute;
  inset: -10px;
  border-radius: 50%;
  background: radial-gradient(circle, var(--purple-glow), transparent 70%);
  animation: pulse-aura 3s ease-in-out infinite;
}

.auth-orb__inner {
  position: relative;
  width: 100%;
  height: 100%;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--purple-primary), var(--purple-dark));
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 0 20px var(--purple-glow);
  animation: float-orb 4s ease-in-out infinite;
}

.auth-orb__emoji {
  font-size: 2rem;
  filter: drop-shadow(0 0 10px rgba(255, 255, 255, 0.5));
  animation: sparkle 2s ease-in-out infinite;
}

@keyframes pulse-aura {
  0%, 100% {
    transform: scale(1);
    opacity: 0.6;
  }
  50% {
    transform: scale(1.2);
    opacity: 0.3;
  }
}

@keyframes float-orb {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-5px);
  }
}

@keyframes sparkle {
  0%, 100% {
    transform: scale(1);
    opacity: 1;
  }
  50% {
    transform: scale(1.1);
    opacity: 0.8;
  }
}

/* Título estilo cósmico */
.auth-header__title {
  font-size: 2.2rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  line-height: 1.2;
  margin: 0;
  background: linear-gradient(135deg, var(--text-light), var(--purple-light));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  text-shadow: 0 2px 10px rgba(168, 85, 247, 0.3);
}

/* Resalte en color ámbar/gold */
.auth-header__highlight {
  display: block;
  font-size: 1.4rem;
  margin-top: 0.25rem;
  background: linear-gradient(135deg, var(--accent-gold), #ffb347);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  letter-spacing: 0.05em;
  position: relative;
  display: inline-block;
}

.auth-header__highlight::after {
  content: '';
  position: absolute;
  bottom: -5px;
  left: 0;
  width: 100%;
  height: 2px;
  background: linear-gradient(90deg, transparent, var(--accent-gold), transparent);
  border-radius: 2px;
}

/* Subtítulo */
.auth-header__subtitle {
  font-size: 0.85rem;
  color: var(--text-muted);
  margin-top: 1rem;
  line-height: 1.6;
  max-width: 400px;
  margin-left: auto;
  margin-right: auto;
  position: relative;
  display: inline-block;
  padding: 0.5rem 1rem;
  border-radius: 30px;
  background: rgba(168, 85, 247, 0.05);
  border: 1px solid rgba(168, 85, 247, 0.2);
  backdrop-filter: blur(4px);
}

/* Responsive */
@media (max-width: 520px) {
  .auth-header__title {
    font-size: 1.6rem;
  }
  
  .auth-header__highlight {
    font-size: 1.1rem;
  }
  
  .auth-orb {
    width: 55px;
    height: 55px;
  }
  
  .auth-orb__emoji {
    font-size: 1.5rem;
  }
  
  .auth-header__subtitle {
    font-size: 0.75rem;
  }
}
</style>