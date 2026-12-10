import { db, auth } from "./firebase-config.js";
import {
  collection,
  onSnapshot,
  addDoc,
  doc,
  updateDoc,
  deleteDoc
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
import {
  onAuthStateChanged,
  signOut
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

let materias = [];
let materiaActivaId = null;
let currentUser = null;
let unsubscribeSnapshot = null;

// Guard de ruta: si no hay sesión, mandar a login.html
onAuthStateChanged(auth, (user) => {
  if (!user) {
    window.location.replace("./login.html");
    return;
  }

  currentUser = user;
  document.getElementById("protectedBody").classList.remove("hidden");

  const nombreMostrar = user.displayName || user.email.split("@")[0];
  document.getElementById("headerTitle").textContent = `Cronogramas · ${nombreMostrar}`;

  iniciarEscuchaDatos(user.uid);
});

document.getElementById("btnSalir").onclick = () => {
  if (confirm("¿Cerrar sesión?")) {
    if (unsubscribeSnapshot) unsubscribeSnapshot();
    signOut(auth);
  }
};

function getMateriasRef() {
  return collection(db, "usuarios", currentUser.uid, "materias");
}

function getMateriaDocRef(materiaId) {
  return doc(db, "usuarios", currentUser.uid, "materias", materiaId);
}

function iniciarEscuchaDatos(uid) {
  const materiasRef = collection(db, "usuarios", uid, "materias");
  unsubscribeSnapshot = onSnapshot(materiasRef, (snapshot) => {
    materias = snapshot.docs.map((d) => ({
      id: d.id,
      ...d.data()
    }));

    if (materias.length > 0 && !materias.find((m) => m.id === materiaActivaId)) {
      materiaActivaId = materias[0].id;
    }

    render();
  });
}

function renderTabs() {
  const tabsEl = document.getElementById("tabs");
  tabsEl.innerHTML = "";

  materias.forEach((m) => {
    const btn = document.createElement("button");
    btn.className = `tab-materia ${m.id === materiaActivaId ? "active" : ""}`;
    btn.textContent = m.nombre;
    btn.onclick = () => {
      materiaActivaId = m.id;
      render();
    };
    tabsEl.appendChild(btn);
  });
}

function render() {
  renderTabs();
  const appEl = document.getElementById("app");
  const materia = materias.find((m) => m.id === materiaActivaId);

  if (!materia) {
    appEl.innerHTML = '<div class="empty-state">No hay materias registradas. Tocá "+ Nueva Materia" para empezar.</div>';
    return;
  }

  appEl.innerHTML = `
    <div class="materia-header">
      <h2 contenteditable="true" id="tituloMateria" style="outline:none;">${materia.nombre}</h2>
      <div>
        <button id="btnAgregarFila">+ Agregar Clase/Fecha</button>
        <button class="danger" id="btnEliminarMateria">Eliminar Materia</button>
      </div>
    </div>

    <div class="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>Fecha</th>
            <th>Unidad / Eje</th>
            <th>Temas a tratar</th>
            <th>Instancia / Parcial</th>
            <th style="width: 40px;"></th>
          </tr>
        </thead>
        <tbody>
          ${(materia.filas || []).map((f, i) => `
            <tr>
              <td contenteditable="true" data-idx="${i}" data-col="fecha">${f.fecha || ""}</td>
              <td contenteditable="true" data-idx="${i}" data-col="unidad">${f.unidad || ""}</td>
              <td contenteditable="true" data-idx="${i}" data-col="temas">${f.temas || ""}</td>
              <td contenteditable="true" data-idx="${i}" data-col="parcial">${f.parcial || ""}</td>
              <td>
                <button class="danger btn-eliminar-fila" data-idx="${i}" style="padding: 0.2rem 0.4rem; font-size: 0.75rem;">✕</button>
              </td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>
  `;

  document.getElementById("tituloMateria").addEventListener("blur", (e) => {
    const nuevoNombre = e.target.innerText.trim();
    if (nuevoNombre && nuevoNombre !== materia.nombre) {
      updateDoc(getMateriaDocRef(materia.id), { nombre: nuevoNombre });
    }
  });

  document.getElementById("btnAgregarFila").onclick = () => {
    const nuevasFilas = [...(materia.filas || []), { fecha: "", unidad: "", temas: "", parcial: "" }];
    updateDoc(getMateriaDocRef(materia.id), { filas: nuevasFilas });
  };

  document.getElementById("btnEliminarMateria").onclick = () => {
    if (confirm(`¿Eliminar ${materia.nombre}?`)) {
      deleteDoc(getMateriaDocRef(materia.id));
      materiaActivaId = null;
    }
  };

  appEl.querySelectorAll('td[contenteditable="true"]').forEach((cell) => {
    cell.addEventListener("blur", (e) => {
      const idx = parseInt(e.target.dataset.idx);
      const col = e.target.dataset.col;
      const valor = e.target.innerText.trim();

      const nuevasFilas = [...materia.filas];
      nuevasFilas[idx][col] = valor;

      updateDoc(getMateriaDocRef(materia.id), { filas: nuevasFilas });
    });
  });

  appEl.querySelectorAll(".btn-eliminar-fila").forEach((btn) => {
    btn.onclick = (e) => {
      const idx = parseInt(e.target.dataset.idx);
      const nuevasFilas = materia.filas.filter((_, i) => i !== idx);
      updateDoc(getMateriaDocRef(materia.id), { filas: nuevasFilas });
    };
  });
}

document.getElementById("btnNuevaMateria").onclick = async () => {
  if (!currentUser) return;
  const nombre = prompt("Nombre de la materia:");
  if (!nombre) return;

  const docRef = await addDoc(getMateriasRef(), {
    nombre: nombre.trim(),
    filas: [{ fecha: "DD/MM", unidad: "Unidad 1", temas: "Tema inicial", parcial: "-" }]
  });

  materiaActivaId = docRef.id;
};

// Instalación PWA
let deferredPrompt;
const btnInstalar = document.getElementById("btnInstalar");

window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  deferredPrompt = e;
  btnInstalar.style.display = "inline-block";
});

btnInstalar.addEventListener("click", async () => {
  if (!deferredPrompt) return;
  deferredPrompt.prompt();
  const { outcome } = await deferredPrompt.userChoice;
  if (outcome === "accepted") {
    btnInstalar.style.display = "none";
  }
  deferredPrompt = null;
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}
