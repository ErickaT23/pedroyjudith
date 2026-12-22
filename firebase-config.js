/* Conexión a Firebase de Two Design (misma base que el admin y dashboard).
   PARA CADA BODA cambia: defaultEventId (único por boda) y pareja.
   La clave de los novios se crea desde el admin (Panel de novios → Clave de los novios). */
const firebaseConfig = {
  apiKey: "AIzaSyAqOZQ5YFOdhL6dblHI5wIx10m6n4xt2Fg",
  authDomain: "buenosdeseos-twodesign.firebaseapp.com",
  databaseURL: "https://buenosdeseos-twodesign-default-rtdb.firebaseio.com",
  projectId: "buenosdeseos-twodesign",
  storageBucket: "buenosdeseos-twodesign.firebasestorage.app",
  messagingSenderId: "577908051871",
  appId: "1:577908051871:web:27fbd4e06b3d18da14b7aa"
};

const config = {
  event: {
    defaultEventId: "pedroyjudith2027",
    databaseURL: "https://buenosdeseos-twodesign-default-rtdb.firebaseio.com",
    eventIdParam: "eventId",
    legacyFallback: { read: false, write: false, subscribe: false }
  },
  panel: {
    /* Huella de la clave de respaldo de los novios (solo se usa si no se ha creado una desde el admin) */
    claveHash: "c3692e934a90fb8ea80c594312f9fc32f550fd0dd8300dd9a759d480e40e6707"
  },
  pareja: {
    nombres: "Judith & Javier",
    fecha: "23-01-2027",
    fechaVisible: "23.01.2027"
  }
};

window.config = config;
window.firebaseConfig = firebaseConfig;
