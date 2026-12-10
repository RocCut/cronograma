import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getFirestore, enableIndexedDbPersistence } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyBfUEdPgXaiolXASRYizSnYoxBJk3pX9Bs",
  authDomain: "nuevo-login-ga.firebaseapp.com",
  projectId: "nuevo-login-ga",
  storageBucket: "nuevo-login-ga.firebasestorage.app",
  messagingSenderId: "1060928888270",
  appId: "1:1060928888270:web:b7e2f95df4ba89f3eddf9f"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);

enableIndexedDbPersistence(db).catch((err) => {
  console.warn("Persistencia offline no disponible:", err.code);
});

