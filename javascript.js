// ==========================================================
// 🛒 javascript.js - Control del carrito y buscador principal
// ==========================================================

const carrito = JSON.parse(localStorage.getItem("carrito")) || [];
const contador = document.getElementById("contador");
const notificacion = document.getElementById("notificacion");
const mensajeBusqueda = document.getElementById("mensaje-busqueda");

// 🔹 Recuperar estados de los productos (habilitado/deshabilitado)
const estados = JSON.parse(localStorage.getItem("estadosProductos")) || {};

// 🔹 Ocultar productos deshabilitados al cargar la página
document.querySelectorAll(".item").forEach((item) => {
  const nombre = item.dataset.nombre;
  if (estados[nombre] === false) {
    item.style.display = "none"; // No mostrar si está deshabilitado
  }
});

// 🔹 Actualiza contador del carrito
function actualizarContador() {
  contador.textContent = carrito.reduce((acc, p) => acc + p.cantidad, 0);
}
actualizarContador();

// 🔹 Mostrar notificación
function mostrarNotificacion() {
  notificacion.style.display = "block";
  setTimeout(() => (notificacion.style.display = "none"), 1500);
}

// 🔹 Agregar productos al carrito (solo si están habilitados)
document.querySelectorAll(".btn-agregar").forEach((boton) => {
  boton.addEventListener("click", (e) => {
    const item = e.target.closest(".item");
    const nombre = item.dataset.nombre;

    // ⚠️ Evita agregar productos deshabilitados
    if (estados[nombre] === false) {
      alert("❌ Este producto está deshabilitado temporalmente.");
      return;
    }

    const descripcion = item.dataset.descripcion;
    const imagen = item.dataset.imagen;
    const precio = 0; // Puedes agregar precios después

    const productoExistente = carrito.find((p) => p.nombre === nombre);
    if (productoExistente) {
      productoExistente.cantidad++;
    } else {
      carrito.push({ nombre, descripcion, imagen, precio, cantidad: 1 });
    }

    localStorage.setItem("carrito", JSON.stringify(carrito));
    actualizarContador();
    mostrarNotificacion();
  });
});

// 🔹 Buscador de productos (ahora ignora los deshabilitados)
document.getElementById("btnBuscar").addEventListener("click", () => {
  const texto = document.getElementById("search").value.toLowerCase().trim();
  const items = document.querySelectorAll(".item");
  let encontrados = 0;

  // Si el campo está vacío → mostrar solo los habilitados
  if (texto === "") {
    items.forEach((item) => {
      const nombre = item.dataset.nombre;
      if (estados[nombre] === false) {
        item.style.display = "none";
      } else {
        item.style.display = "block";
      }
    });
    mensajeBusqueda.textContent = "";
    return;
  }

  // 🔍 Si hay texto → buscar por nombre o descripción, pero ignorar deshabilitados
  items.forEach((item) => {
    const nombre = item.dataset.nombre.toLowerCase();
    const descripcion = item.dataset.descripcion.toLowerCase();
    const estaHabilitado = estados[item.dataset.nombre] !== false;

    if (estaHabilitado && (nombre.includes(texto) || descripcion.includes(texto))) {
      item.style.display = "block";
      encontrados++;
    } else {
      item.style.display = "none";
    }
  });

  mensajeBusqueda.textContent = encontrados
    ? `Se encontraron ${encontrados} producto(s).`
    : "No se encontró ningún producto.";
});

// 🔹 Detectar cuando el usuario borra texto del buscador
document.getElementById("search").addEventListener("input", (e) => {
  const texto = e.target.value.toLowerCase().trim();
  const items = document.querySelectorAll(".item");

  if (texto === "") {
    items.forEach((item) => {
      const nombre = item.dataset.nombre;
      if (estados[nombre] === false) {
        item.style.display = "none";
      } else {
        item.style.display = "block";
      }
    });
    mensajeBusqueda.textContent = "";
  }
});
