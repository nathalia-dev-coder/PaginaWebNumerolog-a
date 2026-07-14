// import axiosInstance from "@/plugins/axios";

// /**
//  * Crear preferencia de pago
//  */
// export const crearPreferenciaMP = async (datos = {}) => {
//   try {
//     // Sin la "/" inicial, Axios concatena con el /api del baseURL correctamente
//     const response = await axiosInstance.post("mercadopago/crear-preferencia", datos);
//     return response.data;
//   } catch (error) {
//     console.error("Error creando preferencia:", error);
//     throw error;
//   }
// };

// /**
//  * Verificar pago manual
//  */
// export const verificarPago = async (paymentId) => {
//   try {
//     // Se añade "/" al inicio para evitar errores de concatenación
//     const response = await axiosInstance.get("/mercadopago/verify-payment", {
//       params: {
//         payment_id: paymentId,
//       },
//     });
//     return response.data;
//   } catch (error) {
//     console.error("Error verificando pago:", error);
//     throw error;
//   }
// };



import axiosInstance from "@/plugins/axios";

/**
 * Crear preferencia de pago
 * Envía los datos de redirección al backend para obtener el init_point
 */
export const crearPreferenciaMP = async (datos = {}) => {
  try {
    // Sin "/" inicial para que Axios use el baseURL correctamente (ej: /api/mercadopago/...)
    const response = await axiosInstance.post("mercadopago/crear-preferencia", datos);
    return response.data;
  } catch (error) {
    console.error("❌ Error creando preferencia:", error.response?.data || error.message);
    throw error;
  }
};

/**
 * Verificar pago manual (Plan B)
 * Esta es la función que usarás cuando el usuario pegue el # de operación
 * @param {String|Number} paymentId - El número de operación de Mercado Pago
 */
export const validarPagoManualAPI = async (paymentId) => {
  try {
    // Usamos el endpoint que configuramos en el router del backend
    // Pasamos el ID directamente en la URL como parámetro
    const response = await axiosInstance.get(`mercadopago/verificar-pago/${paymentId}`);
    return response.data;
  } catch (error) {
    console.error("❌ Error en validación manual:", error.response?.data || error.message);
    throw error.response?.data || error;
  }
};

/**
 * Verificar pago por Query Params (Opcional)
 * Se usa si Mercado Pago logra redirigir con ?payment_id=...
 */
export const verificarPago = async (paymentId) => {
  try {
    const response = await axiosInstance.get("mercadopago/verify-payment", {
      params: {
        payment_id: paymentId,
      },
    });
    return response.data;
  } catch (error) {
    console.error("❌ Error verificando pago:", error.response?.data || error.message);
    throw error;
  }
};