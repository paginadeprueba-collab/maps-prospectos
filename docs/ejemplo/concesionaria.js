/* Personalización de la plantilla demostrativa de concesionarias. */
(function () {
  "use strict";
  function txt(v) { return String(v == null ? "" : v).trim(); }
  function digits(v) { return txt(v).replace(/\D/g, ""); }
  function setBrand(name) {
    var clean = name || "Concesionaria";
    document.querySelectorAll(".brand").forEach(function (el) {
      el.textContent = "";
      var mark = document.createElement("span"); mark.className = "brand-mark"; mark.textContent = clean.slice(0, 1).toUpperCase();
      var main = document.createElement("span"); main.textContent = clean;
      el.appendChild(mark); el.appendChild(main);
    });
    document.title = clean + " | Vehículos y consultas";
    var meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", clean + " — muestra de sitio web para concesionaria. Inventario ilustrativo sujeto a reemplazo y confirmación.");
    var heroNote = document.querySelector(".hero-note");
    if (heroNote) heroNote.textContent = clean + " · Sitio de demostración";
    var trustTitle = document.querySelector(".trust-copy .section-kicker");
    if (trustTitle) trustTitle.textContent = "La experiencia de " + clean;
  }
  function run(data) {
    data = data || {};
    var name = txt(data.n);
    var address = txt(data.a);
    var zone = txt(data.b);
    setBrand(name);
    var heroCopy = document.querySelector(".hero-copy");
    if (heroCopy && zone) heroCopy.textContent = "Explorá vehículos, compará versiones y consultá con " + (name || "la concesionaria") + " en " + zone + ". Esta es una muestra de experiencia digital; verificá disponibilidad y condiciones antes de avanzar.";
    var contactIntro = document.querySelector(".contact-wrap > div > p");
    if (contactIntro && address) contactIntro.textContent = "Ubicación informada: " + address + ". Consultá horarios y disponibilidad antes de acercarte.";
    var footerNote = document.querySelector(".footer-note");
    if (footerNote && address) footerNote.textContent += " Datos de ubicación del prospecto: " + address + ". Confirmar antes de publicar.";
    var raw = data.w === 1 ? data.p : (typeof data.w === "string" ? data.w : data.p);
    var number = digits(raw);
    var phone = digits(data.p);
    if (number && number.indexOf("549") !== 0 && number.indexOf("54") !== 0 && number.length === 10) number = "549" + number;
    if (typeof CONFIG !== "undefined") CONFIG.whatsapp = number;
    var actions = document.querySelector(".contact-actions");
    if (actions && phone && !actions.querySelector("[data-prospect-phone]")) {
      var call = document.createElement("a"); call.className = "btn btn-outline"; call.href = "tel:" + phone; call.textContent = "Llamar a la concesionaria"; call.setAttribute("data-prospect-phone", "1");
      actions.appendChild(call);
    }
    var demoBar = document.querySelector(".demo-bar");
    if (demoBar) demoBar.setAttribute("aria-label", "Proyecto demostrativo. Inventario, precios y datos ilustrativos.");
  }
  function fail() {
    var toast = document.getElementById("toast");
    if (toast) { toast.textContent = "No se pudieron cargar los datos personalizados. Esta muestra conserva su contenido ilustrativo."; toast.classList.add("show"); }
  }
  if (!window.EjemploCodec || typeof window.EjemploCodec.cargar !== "function") { fail(); return; }
  window.EjemploCodec.cargar(window.location).then(run).catch(fail);
})();
