<div align="center">

# 📅 Cronogramas

**Organizá tu cursada universitaria clase por clase, sin distracciones y desde cualquier dispositivo.**

[![Live Demo](https://img.shields.io/badge/🚀_Demo_en_vivo-GitHub_Pages-3b82f6?style=for-the-badge)](https://roccut.github.io/cronograma/)
[![PWA Ready](https://img.shields.io/badge/📲_PWA-Instalable_y_Offline-22c55e?style=for-the-badge)](#)
[![Firebase](https://img.shields.io/badge/🔥_Backend-Firebase_Auth_y_Firestore-ffca28?style=for-the-badge&logo=firebase&logoColor=black)](#)
[![Mobile Crafted](https://img.shields.io/badge/📱_100%25_Mobile-Coded_from_Smartphone-a855f7?style=for-the-badge)](#)
[![License: MIT](https://img.shields.io/badge/📄_Licencia-MIT-27272a?style=for-the-badge)](./LICENSE)

[🔗 **Abrir la App**](https://roccut.github.io/cronograma/) · [✨ Características](#-características-principales) · [🏗️ Arquitectura](#️-arquitectura-y-seguridad) · [📂 Estructura](#-estructura-del-proyecto)

</div>

---

## 🎯 ¿Qué es Cronogramas?

**Cronogramas** es una Progressive Web App (PWA) minimalista en modo oscuro diseñada para llevar el seguimiento real de materias universitarias: fechas de cursada, unidades o ejes temáticos, contenidos clase a clase e instancias de evaluación o parciales.

Nació con una premisa clara: **cero peso innecesario, cero frameworks pesados y sincronización instantánea en la nube**, pensada para funcionar fluido incluso en dispositivos de bajos recursos y sin conexión estable.

---

## ✨ Características Principales

* 🔐 **Autenticación privada y segura:** Registro, inicio de sesión y recuperación de contraseña mediante **Firebase Authentication**.
* 🛡️ **Aislamiento total de datos:** Cada usuario accede exclusivamente a su propia subcolección privada en Cloud Firestore (`/usuarios/{userId}/materias/{materiaId}`), blindada con *Firestore Security Rules*.
* ✏️ **Edición directa en tabla (`contenteditable`):** Tocá cualquier celda (Fecha, Unidad, Temas o Parcial) o el título de la materia para editar al instante; los cambios se guardan automáticamente al salir del campo.
* ⚡ **Sincronización en tiempo real:** Cualquier ajuste se refleja al momento gracias a los listeners `onSnapshot` de Firestore.
* 📲 **Instalable & Offline-First:** Cuenta con `manifest.json` y un **Service Worker** personalizado (`Network First` con respaldo en caché) para abrir tus cronogramas incluso sin internet.
* 🌑 **Interfaz Dark Mode nativa:** Paleta oscura descansada para la vista (`#18181b` / `#27272a`) y diseño responsivo adaptado a pantallas móviles.

---

## 🛠️ Stack Tecnológico

| Capa | Tecnología | Uso en el proyecto |
| :--- | :--- | :--- |
| **Frontend** | ![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white) ![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript_ES6+-F7DF1E?style=flat-square&logo=javascript&logoColor=black) | Estructura semántica, variables CSS y lógica modular con ES Modules |
| **Autenticación** | ![Firebase Auth](https://img.shields.io/badge/Firebase_Auth-FFCA28?style=flat-square&logo=firebase&logoColor=black) | Gestión de sesiones, perfiles de usuario y guardas de ruta |
| **Base de Datos** | ![Cloud Firestore](https://img.shields.io/badge/Cloud_Firestore-FFA000?style=flat-square&logo=firebase&logoColor=white) | Almacenamiento NoSQL en tiempo real por usuario |
| **Offline / PWA** | ![Service Worker](https://img.shields.io/badge/Service_Worker-3b82f6?style=flat-square) ![Web Manifest](https://img.shields.io/badge/Web_Manifest-22c55e?style=flat-square) | Caché de recursos estáticos e instalación en pantalla de inicio |
| **Hosting** | ![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-181717?style=flat-square&logo=github&logoColor=white) | Despliegue continuo sin servidor (`zero-backend`) |

---

## 🏗️ Arquitectura y Seguridad

El flujo de acceso protege la vista principal antes de renderizar cualquier dato:

    Usuario entra a index.html
            │
            ▼
      ¿Sesión activa? ──(No)──► Redirección limpia a login.html
            │
           (Sí)
            │
            ▼
    Desbloquea UI (#protectedBody) + Conecta listener onSnapshot a:
    /usuarios/{uid}/materias

Las reglas de seguridad en Firestore garantizan que nadie pueda leer ni modificar materias ajenas:

    match /usuarios/{userId}/materias/{materiaId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }

---

## 📂 Estructura del Proyecto

    cronograma/
    ├── index.html          # Vista principal protegida y tabla editable de materias
    ├── login.html          # Pantalla de inicio de sesión y recuperación de clave
    ├── register.html       # Pantalla de creación de cuenta
    ├── style.css           # Sistema de diseño oscuro compartido y responsive
    ├── firebase-config.js  # Inicialización de Firebase App, Auth y Firestore
    ├── auth.js             # Lógica de login, registro y redirección automática
    ├── app.js              # CRUD en tiempo real con Firestore e instalador PWA
    ├── sw.js               # Service Worker con versionado de caché
    ├── manifest.json       # Metadatos de instalación PWA
    └── LICENSE             # Licencia MIT

---

## 📱 Nota de desarrollo

> Este proyecto fue íntegramente diseñado, codificado, depurado y desplegado desde un smartphone Android utilizando estándares web abiertos, demostrando que no hace falta una estación de trabajo compleja para construir aplicaciones web seguras y funcionales.

---

<div align="center">

Hecho con ☕, código limpio y ganas de aprobar todas las materias por [**RocCut**](https://github.com/RocCut)

</div>
