// Firebase Modular SDK desde la CDN oficial. No requiere npm ni compilación.
export const firebaseConfig = {
  apiKey: "AIzaSyBVgjs4k0p1-bNhxEN8HnABA1Us45ie2x8",
  authDomain: "flujograma-ing.firebaseapp.com",
  projectId: "flujograma-ing",
  storageBucket: "flujograma-ing.firebasestorage.app",
  messagingSenderId: "412611045684",
  appId: "1:412611045684:web:31bbefd004bbd97164dd61"
};
export const isFirebaseConfigured = Object.values(firebaseConfig).every(value =>
  typeof value === 'string' && value.trim() && !/TU_|YOUR_|REPLACE/i.test(value));
export let auth = null, db = null, authSDK = null, firestoreSDK = null;
let initialization = null;
// Carga diferida: la interfaz y sus manejadores de errores existen antes del SDK.
export function initializeFirebase(onStage = () => {}) {
  if (!isFirebaseConfigured) return Promise.resolve();
  if (!initialization) initialization = (async () => {
    let stage = 'Firebase App: descarga del módulo CDN';
    try {
      onStage(stage);
      const appSDK = await import('https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js');
      stage = 'Firebase App: initializeApp'; onStage(stage);
      const app = appSDK.getApps().find(x => x.name === '[DEFAULT]') || appSDK.initializeApp(firebaseConfig);
      stage = 'Firebase Auth: descarga del módulo CDN'; onStage(stage);
      const a = await import('https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js');
      stage = 'Firebase Auth: getAuth'; onStage(stage);
      const nextAuth = a.getAuth(app);
      stage = 'Cloud Firestore: descarga del módulo CDN'; onStage(stage);
      const f = await import('https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js');
      stage = 'Cloud Firestore: initializeFirestore'; onStage(stage);
      // Transporte alternativo para redes que bloquean la conexión streaming.
      const nextDb = f.initializeFirestore(app, { experimentalForceLongPolling: true, experimentalAutoDetectLongPolling: false });
      authSDK = a; firestoreSDK = f; auth = nextAuth; db = nextDb;
    } catch (error) {
      const wrapped = new Error(stage + ': ' + (error?.message || String(error)), { cause: error });
      wrapped.code = error?.code || error?.name || 'startup/initialization-failed';
      throw wrapped;
    }
  })().catch(error => { initialization = null; throw error; });
  return initialization;
}
