// ============================
// admin.js - Panel de Administración (simplificado)
// ============================

// 🔐 Protección: solo admin puede entrar
if (localStorage.getItem("isAdmin") !== "true") {
  window.location.href = "login.html";
}

// 🔹 Elementos del DOM
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const searchResult = document.getElementById("searchResult");
const logoutBtn = document.getElementById("logoutBtn");

// 🔹 Recuperar productos desde el localStorage guardado por index.html
let productos = JSON.parse(localStorage.getItem("productos")) || [];

// 🔹 Recuperar los estados (habilitado/deshabilitado)
let estados = JSON.parse(localStorage.getItem("estadosProductos")) || {};

// 🔹 Buscar productos por nombre o descripción
searchBtn.addEventListener("click", () => {
  const query = searchInput.value.toLowerCase().trim();

  if (!query) {
    searchResult.innerHTML = `<p class="message">✏️ Escribe algo para buscar.</p>`;
    return;
  }

  const resultados = productos.filter(
    (p) =>
      p.nombre.toLowerCase().includes(query) ||
      p.descripcion.toLowerCase().includes(query)
  );

  renderResults(resultados);
});

// 🔹 Mostrar resultados
function renderResults(resultados) {
  if (!resultados.length) {
    searchResult.innerHTML = `<p class="message">❌ No se encontraron productos.</p>`;
    return;
  }

  searchResult.innerHTML = "";
  resultados.forEach((p) => {
    const key = p.nombre;
    const habilitado = estados[key] !== false; // si no está en el objeto, está habilitado

    const div = document.createElement("div");
    div.classList.add("admin-item");
    div.innerHTML = `
      <img src="${p.imagen}" alt="${p.nombre}">
      <div class="info">
        <h3>${p.nombre}</h3>
        <p>${p.descripcion}</p>
        <button class="toggleBtn" data-nombre="${p.nombre}">
          ${habilitado ? "🚫 Deshabilitar" : "✅ Habilitar"}
        </button>
      </div>
    `;
    searchResult.appendChild(div);
  });

  // Activar los botones de habilitar/deshabilitar
  document.querySelectorAll(".toggleBtn").forEach((btn) =>
    btn.addEventListener("click", (e) => {
      const nombre = e.target.dataset.nombre;
      estados[nombre] = !estados[nombre]; // alternar
      localStorage.setItem("estadosProductos", JSON.stringify(estados));
      showNotification(
        estados[nombre]
          ? "✅ Producto habilitado"
          : "🚫 Producto deshabilitado"
      );
      searchBtn.click(); // volver a renderizar
    })
  );
}

// 🔹 Notificación visual
function showNotification(text) {
  const notif = document.createElement("div");
  notif.className = "notification";
  notif.textContent = text;
  document.body.appendChild(notif);
  setTimeout(() => notif.remove(), 2000);
}

// 🔹 Cerrar sesión
logoutBtn.addEventListener("click", () => {
  localStorage.removeItem("isAdmin");
  window.location.href = "login.html";
});
