/* ==========================================================================
   HOSHI & HOSHI Legal Tech — Componentes & Renderizadores de Páginas
   ========================================================================== */
(function (global) {
  "use strict";

  const ICONS = {
    arrowUpRight: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7"/><path d="M7 7h10v10"/></svg>`,
    arrowRight: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5l7 7-7 7"/></svg>`,
    check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg>`,
    globe: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`,
    zap: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
    layers: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`,
    cpu: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/></svg>`,
    workflow: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="6" height="6" rx="1"/><rect x="15" y="15" width="6" height="6" rx="1"/><path d="M9 6h4a2 2 0 0 1 2 2v7"/></svg>`,
    sparkles: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z"/></svg>`,
    search: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>`,
    shield: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
    compass: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>`,
    whatsapp: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>`,
    instagram: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>`,
    close: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6L6 18"/><path d="M6 6l12 12"/></svg>`
  };

  function icon(name) {
    return ICONS[name] || ICONS.arrowUpRight;
  }

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function renderProjectCard(project) {
    const isReal = project.type === "real";
    const badgeClass = isReal ? "badge-real" : "badge-concept";

    const thumbHtml = project.coverImage
      ? `<img src="${esc(project.coverImage)}" alt="Captura de tela do projeto ${esc(project.client)}" loading="lazy">`
      : `
        <div class="concept-preview-thumb" aria-hidden="true">
          <div class="concept-bar">
            <span>HOSHI · CONCEITO INTERATIVO</span>
            <span>${esc(project.category.toUpperCase())}</span>
          </div>
          <div class="concept-ui-grid">
            <div class="concept-metric-box">
              <span>${esc(project.interactiveDemo.tabs[0].metrics[0].label)}</span>
              <strong>${esc(project.interactiveDemo.tabs[0].metrics[0].value)}</strong>
            </div>
            <div class="concept-metric-box">
              <span>${esc(project.interactiveDemo.tabs[0].metrics[1].label)}</span>
              <strong>${esc(project.interactiveDemo.tabs[0].metrics[1].value)}</strong>
            </div>
          </div>
        </div>
      `;

    return `
      <article class="project-card reveal">
        <div class="project-thumb">${thumbHtml}</div>
        <div class="project-body">
          <div class="project-meta-row">
            <span class="project-cat">${esc(project.kicker)}</span>
            <span class="badge ${badgeClass}">${esc(project.badge)}</span>
          </div>
          <h3>${esc(project.client)}</h3>
          <p>${esc(project.summary)}</p>
          <div class="project-actions">
            <button type="button" class="btn btn-secondary btn-sm" data-open-project="${esc(project.slug)}">
              ${project.interactiveDemo ? "Abrir demo navegável" : "Ver detalhes"} ${icon("arrowRight")}
            </button>
            ${
              project.url
                ? `<a class="btn btn-graphite btn-sm" href="${esc(project.url)}" target="_blank" rel="noopener noreferrer">Visitar site ${icon("arrowUpRight")}</a>`
                : project.productRoute
                ? `<a class="btn btn-primary btn-sm" href="${esc(project.productRoute)}">Conhecer sistema ${icon("arrowUpRight")}</a>`
                : `<span class="badge badge-neutral">Protótipo interno</span>`
            }
          </div>
        </div>
      </article>
    `;
  }

  function renderCtaBanner(title, subtitle, buttonLabel) {
    return `
      <section class="section">
        <div class="container">
          <div class="cta-banner reveal">
            <div>
              <h2>${esc(title)}</h2>
              <p>${esc(subtitle)}</p>
            </div>
            <a class="btn btn-primary" href="#/orcamento">
              ${esc(buttonLabel)} ${icon("arrowUpRight")}
            </a>
          </div>
        </div>
      </section>
    `;
  }

  function renderPlanCard(plan) {
    return `
      <article class="plan-card ${plan.featured ? "is-featured" : ""} reveal">
        <div>
          <span class="plan-tier">${esc(plan.tier)}</span>
          <h3 style="font-family:var(--font-display);font-size:18px;margin:6px 0 12px;">${esc(plan.subtitle)}</h3>
          <div class="plan-price-block">
            <div class="plan-price">${esc(plan.price)}</div>
            <span class="plan-subprice">${esc(plan.subprice)}</span>
          </div>
        </div>
        <p class="plan-desc">${esc(plan.description)}</p>
        <ul class="plan-features">
          ${plan.features.map(f => `<li>${icon("check")}<span>${esc(f)}</span></li>`).join("")}
        </ul>
        <div class="plan-footer">
          <a class="btn ${plan.featured ? "btn-primary" : "btn-secondary"}" href="#/orcamento?plano=${encodeURIComponent(plan.tier + " — " + plan.price)}">
            ${esc(plan.cta)} ${icon("arrowUpRight")}
          </a>
        </div>
      </article>
    `;
  }

  /* ========================================================================
     1. INÍCIO
     ======================================================================== */
  function renderHome() {
    const data = global.HOSHI_DATA;
    const featuredProjects = data.projects.slice(0, 2);

    return `
      <section class="hero">
        <div class="container hero-grid">
          <div class="hero-copy">
            <span class="eyebrow"><span class="eyebrow-dot"></span> Estúdio de Desenvolvimento Digital</span>
            <h1 class="display-title">Ecossistemas digitais de <span class="text-purple">autoridade e eficiência</span>.</h1>
            <p class="lead">Projetamos sites institucionais, landing pages, sistemas sob medida, automações e inteligência artificial para empresas e profissionais que exigem clareza e acabamento superior.</p>
            <div class="hero-actions">
              <a class="btn btn-primary" href="#/planos">Conhecer soluções e planos ${icon("arrowUpRight")}</a>
              <a class="btn btn-secondary" href="#/orcamento">Solicitar proposta ${icon("arrowRight")}</a>
            </div>
            <div class="hero-meta-strip">
              <span class="hero-meta-item">${icon("shield")} Segurança, LGPD e performance</span>
              <span class="hero-meta-item">${icon("compass")} ${esc(data.brand.location)}</span>
              <span class="hero-meta-item">${icon("zap")} Design + Engenharia + IA</span>
            </div>
          </div>

          <div class="hero-panel" data-spotlight>
            <div class="hero-panel-top">
              <div class="window-dots" aria-hidden="true"><span></span><span></span><span></span></div>
              <span class="panel-tag">HOSHI · DIGITAL ARCHITECTURE</span>
            </div>
            <div class="hero-panel-core">
              <a class="architecture-card" href="#/planos">
                <div class="arch-left">
                  <div class="arch-icon">${icon("globe")}</div>
                  <div>
                    <strong>Planos de Desenvolvimento</strong>
                    <span>Do Start ao Enterprise customizado para sua operação</span>
                  </div>
                </div>
                <span class="arch-index">01</span>
              </a>
              <a class="architecture-card" href="#/legal-dashboard">
                <div class="arch-left">
                  <div class="arch-icon">${icon("cpu")}</div>
                  <div>
                    <strong>HOSHI LEGAL OS</strong>
                    <span>Nosso dashboard pessoal para gestão jurídica</span>
                  </div>
                </div>
                <span class="arch-index">02</span>
              </a>
              <a class="architecture-card" href="#/projetos">
                <div class="arch-left">
                  <div class="arch-icon">${icon("layers")}</div>
                  <div>
                    <strong>Portfólio & Conceitos</strong>
                    <span>Projetos publicados e demonstrações navegáveis</span>
                  </div>
                </div>
                <span class="arch-index">03</span>
              </a>
            </div>
            <div class="hero-panel-footer">
              <span class="status-pill"><span class="status-dot"></span> Agenda aberta para novos projetos</span>
              <span>WEB · LEGAL TECH · AI</span>
            </div>
          </div>
        </div>
      </section>

      <section class="promo-strip" aria-label="Campanha de ofertas especiais">
        <div class="container promo-strip-inner">
          <div class="promo-strip-copy">
            <span class="promo-strip-tag">OFERTAS ESPECIAIS HOSHI</span>
            <p>Sites profissionais a partir de R$ 350,00. Campanha válida até 31/12/2026.</p>
          </div>
          <a class="btn btn-primary btn-sm" href="#/ofertas">VER OFERTAS ${icon("arrowRight")}</a>
        </div>
      </section>

      <section class="section section-white">
        <div class="container">
          <div class="section-header reveal">
            <div class="section-header-copy">
              <span class="section-label">Posicionamento</span>
              <h2 class="section-title">A ponte entre a tradição do negócio e a tecnologia moderna.</h2>
              <p>Combinamos engenharia de software, direção de arte e estratégia comercial para gerar autoridade real e eficiência operacional.</p>
            </div>
          </div>
          <div class="value-grid">
            <article class="value-item reveal">
              <div class="value-icon">${icon("layers")}</div>
              <h3>Autoridade sem genéricos</h3>
              <p>Interfaces sóbrias e exclusivas, desenhadas para transmitir confiança imediata ao cliente.</p>
            </article>
            <article class="value-item reveal">
              <div class="value-icon">${icon("shield")}</div>
              <h3>Segurança e LGPD</h3>
              <p>Soluções preparadas para empresas e profissionais que lidam com dados sensíveis e exigem confiabilidade.</p>
            </article>
            <article class="value-item reveal">
              <div class="value-icon">${icon("workflow")}</div>
              <h3>Automação e ROI</h3>
              <p>Menos tarefas repetitivas, atendimento mais rápido no WhatsApp e integração direta com CRM.</p>
            </article>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="section-header reveal">
            <div class="section-header-copy">
              <span class="section-label">Planos de desenvolvimento</span>
              <h2 class="section-title">Estruturas desenhadas para cada estágio de maturidade.</h2>
            </div>
            <a class="btn btn-secondary" href="#/planos">Comparar planos e recorrência ${icon("arrowRight")}</a>
          </div>
          <div class="plans-grid">
            ${data.plans.map(renderPlanCard).join("")}
          </div>
        </div>
      </section>

      <section class="section section-graphite">
        <div class="container">
          <div class="section-header reveal">
            <div class="section-header-copy">
              <span class="section-label section-label-light">Projetos selecionados</span>
              <h2 class="section-title" style="color:#fff;">Entregas reais em produção.</h2>
              <p>Projetos desenvolvidos com foco na identidade e nos objetivos específicos de cada cliente.</p>
            </div>
            <a class="btn btn-ghost-dark" href="#/projetos">Ver portfólio completo ${icon("arrowRight")}</a>
          </div>
          <div class="projects-grid">
            ${featuredProjects.map(renderProjectCard).join("")}
          </div>
        </div>
      </section>

      ${renderCtaBanner(
        "Pronto para estruturar seu próximo ecossistema digital?",
        "Escolha um plano, contrate um serviço avulso ou monte um escopo sob medida em menos de dois minutos.",
        "Iniciar orçamento"
      )}
    `;
  }

  /* ========================================================================
     2. PLANOS (Desenvolvimento + Matriz Comparativa + Recorrência)
     ======================================================================== */
  function renderPlans() {
    const { plans, planMatrix, carePlans } = global.HOSHI_DATA;

    return `
      <section class="section">
        <div class="container">
          <div class="section-header">
            <div class="section-header-copy">
              <span class="eyebrow"><span class="eyebrow-dot"></span> Matriz de Investimento</span>
              <h1 class="display-title">Planos claros para crescer com segurança.</h1>
              <p class="lead">Do primeiro site institucional com suporte mensal à transformação digital completa com CRM integrado, IA de triagem e portal seguro de documentos.</p>
            </div>
          </div>

          <div class="plans-grid">
            ${plans.map(renderPlanCard).join("")}
          </div>
        </div>
      </section>

      <section class="section section-white">
        <div class="container">
          <div class="section-header reveal">
            <div class="section-header-copy">
              <span class="section-label">Comparativo técnico</span>
              <h2 class="section-title">Essential × Professional × Enterprise</h2>
              <p>Visualize rapidamente o escopo de cada nível de arquitetura digital.</p>
            </div>
          </div>

          <div class="matrix-wrap reveal">
            <table class="matrix-table">
              <thead>
                <tr>
                  <th>Serviços e Recursos</th>
                  <th>Essential</th>
                  <th>Professional</th>
                  <th>Enterprise</th>
                </tr>
              </thead>
              <tbody>
                ${planMatrix.map(row => `
                  <tr>
                    <td>${esc(row.label)}</td>
                    <td>${esc(row.essential)}</td>
                    <td><strong>${esc(row.professional)}</strong></td>
                    <td>${esc(row.enterprise)}</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="section-header reveal">
            <div class="section-header-copy">
              <span class="section-label">Gestão de continuidade</span>
              <h2 class="section-title">Planos de Recorrência & Manutenção</h2>
              <p>A manutenção preventiva é o seguro da sua autoridade digital: estabilidade, backups, SSL, SEO contínuo e evolução.</p>
            </div>
          </div>

          <div class="care-grid">
            ${carePlans.map(c => `
              <article class="care-card reveal">
                <span class="plan-tier">${esc(c.tier)}</span>
                <div class="care-price">${esc(c.price)}</div>
                <p>${esc(c.desc)}</p>
                <div style="margin-top:auto;padding-top:10px;">
                  <a class="btn btn-secondary btn-sm" style="width:100%;" href="#/orcamento?plano=${encodeURIComponent("Recorrência " + c.tier + " (" + c.price + ")")}">
                    Contratar ${esc(c.tier)} ${icon("arrowRight")}
                  </a>
                </div>
              </article>
            `).join("")}
          </div>
        </div>
      </section>

      ${renderCtaBanner(
        "Em dúvida sobre qual plano faz mais sentido?",
        "Conte o momento atual do seu escritório ou empresa e recomendamos a arquitetura ideal sem desperdício de investimento.",
        "Conversar sobre planos"
      )}
    `;
  }

  /* ========================================================================
     3. SERVIÇOS (Frentes + Add-ons + Catálogo Avulso Organizado)
     ======================================================================== */
  function renderServices(activeId, activeCatalogCat) {
    const { services, addons, catalogCategories } = global.HOSHI_DATA;
    const current = services.find(s => s.id === activeId) || services[0];
    const currentCat = catalogCategories.find(c => c.id === activeCatalogCat) || catalogCategories[0];

    return `
      <section class="section">
        <div class="container">
          <div class="section-header">
            <div class="section-header-copy">
              <span class="eyebrow"><span class="eyebrow-dot"></span> Capacidades HOSHI</span>
              <h1 class="display-title">Serviços estruturados por especialidade.</h1>
              <p class="lead">Explore nossas sete frentes principais ou navegue pelo catálogo de módulos especializados e serviços avulsos sob consulta.</p>
            </div>
          </div>

          <div class="services-explorer">
            <div class="service-tabs-list" role="tablist" aria-label="Lista de serviços HOSHI">
              ${services.map(s => `
                <button
                  type="button"
                  role="tab"
                  aria-selected="${s.id === current.id ? "true" : "false"}"
                  class="service-tab-btn ${s.id === current.id ? "is-active" : ""}"
                  data-select-service="${esc(s.id)}">
                  <span class="service-tab-left">
                    <span class="service-tab-idx">${esc(s.index)}</span>
                    <span class="service-tab-title">${esc(s.title)}</span>
                  </span>
                  ${icon("arrowRight")}
                </button>
              `).join("")}
            </div>

            <div class="service-detail-panel" role="tabpanel">
              <div class="service-detail-head">
                <div>
                  <span class="section-label">${esc(current.index)} / SERVIÇO ESPECIALIZADO</span>
                  <h2>${esc(current.title)}</h2>
                  <p>${esc(current.description)}</p>
                </div>
                <div class="bento-icon" style="flex-shrink:0;">${icon(current.icon)}</div>
              </div>

              <div class="benefits-grid">
                ${current.benefits.map(b => `
                  <div class="benefit-item">
                    ${icon("check")}
                    <div>
                      <strong>${esc(b.title)}</strong>
                      <span>${esc(b.desc)}</span>
                    </div>
                  </div>
                `).join("")}
              </div>

              <div class="service-detail-footer">
                <div>
                  <span class="section-label" style="margin-bottom:8px;">Entregáveis típicos</span>
                  <div class="service-deliverables">
                    ${current.deliverables.map(d => `<span class="badge badge-neutral">${esc(d)}</span>`).join("")}
                  </div>
                </div>
                <a class="btn btn-primary" href="#/orcamento?servico=${encodeURIComponent(current.title)}">
                  ${esc(current.ctaLabel)} ${icon("arrowUpRight")}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="section section-white">
        <div class="container">
          <div class="section-header reveal">
            <div class="section-header-copy">
              <span class="section-label">Módulos complementares</span>
              <h2 class="section-title">Add-ons especializados para expandir qualquer projeto.</h2>
            </div>
          </div>
          <div class="addons-grid">
            ${addons.map(a => `
              <article class="addon-card reveal">
                <div class="value-icon" style="margin-bottom:0;flex-shrink:0;">${icon(a.icon)}</div>
                <div>
                  <h3>${esc(a.title)}</h3>
                  <p>${esc(a.desc)}</p>
                </div>
              </article>
            `).join("")}
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="section-header">
            <div class="section-header-copy">
              <span class="section-label">Contratações independentes</span>
              <h2 class="section-title">Catálogo de Serviços Avulsos</h2>
              <p>Contrate apenas as ferramentas necessárias para o momento atual do seu escritório ou empresa, sem obrigatoriedade de plano completo.</p>
            </div>
          </div>

          <div class="filter-bar" role="tablist" aria-label="Categorias de serviços avulsos">
            ${catalogCategories.map(cat => `
              <button
                type="button"
                role="tab"
                aria-selected="${cat.id === currentCat.id ? "true" : "false"}"
                class="filter-btn ${cat.id === currentCat.id ? "is-active" : ""}"
                data-select-catalog="${esc(cat.id)}">
                ${esc(cat.label)}
              </button>
            `).join("")}
          </div>

          <div class="catalog-list">
            ${currentCat.items.map(item => `
              <div class="catalog-item">
                <span class="catalog-item-title">${esc(item.name)}</span>
                <div class="catalog-item-right">
                  <span class="catalog-price">${esc(item.tag || "Sob consulta")}</span>
                  <a class="btn btn-secondary btn-sm" href="#/orcamento?item=${encodeURIComponent(item.name)}">
                    Solicitar ${icon("arrowRight")}
                  </a>
                </div>
              </div>
            `).join("")}
          </div>
        </div>
      </section>
    `;
  }

  /* ========================================================================
     4. PROJETOS
     ======================================================================== */
  function renderProjects(activeFilter) {
    const projects = global.HOSHI_DATA.projects;
    const filter = activeFilter || "all";
    const filters = [
      { id: "all", label: "Todos" },
      { id: "real", label: "Projetos Reais" },
      { id: "concept", label: "Demonstrações Conceituais" },
      { id: "institucional", label: "Institucional" },
      { id: "sistemas", label: "Sistemas & UI" }
    ];

    const filtered = filter === "all"
      ? projects
      : projects.filter(p => p.filterTags.includes(filter));

    return `
      <section class="section">
        <div class="container">
          <div class="section-header">
            <div class="section-header-copy">
              <span class="eyebrow"><span class="eyebrow-dot"></span> Portfólio & Conceitos</span>
              <h1 class="display-title">Trabalho real e demonstrações navegáveis.</h1>
              <p class="lead">Diferenciamos com transparência os projetos reais publicados para clientes das demonstrações conceituais interativas criadas pelo estúdio.</p>
            </div>
          </div>

          <div class="filter-bar" role="group" aria-label="Filtrar projetos por categoria">
            ${filters.map(f => `
              <button type="button" class="filter-btn ${filter === f.id ? "is-active" : ""}" data-filter-projects="${esc(f.id)}">
                ${esc(f.label)}
              </button>
            `).join("")}
          </div>

          <div class="projects-grid">
            ${filtered.map(renderProjectCard).join("")}
          </div>
        </div>
      </section>

      ${renderCtaBanner(
        "Quer um projeto com esse nível de acabamento?",
        "Compartilhe o contexto da sua empresa ou escritório e desenhamos uma proposta sob medida.",
        "Solicitar proposta"
      )}
    `;
  }

  /* ========================================================================
     5. PROCESSO
     ======================================================================== */
  function renderProcess() {
    const { processSteps, faq } = global.HOSHI_DATA;
    return `
      <section class="section">
        <div class="container">
          <div class="section-header">
            <div class="section-header-copy">
              <span class="eyebrow"><span class="eyebrow-dot"></span> Metodologia</span>
              <h1 class="display-title">Da primeira conversa à publicação sem ruído.</h1>
              <p class="lead">Um fluxo organizado em seis etapas para garantir previsibilidade de prazo, clareza de escopo e qualidade técnica na entrega.</p>
            </div>
          </div>

          <div class="process-timeline">
            ${processSteps.map(step => `
              <article class="process-step reveal">
                <span class="process-step-num">${esc(step.num)}</span>
                <h3>${esc(step.title)}</h3>
                <p>${esc(step.desc)}</p>
                <div class="process-deliverable">Entrega: ${esc(step.deliverable)}</div>
              </article>
            `).join("")}
          </div>
        </div>
      </section>

      <section class="section section-white">
        <div class="container">
          <div class="section-header reveal">
            <div class="section-header-copy">
              <span class="section-label">Dúvidas frequentes</span>
              <h2 class="section-title">Perguntas comuns antes de contratar.</h2>
            </div>
          </div>
          <div class="faq-list">
            ${faq.map(item => `
              <details class="faq-item reveal">
                <summary>${esc(item.q)} <span class="faq-plus" aria-hidden="true">+</span></summary>
                <p>${esc(item.a)}</p>
              </details>
            `).join("")}
          </div>
        </div>
      </section>

      ${renderCtaBanner(
        "Vamos iniciar a etapa 01 do seu projeto?",
        "Preencha o briefing inicial para entendermos seu momento e prepararmos o planejamento.",
        "Preencher briefing"
      )}
    `;
  }

  /* ========================================================================
     6. SOBRE
     ======================================================================== */
  function renderAbout() {
    const { about, brand } = global.HOSHI_DATA;
    return `
      <section class="section">
        <div class="container">
          <div class="about-split">
            <div>
              <span class="eyebrow"><span class="eyebrow-dot"></span> Sobre a HOSHI</span>
              <h1 class="display-title">${esc(about.headline)}</h1>
            </div>
            <div>
              ${about.story.map(p => `<p class="lead" style="margin-bottom:18px;">${esc(p)}</p>`).join("")}
              <div class="hero-meta-strip" style="margin-top:28px;">
                <span class="hero-meta-item">${icon("compass")} ${esc(brand.location)}</span>
                <a class="hero-meta-item" href="https://wa.me/${esc(brand.whatsappNumber)}" target="_blank" rel="noopener noreferrer">${icon("whatsapp")} ${esc(brand.whatsappDisplay)}</a>
                <a class="hero-meta-item" href="${esc(brand.instagramUrl)}" target="_blank" rel="noopener noreferrer">${icon("instagram")} ${esc(brand.instagramHandle)}</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="section section-white">
        <div class="container">
          <div class="section-header reveal">
            <div class="section-header-copy">
              <span class="section-label">Posicionamento & Cultura</span>
              <h2 class="section-title">Como pensamos e construímos.</h2>
            </div>
          </div>
          <div class="pillars-grid">
            ${about.pillars.map(pillar => `
              <article class="pillar-card reveal">
                <h3>${esc(pillar.title)}</h3>
                <p>${esc(pillar.desc)}</p>
              </article>
            `).join("")}
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="section-header" style="margin-bottom:32px;">
            <div class="section-header-copy">
              <span class="section-label">Estrutura & Equipe</span>
              <h2 class="section-title">${esc(about.structureTitle)}</h2>
              <p style="margin-bottom:12px;">${esc(about.structureLead)}</p>
              <p>${esc(about.structureSub)}</p>
            </div>
          </div>

          <div style="margin-bottom:24px;">
            <span class="section-label" style="margin-bottom:14px;">Nossa estrutura</span>
            <div class="benefits-grid">
              ${about.structureList.map(item => `
                <div class="benefit-item">
                  ${icon("check")}
                  <div>
                    <strong style="margin-bottom:0;">${esc(item)}</strong>
                  </div>
                </div>
              `).join("")}
            </div>
          </div>

          <p style="font-size:13.5px;font-style:italic;color:var(--muted);margin-bottom:0;">
            ${esc(about.structureNote)}
          </p>
        </div>
      </section>

      ${renderCtaBanner(
        "Quer conversar diretamente com a HOSHI?",
        "Conte sobre seu projeto ou dúvida comercial. Respondemos com objetividade.",
        "Ir para orçamento"
      )}
    `;
  }

  /* ========================================================================
     7. ORÇAMENTO (Formulário Comercial Inteligente)
     ======================================================================== */
  function renderBudget(prefill) {
    const projectTypes = [
      "Plano Start",
      "Plano Essential",
      "Plano Professional",
      "Plano Enterprise",
      "HOSHI Legal Dashboard",
      "Criação de sites",
      "Landing pages",
      "Sites institucionais",
      "Sistemas personalizados",
      "Automações",
      "Inteligência artificial",
      "SEO e otimização",
      "Serviço Avulso / Personalizado"
    ];
    const features = [
      "Design sob medida",
      "Adequação LGPD / OAB",
      "Integração WhatsApp + CRM",
      "Portal de Documentos",
      "Automação com IA",
      "SEO técnico / Google Business",
      "Blog Jurídico",
      "Plano de Recorrência (Care)"
    ];

    const prefillSelect = prefill.servico || (prefill.plano ? `Plano ${prefill.plano.split(" ")[0]}` : "");
    const selectedType = projectTypes.find(t =>
      prefillSelect && t.toLowerCase().includes(prefillSelect.toLowerCase())
    ) || (prefill.item ? "Serviço Avulso / Personalizado" : "");

    const initialNotes = [
      prefill.plano ? `Interesse no plano: ${prefill.plano}` : "",
      prefill.item ? `Serviço avulso selecionado: ${prefill.item}` : ""
    ].filter(Boolean).join("\n");

    return `
      <section class="section">
        <div class="container">
          <div class="section-header">
            <div class="section-header-copy">
              <span class="eyebrow"><span class="eyebrow-dot"></span> Orçamento Comercial</span>
              <h1 class="display-title">Conte sobre o seu projeto.</h1>
              <p class="lead">Preencha os campos abaixo. Geramos um briefing estruturado em tempo real para enviar diretamente ao WhatsApp oficial da HOSHI ou copiar.</p>
            </div>
          </div>

          <div class="budget-layout">
            <form class="budget-form" id="budget-form" novalidate>
              <div class="form-row-2">
                <div class="field">
                  <label for="bf-type">Plano ou tipo de projeto *</label>
                  <select id="bf-type" name="projectType" required>
                    <option value="">Selecione uma opção</option>
                    ${projectTypes.map(t => `<option value="${esc(t)}" ${selectedType === t ? "selected" : ""}>${esc(t)}</option>`).join("")}
                  </select>
                </div>
                <div class="field">
                  <label for="bf-segment">Segmento do cliente *</label>
                  <input id="bf-segment" name="segment" required placeholder="Ex: Advocacia, Saúde, Tecnologia, Varejo">
                </div>
              </div>

              <div class="field">
                <label for="bf-goal">Objetivo principal do projeto *</label>
                <input id="bf-goal" name="goal" required placeholder="Ex: Transmitir autoridade, captar leads, automatizar triagem">
              </div>

              <div>
                <span class="form-section-title">Recursos e módulos desejados</span>
                <div class="chip-group">
                  ${features.map(feat => `
                    <label class="chip-option">
                      <input type="checkbox" name="features" value="${esc(feat)}">
                      <span>${esc(feat)}</span>
                    </label>
                  `).join("")}
                </div>
              </div>

              <div class="form-row-2">
                <div class="field">
                  <label for="bf-deadline">Prazo desejado</label>
                  <select id="bf-deadline" name="deadline">
                    <option value="A definir / flexível">A definir / flexível</option>
                    <option value="Urgente (até 2 semanas)">Urgente (até 2 semanas)</option>
                    <option value="Curto prazo (2 a 4 semanas)">Curto prazo (2 a 4 semanas)</option>
                    <option value="Médio prazo (1 a 2 meses)">Médio prazo (1 a 2 meses)</option>
                  </select>
                </div>
                <div class="field">
                  <label for="bf-name">Seu nome *</label>
                  <input id="bf-name" name="name" autocomplete="name" required placeholder="Nome completo">
                </div>
              </div>

              <div class="form-row-2">
                <div class="field">
                  <label for="bf-contact">WhatsApp ou E-mail para retorno *</label>
                  <input id="bf-contact" name="contact" required placeholder="(21) 99999-9999 ou nome@escritorio.com">
                </div>
                <div class="field">
                  <label for="bf-company">Escritório ou empresa (opcional)</label>
                  <input id="bf-company" name="company" autocomplete="organization" placeholder="Nome do escritório ou empresa">
                </div>
              </div>

              <div class="field">
                <label for="bf-notes">Detalhes adicionais ou referências</label>
                <textarea id="bf-notes" name="notes" rows="3" placeholder="Links de referência, integrações específicas ou contexto...">${esc(initialNotes)}</textarea>
              </div>

              <div style="display:flex;flex-wrap:wrap;gap:12px;align-items:center;">
                <button type="submit" class="btn btn-primary">Enviar briefing pelo WhatsApp ${icon("arrowUpRight")}</button>
                <button type="button" class="btn btn-secondary" id="copy-brief-btn">Copiar resumo</button>
              </div>

              <div class="form-feedback" id="budget-feedback" role="status" aria-live="polite"></div>
            </form>

            <aside class="budget-summary-card">
              <span class="section-label section-label-light">Resumo em tempo real</span>
              <h2 style="font-family:var(--font-display);font-size:22px;margin-bottom:8px;">Briefing estruturado</h2>
              <p style="font-size:13.5px;color:var(--muted-light);margin-bottom:0;">Revise como sua solicitação será enviada para a equipe comercial da HOSHI.</p>
              <div class="summary-preview-box" id="brief-preview">Preencha os campos ao lado para visualizar o briefing...</div>
              <div style="font-size:12.5px;color:var(--muted-light);display:grid;gap:6px;">
                <span>WhatsApp comercial: <strong style="color:#fff;">${esc(global.HOSHI_DATA.brand.whatsappDisplay)}</strong></span>
                <span>Nenhum dado é armazenado neste navegador.</span>
              </div>
            </aside>
          </div>
        </div>
      </section>
    `;
  }

  /* ========================================================================
     Modal de Projeto + Demonstração Navegável
     ======================================================================== */
  function renderProjectModalContent(project, activeDemoTabIndex) {
    const isReal = project.type === "real";
    const tabIdx = activeDemoTabIndex || 0;
    const demo = project.interactiveDemo;
    const activeTab = demo ? demo.tabs[tabIdx] || demo.tabs[0] : null;

    return `
      <button type="button" class="modal-close" data-close-modal aria-label="Fechar janela">${icon("close")}</button>
      <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:12px;">
        <span class="badge ${isReal ? "badge-real" : "badge-concept"}">${esc(project.badge)}</span>
        <span class="project-cat">${esc(project.kicker)}</span>
      </div>
      <h2 style="font-family:var(--font-display);font-size:clamp(26px,3.2vw,36px);letter-spacing:-0.03em;margin-bottom:12px;">${esc(project.client)}</h2>
      <p class="lead" style="margin-bottom:20px;">${esc(project.description)}</p>

      <div class="modal-specs">
        <div class="modal-spec"><span>Tipo</span><strong>${esc(project.specs.tipo)}</strong></div>
        <div class="modal-spec"><span>Status</span><strong>${esc(project.specs.status)}</strong></div>
        <div class="modal-spec"><span>Nota</span><strong>${esc(project.specs.observacao)}</strong></div>
      </div>

      ${project.gallery ? `
        <div class="modal-gallery">
          ${project.gallery.map(img => `
            <figure style="margin:0;">
              <img src="${esc(img.src)}" alt="${esc(img.caption)}">
              <figcaption style="font-size:12.5px;color:var(--muted);margin-top:8px;">${esc(img.caption)}</figcaption>
            </figure>
          `).join("")}
        </div>
      ` : ""}

      ${demo && activeTab ? `
        <div class="demo-sandbox">
          <div class="demo-sandbox-bar">
            <span style="font-family:var(--font-mono);font-size:11px;color:var(--purple-lavender);">${esc(demo.title)}</span>
            <div class="demo-sandbox-tabs" role="tablist">
              ${demo.tabs.map((t, i) => `
                <button type="button" role="tab" aria-selected="${i === tabIdx}" class="demo-tab ${i === tabIdx ? "is-active" : ""}" data-demo-tab="${i}">
                  ${esc(t.label)}
                </button>
              `).join("")}
            </div>
          </div>
          <div class="demo-sandbox-stage">
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:12px;margin-bottom:18px;">
              ${activeTab.metrics.map(m => `
                <div style="background:var(--surface);border:1px solid var(--border);border-radius:10px;padding:14px;">
                  <span style="display:block;font-size:11.5px;color:var(--muted);margin-bottom:4px;">${esc(m.label)}</span>
                  <strong style="font-family:var(--font-display);font-size:22px;color:var(--purple);">${esc(m.value)}</strong>
                </div>
              `).join("")}
            </div>
            <div style="display:grid;gap:8px;">
              ${activeTab.rows.map(r => `
                <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;background:var(--surface);border:1px solid var(--border);border-radius:8px;padding:12px 14px;font-size:13.5px;">
                  <strong>${esc(r.name)}</strong>
                  <div style="display:flex;align-items:center;gap:8px;">
                    <span class="badge badge-neutral">${esc(r.tag)}</span>
                    <span style="font-size:12px;color:var(--muted);">${esc(r.status)}</span>
                  </div>
                </div>
              `).join("")}
            </div>
          </div>
        </div>
      ` : ""}

      <div style="margin:24px 0;">
        <h3 style="font-family:var(--font-display);font-size:17px;margin-bottom:12px;">Destaques da arquitetura</h3>
        <ul style="margin:0;padding-left:18px;display:grid;gap:8px;color:var(--ink-secondary);font-size:14.5px;">
          ${project.highlights.map(h => `<li>${esc(h)}</li>`).join("")}
        </ul>
      </div>

      <div style="display:flex;flex-wrap:wrap;gap:12px;padding-top:20px;border-top:1px solid var(--border);">
        ${project.url ? `<a class="btn btn-primary" href="${esc(project.url)}" target="_blank" rel="noopener noreferrer">Visitar projeto online ${icon("arrowUpRight")}</a>` : ""}
        <a class="btn ${project.url ? "btn-secondary" : "btn-primary"}" href="#/orcamento?servico=${encodeURIComponent(project.category)}" data-close-modal>Quero um projeto similar ${icon("arrowRight")}</a>
      </div>
    `;
  }

  /* ========================================================================
     8. HOSHI LEGAL DASHBOARD (Produto Próprio)
     ======================================================================== */
  function renderLegalDashboard(activeScreenId) {
    const ld = global.HOSHI_DATA.legalDashboard;
    const activeScreen = ld.screens.find(s => s.id === activeScreenId) || ld.screens[0];

    return `
      <section class="hero">
        <div class="container">
          <div style="max-width:760px;">
            <span class="eyebrow"><span class="eyebrow-dot"></span> ${esc(ld.eyebrow)}</span>
            <h1 class="display-title">${esc(ld.headline)}</h1>
            <p class="lead">${esc(ld.lead)}</p>
            <div class="hero-actions">
              <a class="btn btn-primary" href="#/orcamento?servico=${encodeURIComponent("HOSHI Legal Dashboard")}">Solicitar demonstração ${icon("arrowUpRight")}</a>
              <a class="btn btn-secondary" href="#/planos">Consultar planos ${icon("arrowRight")}</a>
            </div>
          </div>

          <div style="margin-top:44px;">
            <div class="filter-bar" role="tablist" aria-label="Telas do HOSHI Legal OS" style="margin-bottom:18px;">
              ${ld.screens.map(scr => `
                <button
                  type="button"
                  role="tab"
                  aria-selected="${scr.id === activeScreen.id ? "true" : "false"}"
                  class="filter-btn ${scr.id === activeScreen.id ? "is-active" : ""}"
                  data-select-ld-screen="${esc(scr.id)}">
                  ${esc(scr.label)}
                </button>
              `).join("")}
            </div>

            <div style="background:var(--graphite);border-radius:var(--radius-xl);padding:16px;border:1px solid var(--graphite-border);box-shadow:var(--shadow-lg);">
              <img src="${esc(activeScreen.src)}" alt="${esc(activeScreen.label)} — HOSHI LEGAL OS" style="width:100%;border-radius:12px;border:1px solid rgba(255,255,255,0.08);">
              <p style="color:#d4d4d8;font-size:13.5px;margin:14px 6px 4px;">${esc(activeScreen.caption)}</p>
            </div>
          </div>
        </div>
      </section>

      <section class="section section-white">
        <div class="container">
          <div class="section-header reveal">
            <div class="section-header-copy">
              <span class="section-label">O que você não pode deixar passar</span>
              <h2 class="section-title">Apague menos incêndios. Cuide melhor do seu escritório.</h2>
              <p>A desorganização raramente anuncia o prejuízo. Ela aparece no prazo esquecido, no recebimento perdido, no cliente sem acompanhamento ou na decisão tomada tarde demais.</p>
            </div>
          </div>
          <div class="value-grid">
            ${ld.painPoints.map(p => `
              <article class="value-item reveal">
                <h3>${esc(p.title)}</h3>
                <p>${esc(p.desc)}</p>
              </article>
            `).join("")}
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="about-split">
            <div>
              <span class="section-label">Controle operacional</span>
              <h2 class="section-title">Sua rotina jurídica em uma visão única.</h2>
              <p class="lead" style="margin-bottom:24px;">Tenha menos dispersão e mais contexto sobre processos, responsáveis, compromissos, recebimentos e informações do escritório.</p>
              <ul class="plan-features" style="margin-bottom:28px;">
                ${ld.capabilities.map(c => `<li>${icon("check")}<span>${esc(c)}</span></li>`).join("")}
              </ul>
              <a class="btn btn-primary" href="#/orcamento?servico=${encodeURIComponent("HOSHI Legal Dashboard")}">Quero conhecer o sistema ${icon("arrowUpRight")}</a>
            </div>

            <div class="pillars-grid" style="grid-template-columns:1fr;">
              <article class="pillar-card">
                <span class="section-label">Gestão preventiva · Hoje</span>
                <h3>Visão organizada da operação</h3>
                <p>Acompanhe processos, tarefas, clientes, receitas e despesas em tempo real sem depender de planilhas paralelas.</p>
              </article>
              <article class="pillar-card" style="background:var(--graphite);color:#fff;border-color:var(--graphite-border);">
                <span class="section-label section-label-light">Gestão preventiva · Amanhã</span>
                <h3 style="color:#fff;">Decisões com antecedência</h3>
                <p style="color:#d4d4d8;">Planeje compromissos, identifique sinais de atenção em prazos e finanças e aja antes que riscos cresçam.</p>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section class="section section-white">
        <div class="container">
          <div class="section-header reveal">
            <div class="section-header-copy">
              <span class="section-label">Escolha sua solução</span>
              <h2 class="section-title">Comece pelo que você precisa. Evolua quando fizer sentido.</h2>
            </div>
          </div>
          <div class="addons-grid">
            ${ld.editions.map((ed, idx) => `
              <article class="plan-card ${idx === 1 ? "is-featured" : ""} reveal">
                <div>
                  <span class="plan-tier">${esc(ed.tag)}</span>
                  <h3 style="font-family:var(--font-display);font-size:24px;margin:8px 0 8px;">${esc(ed.title)}</h3>
                  <p class="plan-desc">${esc(ed.desc)}</p>
                </div>
                <ul class="plan-features">
                  ${ed.features.map(f => `<li>${icon("check")}<span>${esc(f)}</span></li>`).join("")}
                </ul>
                <div class="plan-footer">
                  <a class="btn ${idx === 1 ? "btn-primary" : "btn-secondary"}" href="${esc(ed.href)}">
                    ${esc(ed.cta)} ${icon("arrowUpRight")}
                  </a>
                </div>
              </article>
            `).join("")}
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="section-header reveal">
            <div class="section-header-copy">
              <span class="section-label">Perguntas frequentes</span>
              <h2 class="section-title">Tudo o que você precisa saber.</h2>
            </div>
          </div>
          <div class="faq-list">
            ${ld.faqs.map(item => `
              <details class="faq-item reveal">
                <summary>${esc(item.q)} <span class="faq-plus" aria-hidden="true">+</span></summary>
                <p>${esc(item.a)}</p>
              </details>
            `).join("")}
          </div>
        </div>
      </section>
    `;
  }

  /* ========================================================================
     9. DOCUMENTOS LEGAIS E INSTITUCIONAIS
     ======================================================================== */
  function renderLegalDoc(slug) {
    const legal = global.HOSHI_DATA.legalDocs;
    const doc = legal.docs[slug] || legal.docs["politica-de-privacidade"];

    return `
      <section class="section">
        <div class="container">
          <div class="legal-layout">
            <aside class="legal-sidebar" aria-label="Navegação entre documentos legais">
              <span class="section-label" style="margin-bottom:8px;">Documentos</span>
              ${legal.nav.map(item => `
                <a class="legal-nav-link ${item.slug === slug ? "is-active" : ""}" href="${esc(item.path)}" data-spa-link>
                  ${esc(item.title)}
                </a>
              `).join("")}
              <button type="button" class="legal-nav-link" data-open-cookie-prefs style="background:none;border-top:0;border-right:0;border-bottom:0;text-align:left;">
                Preferências de Cookies
              </button>
            </aside>

            <article class="legal-doc">
              <span class="eyebrow"><span class="eyebrow-dot"></span> ${esc(doc.kicker)}</span>
              <h1 class="display-title">${esc(doc.title)}</h1>
              <p class="lead" style="margin-bottom:20px;">${esc(doc.intro)}</p>
              <div class="legal-meta">Última atualização: ${esc(legal.lastUpdated)}</div>

              ${doc.sections.map(sec => `
                <section class="legal-section">
                  <h2>${esc(sec.heading)}</h2>
                  ${(sec.paragraphs || []).map(p => `<p>${esc(p)}</p>`).join("")}
                  ${sec.list ? `<ul>${sec.list.map(li => `<li>${esc(li)}</li>`).join("")}</ul>` : ""}
                  ${sec.placeholder ? `<div class="legal-placeholder">${esc(sec.placeholder)}</div>` : ""}
                </section>
              `).join("")}
            </article>
          </div>
        </div>
      </section>
    `;
  }

  function renderCookiePreferencesModal(prefs) {
    return `
      <button type="button" class="modal-close" data-close-modal aria-label="Fechar preferências">${icon("close")}</button>
      <span class="section-label">Privacidade & Cookies</span>
      <h2 style="font-family:var(--font-display);font-size:26px;margin-bottom:8px;">Preferências de Cookies</h2>
      <p style="font-size:14.5px;color:var(--ink-secondary);margin-bottom:20px;">
        Gerencie suas preferências de armazenamento e cookies. Categorias não essenciais permanecem desativadas por padrão até sua autorização explícita.
      </p>

      <div class="cookie-pref-row">
        <div>
          <strong>Essenciais (Armazenamento local)</strong>
          <span>Necessários para registrar sua escolha de consentimento e manter o funcionamento básico do site.</span>
        </div>
        <span class="badge badge-neutral">Sempre ativo</span>
      </div>

      <div class="cookie-pref-row">
        <div>
          <strong>Analíticos</strong>
          <span>Atualmente não há ferramentas de analytics instaladas neste site. Caso venham a ser habilitadas no futuro, respeitarão esta opção.</span>
        </div>
        <label class="cookie-switch">
          <input type="checkbox" id="pref-analytics" ${prefs.analytics ? "checked" : ""}>
          <span>Permitir</span>
        </label>
      </div>

      <div class="cookie-pref-row">
        <div>
          <strong>Marketing</strong>
          <span>Atualmente não há pixels ou rastreadores de publicidade ativos neste site. Permanece desativado por padrão.</span>
        </div>
        <label class="cookie-switch">
          <input type="checkbox" id="pref-marketing" ${prefs.marketing ? "checked" : ""}>
          <span>Permitir</span>
        </label>
      </div>

      <div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:24px;">
        <button type="button" class="btn btn-primary" data-cookie-save>Salvar preferências</button>
        <button type="button" class="btn btn-secondary" data-cookie-accept-all>Aceitar todos</button>
        <button type="button" class="btn btn-secondary" data-cookie-reject>Rejeitar não essenciais</button>
      </div>
    `;
  }

  /* ========================================================================
     10. OFERTAS ESPECIAIS (HOSHI SPECIAL OFFERS — DEZEMBRO 2026)
     ======================================================================== */
  function renderOffers() {
    const oc = global.HOSHI_DATA.offersCampaign;

    return `
      <section class="hero offers-hero">
        <div class="container offers-hero-grid">
          <div class="hero-copy">
            <span class="eyebrow"><span class="eyebrow-dot"></span> ${esc(oc.hero.eyebrow)}</span>
            <h1 class="display-title">${esc(oc.hero.title)}</h1>
            <p class="lead">${esc(oc.hero.subtitle)}</p>
            <div class="offers-price-callout">${esc(oc.hero.highlight)}</div>
            <p class="offers-complementary">${esc(oc.hero.complementary)}</p>
            <div class="hero-actions">
              <button type="button" class="btn btn-primary" data-scroll-to="ofertas-web">Conhecer as ofertas ${icon("arrowRight")}</button>
              <a class="btn btn-secondary" href="#/orcamento?servico=${encodeURIComponent("Campanha Ofertas HOSHI")}">Solicitar orçamento ${icon("arrowUpRight")}</a>
            </div>
          </div>

          <aside class="countdown-card" aria-label="Contagem regressiva da campanha">
            <span class="section-label">ESSAS CONDIÇÕES TERMINAM EM:</span>
            <div class="countdown-grid" id="ofertas-countdown" data-end-iso="${esc(oc.endIso)}">
              <div class="countdown-unit">
                <strong data-cd="days">--</strong>
                <span>Dias</span>
              </div>
              <div class="countdown-unit">
                <strong data-cd="hours">--</strong>
                <span>Horas</span>
              </div>
              <div class="countdown-unit">
                <strong data-cd="minutes">--</strong>
                <span>Minutos</span>
              </div>
              <div class="countdown-unit">
                <strong data-cd="seconds">--</strong>
                <span>Segundos</span>
              </div>
            </div>
            <div class="countdown-ended" id="ofertas-ended" hidden>
              <strong>CAMPANHA ENCERRADA.</strong>
              <p>As condições especiais desta campanha chegaram ao fim. Conheça nossos serviços e solicite uma proposta personalizada.</p>
              <a class="btn btn-primary btn-sm" href="#/orcamento">Solicitar proposta personalizada ${icon("arrowUpRight")}</a>
            </div>
            <p class="countdown-footnote">Válido até 31/12/2026 às 23h59min59s (Horário de Brasília · America/Sao_Paulo).</p>
          </aside>
        </div>
      </section>

      <section class="section section-white" id="ofertas-web">
        <div class="container">
          <div class="section-header reveal">
            <div class="section-header-copy">
              <span class="section-label">Desenvolvimento Web</span>
              <h2 class="section-title">Soluções digitais com condições especiais.</h2>
              <p>Escolha a solução ideal para o momento do seu negócio.</p>
            </div>
          </div>

          <div class="offers-grid">
            ${oc.webOffers.map(offer => `
              <article class="offer-card ${offer.featured ? "is-featured" : ""} reveal">
                <div class="offer-card-top">
                  <span class="plan-tier">${esc(offer.num)}</span>
                  <span class="badge ${offer.featured ? "badge-real" : "badge-neutral"}">${esc(offer.badge)}</span>
                </div>
                <h3>${esc(offer.title)}</h3>
                <div class="offer-pricing">
                  <span class="offer-old-price">De ${esc(offer.normalPrice)}</span>
                  <strong class="offer-promo-price">Por ${esc(offer.promoPrice)}</strong>
                </div>
                <p class="offer-desc">${esc(offer.description)}</p>
                ${offer.scope.length ? `
                  <ul class="plan-features">
                    ${offer.scope.map(s => `<li>${icon("check")}<span>${esc(s)}</span></li>`).join("")}
                  </ul>
                ` : ""}
                ${offer.disclaimer ? `<p class="offer-disclaimer">${esc(offer.disclaimer)}</p>` : ""}
                <div class="plan-footer">
                  <a class="btn ${offer.featured ? "btn-primary" : "btn-secondary"}" href="#/orcamento?item=${encodeURIComponent(offer.title + " (" + offer.promoPrice + ")")}">
                    ${esc(offer.ctaLabel)} ${icon("arrowUpRight")}
                  </a>
                </div>
              </article>
            `).join("")}
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="infra-panel reveal">
            <div>
              <span class="section-label">Infraestrutura Digital</span>
              <h2 class="section-title">${esc(oc.infrastructure.title)}</h2>
              <h3 style="font-family:var(--font-display);font-size:20px;color:#fff;margin-bottom:10px;">${esc(oc.infrastructure.service)}</h3>
              <p class="lead" style="margin-bottom:20px;">${esc(oc.infrastructure.description)}</p>
              <ul class="plan-features" style="margin-bottom:18px;">
                ${oc.infrastructure.items.map(i => `<li>${icon("check")}<span>${esc(i)}</span></li>`).join("")}
              </ul>
              <p class="offer-disclaimer">${esc(oc.infrastructure.note)}</p>
            </div>
            <div class="infra-price-box">
              <span class="plan-tier">Modalidade Anual</span>
              <div class="infra-price-main">${esc(oc.infrastructure.annualPrice)}</div>
              <span class="infra-price-ref">Referência anterior: ${esc(oc.infrastructure.previousRef)}</span>
              <a class="btn btn-primary" style="width:100%;margin-top:20px;" href="#/orcamento?item=${encodeURIComponent(oc.infrastructure.service + " (" + oc.infrastructure.annualPrice + " anual)")}">
                CONTRATAR ESTA OFERTA ${icon("arrowUpRight")}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section class="section section-white">
        <div class="container">
          <div class="section-header reveal">
            <div class="section-header-copy">
              <span class="section-label">Pacotes Combinados</span>
              <h2 class="section-title">Pacotes para quem quer ir além.</h2>
            </div>
          </div>

          <div class="packages-grid">
            ${oc.packages.map(pkg => `
              <article class="plan-card ${pkg.recommended ? "is-featured" : ""} reveal">
                <div>
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                    <span class="plan-tier">${esc(pkg.num)}</span>
                    ${pkg.recommended ? `<span class="badge badge-real">Recomendado</span>` : ""}
                  </div>
                  <h3 style="font-family:var(--font-display);font-size:20px;margin:8px 0 12px;">${esc(pkg.title)}</h3>
                  <div class="plan-price-block">
                    <div class="plan-price">${esc(pkg.price)}</div>
                  </div>
                </div>
                <ul class="plan-features">
                  ${pkg.items.map(i => `<li>${icon("check")}<span>${esc(i)}</span></li>`).join("")}
                </ul>
                <p class="offer-disclaimer">${esc(pkg.note)}</p>
                <div class="plan-footer">
                  <a class="btn ${pkg.recommended ? "btn-primary" : "btn-secondary"}" href="#/orcamento?item=${encodeURIComponent(pkg.title + " (" + pkg.price + ")")}">
                    ${esc(pkg.ctaLabel)} ${icon("arrowUpRight")}
                  </a>
                </div>
              </article>
            `).join("")}
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="about-split">
            <div>
              <span class="section-label">Sistemas, Automações &amp; IA</span>
              <h2 class="section-title">${esc(oc.customSolutions.title)}</h2>
              <p class="offers-price-callout" style="margin-bottom:16px;">${esc(oc.customSolutions.highlight)}</p>
              <p class="lead" style="margin-bottom:24px;">${esc(oc.customSolutions.note)}</p>
              <div style="display:flex;flex-wrap:wrap;gap:12px;">
                <a class="btn btn-primary" href="#/orcamento?servico=${encodeURIComponent("Sistemas personalizados")}">SOLICITAR ORÇAMENTO ${icon("arrowUpRight")}</a>
                <a class="btn btn-secondary" href="#/servicos">CONHECER AS SOLUÇÕES ${icon("arrowRight")}</a>
              </div>
            </div>
            <div class="pillar-card">
              <span class="section-label" style="margin-bottom:14px;">Soluções sob medida</span>
              <ul class="plan-features">
                ${oc.customSolutions.items.map(item => `<li>${icon("check")}<span>${esc(item)}</span></li>`).join("")}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section class="section section-white">
        <div class="container">
          <div class="section-header reveal">
            <div class="section-header-copy">
              <span class="section-label">Manutenção e Suporte</span>
              <h2 class="section-title">${esc(oc.maintenance.title)}</h2>
              <p>${esc(oc.maintenance.subtitle)}</p>
            </div>
          </div>

          <div class="packages-grid">
            ${oc.maintenance.plans.map(m => `
              <article class="care-card reveal">
                <span class="plan-tier">${esc(m.tier)}</span>
                <div class="care-price">${esc(m.price)}</div>
                <ul class="plan-features" style="margin:6px 0 12px;">
                  ${m.items.map(i => `<li>${icon("check")}<span>${esc(i)}</span></li>`).join("")}
                </ul>
                <div style="margin-top:auto;">
                  <a class="btn btn-secondary btn-sm" style="width:100%;" href="#/orcamento?item=${encodeURIComponent("Manutenção " + m.tier + " (" + m.price + ")")}">
                    FALAR COM A HOSHI ${icon("arrowRight")}
                  </a>
                </div>
              </article>
            `).join("")}
          </div>

          <div class="legal-placeholder" style="margin-top:24px;">
            <strong>Condições gerais de manutenção:</strong>
            ${oc.maintenance.disclaimers.map(d => esc(d)).join(" ")}
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="section-header reveal">
            <div class="section-header-copy">
              <span class="section-label">Dúvidas da campanha</span>
              <h2 class="section-title">Perguntas frequentes</h2>
            </div>
          </div>
          <div class="faq-list">
            ${oc.faqs.map(item => `
              <details class="faq-item reveal">
                <summary>${esc(item.q)} <span class="faq-plus" aria-hidden="true">+</span></summary>
                <p>${esc(item.a)}</p>
              </details>
            `).join("")}
          </div>
        </div>
      </section>
    `;
  }

  global.HOSHI_COMPONENTS = {
    renderHome,
    renderPlans,
    renderOffers,
    renderServices,
    renderProjects,
    renderProcess,
    renderAbout,
    renderBudget,
    renderLegalDashboard,
    renderLegalDoc,
    renderCookiePreferencesModal,
    renderProjectModalContent
  };
})(window);
