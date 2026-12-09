/* ==========================================================================
   HOSHI — Roteador, Interações e Formulário Comercial
   ========================================================================== */
(function () {
  "use strict";

  const appView = document.getElementById("app-view");
  const nav = document.getElementById("main-nav");
  const menuToggle = document.querySelector(".menu-toggle");
  const modalBackdrop = document.getElementById("project-modal");
  const modalContent = document.getElementById("project-modal-content");
  const yearEl = document.getElementById("year");

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  const state = {
    route: "inicio",
    serviceId: "criacao-de-sites",
    catalogCatId: "dev",
    ldScreenId: "overview",
    projectFilter: "all",
    activeProjectSlug: null,
    activeDemoTab: 0
  };

  const ROUTE_META = {
    inicio: {
      title: "HOSHI — Engenharia Digital & Legal Tech",
      desc: "Sites, sistemas personalizados, automações e inteligência artificial para empresas e advocacia."
    },
    planos: {
      title: "Planos e Investimentos — HOSHI",
      desc: "Planos Start, Essential, Professional e Enterprise, além de planos de continuidade e manutenção."
    },
    ofertas: {
      title: "Ofertas Especiais Dezembro 2026 — HOSHI Legal Tech",
      desc: "Sites institucionais a partir de R$ 350,00, landing pages, infraestrutura anual e soluções digitais até 31/12/2026."
    },
    servicos: {
      title: "Serviços e Catálogo — HOSHI",
      desc: "Criação de sites, landing pages, sistemas, automações, IA, SEO e catálogo de serviços avulsos."
    },
    projetos: {
      title: "Projetos — HOSHI",
      desc: "Portfólio de projetos reais e demonstrações navegáveis desenvolvidas pela HOSHI."
    },
    processo: {
      title: "Processo — HOSHI",
      desc: "Do briefing à publicação e suporte: conheça as seis etapas de trabalho da HOSHI."
    },
    sobre: {
      title: "Sobre — HOSHI",
      desc: "Posicionamento, cultura e estrutura multidisciplinar do estúdio HOSHI."
    },
    orcamento: {
      title: "Orçamento — HOSHI",
      desc: "Solicite um orçamento com briefing inteligente e envio direto para o WhatsApp da HOSHI."
    },
    "legal-dashboard": {
      title: "HOSHI LEGAL OS — Gestão Jurídica",
      desc: "Controle de processos, prazos, clientes, financeiro e permissões em um único sistema jurídico."
    },
    "politica-de-privacidade": {
      title: "Política de Privacidade — HOSHI",
      desc: "Informações sobre tratamento de dados pessoais e direitos dos titulares conforme a LGPD."
    },
    "politica-de-cookies": {
      title: "Política de Cookies — HOSHI",
      desc: "Saiba quais cookies e armazenamentos locais são utilizados e como gerenciar suas preferências."
    },
    "termos-de-uso": {
      title: "Termos de Uso — HOSHI",
      desc: "Condições gerais de uso, propriedade intelectual e responsabilidades ao navegar no site da HOSHI."
    },
    "aviso-legal": {
      title: "Aviso Legal — HOSHI",
      desc: "Identificação institucional, natureza comercial e limitações de responsabilidade do site da HOSHI."
    }
  };

  const LEGAL_ROUTES = new Set([
    "politica-de-privacidade",
    "politica-de-cookies",
    "termos-de-uso",
    "aviso-legal"
  ]);

  /* ========================================================================
     Menu Mobile
     ======================================================================== */
  function closeMobileMenu() {
    if (!nav || !menuToggle) return;
    nav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Abrir menu");
    document.body.style.overflow = "";
  }

  if (menuToggle && nav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "Abrir menu" : "Fechar menu");
      nav.classList.toggle("is-open", !isOpen);
      document.body.style.overflow = !isOpen ? "hidden" : "";
    });

    nav.addEventListener("click", (e) => {
      if (e.target.closest("a")) {
        closeMobileMenu();
      }
    });
  }

  /* ========================================================================
     Roteador (History API + Hash Fallback)
     ======================================================================== */
  function parseRoute() {
    if (window.location.hash) {
      const raw = window.location.hash.replace(/^#\/?/, "");
      const [pathPart, queryPart] = raw.split("?");
      const route = ROUTE_META[pathPart] ? pathPart : "inicio";
      return { route, params: new URLSearchParams(queryPart || "") };
    }

    const pathname = window.location.pathname.replace(/^\/+|\/+$/g, "");
    const route = ROUTE_META[pathname] ? pathname : "inicio";
    return { route, params: new URLSearchParams(window.location.search || "") };
  }

  function navigateTo(targetPath) {
    const clean = targetPath.replace(/^\/+/, "");
    if (window.location.protocol === "file:") {
      window.location.hash = `#/${clean}`;
    } else {
      window.history.pushState({}, "", `/${clean}`);
      renderCurrentRoute(true);
    }
  }

  function updateNavActive(route) {
    document.querySelectorAll("[data-route]").forEach((el) => {
      const isMatch = el.getAttribute("data-route") === route;
      el.classList.toggle("is-active", isMatch);
      if (isMatch) {
        el.setAttribute("aria-current", "page");
      } else {
        el.removeAttribute("aria-current");
      }
    });
  }

  function updateDocumentMeta(route) {
    const meta = ROUTE_META[route] || ROUTE_META.inicio;
    document.title = meta.title;
    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) descTag.setAttribute("content", meta.desc);
  }

  function renderCurrentRoute(scrollToTop) {
    const { route, params } = parseRoute();
    state.route = route;

    if (route === "servicos" && params.get("s")) {
      state.serviceId = params.get("s");
    }

    const prefill = route === "orcamento"
      ? {
          servico: params.get("servico") || "",
          plano: params.get("plano") || "",
          item: params.get("item") || ""
        }
      : {};
    const C = window.HOSHI_COMPONENTS;

    let html = "";
    switch (route) {
      case "planos":
        html = C.renderPlans();
        break;
      case "ofertas":
        html = C.renderOffers();
        break;
      case "servicos":
        html = C.renderServices(state.serviceId, state.catalogCatId);
        break;
      case "projetos":
        html = C.renderProjects(state.projectFilter);
        break;
      case "processo":
        html = C.renderProcess();
        break;
      case "sobre":
        html = C.renderAbout();
        break;
      case "orcamento":
        html = C.renderBudget(prefill);
        break;
      case "legal-dashboard":
        html = C.renderLegalDashboard(state.ldScreenId);
        break;
      case "politica-de-privacidade":
      case "politica-de-cookies":
      case "termos-de-uso":
      case "aviso-legal":
        html = C.renderLegalDoc(route);
        break;
      case "inicio":
      default:
        html = C.renderHome();
        break;
    }

    appView.innerHTML = `<div class="view-enter">${html}</div>`;
    updateNavActive(route);
    updateDocumentMeta(route);
    closeMobileMenu();

    if (scrollToTop) {
      window.scrollTo({ top: 0, behavior: "instant" });
    }

    initViewInteractions();
  }

  /* ========================================================================
     Interações Pós-Renderização
     ======================================================================== */
  function initScrollReveal() {
    const items = appView.querySelectorAll(".reveal");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!("IntersectionObserver" in window) || reduced) {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );

    items.forEach((el) => observer.observe(el));
  }

  function initSpotlight() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const panels = appView.querySelectorAll("[data-spotlight]");
    panels.forEach((panel) => {
      let raf = null;
      panel.addEventListener("pointermove", (e) => {
        if (raf) return;
        raf = requestAnimationFrame(() => {
          const rect = panel.getBoundingClientRect();
          const x = ((e.clientX - rect.left) / rect.width) * 100;
          const y = ((e.clientY - rect.top) / rect.height) * 100;
          panel.style.setProperty("--mx", `${x.toFixed(1)}%`);
          panel.style.setProperty("--my", `${y.toFixed(1)}%`);
          raf = null;
        });
      });
    });
  }

  function initBudgetForm() {
    const form = document.getElementById("budget-form");
    const preview = document.getElementById("brief-preview");
    const feedback = document.getElementById("budget-feedback");
    const copyBtn = document.getElementById("copy-brief-btn");
    if (!form) return;

    function buildBriefText() {
      const data = new FormData(form);
      const projectType = String(data.get("projectType") || "").trim();
      const segment = String(data.get("segment") || "").trim();
      const goal = String(data.get("goal") || "").trim();
      const features = data.getAll("features").map(String);
      const deadline = String(data.get("deadline") || "").trim();
      const name = String(data.get("name") || "").trim();
      const contact = String(data.get("contact") || "").trim();
      const company = String(data.get("company") || "").trim();
      const notes = String(data.get("notes") || "").trim();

      return [
        "Olá, HOSHI! Gostaria de solicitar um orçamento:",
        "",
        projectType ? `• Tipo de projeto: ${projectType}` : null,
        segment ? `• Segmento: ${segment}` : null,
        goal ? `• Objetivo: ${goal}` : null,
        features.length ? `• Funcionalidades: ${features.join(", ")}` : null,
        deadline ? `• Prazo desejado: ${deadline}` : null,
        name ? `• Nome: ${name}` : null,
        company ? `• Empresa: ${company}` : null,
        contact ? `• Contato: ${contact}` : null,
        notes ? `• Observações: ${notes}` : null
      ]
        .filter((line) => line !== null)
        .join("\n");
    }

    function updatePreview() {
      if (!preview) return;
      const text = buildBriefText();
      preview.textContent = text;
    }

    form.addEventListener("input", updatePreview);
    form.addEventListener("change", updatePreview);
    updatePreview();

    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        const text = buildBriefText();
        try {
          await navigator.clipboard.writeText(text);
          if (feedback) {
            feedback.textContent = "Resumo copiado para a área de transferência.";
            feedback.classList.add("is-visible");
          }
        } catch {
          if (feedback) {
            feedback.textContent = "Não foi possível copiar automaticamente. Selecione o texto no resumo ao lado.";
            feedback.classList.add("is-visible");
          }
        }
      });
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!form.reportValidity()) return;

      const text = buildBriefText();
      const waNumber = window.HOSHI_DATA.brand.whatsappNumber;
      const waUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(text)}`;

      if (feedback) {
        feedback.textContent = "Briefing preparado! Abrindo o WhatsApp comercial da HOSHI…";
        feedback.classList.add("is-visible");
      }

      window.open(waUrl, "_blank", "noopener,noreferrer");
    });
  }

  let countdownTimer = null;

  function initOffersCountdown() {
    if (countdownTimer) {
      clearInterval(countdownTimer);
      countdownTimer = null;
    }

    const gridEl = document.getElementById("ofertas-countdown");
    const endedEl = document.getElementById("ofertas-ended");
    if (!gridEl) return;

    const endIso = gridEl.getAttribute("data-end-iso") || "2026-12-31T23:59:59-03:00";
    const targetMs = Date.parse(endIso);
    const daysEl = gridEl.querySelector('[data-cd="days"]');
    const hoursEl = gridEl.querySelector('[data-cd="hours"]');
    const minsEl = gridEl.querySelector('[data-cd="minutes"]');
    const secsEl = gridEl.querySelector('[data-cd="seconds"]');

    const pad = (n) => String(Math.max(0, n)).padStart(2, "0");

    function update() {
      const diff = targetMs - Date.now();
      if (!Number.isFinite(targetMs) || diff <= 0) {
        gridEl.hidden = true;
        if (endedEl) endedEl.hidden = false;
        if (countdownTimer) {
          clearInterval(countdownTimer);
          countdownTimer = null;
        }
        return;
      }

      const totalSeconds = Math.floor(diff / 1000);
      const days = Math.floor(totalSeconds / 86400);
      const hours = Math.floor((totalSeconds % 86400) / 3600);
      const mins = Math.floor((totalSeconds % 3600) / 60);
      const secs = totalSeconds % 60;

      if (daysEl) daysEl.textContent = pad(days);
      if (hoursEl) hoursEl.textContent = pad(hours);
      if (minsEl) minsEl.textContent = pad(mins);
      if (secsEl) secsEl.textContent = pad(secs);
    }

    update();
    if (targetMs - Date.now() > 0) {
      countdownTimer = setInterval(update, 1000);
    }
  }

  function initViewInteractions() {
    initScrollReveal();
    initSpotlight();
    initBudgetForm();
    initOffersCountdown();
  }

  /* ========================================================================
     Delegação de Eventos (Serviços, Filtros e Modal de Projetos)
     ======================================================================== */
  function openProjectModal(slug, tabIdx) {
    const project = window.HOSHI_DATA.projects.find((p) => p.slug === slug);
    if (!project || !modalBackdrop || !modalContent) return;

    state.activeProjectSlug = slug;
    state.activeDemoTab = tabIdx || 0;
    modalContent.innerHTML = window.HOSHI_COMPONENTS.renderProjectModalContent(project, state.activeDemoTab);
    modalBackdrop.hidden = false;
    modalBackdrop.classList.add("is-open");
    document.body.style.overflow = "hidden";
  }

  function closeProjectModal() {
    if (!modalBackdrop) return;
    modalBackdrop.classList.remove("is-open");
    modalBackdrop.hidden = true;
    state.activeProjectSlug = null;
    document.body.style.overflow = "";
  }

  /* ========================================================================
     Gestor de Consentimento de Cookies
     ======================================================================== */
  const COOKIE_KEY = "hoshi_cookie_consent";
  const cookieBanner = document.getElementById("cookie-banner");

  function getSavedCookiePrefs() {
    try {
      const raw = localStorage.getItem(COOKIE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return {
        essential: true,
        analytics: Boolean(parsed.analytics),
        marketing: Boolean(parsed.marketing),
        updatedAt: parsed.updatedAt || null
      };
    } catch {
      return null;
    }
  }

  function saveCookiePrefs(prefs) {
    const payload = {
      essential: true,
      analytics: Boolean(prefs.analytics),
      marketing: Boolean(prefs.marketing),
      updatedAt: new Date().toISOString()
    };
    try {
      localStorage.setItem(COOKIE_KEY, JSON.stringify(payload));
    } catch {
      // Ignora se armazenamento local estiver bloqueado
    }
    if (cookieBanner) {
      cookieBanner.classList.remove("is-visible");
    }
    return payload;
  }

  function openCookiePrefsModal() {
    if (!modalBackdrop || !modalContent) return;
    const current = getSavedCookiePrefs() || { essential: true, analytics: false, marketing: false };
    state.activeProjectSlug = null;
    modalContent.innerHTML = window.HOSHI_COMPONENTS.renderCookiePreferencesModal(current);
    modalBackdrop.hidden = false;
    modalBackdrop.classList.add("is-open");
    document.body.style.overflow = "hidden";
  }

  function initCookieBanner() {
    if (!cookieBanner) return;
    const existing = getSavedCookiePrefs();
    if (!existing) {
      cookieBanner.classList.add("is-visible");
    }
  }

  document.addEventListener("click", (e) => {
    const spaLink = e.target.closest("[data-spa-link]");
    if (spaLink) {
      e.preventDefault();
      navigateTo(spaLink.getAttribute("href") || "/inicio");
      return;
    }

    const scrollTargetBtn = e.target.closest("[data-scroll-to]");
    if (scrollTargetBtn) {
      const targetId = scrollTargetBtn.getAttribute("data-scroll-to");
      const targetEl = targetId ? document.getElementById(targetId) : null;
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      return;
    }

    if (e.target.closest("[data-open-cookie-prefs]")) {
      openCookiePrefsModal();
      return;
    }

    if (e.target.closest("[data-cookie-accept-all]")) {
      saveCookiePrefs({ analytics: true, marketing: true });
      if (modalBackdrop && modalBackdrop.classList.contains("is-open")) closeProjectModal();
      return;
    }

    if (e.target.closest("[data-cookie-reject]")) {
      saveCookiePrefs({ analytics: false, marketing: false });
      if (modalBackdrop && modalBackdrop.classList.contains("is-open")) closeProjectModal();
      return;
    }

    if (e.target.closest("[data-cookie-save]")) {
      const analyticsEl = document.getElementById("pref-analytics");
      const marketingEl = document.getElementById("pref-marketing");
      saveCookiePrefs({
        analytics: analyticsEl ? analyticsEl.checked : false,
        marketing: marketingEl ? marketingEl.checked : false
      });
      closeProjectModal();
      return;
    }

    const serviceBtn = e.target.closest("[data-select-service]");
    if (serviceBtn) {
      state.serviceId = serviceBtn.getAttribute("data-select-service");
      renderCurrentRoute(false);
      return;
    }

    const catalogBtn = e.target.closest("[data-select-catalog]");
    if (catalogBtn) {
      state.catalogCatId = catalogBtn.getAttribute("data-select-catalog");
      renderCurrentRoute(false);
      return;
    }

    const ldScreenBtn = e.target.closest("[data-select-ld-screen]");
    if (ldScreenBtn) {
      state.ldScreenId = ldScreenBtn.getAttribute("data-select-ld-screen");
      renderCurrentRoute(false);
      return;
    }

    const filterBtn = e.target.closest("[data-filter-projects]");
    if (filterBtn) {
      state.projectFilter = filterBtn.getAttribute("data-filter-projects");
      renderCurrentRoute(false);
      return;
    }

    const openProjectBtn = e.target.closest("[data-open-project]");
    if (openProjectBtn) {
      const slug = openProjectBtn.getAttribute("data-open-project");
      openProjectModal(slug, 0);
      return;
    }

    const demoTabBtn = e.target.closest("[data-demo-tab]");
    if (demoTabBtn && state.activeProjectSlug) {
      const idx = Number(demoTabBtn.getAttribute("data-demo-tab")) || 0;
      openProjectModal(state.activeProjectSlug, idx);
      return;
    }

    if (e.target.closest("[data-close-modal]") || e.target === modalBackdrop) {
      closeProjectModal();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (modalBackdrop && modalBackdrop.classList.contains("is-open")) {
        closeProjectModal();
      } else if (nav && nav.classList.contains("is-open")) {
        closeMobileMenu();
      }
    }
  });

  if (appView) {
    window.addEventListener("hashchange", () => {
      renderCurrentRoute(true);
    });

    window.addEventListener("popstate", () => {
      renderCurrentRoute(true);
    });

    renderCurrentRoute(false);
  }

  initCookieBanner();
})();
