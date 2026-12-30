(function () {
  const WHATSAPP_SAC = "5592984797469";
  const EMAIL_OFICIAL = "financeiro@digitechocupacional.com";

  // Menu mobile e tablet acessível
  const menuBtn = document.getElementById("menu-toggle");
  const drawer = document.getElementById("mobile-drawer");
  if (menuBtn && drawer) {
    const ICON_MENU =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>';
    const ICON_CLOSE =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>';

    function setDrawerState(open, restoreFocus) {
      drawer.classList.toggle("is-open", open);
      menuBtn.setAttribute("aria-expanded", String(open));
      menuBtn.setAttribute("aria-label", open ? "Fechar menu de navegação" : "Abrir menu de navegação");
      menuBtn.innerHTML = open ? ICON_CLOSE : ICON_MENU;
      if (!open && restoreFocus) menuBtn.focus();
    }

    menuBtn.addEventListener("click", function (ev) {
      ev.stopPropagation();
      const open = !drawer.classList.contains("is-open");
      setDrawerState(open, false);
    });

    // Fecha ao clicar em qualquer link do menu mobile/tablet
    drawer.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setDrawerState(false, false);
      });
    });

    // Fecha ao clicar fora do header/drawer
    document.addEventListener("click", function (ev) {
      if (
        drawer.classList.contains("is-open") &&
        !drawer.contains(ev.target) &&
        !menuBtn.contains(ev.target)
      ) {
        setDrawerState(false, false);
      }
    });

    // Fecha com tecla Escape
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && drawer.classList.contains("is-open")) {
        setDrawerState(false, true);
      }
    });

    // Fecha automaticamente ao expandir para desktop
    window.addEventListener("resize", function () {
      if (window.innerWidth > 1120 && drawer.classList.contains("is-open")) {
        setDrawerState(false, false);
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
        filterBtns.forEach(function (b) {
          b.classList.remove("is-active");
          b.setAttribute("aria-pressed", "false");
        });
        btn.classList.add("is-active");
        btn.setAttribute("aria-pressed", "true");
        if (window.innerWidth <= 768 && typeof btn.scrollIntoView === "function") {
          btn.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
        }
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

  // Formulário Inteligente de Orçamento / Visita Técnica (contato.html)
  // Cole abaixo a URL do Web App publicado no Google Apps Script (Site_Digitech_Orcamentos)
  const APPS_SCRIPT_URL = "";
  const WHATSAPP_ADMIN_FIN = "5592984082026";

  const form = document.getElementById("lead-form");
  if (form) {
    const formTabs = document.querySelectorAll(".form-tab");
    const tipoInput = document.getElementById("tipo-solicitacao");
    const submitBtn = document.getElementById("btn-submit-orcamento");
    const feedback = document.getElementById("form-feedback");

    function selectTab(key) {
      formTabs.forEach(function (t) {
        const active = t.getAttribute("data-tab") === key;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
        if (active && tipoInput) tipoInput.value = t.textContent.trim();
      });
      if (submitBtn) {
        submitBtn.textContent =
          key === "visita"
            ? "Enviar Agendamento de Visita Técnica"
            : "Enviar Solicitação de Orçamento";
      }
    }

    formTabs.forEach(function (t) {
      t.addEventListener("click", function () {
        selectTab(t.getAttribute("data-tab"));
      });
    });

    const params = new URLSearchParams(window.location.search);
    if (params.get("tipo") === "visita") selectTab("visita");
    if (params.get("pilar")) {
      const msgEl = document.getElementById("mensagem");
      if (msgEl && !msgEl.value) msgEl.value = "Interesse em: " + params.get("pilar");
    }

    function collectData() {
      const nome = document.getElementById("nome").value.trim();
      const telefone = document.getElementById("telefone").value.trim();
      const email = document.getElementById("email").value.trim();
      const empresa = (document.getElementById("empresa").value || "").trim();
      const cnpj = (document.getElementById("cnpj").value || "").trim();
      const vidas = (document.getElementById("vidas").value || "").trim();
      const unidades = (document.getElementById("unidades").value || "").trim();
      const mensagem = (document.getElementById("mensagem").value || "").trim();
      const tipo = tipoInput ? tipoInput.value : "Solicitar Orçamento";
      const lgpd = document.getElementById("lgpd-aceite").checked;

      if (!nome || !telefone || !email) {
        feedback.className = "form-feedback is-error";
        feedback.textContent = "Por favor, preencha os 3 campos obrigatórios: Nome, Telefone/WhatsApp e E-mail.";
        return null;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        feedback.className = "form-feedback is-error";
        feedback.textContent = "Informe um endereço de e-mail válido para receber a confirmação do seu pedido.";
        return null;
      }
      if (!lgpd) {
        feedback.className = "form-feedback is-error";
        feedback.textContent = "Confirme a autorização de contato conforme a LGPD para enviar sua solicitação.";
        return null;
      }

      const linhas = [
        "*Novo Pedido pelo Site — Digitech Ocupacional*",
        "Tipo: " + tipo,
        "Solicitante: " + nome,
        "Telefone/WhatsApp: " + telefone,
        "E-mail: " + email,
        empresa ? "Empresa: " + empresa : "Empresa: (não informada)",
        cnpj ? "CNPJ: " + cnpj : "",
        vidas ? "Qtd. aprox. de funcionários/vidas: " + vidas : "",
        unidades ? "Qtd. de estabelecimentos/unidades: " + unidades : "",
        mensagem ? "Demanda / Serviços: " + mensagem : "Demanda: Solicitante preferiu contato da equipe para orçamento dedicado."
      ].filter(Boolean);

      return {
        tipo: tipo,
        nome: nome,
        telefone: telefone,
        email: email,
        empresa: empresa || "Não informada",
        cnpj: cnpj || "Não informado",
        vidas: vidas || "Não informado",
        unidades: unidades || "Não informado",
        mensagem: mensagem || "Solicitante preferiu que a equipe entre em contato para montar um orçamento dedicado.",
        whatsappText: linhas.join("\n")
      };
    }

    form.addEventListener("submit", async function (ev) {
      ev.preventDefault();
      const data = collectData();
      if (!data) return;

      const activeTab = document.querySelector(".form-tab.is-active");
      const isVisita = activeTab && activeTab.getAttribute("data-tab") === "visita";

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Enviando solicitação...";
      }

      let emailDispatched = false;
      if (APPS_SCRIPT_URL && APPS_SCRIPT_URL.startsWith("https://script.google.com/")) {
        try {
          await fetch(APPS_SCRIPT_URL, {
            method: "POST",
            mode: "no-cors",
            headers: { "Content-Type": "text/plain;charset=utf-8" },
            body: JSON.stringify(data)
          });
          emailDispatched = true;
        } catch (_err) {
          emailDispatched = false;
        }
      }

      const waUrl = "https://wa.me/" + WHATSAPP_ADMIN_FIN + "?text=" + encodeURIComponent(data.whatsappText);
      window.open(waUrl, "_blank", "noopener,noreferrer");

      feedback.className = "form-feedback is-success";
      feedback.innerHTML =
        (emailDispatched
          ? "Solicitação enviada com sucesso! Enviamos uma confirmação para <strong>" +
            data.email +
            "</strong> e abrimos o WhatsApp da Administração/Financeiro <strong>(92) 98408-2026</strong>. "
          : "Abrimos o WhatsApp da Administração/Financeiro <strong>(92) 98408-2026</strong> com os seus dados preenchidos. ") +
        '<a href="' +
        waUrl +
        '" target="_blank" rel="noopener noreferrer" style="text-decoration:underline; font-weight:700;">Clique aqui caso o WhatsApp não tenha aberto automaticamente.</a>';

      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = isVisita
          ? "Enviar Agendamento de Visita Técnica"
          : "Enviar Solicitação de Orçamento";
      }
    });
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
    let touchStartY = 0;

    function getPerView() {
      if (window.innerWidth <= 640) return 1;
      if (window.innerWidth <= 1024) return 2;
      return 3;
    }

    function getTrackGap() {
      const style = window.getComputedStyle(track);
      const parsed = parseFloat(style.columnGap || style.gap || "20");
      return Number.isFinite(parsed) ? parsed : 20;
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
      const gap = getTrackGap();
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

    track.addEventListener(
      "touchstart",
      function (ev) {
        isPaused = true;
        touchStartX = ev.changedTouches[0].clientX;
        touchStartY = ev.changedTouches[0].clientY;
      },
      { passive: true }
    );

    track.addEventListener(
      "touchend",
      function (ev) {
        const dx = ev.changedTouches[0].clientX - touchStartX;
        const dy = ev.changedTouches[0].clientY - touchStartY;
        if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
          goTo(dx < 0 ? currentIndex + 1 : currentIndex - 1);
        }
        isPaused = false;
        restartTimer();
      },
      { passive: true }
    );

    function handleViewportChange() {
      buildDots();
      updatePosition();
    }

    window.addEventListener("resize", handleViewportChange);
    window.addEventListener("orientationchange", function () {
      window.setTimeout(handleViewportChange, 150);
    });

    buildDots();
    updatePosition();
    startTimer();
  }

  // Carrossel automático e interativo do Espaço Físico (Hero, Home e Clínica)
  const clinicCarousels = document.querySelectorAll("[data-clinic-carousel]");
  clinicCarousels.forEach(function (root) {
    const cid = root.getAttribute("data-clinic-carousel");
    const track = root.querySelector("[data-carousel-track]");
    const prevBtn = root.querySelector("[data-carousel-prev]");
    const nextBtn = root.querySelector("[data-carousel-next]");
    const counterEl = root.querySelector("[data-carousel-counter]");
    const dots = Array.from(root.querySelectorAll(".clinic-carousel-dot"));
    const thumbsWrap = cid
      ? document.querySelector('[data-clinic-thumbs-for="' + cid + '"]')
      : null;
    const thumbs = thumbsWrap
      ? Array.from(thumbsWrap.querySelectorAll(".clinic-thumb"))
      : [];
    const slides = track ? Array.from(track.children) : [];

    if (!track || slides.length < 2) return;

    const intervalMs = parseInt(root.getAttribute("data-interval"), 10) || 5000;
    let current = 0;
    let timer = null;
    let isPaused = false;
    let touchStartX = 0;
    let touchStartY = 0;

    function render() {
      track.style.transform = "translateX(-" + current * 100 + "%)";
      if (counterEl) {
        counterEl.textContent = (current + 1) + " / " + slides.length;
      }
      dots.forEach(function (d, i) {
        d.classList.toggle("is-active", i === current);
        d.setAttribute("aria-selected", i === current ? "true" : "false");
      });
      thumbs.forEach(function (t, i) {
        t.classList.toggle("is-active", i === current);
      });
    }

    function goTo(idx) {
      current = (idx + slides.length) % slides.length;
      render();
    }

    function stopTimer() {
      if (timer) {
        window.clearInterval(timer);
        timer = null;
      }
    }

    function startTimer() {
      stopTimer();
      timer = window.setInterval(function () {
        if (!isPaused) goTo(current + 1);
      }, intervalMs);
    }

    function restartTimer() {
      stopTimer();
      startTimer();
    }

    if (prevBtn) {
      prevBtn.addEventListener("click", function () {
        goTo(current - 1);
        restartTimer();
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        goTo(current + 1);
        restartTimer();
      });
    }

    dots.forEach(function (d) {
      d.addEventListener("click", function () {
        const target = parseInt(d.getAttribute("data-slide-to"), 10);
        if (!Number.isNaN(target)) {
          goTo(target);
          restartTimer();
        }
      });
    });

    thumbs.forEach(function (t) {
      t.addEventListener("click", function () {
        const target = parseInt(t.getAttribute("data-slide-to"), 10);
        if (!Number.isNaN(target)) {
          goTo(target);
          restartTimer();
        }
      });
    });

    root.addEventListener("mouseenter", function () { isPaused = true; });
    root.addEventListener("mouseleave", function () { isPaused = false; });
    root.addEventListener("focusin", function () { isPaused = true; });
    root.addEventListener("focusout", function () { isPaused = false; });

    track.addEventListener(
      "touchstart",
      function (ev) {
        isPaused = true;
        touchStartX = ev.changedTouches[0].clientX;
        touchStartY = ev.changedTouches[0].clientY;
      },
      { passive: true }
    );

    track.addEventListener(
      "touchend",
      function (ev) {
        const dx = ev.changedTouches[0].clientX - touchStartX;
        const dy = ev.changedTouches[0].clientY - touchStartY;
        if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
          goTo(dx < 0 ? current + 1 : current - 1);
        }
        isPaused = false;
        restartTimer();
      },
      { passive: true }
    );

    render();
    startTimer();
  });
})();
