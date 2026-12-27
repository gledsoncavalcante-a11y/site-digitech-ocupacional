(function () {
  const WHATSAPP_SAC = "5592984797469";
  const EMAIL_OFICIAL = "financeiro@digitechocupacional.com";

  // Menu mobile acessível
  const menuBtn = document.getElementById("menu-toggle");
  const drawer = document.getElementById("mobile-drawer");
  if (menuBtn && drawer) {
    menuBtn.addEventListener("click", function () {
      const open = drawer.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && drawer.classList.contains("is-open")) {
        drawer.classList.remove("is-open");
        menuBtn.setAttribute("aria-expanded", "false");
        menuBtn.focus();
      }
    });
  }

  // Filtro dos 6 pilares (servicos.html)
  const filterBtns = document.querySelectorAll(".filter-btn");
  const pillarCards = document.querySelectorAll(".pillar-card");
  if (filterBtns.length && pillarCards.length) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        const target = btn.getAttribute("data-filter");
        filterBtns.forEach(function (b) { b.classList.remove("is-active"); });
        btn.classList.add("is-active");
        pillarCards.forEach(function (card) {
          const cat = card.getAttribute("data-category");
          card.classList.toggle("is-hidden", target !== "all" && cat !== target);
        });
      });
    });
  }

  // Botões com intenção WhatsApp
  document.querySelectorAll("[data-wa-intent]").forEach(function (el) {
    el.addEventListener("click", function (ev) {
      ev.preventDefault();
      const targetNum = el.getAttribute("data-wa-number") || WHATSAPP_SAC;
      const msg = el.getAttribute("data-wa-intent") || "Olá! Gostaria de solicitar um orçamento.";
      window.open("https://wa.me/" + targetNum + "?text=" + encodeURIComponent(msg), "_blank", "noopener,noreferrer");
    });
  });

  // Formulário de Orçamento / Visita Técnica (contato.html)
  const form = document.getElementById("lead-form");
  if (form) {
    const formTabs = document.querySelectorAll(".form-tab");
    const tipoInput = document.getElementById("tipo-solicitacao");
    const pilarSelect = document.getElementById("pilar");
    const feedback = document.getElementById("form-feedback");
    const btnEmail = document.getElementById("btn-enviar-email");

    function selectTab(key) {
      formTabs.forEach(function (t) {
        const active = t.getAttribute("data-tab") === key;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
        if (active && tipoInput) tipoInput.value = t.textContent.trim();
      });
    }

    formTabs.forEach(function (t) {
      t.addEventListener("click", function () { selectTab(t.getAttribute("data-tab")); });
    });

    // Pré-seleção via query string (?tipo=visita&pilar=...)
    const params = new URLSearchParams(window.location.search);
    if (params.get("tipo") === "visita") selectTab("visita");
    if (params.get("pilar") && pilarSelect) {
      for (const opt of pilarSelect.options) {
        if (opt.value.toLowerCase().includes(params.get("pilar").toLowerCase())) {
          pilarSelect.value = opt.value;
          break;
        }
      }
    }

    function buildPayload() {
      const nome = document.getElementById("nome").value.trim();
      const empresa = document.getElementById("empresa").value.trim();
      const email = document.getElementById("email").value.trim();
      const telefone = document.getElementById("telefone").value.trim();
      const colaboradores = document.getElementById("colaboradores").value;
      const pilar = pilarSelect.value;
      const mensagem = document.getElementById("mensagem").value.trim();
      const tipo = tipoInput ? tipoInput.value : "Solicitar Orçamento";
      const lgpd = document.getElementById("lgpd-aceite").checked;

      if (!nome || !empresa || !email || !telefone) {
        feedback.className = "form-feedback is-error";
        feedback.textContent = "Preencha os campos obrigatórios (nome, empresa, e-mail e telefone/WhatsApp).";
        return null;
      }
      if (!lgpd) {
        feedback.className = "form-feedback is-error";
        feedback.textContent = "Confirme a autorização de contato conforme a LGPD para prosseguir.";
        return null;
      }
      const texto = [
        "*" + tipo + " — Site Digitech Ocupacional*",
        "Nome: " + nome,
        "Empresa: " + empresa,
        "E-mail: " + email,
        "Telefone/WhatsApp: " + telefone,
        "Porte: " + colaboradores,
        "Pilar de interesse: " + pilar,
        mensagem ? "Detalhes: " + mensagem : ""
      ].filter(Boolean).join("\n");
      return { tipo, empresa, texto };
    }

    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      const p = buildPayload();
      if (!p) return;
      window.open("https://wa.me/" + WHATSAPP_SAC + "?text=" + encodeURIComponent(p.texto), "_blank", "noopener,noreferrer");
      feedback.className = "form-feedback is-success";
      feedback.textContent = "WhatsApp aberto com sua solicitação preenchida para o nosso SAC ((92) 98479-7469).";
    });

    if (btnEmail) {
      btnEmail.addEventListener("click", function () {
        const p = buildPayload();
        if (!p) return;
        const subject = p.tipo + " — " + p.empresa;
        window.location.href = "mailto:" + EMAIL_OFICIAL + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(p.texto.replace(/\*/g, ""));
        feedback.className = "form-feedback is-success";
        feedback.textContent = "Seu aplicativo de e-mail foi preparado para envio a " + EMAIL_OFICIAL + ".";
      });
    }
  }
})();
