<template>
  <div class="cosmic-auth-layout">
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

    <!-- Partículas estelares -->
    <div class="stars-container">
      <div v-for="star in stars" :key="star.id" class="star" :style="star.style"></div>
    </div>

    <!-- Nubes cósmicas -->
    <div class="cosmic-cloud cosmic-cloud--top"></div>
    <div class="cosmic-cloud cosmic-cloud--bottom"></div>

    <!-- Contenido central -->
    <div class="auth-layout__content">
      <div class="content-glow"></div>
      <router-view />
    </div>

    <!-- Frase mística al pie -->
    <footer class="auth-layout__footer">
      <div class="footer-orb">
        <span class="footer-emoji">✨</span>
      </div>
      <p class="mystic-quote">
        "Los números son el lenguaje universal que el cosmos utiliza para
        revelarnos el camino de nuestra alma."
      </p>
      <div class="footer-orb footer-orb--right">
        <span class="footer-emoji">🌙</span>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { ref } from 'vue';

// Precalcular estrellas una sola vez
const stars = ref(
  Array.from({ length: 50 }, (_, i) => ({
    id: i,
    style: {
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      width: `${Math.random() * 2 + 1}px`,
      height: `${Math.random() * 2 + 1}px`,
      animationDelay: `${Math.random() * 5}s`,
      animationDuration: `${Math.random() * 3 + 2}s`,
    }
  }))
);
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

.cosmic-auth-layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
  background: radial-gradient(circle at 50% 50%, var(--purple-deep) 0%, var(--purple-dark) 100%);
  font-family: system-ui, -apple-system, 'Segoe UI', sans-serif;
  padding: 2rem 1rem;
}

/* ── Fondo cósmico animado ── */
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

/* ── Partículas estelares ── */
.stars-container {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 1;
}

.star {
  position: absolute;
  background: var(--purple-primary-light);
  border-radius: 50%;
  opacity: 0;
  animation: twinkle var(--animation-duration, 3s) ease-in-out infinite;
  box-shadow: 0 0 3px var(--purple-primary-light);
}

@keyframes twinkle {
  0%, 100% { opacity: 0; transform: scale(0.5); }
  50% { opacity: 0.8; transform: scale(1); }
}

/* ── Nubes cósmicas ── */
.cosmic-cloud {
  position: fixed;
  width: 800px;
  height: 800px;
  border-radius: 50%;
  filter: blur(150px);
  pointer-events: none;
  z-index: 0;
}

.cosmic-cloud--top {
  top: -300px;
  right: -200px;
  background: radial-gradient(circle, rgba(168, 85, 247, 0.15) 0%, transparent 70%);
}

.cosmic-cloud--bottom {
  bottom: -350px;
  left: -150px;
  background: radial-gradient(circle, rgba(245, 158, 11, 0.1) 0%, transparent 70%);
}

/* ── Contenido (Caja de Login) ── */
.auth-layout__content {
  position: relative;
  z-index: 2;
  width: 100%;
  max-width: 460px;
  background: var(--purple-surface);
  backdrop-filter: blur(12px);
  padding: 2rem;
  border: 1px solid var(--border-purple);
  border-radius: 32px;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
  animation: fadeInScale 0.6s ease-out;
  transition: var(--transition);
}

.auth-layout__content:hover {
  border-color: var(--purple-primary-light);
  box-shadow: 0 30px 60px -12px var(--purple-glow);
}

/* Efecto de borde con gradiente */
.content-glow {
  position: absolute;
  inset: 0;
  border-radius: 32px;
  padding: 2px;
  background: linear-gradient(145deg, var(--purple-primary-glow), transparent 60%);
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
  pointer-events: none;
}

/* ── Footer ── */
.auth-layout__footer {
  position: relative;
  z-index: 2;
  margin-top: 2rem;
  text-align: center;
  max-width: 500px;
}

.footer-orb {
  display: inline-block;
  width: 32px;
  height: 32px;
  margin: 0 0.5rem;
  background: radial-gradient(circle at 30% 30%, var(--purple-glow), transparent 70%);
  border-radius: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  animation: pulse-orb 3s infinite;
}

.footer-orb--right {
  animation-delay: 1s;
}

.footer-emoji {
  font-size: 0.9rem;
  filter: drop-shadow(0 0 10px var(--purple-primary-light));
}

.mystic-quote {
  font-size: 0.85rem;
  color: var(--text-muted);
  line-height: 1.6;
  font-weight: 400;
  margin: 1rem 0 0;
  padding-top: 1rem;
  border-top: 1px solid var(--border-purple);
  font-style: italic;
  letter-spacing: 0.3px;
}

/* Animaciones */
@keyframes fadeInScale {
  from { 
    opacity: 0; 
    transform: scale(0.95) translateY(20px);
  }
  to { 
    opacity: 1; 
    transform: scale(1) translateY(0);
  }
}

@keyframes pulse-orb {
  0%, 100% { transform: scale(1); opacity: 0.7; }
  50% { transform: scale(1.2); opacity: 1; }
}

/* Responsive */
@media (max-width: 520px) {
  .cosmic-auth-layout {
    padding: 1rem;
  }
  
  .auth-layout__content {
    padding: 1.5rem;
    border-radius: 24px;
  }
  
  .mystic-quote {
    font-size: 0.75rem;
    padding-top: 0.75rem;
  }
  
  .footer-orb {
    width: 24px;
    height: 24px;
  }
  
  .footer-emoji {
    font-size: 0.7rem;
  }
}
</style>