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

  // Carrossel automático de Publicações do Instagram (#publicacoes)
  const carousel = document.getElementById("insta-carousel");
  if (carousel) {
    const track = carousel.querySelector(".carousel-track");
    const slides = Array.from(carousel.querySelectorAll(".insta-slide"));
    const prevBtn = carousel.querySelector("[data-carousel-prev]");
    const nextBtn = carousel.querySelector("[data-carousel-next]");
    const dotsWrap = carousel.querySelector(".carousel-dots");
    let currentIndex = 0;
    let timer = null;
    let isPaused = false;
    let touchStartX = 0;

    function getPerView() {
      if (window.innerWidth <= 640) return 1;
      if (window.innerWidth <= 1024) return 2;
      return 3;
    }

    function getMaxIndex() {
      return Math.max(0, slides.length - getPerView());
    }

    function buildDots() {
      if (!dotsWrap) return;
      const totalPos = getMaxIndex() + 1;
      dotsWrap.innerHTML = "";
      for (let i = 0; i < totalPos; i++) {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.className = "carousel-dot" + (i === currentIndex ? " is-active" : "");
        dot.setAttribute("aria-label", "Ir para grupo de publicações " + (i + 1));
        if (i === currentIndex) dot.setAttribute("aria-current", "true");
        dot.addEventListener("click", function () {
          goTo(i);
          restartTimer();
        });
        dotsWrap.appendChild(dot);
      }
    }

    function updatePosition() {
      const maxIdx = getMaxIndex();
      if (currentIndex > maxIdx) currentIndex = 0;
      if (currentIndex < 0) currentIndex = maxIdx;
      const slideWidth = slides[0] ? slides[0].getBoundingClientRect().width : 0;
      const gap = 20;
      const offset = currentIndex * (slideWidth + gap);
      track.style.transform = "translate3d(-" + offset + "px, 0, 0)";
      if (dotsWrap) {
        Array.from(dotsWrap.children).forEach(function (dot, idx) {
          const active = idx === currentIndex;
          dot.classList.toggle("is-active", active);
          if (active) dot.setAttribute("aria-current", "true");
          else dot.removeAttribute("aria-current");
        });
      }
    }

    function goTo(idx) {
      const maxIdx = getMaxIndex();
      if (idx > maxIdx) currentIndex = 0;
      else if (idx < 0) currentIndex = maxIdx;
      else currentIndex = idx;
      updatePosition();
    }

    function startTimer() {
      stopTimer();
      timer = window.setInterval(function () {
        if (!isPaused) goTo(currentIndex + 1);
      }, 5000);
    }

    function stopTimer() {
      if (timer) {
        window.clearInterval(timer);
        timer = null;
      }
    }

    function restartTimer() {
      stopTimer();
      startTimer();
    }

    if (prevBtn) {
      prevBtn.addEventListener("click", function () {
        goTo(currentIndex - 1);
        restartTimer();
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        goTo(currentIndex + 1);
        restartTimer();
      });
    }

    carousel.addEventListener("mouseenter", function () { isPaused = true; });
    carousel.addEventListener("mouseleave", function () { isPaused = false; });
    carousel.addEventListener("focusin", function () { isPaused = true; });
    carousel.addEventListener("focusout", function () { isPaused = false; });

    track.addEventListener("touchstart", function (ev) {
      isPaused = true;
      touchStartX = ev.changedTouches[0].clientX;
    }, { passive: true });

    track.addEventListener("touchend", function (ev) {
      const dx = ev.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) > 40) {
        goTo(dx < 0 ? currentIndex + 1 : currentIndex - 1);
      }
      isPaused = false;
      restartTimer();
    }, { passive: true });

    window.addEventListener("resize", function () {
      buildDots();
      updatePosition();
    });

    buildDots();
    updatePosition();
    startTimer();
  }
})();
