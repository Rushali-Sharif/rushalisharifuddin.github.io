const toggle = document.getElementById("hamburger-toggle");
const menu = document.getElementById("mobile-menu");

toggle.addEventListener("click", () => menu.classList.toggle("show"));

menu.querySelectorAll("a").forEach((link) =>
  link.addEventListener("click", () => menu.classList.remove("show"))
);
