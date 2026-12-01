// Menú móvil: abre y cierra la navegación en pantallas pequeñas.
(function () {
  var header = document.getElementById("md-header");
  var toggle = document.getElementById("md-menu-toggle");
  var mobileNav = document.getElementById("md-mobile-nav");
  if (!header || !toggle || !mobileNav) return;

  function setOpen(open) {
    header.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
  }

  toggle.addEventListener("click", function () {
    setOpen(!header.classList.contains("is-open"));
  });

  // Cierra el menú al elegir una opción.
  mobileNav.addEventListener("click", function (event) {
    if (event.target.closest("a")) setOpen(false);
  });
})();
