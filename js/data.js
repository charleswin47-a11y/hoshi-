/* ==========================================================================
   HOSHI & HOSHI Legal Tech — Dados Centralizados
   Conteúdo comercial, planos, serviços avulsos, portfólio e processo.
   ========================================================================== */
(function (global) {
  "use strict";

  const HOSHI_DATA = {
    brand: {
      name: "HOSHI",
      legalTechName: "HOSHI Legal Tech",
      tagline: "Engenharia Digital, Automação e Autoridade Jurídica",
      location: "Rio de Janeiro · Brasil",
      whatsappNumber: "5521995060134",
      whatsappDisplay: "+55 21 99506-0134",
      instagramHandle: "@hoshi.sti",
      instagramUrl: "https://www.instagram.com/hoshi.sti/"
    },

    services: [
      {
        id: "criacao-de-sites",
        index: "01",
        icon: "globe",
        title: "Criação de sites",
        shortDesc: "Sites sob medida com arquitetura clara, performance real e acabamento visual de estúdio.",
        description: "Desenvolvemos sites completos do zero, alinhando direção de arte, UX e engenharia frontend para posicionar sua marca ou escritório com autoridade.",
        benefits: [
          { title: "Identidade própria", desc: "Design exclusivo pensado para o contexto da sua empresa, sem aparência de template." },
          { title: "Experiência mobile nativa", desc: "Navegação fluida e leitura confortável em qualquer tela, do celular ao desktop." },
          { title: "Velocidade e código limpo", desc: "Carregamento rápido e estrutura técnica preparada para crescer com o negócio." },
          { title: "Conversão orientada", desc: "Hierarquia de informação desenhada para guiar o visitante até o contato comercial." }
        ],
        deliverables: ["Arquitetura de informação", "UI/UX Design", "Desenvolvimento responsivo", "Publicação"],
        ctaLabel: "Solicitar orçamento para site"
      },
      {
        id: "landing-pages",
        index: "02",
        icon: "zap",
        title: "Landing pages",
        shortDesc: "Páginas de alta conversão para campanhas, lançamentos, captação de leads e produtos.",
        description: "Criamos páginas focadas em um único objetivo comercial: transformar tráfego qualificado em conversas, agendamentos ou vendas com clareza e velocidade.",
        benefits: [
          { title: "Copy e hierarquia estratégica", desc: "Argumentação estruturada para responder objeções e destacar valor nos primeiros segundos." },
          { title: "Formulários e WhatsApp integrados", desc: "Captura de leads com validação e encaminhamento direto para o seu time comercial." },
          { title: "Microinterações elegantes", desc: "Movimento sutil que valoriza o produto sem comprometer o desempenho da página." },
          { title: "Pronta para tráfego pago", desc: "Estrutura leve, rastreável e otimizada para campanhas de Google e Meta Ads." }
        ],
        deliverables: ["Estrutura persuasiva", "Design de conversão", "Integração de formulário", "Tracking básico"],
        ctaLabel: "Criar minha landing page"
      },
      {
        id: "sites-institucionais",
        index: "03",
        icon: "layers",
        title: "Sites institucionais",
        shortDesc: "Presença sólida para escritórios de advocacia, empresas e profissionais que exigem confiança.",
        description: "Projetamos ecossistemas digitais de autoridade respeitando ética profissional, sigilo e diretrizes da OAB, com páginas dedicadas à atuação, sócios e atendimento.",
        benefits: [
          { title: "Autoridade e credibilidade", desc: "Comunicação sóbria e organizada à altura de escritórios e serviços especializados." },
          { title: "Conformidade OAB e LGPD", desc: "Estrutura pensada para preservar sobriedade institucional, sigilo e privacidade." },
          { title: "Base técnica escalável", desc: "Facilidade para adicionar novos serviços, artigos jurídicos ou páginas no futuro." },
          { title: "Acessibilidade e semântica", desc: "Boas práticas de HTML semântico, contraste e leitura em dispositivos variados." }
        ],
        deliverables: ["Múltiplas páginas/rotas", "Direção visual editorial", "SEO on-page", "Suporte à publicação"],
        ctaLabel: "Planejar site institucional"
      },
      {
        id: "sistemas-personalizados",
        index: "04",
        icon: "cpu",
        title: "Sistemas personalizados",
        shortDesc: "Portais de clientes, painéis administrativos e ferramentas internas construídas para sua operação.",
        description: "Quando planilhas e ferramentas genéricas não atendem mais, desenvolvemos sistemas sob medida para organizar fluxos, documentos sensíveis e rotinas específicas.",
        benefits: [
          { title: "Fluxo adaptado à operação", desc: "Cada tela e regra de negócio nasce da forma como sua equipe realmente trabalha." },
          { title: "Interfaces limpas e produtivas", desc: "Dashboards e tabelas inspirados em softwares modernos, reduzindo curva de aprendizado." },
          { title: "Integração entre sistemas", desc: "Conexão via API com ferramentas financeiras, CRMs, bancos de dados e webhooks." },
          { title: "Segurança e criptografia", desc: "Perfis de usuário, permissões e boas práticas de proteção de dados." }
        ],
        deliverables: ["Mapeamento de fluxo", "Interface do sistema", "Backend e APIs", "Testes e implantação"],
        ctaLabel: "Especificar um sistema"
      },
      {
        id: "automacoes",
        index: "05",
        icon: "workflow",
        title: "Automações",
        shortDesc: "Conexão entre WhatsApp, CRM e ferramentas para eliminar tarefas manuais repetitivas.",
        description: "Automatizamos rotinas comerciais, operacionais e de triagem conectando formulários, CRMs, WhatsApp e APIs para sua equipe focar no estratégico.",
        benefits: [
          { title: "Menos trabalho manual", desc: "Dados preenchidos em um canal seguem automaticamente para os demais sistemas." },
          { title: "Resposta comercial mais rápida", desc: "Notificações e registros imediatos quando um novo cliente entra em contato." },
          { title: "Redução de erros humanos", desc: "Padronização de cadastros, mensagens, relatórios e atualizações de status." },
          { title: "Arquitetura monitorável", desc: "Fluxos documentados e pensados para manter estabilidade em produção." }
        ],
        deliverables: ["Diagnóstico de gargalos", "Webhooks e APIs", "Fluxos automatizados", "Documentação"],
        ctaLabel: "Automatizar processos"
      },
      {
        id: "inteligencia-artificial",
        index: "06",
        icon: "sparkles",
        title: "Inteligência artificial",
        shortDesc: "Aplicações práticas de IA para triagem de atendimento, busca interna e produtividade.",
        description: "Implementamos soluções com modelos de linguagem e automação inteligente com foco em utilidade real: qualificação inicial, resumo de informações e suporte interno.",
        benefits: [
          { title: "Aplicação com propósito", desc: "Integramos IA onde ela resolve um problema concreto de tempo, triagem ou escala." },
          { title: "Triagem e atendimento assistido", desc: "Organização inicial de demandas antes do contato humano ou direcionamento por área." },
          { title: "Base de conhecimento própria", desc: "Respostas apoiadas em documentos, catálogos e regras reais do seu negócio." },
          { title: "Controle e previsibilidade", desc: "Limites claros, validação de saída e supervisão humana nos pontos críticos." }
        ],
        deliverables: ["Mapeamento de uso", "Integração de modelos/APIs", "Regras de segurança", "Validação prática"],
        ctaLabel: "Explorar IA no meu negócio"
      },
      {
        id: "seo-e-otimizacao",
        index: "07",
        icon: "search",
        title: "SEO e otimização",
        shortDesc: "Estrutura técnica, Google Business Profile, velocidade e melhorias para ser encontrado.",
        description: "Otimizamos código, metadados, desempenho e arquitetura de conteúdo para fortalecer sua autoridade orgânica nos buscadores.",
        benefits: [
          { title: "SEO técnico estruturado", desc: "Headings, metadados, Open Graph, Schema.org e URLs limpas." },
          { title: "Performance e Core Web Vitals", desc: "Otimização de imagens, carregamento progressivo e redução de gargalos visuais." },
          { title: "Google Business Profile", desc: "Configuração estratégica para fortalecer buscas locais e credibilidade." },
          { title: "Auditoria objetiva", desc: "Diagnóstico técnico com prioridades reais de impacto antes e depois da publicação." }
        ],
        deliverables: ["Auditoria técnica", "Metadados e Schema", "Otimização de assets", "Relatório de melhorias"],
        ctaLabel: "Otimizar meu site"
      }
    ],

    plans: [
      {
        id: "start",
        tier: "START",
        subtitle: "Presença Digital Profissional",
        price: "Porta de Entrada",
        subprice: "Implantação ágil + suporte contínuo",
        featured: false,
        description: "Ideal para profissionais autônomos, empresas e escritórios em início de jornada digital que precisam transmitir autoridade imediata.",
        features: [
          "Site institucional profissional e responsivo",
          "Páginas: Apresentação, Serviços / Áreas de Atuação e Contato",
          "Botão direto para atendimento via WhatsApp",
          "Hospedagem de alta performance, domínio e SSL",
          "Configuração inicial no Google Business Profile",
          "Suporte mensal para pequenos ajustes e manutenção"
        ],
        cta: "Solicitar Plano Start"
      },
      {
        id: "essential",
        tier: "ESSENTIAL",
        subtitle: "Identidade & Posicionamento",
        price: "Design Premium",
        subprice: "Proposta sob medida",
        featured: false,
        description: "Para marcas e empresas que não abrem mão da sofisticação, com identidade digital sólida e base de SEO técnico.",
        features: [
          "Site institucional exclusivo (Design Premium)",
          "Adaptação completa mobile e desktop",
          "Configuração completa de SEO técnico básico",
          "Consultoria estratégica de marca e conteúdo"
        ],
        cta: "Solicitar Plano Essential"
      },
      {
        id: "professional",
        tier: "PROFESSIONAL",
        subtitle: "Expansão & Conversão Ativa",
        price: "Mais Escolhido",
        subprice: "Proposta sob medida",
        featured: true,
        description: "Destinado a negócios em fase de expansão que precisam de captação ativa, conteúdo de autoridade e gestão de leads.",
        features: [
          "Site institucional exclusivo (Design Ultra-Premium)",
          "SEO Técnico e Posicionamento Avançado",
          "Blog / Central de Conteúdo para autoridade",
          "Gestão inicial de tráfego pago (Ads)",
          "CRM básico para gestão e organização de leads",
          "Consultoria estratégica aprofundada"
        ],
        cta: "Solicitar Plano Professional"
      },
      {
        id: "enterprise",
        tier: "ENTERPRISE",
        subtitle: "Transformação Digital Completa",
        price: "Sob Medida",
        subprice: "Arquitetura dedicada",
        featured: false,
        description: "Escolha definitiva para operações que exigem arquitetura customizada, IA aplicada, integrações e segurança ponta a ponta.",
        features: [
          "Arquitetura digital totalmente customizada",
          "SEO Estratégico Ilimitado",
          "CRM Integrado + IA personalizada para triagem",
          "Dashboard Executivo de métricas em tempo real",
          "Área do Cliente segura (Portal de Documentos)",
          "Consultoria estratégica contínua"
        ],
        cta: "Solicitar Proposta Enterprise"
      }
    ],

    planMatrix: [
      { label: "Indicação Principal", essential: "Posicionamento & Marca", professional: "Expansão & Captação", enterprise: "Operação & Escala" },
      { label: "Site Institucional Exclusivo", essential: "Design Premium", professional: "Design Ultra-Premium", enterprise: "Arquitetura Customizada" },
      { label: "SEO Técnico e Posicionamento", essential: "Básico", professional: "Avançado", enterprise: "Estratégico Ilimitado" },
      { label: "Consultoria Estratégica", essential: "Alinhamento inicial", professional: "Aprofundamento de fluxo", enterprise: "Acompanhamento contínuo" },
      { label: "Automação e CRM", essential: "—", professional: "CRM Básico", enterprise: "CRM Integrado + IA" },
      { label: "Área do Cliente Segura", essential: "—", professional: "—", enterprise: "Portal de Documentos" }
    ],

    carePlans: [
      {
        tier: "START CARE",
        price: "Essencial",
        desc: "Manutenção preventiva para o Plano Start: hospedagem, disponibilidade, segurança básica e ajustes mensais."
      },
      {
        tier: "STANDARD",
        price: "Estabilidade",
        desc: "Foco em estabilidade. Inclui hospedagem premium, certificados SSL, backups semanais, monitoramento e atualizações críticas."
      },
      {
        tier: "BUSINESS",
        price: "Performance",
        desc: "Foco em performance. Inclui tudo do Standard + suporte prioritário, SEO contínuo para ranking, chat automatizado e relatórios."
      },
      {
        tier: "ENTERPRISE CARE",
        price: "Estratégia VIP",
        desc: "Gestão VIP com monitoramento, reuniões quinzenais de estratégia, ajustes contínuos, IA, integrações, CRO e consultoria permanente."
      }
    ],

    addons: [
      {
        icon: "layers",
        title: "Identidade Visual Completa",
        desc: "Criação de logotipo, paleta de cores e manual da marca com foco em posicionamento e credibilidade."
      },
      {
        icon: "workflow",
        title: "Automação de WhatsApp",
        desc: "Fluxos inteligentes de atendimento que qualificam o cliente antes mesmo do primeiro contato humano."
      },
      {
        icon: "shield",
        title: "Portal de Documentos (LGPD)",
        desc: "Sistema seguro para upload e download de arquivos e documentos sensíveis em conformidade com a LGPD."
      },
      {
        icon: "cpu",
        title: "Dashboard de BI & Indicadores",
        desc: "Visualização de dados de produtividade, vendas e operação para tomada de decisão baseada em evidências."
      }
    ],

    catalogCategories: [
      {
        id: "dev",
        label: "Desenvolvimento e Estrutura",
        items: [
          { name: "Criação de Site Institucional Profissional", tag: "Sob consulta" },
          { name: "Reformulação e Modernização de Site", tag: "Sob consulta" },
          { name: "Landing Page Premium", tag: "Sob consulta" },
          { name: "Página de Captura para Campanhas", tag: "Sob consulta" },
          { name: "Otimização de Velocidade e Performance", tag: "Sob consulta" },
          { name: "Configuração de Domínio, Hospedagem e SSL", tag: "Sob consulta" }
        ]
      },
      {
        id: "marketing",
        label: "Marketing Digital e Autoridade",
        items: [
          { name: "Configuração Google Business Profile", tag: "Sob consulta" },
          { name: "SEO Técnico Completo", tag: "Sob consulta" },
          { name: "Arquitetura de Conteúdo Estratégico", tag: "Sob consulta" },
          { name: "Planejamento Editorial (30 dias)", tag: "Sob consulta" },
          { name: "Otimização SEO de Página Existente", tag: "Sob consulta" },
          { name: "Auditoria Completa de Presença Digital", tag: "Sob consulta" }
        ]
      },
      {
        id: "automacao",
        label: "Automação e Tecnologia",
        items: [
          { name: "Chatbot para Atendimento Inteligente", tag: "Sob consulta" },
          { name: "Integração WhatsApp + CRM", tag: "Sob consulta" },
          { name: "Automação de Leads", tag: "Sob consulta" },
          { name: "Integrações com Plataformas Externas", tag: "Sob consulta" },
          { name: "Fluxos Automatizados Personalizados", tag: "Sob consulta" }
        ]
      },
      {
        id: "seguranca",
        label: "Segurança, LGPD e Compliance",
        items: [
          { name: "Adequação Completa à LGPD", tag: "Sob consulta" },
          { name: "Política de Privacidade + Termos de Uso", tag: "Sob consulta" },
          { name: "Auditoria de Segurança Digital", tag: "Sob consulta" },
          { name: "Configuração de Ferramentas de Segurança", tag: "Sob consulta" },
          { name: "Sistema de Backup e Monitoramento", tag: "Sob consulta" }
        ]
      },
      {
        id: "consultoria",
        label: "Consultoria Estratégica",
        items: [
          { name: "Diagnóstico Digital do Negócio", tag: "Sob consulta" },
          { name: "Mapeamento de Processos e Automação", tag: "Sob consulta" },
          { name: "Planejamento Estratégico Digital", tag: "Sob consulta" },
          { name: "Consultoria Tecnológica", tag: "Sob consulta" },
          { name: "Treinamento da Equipe", tag: "Sob consulta" }
        ]
      }
    ],

    projects: [
      {
        slug: "hoshi-legal-os",
        type: "real",
        badge: "Produto Próprio HOSHI",
        category: "Sistemas personalizados",
        filterTags: ["real", "sistemas"],
        productRoute: "#/legal-dashboard",
        client: "HOSHI LEGAL OS — Dashboard Jurídico",
        kicker: "Sistema Próprio · Gestão para Advocacia",
        summary: "Plataforma completa de gestão jurídica com controle de processos, prazos, clientes/CRM, financeiro, RBAC e inteligência operacional.",
        description: "Sistema desenvolvido pela HOSHI para eliminar planilhas dispersas: centraliza processos, prazos com calendário de feriados, CRM de clientes, fluxo financeiro de 6 meses e permissões por função (RBAC).",
        url: null,
        coverImage: "assets/hoshi-legal-overview.jpg",
        gallery: [
          { src: "assets/hoshi-legal-overview.jpg", caption: "Visão Geral: entradas, saídas, resultado líquido, fluxo financeiro de 6 meses e processos por área." },
          { src: "assets/hoshi-legal-crm.png", caption: "Clientes & CRM: cadastro completo, busca instantânea, filtros de status e vínculos processuais." },
          { src: "assets/hoshi-legal-prazos.png", caption: "Prazos e Agenda: calendário judicial mensal, feriados cadastrados e conferência jurídica obrigatória." },
          { src: "assets/hoshi-legal-equipe.png", caption: "Equipe, Permissões e Auditoria: controle de acesso por função (RBAC), registro OAB e trilha de auditoria." }
        ],
        specs: {
          tipo: "Sistema Web (Produto Próprio)",
          status: "Em demonstração / Implantação sob medida",
          observacao: "Telas reais do sistema HOSHI LEGAL OS com dados ilustrativos de ambiente demo."
        },
        highlights: [
          "Visão financeira de entradas, saídas, honorários e valores pendentes",
          "Controle de prazos e agenda com calendário de feriados e alertas",
          "CRM jurídico completo e controle de acesso por função (RBAC)"
        ]
      },
      {
        slug: "dfr-advogados",
        type: "real",
        badge: "Projeto Real",
        category: "Site institucional",
        filterTags: ["real", "institucional"],
        client: "DFR Advogados Associados",
        kicker: "Institucional · Jurídico",
        summary: "Presença institucional sóbria com tipografia editorial e apresentação estruturada do escritório e de seus sócios.",
        description: "Desenvolvimento de site institucional para escritório de advocacia, priorizando credibilidade, leitura clara das áreas de atuação e destaque para a trajetória dos sócios.",
        url: "https://advogadosdfr.com.br/",
        coverImage: "assets/dfr-home.webp",
        gallery: [
          { src: "assets/dfr-home.webp", caption: "Página inicial com identidade visual sóbria e apresentação institucional." },
          { src: "assets/dfr-socios.webp", caption: "Seção dedicada à apresentação estruturada dos sócios." }
        ],
        specs: {
          tipo: "Site Institucional",
          status: "Publicado em produção",
          observacao: "Escopo detalhado sujeito à confirmação comercial."
        },
        highlights: [
          "Direção visual alinhada ao posicionamento jurídico contemporâneo",
          "Estrutura clara para apresentação institucional e corpo de sócios",
          "Navegação responsiva e acesso direto aos canais do escritório"
        ]
      },
      {
        slug: "maria-duarte",
        type: "real",
        badge: "Projeto Real",
        category: "Site institucional",
        filterTags: ["real", "institucional"],
        client: "Maria Duarte",
        kicker: "Site Profissional · Psicologia e Psicanálise",
        summary: "Experiência acolhedora e elegante, com foco na apresentação profissional, trajetória, atuação e canais de atendimento.",
        description: "Site profissional criado para apresentar o trabalho clínico de psicologia e psicanálise de forma humana, organizada e acessível tanto no desktop quanto no mobile.",
        url: "https://mariaduarte.netlify.app/",
        coverImage: "assets/maria-duarte.webp",
        gallery: [
          { src: "assets/maria-duarte.webp", caption: "Tela inicial com foco em clareza, acolhimento e agendamento." }
        ],
        specs: {
          tipo: "Site Profissional",
          status: "Publicado em produção",
          observacao: "Escopo detalhado sujeito à confirmação comercial."
        },
        highlights: [
          "Tom visual equilibrado e leitura confortável",
          "Apresentação objetiva de formação, abordagem e atendimento",
          "Caminho direto para contato e agendamento"
        ]
      },
      {
        slug: "hoshi-ops-concept",
        type: "concept",
        badge: "Demonstração Conceitual",
        category: "Sistema personalizado",
        filterTags: ["concept", "sistemas"],
        client: "HOSHI Legal Ops — Painel & Portal",
        kicker: "Conceito Navegável · Sistema & Triagem IA",
        summary: "Protótipo conceitual interativo de painel jurídico para gestão de leads, triagem assistida por IA e portal seguro de documentos.",
        description: "Demonstração conceitual desenvolvida pela HOSHI para ilustrar nossa capacidade de projetar sistemas internos, dashboards executivos e fluxos de automação.",
        url: null,
        coverImage: null,
        specs: {
          tipo: "Demonstração Conceitual",
          status: "Protótipo interativo no site",
          observacao: "Dados exibidos são ilustrativos para demonstração de interface."
        },
        highlights: [
          "Arquitetura de informação estilo Linear/Vercel com foco em produtividade",
          "Alternância instantânea entre visão geral, triagem e automações",
          "Estrutura pensada para conformidade com LGPD e rastreabilidade"
        ],
        interactiveDemo: {
          title: "Preview navegável — HOSHI Legal Ops (Conceito)",
          tabs: [
            {
              id: "overview",
              label: "Visão Geral",
              metrics: [
                { label: "Atendimentos triados (demo)", value: "48" },
                { label: "Tempo médio de resposta", value: "12 min" },
                { label: "Documentos LGPD", value: "100% Cript." }
              ],
              rows: [
                { name: "Triagem inicial via WhatsApp · Caso Cível", status: "Qualificado", tag: "IA Aplicada" },
                { name: "Upload de peças no Portal do Cliente", status: "Validado", tag: "Portal LGPD" },
                { name: "Reunião agendada com sócio responsável", status: "Confirmado", tag: "CRM" }
              ]
            },
            {
              id: "automations",
              label: "Automações",
              metrics: [
                { label: "Fluxos ativos (demo)", value: "14" },
                { label: "Leads roteados / mês", value: "340" },
                { label: "Taxa de entrega", value: "99.4%" }
              ],
              rows: [
                { name: "Formulário do site → CRM + WhatsApp", status: "Ativo", tag: "Webhook" },
                { name: "Triagem inicial com IA → Classificação por área", status: "Ativo", tag: "IA Jurídica" },
                { name: "Relatório quinzenal de métricas → Sócios", status: "Agendado", tag: "BI" }
              ]
            }
          ]
        }
      },
      {
        slug: "atlas-landing-concept",
        type: "concept",
        badge: "Demonstração Conceitual",
        category: "Landing page",
        filterTags: ["concept", "landing"],
        client: "Atlas — Landing Page de Conversão",
        kicker: "Conceito Navegável · Landing Page B2B",
        summary: "Estudo conceitual de página comercial de alta conversão com foco em clareza de proposta, prova técnica e CTA.",
        description: "Demonstração conceitual de landing page inspirada em referências internacionais de tecnologia, com alternância interativa de cenários.",
        url: null,
        coverImage: null,
        specs: {
          tipo: "Demonstração Conceitual",
          status: "Protótipo interativo no site",
          observacao: "Marca e números ilustrativos para demonstração de direção visual."
        },
        highlights: [
          "Estrutura enxuta orientada à compreensão rápida da oferta",
          "Alternância interativa de cenários sem recarregar a página",
          "Contraste estratégico entre off-white, grafite e roxo"
        ],
        interactiveDemo: {
          title: "Preview navegável — Atlas (Conceito)",
          tabs: [
            {
              id: "produto",
              label: "Proposta & Hero",
              metrics: [
                { label: "Performance alvo", value: "98/100" },
                { label: "Disponibilidade SLA", value: "99.95%" },
                { label: "Foco", value: "Conversão" }
              ],
              rows: [
                { name: "Headline orientada a benefício direto", status: "Acima da dobra", tag: "Copywriting" },
                { name: "CTA primário + ação secundária clara", status: "Destaque", tag: "Conversão" },
                { name: "Prova técnica com arquitetura visual", status: "Validado", tag: "UI Design" }
              ]
            },
            {
              id: "planos",
              label: "Estrutura de Oferta",
              metrics: [
                { label: "Camada Essencial", value: "Rápida" },
                { label: "Camada Escala", value: "Sob medida" },
                { label: "Integrações", value: "CRM + Ads" }
              ],
              rows: [
                { name: "Comparativo limpo sem excesso de cards", status: "Responsivo", tag: "UX" },
                { name: "FAQ integrado antes do CTA final", status: "Reduz objeções", tag: "Estratégia" }
              ]
            }
          ]
        }
      }
    ],

    processSteps: [
      {
        num: "01",
        title: "Briefing",
        desc: "Entendemos seu escritório ou empresa, público, áreas de atuação, objetivos comerciais e requisitos técnicos.",
        deliverable: "Alinhamento de escopo e objetivos"
      },
      {
        num: "02",
        title: "Planejamento",
        desc: "Estruturamos a arquitetura de páginas, fluxos de atendimento, hierarquia de conteúdo e conformidade OAB/LGPD.",
        deliverable: "Mapa do projeto e cronograma"
      },
      {
        num: "03",
        title: "Design",
        desc: "Definimos direção visual sóbria e exclusiva, tipografia, componentes e protótipos para desktop e mobile.",
        deliverable: "Interface aprovada"
      },
      {
        num: "04",
        title: "Desenvolvimento",
        desc: "Implementamos frontend, backend quando necessário, CRM, automações, IA aplicada e SEO técnico.",
        deliverable: "Ambiente de homologação navegável"
      },
      {
        num: "05",
        title: "Aprovação",
        desc: "Revisamos cada detalhe com você em ambiente de testes, validando textos, responsividade, formulários e segurança.",
        deliverable: "Checklist de QA e ajustes finais"
      },
      {
        num: "06",
        title: "Publicação e suporte",
        desc: "Colocamos o projeto no ar com domínio e SSL configurados, além de planos de continuidade para evolução constante.",
        deliverable: "Projeto publicado e acompanhamento"
      }
    ],

    faq: [
      {
        q: "Qual a diferença entre os planos completos e os serviços avulsos?",
        a: "Os planos completos (Start, Essential, Professional e Enterprise) reúnem site, estrutura e estratégia em pacotes integrados. Já os serviços avulsos permitem contratar soluções pontuais — como uma Landing Page, Adequação à LGPD ou Integração WhatsApp + CRM — de forma independente."
      },
      {
        q: "As soluções para advocacia respeitam as diretrizes da OAB e a LGPD?",
        a: "Sim. Toda comunicação visual, estrutura de conteúdo, formulários e portais de documentos são projetados respeitando a sobriedade ética da OAB, o sigilo profissional e as boas práticas da LGPD."
      },
      {
        q: "Posso começar com o Plano Start e evoluir depois?",
        a: "Sim. O Plano Start foi pensado exatamente para criar uma base digital sólida e permitir migração futura para planos com SEO avançado, Blog Jurídico, CRM integrado e Inteligência Artificial."
      },
      {
        q: "Como funcionam os planos de recorrência (Start Care, Standard, Business, Enterprise)?",
        a: "Eles garantem manutenção preventiva, hospedagem, SSL, backups, atualizações de segurança e, nos planos superiores, SEO contínuo, automações e consultoria estratégica recorrente."
      },
      {
        q: "Vocês atendem apenas escritórios de advocacia?",
        a: "A HOSHI Legal Tech é nossa frente especializada para a advocacia, mas também desenvolvemos sites, sistemas e automações para empresas e profissionais de outros segmentos."
      }
    ],

    about: {
      headline: "Design, engenharia de software e estratégia trabalhando juntos para negócios digitais.",
      story: [
        "A HOSHI desenvolve sites, sistemas personalizados, automações e aplicações com inteligência artificial para empresas, profissionais autônomos e escritórios de diferentes segmentos.",
        "Combinamos direção de arte apurada, código limpo e visão comercial para construir ecossistemas digitais que transmitem autoridade, organizam operações e geram resultados reais.",
        "Também contamos com uma frente especializada em tecnologia jurídica (HOSHI Legal Tech), mantendo o mesmo padrão de exigência estética, segurança e performance em todos os projetos."
      ],
      structureTitle: "Disciplinas integradas. Uma visão multidisciplinar.",
      structureLead: "A HOSHI reúne competências em Direção de Arte, UI/UX Design, Desenvolvimento Full Stack, Automações, Inteligência Artificial e Compliance Digital.",
      structureSub: "Integramos estratégia, design e tecnologia para desenvolver soluções digitais completas, conectando diferentes especialidades em cada projeto.",
      structureList: [
        "Direção de Arte & Identidade Visual",
        "UI/UX Design & Experiência Digital",
        "Desenvolvimento Full Stack",
        "Automações & Integrações",
        "Inteligência Artificial",
        "Compliance & Segurança Digital"
      ],
      structureNote: "Os perfis individuais dos integrantes serão apresentados em uma próxima atualização institucional.",
      pillars: [
        {
          title: "Clareza antes do enfeite",
          desc: "Cada elemento visual existe para facilitar a leitura, reforçar a marca e apoiar a decisão do usuário."
        },
        {
          title: "Segurança e conformidade",
          desc: "Arquiteturas digitais pensadas para proteger informações sensíveis e respeitar boas práticas de LGPD."
        },
        {
          title: "Autoridade e performance",
          desc: "Interfaces rápidas e bem estruturadas que fortalecem a percepção de valor da sua empresa."
        },
        {
          title: "Evolução contínua",
          desc: "Do primeiro site ao CRM com IA e automações, sua estrutura cresce no ritmo da operação."
        }
      ]
    },

    legalDashboard: {
      eyebrow: "Tecnologia para advocacia · Produto HOSHI",
      headline: "Não perca prazos. Antecipe problemas.",
      lead: "Tenha controle de verdade sobre processos, clientes, prazos e finanças com uma gestão jurídica preparada para o presente e o futuro.",
      screens: [
        {
          id: "overview",
          label: "Visão Geral",
          src: "assets/hoshi-legal-overview.jpg",
          caption: "Resumo operacional e financeiro em tempo real: entradas, saídas, resultado líquido, fluxo financeiro de 6 meses e processos por área."
        },
        {
          id: "crm",
          label: "Clientes & CRM",
          src: "assets/hoshi-legal-crm.png",
          caption: "Cadastro completo de clientes, busca por CPF/CNPJ ou e-mail, status de negociação e vínculo direto com processos."
        },
        {
          id: "prazos",
          label: "Prazos e Agenda",
          src: "assets/hoshi-legal-prazos.png",
          caption: "Calendário mensal de prazos judiciais, audiências, feriados cadastrados e alerta de conferência jurídica obrigatória."
        },
        {
          id: "equipe",
          label: "Equipe & RBAC",
          src: "assets/hoshi-legal-equipe.png",
          caption: "Controle de acesso por função (RBAC), registro OAB por advogado, departamentos e trilha de auditoria."
        }
      ],
      painPoints: [
        {
          title: "Você não pode perder um prazo.",
          desc: "Acompanhe compromissos, atividades e vencimentos em um ambiente centralizado, com recursos de alerta e acompanhamento."
        },
        {
          title: "Não seja surpreendido por um rombo financeiro.",
          desc: "Identifique despesas, acompanhe receitas e visualize compromissos financeiros antes que desequilíbrios cresçam."
        },
        {
          title: "Não deixe clientes sem acompanhamento.",
          desc: "Mantenha históricos, atendimentos e informações organizados para não perder contexto nem oportunidades."
        },
        {
          title: "Não descubra problemas tarde demais.",
          desc: "Visualize pendências, tarefas e situações que exigem atenção enquanto ainda é possível agir."
        },
        {
          title: "Não administre seu escritório no escuro.",
          desc: "Transforme dados operacionais e financeiros em indicadores claros para decidir com segurança."
        },
        {
          title: "Pare de gastar tempo com desorganização.",
          desc: "Centralize informações e reduza o trabalho administrativo espalhado entre planilhas e ferramentas desconectadas."
        }
      ],
      capabilities: [
        "Cadastro e gestão de clientes (CRM)",
        "Controle de processos e movimentações",
        "Agenda e alertas personalizados de prazos",
        "Gestão de entradas, saídas e honorários",
        "Relatórios e indicadores financeiros",
        "Organização de documentos, equipe e auditoria (RBAC)"
      ],
      editions: [
        {
          tag: "PARA COMEÇAR",
          title: "HOSHI Start",
          desc: "Uma solução pronta para organizar a gestão do seu escritório com rapidez.",
          features: [
            "Painel de gestão completo",
            "Controle de clientes",
            "Gestão financeira",
            "Organização de processos",
            "Agenda e tarefas",
            "Suporte conforme o plano"
          ],
          cta: "Consultar planos",
          href: "#/planos"
        },
        {
          tag: "SOLUÇÃO PERSONALIZADA",
          title: "HOSHI Custom",
          desc: "Uma plataforma construída de acordo com as necessidades e fluxos do seu escritório.",
          features: [
            "Funcionalidades sob medida",
            "Identidade visual personalizada",
            "Fluxos de trabalho específicos",
            "Integrações disponíveis",
            "Possibilidade de automações e IA",
            "Implantação e suporte contratados"
          ],
          cta: "Solicitar projeto",
          href: "#/orcamento?servico=Sistemas%20personalizados"
        }
      ],
      faqs: [
        {
          q: "O HOSHI Legal Dashboard é indicado para advogados autônomos?",
          a: "Sim. Tanto advogados autônomos quanto escritórios estruturados podem utilizar o sistema para centralizar clientes, prazos, processos e financeiro desde o início."
        },
        {
          q: "Posso personalizar o sistema?",
          a: "Sim. Na modalidade HOSHI Custom, adaptamos identidade visual, fluxos operacionais, módulos e regras de negócio conforme a rotina do seu escritório."
        },
        {
          q: "O sistema possui controle financeiro?",
          a: "Sim. Conta com visão de entradas, saídas, resultado líquido, valores pendentes, honorários e comparativo de fluxo financeiro mensal."
        },
        {
          q: "É possível integrar com sistemas dos tribunais?",
          a: "O sistema possui arquitetura preparada para integrações (Tribunal Hub / APIs) avaliadas conforme a necessidade e o escopo contratado no projeto."
        },
        {
          q: "Como funciona a contratação?",
          a: "Você pode iniciar pela estrutura pronta (HOSHI Start) ou solicitar um projeto sob medida (HOSHI Custom) com implantação acompanhada."
        },
        {
          q: "Como posso conhecer o sistema?",
          a: "Solicite uma demonstração guiada pelo WhatsApp ou preencha o formulário de orçamento para agendar uma apresentação ao vivo do painel."
        }
      ]
    }
  };

  global.HOSHI_DATA = HOSHI_DATA;
})(window);
