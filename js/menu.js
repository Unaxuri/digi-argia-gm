// Configura el menú móvil como una lista desplegable accesible.
const botonMenu = document.querySelector("[data-menu-boton]");
const menuMovil = document.querySelector("[data-menu-movil]");

if (botonMenu && menuMovil) {
  botonMenu.addEventListener("click", () => {
    const estaAbierto = botonMenu.getAttribute("aria-expanded") === "true";
    botonMenu.setAttribute("aria-expanded", String(!estaAbierto));
    menuMovil.classList.toggle("hidden", estaAbierto);
    botonMenu.querySelector("span").textContent = estaAbierto ? "☰" : "×";
  });

  menuMovil.querySelectorAll("a").forEach((enlace) => {
    enlace.addEventListener("click", () => {
      botonMenu.setAttribute("aria-expanded", "false");
      menuMovil.classList.add("hidden");
      botonMenu.querySelector("span").textContent = "☰";
    });
  });
}
