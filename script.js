// Menú hamburguesa
const menuBtn = document.getElementById("menu-btn");
const navMenu = document.querySelector(".nav-menu");

menuBtn.addEventListener("click", () => {
    navMenu.classList.toggle("hidden");
});

// Formulario de contacto (solo demo)
const form = document.querySelector("form");
form.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("¡Gracias por tu mensaje! Te responderemos pronto.");
});
