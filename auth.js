// auth.js

// Usuario predefinido (puedes cambiarlo o hacerlo dinámico más adelante)
const adminUser = {
  username: "Admin",                                 //NOMBRE DE USUARIO
  email: "admin503@gmail.com",               //CORREO ELECTRONICO 
  password: "272728"                                 // CONTRASEÑA
};

const loginForm = document.getElementById("loginForm");
const message = document.getElementById("message");
const forgotLink = document.getElementById("forgotLink");
const resetContainer = document.querySelector(".reset-container");
const resetForm = document.getElementById("resetForm");

loginForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const username = document.getElementById("username").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  if (
    username === adminUser.username &&
    email === adminUser.email &&
    password === adminUser.password
  ) {
    localStorage.setItem("isAdmin", "true");
    message.textContent = "Inicio de sesión exitoso ✅ Redirigiendo...";
    message.style.color = "green";

    setTimeout(() => {
      window.location.href = "admin.html";
    }, 1500);
  } else {
    message.textContent = "Credenciales incorrectas ❌";
    message.style.color = "red";
  }
});

// Mostrar formulario de recuperación
forgotLink.addEventListener("click", (e) => {
  e.preventDefault();
  resetContainer.classList.toggle("hidden");
});

// Simular recuperación por correo
resetForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("resetEmail").value.trim();

  if (email === adminUser.email) {
    alert(`🔐 Se ha enviado un enlace de recuperación al correo: ${email}`);
    resetContainer.classList.add("hidden");
  } else {
    alert("❌ No existe una cuenta registrada con ese correo.");
  }
});
