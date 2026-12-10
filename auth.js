import { auth } from "./firebase-config.js";
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  updateProfile,
  sendPasswordResetEmail
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

let registrando = false;

// Si el usuario ya está logueado (y no se está registrando ahora mismo), enviarlo al cronograma
onAuthStateChanged(auth, (user) => {
  if (user && !registrando) {
    window.location.replace("./index.html");
  }
});

const feedback = document.getElementById("authFeedback");

function mostrarMensaje(texto, tipo = "error") {
  feedback.textContent = texto;
  feedback.className = `msg-feedback ${tipo}`;
}

// Lógica de Login
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.onsubmit = async (e) => {
    e.preventDefault();
    const email = document.getElementById("inputEmail").value.trim();
    const pass = document.getElementById("inputPass").value;
    mostrarMensaje("Ingresando...", "");

    try {
      await signInWithEmailAndPassword(auth, email, pass);
    } catch (err) {
      mostrarMensaje("Correo o contraseña incorrectos.");
    }
  };

  document.getElementById("btnResetPass").onclick = async () => {
    const email = document.getElementById("inputEmail").value.trim();
    if (!email) {
      mostrarMensaje("Escribí tu correo arriba primero para enviarte el enlace.");
      return;
    }
    try {
      await sendPasswordResetEmail(auth, email);
      mostrarMensaje("Te enviamos un correo para restablecer tu contraseña.", "ok");
    } catch (err) {
      mostrarMensaje("No se pudo enviar el correo. Verificá que esté bien escrito.");
    }
  };
}

// Lógica de Registro
const registerForm = document.getElementById("registerForm");
if (registerForm) {
  registerForm.onsubmit = async (e) => {
    e.preventDefault();
    const nombre = document.getElementById("inputNombre").value.trim();
    const email = document.getElementById("inputEmail").value.trim();
    const pass = document.getElementById("inputPass").value;

    if (pass.length < 6) {
      mostrarMensaje("La contraseña debe tener al menos 6 caracteres.");
      return;
    }

    registrando = true;
    mostrarMensaje("Creando cuenta...", "");

    try {
      const cred = await createUserWithEmailAndPassword(auth, email, pass);
      if (nombre) {
        await updateProfile(cred.user, { displayName: nombre });
      }
      window.location.replace("./index.html");
    } catch (err) {
      registrando = false;
      if (err.code === "auth/email-already-in-use") {
        mostrarMensaje("Ese correo ya está registrado. Iniciá sesión.");
      } else if (err.code === "auth/invalid-email") {
        mostrarMensaje("El formato del correo no es válido.");
      } else {
        mostrarMensaje("No se pudo crear la cuenta.");
      }
    }
  };
}
