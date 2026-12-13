// Configuracion rapida (editar cuando haga falta).
window.STORE_CONFIG = {
  storeName: "San Telmo Computacion",
  // Solo disponibilidad. Gestión conserva las cantidades exactas.
  syncStock: true,
  // Compra con Mercado Pago y retiro personal. WhatsApp sigue disponible.
  onlineCheckout: true,
  // Numero WhatsApp en formato internacional sin "+".
  whatsappNumber: "5491132604541",
  whatsappDefaultText: "Hola, te escribo desde la web de Santelmo Computación. Quisiera hacer una consulta.",
  address: "San Martín 50, piso 8, oficina 166, CABA",
  phone: "+54 11 3260-4541",
  email: "info@santelmocomputacion.com.ar",
  googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=San+Martin+50+Piso+8+Oficina+166,+Ciudad+Aut%C3%B3noma+de+Buenos+Aires",
  instagramUrl: "https://instagram.com/santelmocomputacion_",

  // Datos de retiro para la tienda, Contacto y los comprobantes.
  pickupShowroom: {
    address: "San Martín 50, piso 8, oficina 166",
    locality: "Ciudad Autónoma de Buenos Aires",
    hours: "Lunes a viernes de 10 a 17 h, sin cita previa",
    whatsappNumber: "5491132604541",
  },

  // Opcional: URL base del backend API (ej: "http://localhost:3000").
  // Si queda vacio, se usa la misma origin.
  apiBaseUrl: "https://santelmocomputacion-production.up.railway.app",
  checkoutUrl: "",
};
