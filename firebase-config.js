// Pega aquí el objeto firebaseConfig de Firebase Console > Configuración del proyecto > Tus apps > Web.
// Activa Authentication (Correo/contraseña), Cloud Firestore y el dominio de GitHub Pages.
// Reglas de Firestore (publicar en Firebase Console, NO en el cliente):
// rules_version = '2';
// service cloud.firestore { match /databases/{database}/documents {
//   match /users/{uid} { allow read, create, update, delete: if request.auth != null && request.auth.uid == uid; }
// } }
export const firebaseConfig = {
  apiKey: 'AIzaSyBVgjs4k0p1-bNhxEN8HnABA1Us45ie2x8',
  authDomain: 'flujograma-ing.firebaseapp.com',
  projectId: 'flujograma-ing',
  storageBucket: 'flujograma-ing.firebasestorage.app',
  messagingSenderId: '412611045684',
  appId: '1:412611045684:web:31bbefd004bbd97164dd61'
};
export const isFirebaseConfigured = ['apiKey','authDomain','projectId','appId'].every(k => typeof firebaseConfig[k] === 'string' && firebaseConfig[k].trim() && !/TU_|YOUR_|REPLACE/i.test(firebaseConfig[k]));
export let auth = null, db = null, authSDK = null, firestoreSDK = null;
// Carga diferida: sin llaves no se realizan solicitudes al CDN y el modo local funciona sin Firebase.
export const firebaseReady = isFirebaseConfigured ? (async () => {
  const [appSDK, a, f] = await Promise.all([
    import('https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js'),
    import('https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js'),
    import('https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js')
  ]);
  const app = appSDK.initializeApp(firebaseConfig);
  authSDK = a; firestoreSDK = f; auth = a.getAuth(app);
  // Memoria de sesión: evita persistir los datos privados de cuentas en el navegador compartido.
  db = f.getFirestore(app);
})() : Promise.resolve();
