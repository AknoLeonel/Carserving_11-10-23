// Guinchos Brasil — interações da landing page. Sem dependências externas.
(function () {
  "use strict";

  // Menu do celular
  var toggle = document.querySelector(".nav__toggle");
  var menu = document.getElementById("menu");
  if (toggle && menu) {
    var setOpen = function (open) {
      menu.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
      var use = toggle.querySelector("use");
      if (use) use.setAttribute("href", open ? "#i-close" : "#i-menu");
    };
    toggle.addEventListener("click", function () {
      setOpen(!menu.classList.contains("is-open"));
    });
    menu.addEventListener("click", function (e) {
      if (e.target.closest("a")) setOpen(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menu.classList.contains("is-open")) {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  // Borda do topo ao rolar
  var topbar = document.querySelector(".topbar");
  if (topbar) {
    var onScroll = function () {
      topbar.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  // Animação de entrada. A classe que esconde os itens só entra aqui, então
  // se este arquivo não carregar o conteúdo continua visível.
  var items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    document.documentElement.classList.add("reveal-ready");
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px" }
    );
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add("is-in"); });
  }

  // Conversão do Google Ads em cliques de WhatsApp e telefone.
  // O link segue normalmente (sem preventDefault): se o gtag estiver bloqueado
  // por um bloqueador de anúncios, o cliente ainda chega ao WhatsApp/telefone.
  document.addEventListener("click", function (e) {
    var link = e.target.closest("a[data-conv]");
    if (!link || typeof window.gtag !== "function" || !window.GADS_CONVERSION) return;
    window.gtag("event", "conversion", {
      send_to: window.GADS_CONVERSION,
      transport_type: "beacon",
    });
  });
})();
