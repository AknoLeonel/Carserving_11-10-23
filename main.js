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

  // Origem do anúncio na mensagem do WhatsApp. Quem chega por anúncio traz o gclid
  // (e às vezes utm_campaign) na URL: o código vai no fim da mensagem para a central
  // gravar junto com o pedido e depois importar o serviço concluído no Google Ads.
  var param = function (name) {
    var m = new RegExp("[?&]" + name + "=([^&#]*)").exec(window.location.search);
    if (!m) return "";
    try { return decodeURIComponent(m[1].replace(/\+/g, " ")); } catch (err) { return ""; }
  };
  var ref = "";
  var gclid = param("gclid");
  var campaign = param("utm_campaign").replace(/[^\w\- ]/g, "").slice(0, 60);
  if (/^[\w-]{10,200}$/.test(gclid)) ref += " Código do anúncio: " + gclid + ".";
  if (campaign) ref += " Campanha: " + campaign + ".";
  try {
    if (ref) window.sessionStorage.setItem("gb_ref", ref);
    else ref = window.sessionStorage.getItem("gb_ref") || "";
  } catch (err) { /* navegação privada sem sessionStorage */ }
  if (ref) {
    var waLinks = document.querySelectorAll('a[data-conv][href*="wa.me/"][href*="text="]');
    for (var i = 0; i < waLinks.length; i++) {
      waLinks[i].setAttribute("href", waLinks[i].getAttribute("href") + encodeURIComponent(ref));
    }
  }

  // Conversão do Google Ads e eventos do GA4 em cliques de WhatsApp e telefone.
  // O link segue normalmente (sem preventDefault): se o gtag estiver bloqueado
  // por um bloqueador de anúncios, o cliente ainda chega ao WhatsApp/telefone.
  var placeOf = function (link) {
    var box = link.closest("section, header, footer, .dock");
    if (!box) return "outro";
    return box.id || box.className.split(" ")[0] || "outro";
  };
  document.addEventListener("click", function (e) {
    var link = e.target.closest("a[data-conv]");
    var t = window.GB_TRACK;
    if (!link || !t || typeof window.gtag !== "function") return;
    var kind = (link.getAttribute("href") || "").indexOf("tel:") === 0 ? "phone" : "whatsapp";
    if (t.conv && t.conv[kind]) {
      window.gtag("event", "conversion", {
        send_to: t.conv[kind],
        transport_type: "beacon",
      });
    }
    if (t.ga4) {
      window.gtag("event", kind === "phone" ? "click_phone" : "click_whatsapp", {
        send_to: t.ga4,
        region: t.region,
        link_location: placeOf(link),
        transport_type: "beacon",
      });
    }
  });
})();
