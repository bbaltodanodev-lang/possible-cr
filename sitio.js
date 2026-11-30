// paginas internas: menu, barra al bajar y año (sin el 3D de la portada)
const nav = document.getElementById("nav");
const alScroll = () => nav.classList.toggle("is-solid", window.scrollY > 30);
window.addEventListener("scroll", alScroll, { passive: true });
alScroll();

const toggle = document.querySelector(".nav__toggle");
const menu = document.getElementById("menu-movil");
toggle.addEventListener("click", () => {
  const abierto = toggle.getAttribute("aria-expanded") === "true";
  toggle.setAttribute("aria-expanded", String(!abierto));
  menu.hidden = abierto;
});
menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => {
  menu.hidden = true;
  toggle.setAttribute("aria-expanded", "false");
}));

document.getElementById("anio").textContent = new Date().getFullYear();
