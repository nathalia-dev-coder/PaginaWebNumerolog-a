// import axios from "axios";
// import { useAuthStore } from "../store/auth.js";

// const axiosInstance = axios.create({
//   baseURL: import.meta.env.VITE_BASE_URL,
//   headers: {
//     "Content-Type": "application/json",
//   },
// });

// axiosInstance.interceptors.request.use(
//   (config) => {
//     try {
//       const authStore = useAuthStore();
//       let token = authStore.token;

//       // Robustez: Si el store no tiene el token (ej. tras un F5 rápido), buscamos en localStorage
//       if (!token) {
//         const persistedData = localStorage.getItem("auth");
//         if (persistedData) {
//           const parsed = JSON.parse(persistedData);
//           token = parsed.token;
//         }
//       }

//       if (token) {
//         // Verifica que el header se llame exactamente como lo espera tu Backend
//         // Algunos backends usan 'Authorization' en lugar de 'x-token'
//         config.headers["x-token"] = token;
//       } else {
//         console.warn("⚠️ [API Request] No se encontró token ni en Store ni en LocalStorage");
//       }
//     } catch (e) {
//       // Fallback final por si Pinia no está listo
//       const persistedData = localStorage.getItem("auth");
//       if (persistedData) {
//         const parsed = JSON.parse(persistedData);
//         if (parsed.token) config.headers["x-token"] = parsed.token;
//       }
//     }
//     return config;
//   },
//   (error) => Promise.reject(error)
// );

// axiosInstance.interceptors.response.use(
//   (response) => response,
//   (error) => {
//     if (error.response?.status === 401) {
//       console.error("🛑 [401] Error de autenticación");
//     }
//     return Promise.reject(error);
//   }
// );

// export default axiosInstance;


import axios from "axios";
import { useAuthStore } from "../store/auth.js";

const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Interceptor de SOLICITUD (Aquí se inyecta el token antes de salir al backend)
axiosInstance.interceptors.request.use(
  (config) => {
    try {
      const authStore = useAuthStore();
      let token = authStore.token;

      // 1. Intentamos sacar el token del Store (Pinia)
      if (!token) {
        const persistedData = localStorage.getItem("auth");
        if (persistedData) {
          const parsed = JSON.parse(persistedData);
          token = parsed.token;
        }
      }

      // 2. INTEGRACIÓN CLAVE: Inyectamos el token en la cabecera
      if (token) {
        // Usamos 'x-token' porque así parece estar configurado tu backend
        config.headers["x-token"] = token;
      } else {
        console.warn("⚠️ [API Request] No se encontró token");
      }
      
    } catch (e) {
      // Fallback: Si Pinia no ha cargado, intentamos directo desde localStorage
      const persistedData = localStorage.getItem("auth");
      if (persistedData) {
        const parsed = JSON.parse(persistedData);
        if (parsed.token) config.headers["x-token"] = parsed.token;
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Interceptor de RESPUESTA (Aquí manejamos errores que vienen del servidor)
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    // Si el servidor nos dice que el token ya no sirve (401)
    if (error.response?.status === 401) {
      console.error("🛑 [401] Error de autenticación - Sesión expirada");
      // Opcional: podrías limpiar el localStorage o redirigir al login
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;