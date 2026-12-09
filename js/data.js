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
    },

    legalDocs: {
      lastUpdated: "09 de dezembro de 2026",
      nav: [
        { slug: "politica-de-privacidade", path: "/politica-de-privacidade", title: "Política de Privacidade" },
        { slug: "politica-de-cookies", path: "/politica-de-cookies", title: "Política de Cookies" },
        { slug: "termos-de-uso", path: "/termos-de-uso", title: "Termos de Uso" },
        { slug: "aviso-legal", path: "/aviso-legal", title: "Aviso Legal" }
      ],
      docs: {
        "politica-de-privacidade": {
          title: "Política de Privacidade",
          kicker: "Documento 01 · Proteção de Dados (LGPD)",
          intro: "Esta Política descreve como a HOSHI trata informações fornecidas por visitantes e potenciais clientes durante a navegação e o uso do formulário de orçamento deste site, tendo a Lei Geral de Proteção de Dados (Lei nº 13.709/2018 — LGPD) como referência.",
          sections: [
            {
              heading: "1. Dados coletados pelos formulários",
              paragraphs: [
                "Atualmente, este site não realiza cadastro de contas de usuário, login nem coleta automática em banco de dados próprio. O único ponto de entrada de dados pessoais é o formulário da página Orçamento, no qual o visitante pode informar voluntariamente:"
              ],
              list: [
                "Nome completo e empresa/escritório (opcional);",
                "Contato para retorno (WhatsApp ou e-mail);",
                "Segmento de atuação, tipo de projeto, objetivo, funcionalidades desejadas, prazo e observações adicionais."
              ]
            },
            {
              heading: "2. Finalidades do tratamento",
              paragraphs: [
                "As informações preenchidas no formulário são utilizadas exclusivamente para compor uma mensagem estruturada de briefing comercial e encaminhá-la ao atendimento da HOSHI via WhatsApp (+55 21 99506-0134), viabilizando a resposta à solicitação de orçamento ou demonstração."
              ]
            },
            {
              heading: "3. Bases legais aplicáveis",
              paragraphs: [
                "Quando aplicável nos termos da LGPD, o tratamento de dados decorrente do contato comercial fundamenta-se especialmente em:"
              ],
              list: [
                "Procedimentos preliminares relacionados a contrato ou solicitação de proposta comercial a pedido do titular (art. 7º, V);",
                "Consentimento do titular ou legítimo interesse, conforme a natureza da interação e a escolha de preferências de cookies."
              ]
            },
            {
              heading: "4. Armazenamento e segurança",
              paragraphs: [
                "Este site estático não armazena os dados do formulário em banco de dados próprio. Ao clicar em enviar, o conteúdo é formatado localmente no navegador e aberto diretamente no aplicativo ou versão web do WhatsApp para envio voluntário pelo usuário.",
                "Adotamos conexão segura via HTTPS na entrega das páginas e evitamos a retenção desnecessária de informações no lado do cliente. As preferências de cookies são salvas apenas localmente no navegador (localStorage)."
              ]
            },
            {
              heading: "5. Compartilhamento com terceiros",
              paragraphs: [
                "A HOSHI não vende nem comercializa dados pessoais. O site utiliza infraestrutura de hospedagem estática (Cloudflare) e carregamento de fontes tipográficas (Google Fonts). Ao optar por enviar o briefing pelo WhatsApp, o tráfego da mensagem ocorre pela plataforma WhatsApp (Meta), sujeita às respectivas políticas do provedor."
              ]
            },
            {
              heading: "6. Direitos dos titulares",
              paragraphs: [
                "Nos termos do art. 18 da LGPD, o titular pode solicitar, mediante confirmação de identidade: confirmação da existência de tratamento, acesso aos dados, correção de dados incompletos ou desatualizados, eliminação de dados tratados com consentimento, bem como informações sobre eventual compartilhamento."
              ]
            },
            {
              heading: "7. Canal para solicitações de privacidade",
              paragraphs: [
                "Para exercer seus direitos ou esclarecer dúvidas sobre privacidade, utilize o canal comercial oficial pelo WhatsApp +55 21 99506-0134."
              ],
              placeholder: "Dados pendentes de publicação institucional: [Razão social e CNPJ da HOSHI — a preencher] · [E-mail dedicado para encarregado/privacidade (DPO) — a preencher] · [Endereço comercial completo — a preencher]."
            }
          ]
        },

        "politica-de-cookies": {
          title: "Política de Cookies",
          kicker: "Documento 02 · Preferências e Armazenamento Local",
          intro: "Esta Política explica o que são cookies e tecnologias equivalentes de armazenamento no navegador, o que está efetivamente ativo neste site e como você pode gerenciar suas preferências.",
          sections: [
            {
              heading: "1. O que são cookies",
              paragraphs: [
                "Cookies são pequenos arquivos de texto armazenados no navegador durante o acesso a um site. Tecnologias semelhantes, como o armazenamento local (localStorage), também permitem guardar preferências diretamente no dispositivo do visitante."
              ]
            },
            {
              heading: "2. Cookies e armazenamentos essenciais",
              paragraphs: [
                "Este site utiliza armazenamento local estritamente necessário para registrar a sua escolha no banner de consentimento de cookies (chave localStorage: hoshi_cookie_consent), evitando que o aviso seja exibido repetidamente a cada acesso."
              ]
            },
            {
              heading: "3. Cookies analíticos",
              paragraphs: [
                "No momento da última atualização deste documento, este site NÃO possui ferramentas de analytics de terceiros (como Google Analytics ou equivalentes) instaladas ou ativas. Caso venham a ser incorporadas futuramente, permanecerão desativadas até que haja escolha válida de consentimento pelo usuário."
              ]
            },
            {
              heading: "4. Cookies de marketing",
              paragraphs: [
                "Atualmente, este site NÃO utiliza pixels de publicidade, remarketing ou rastreamento de conversão de terceiros (como Meta Pixel ou Google Ads). A opção de marketing nas preferências permanece desativada por padrão e não dispara nenhum script externo sem autorização prévia."
              ]
            },
            {
              heading: "5. Finalidades e duração",
              paragraphs: [
                "O registro local de preferências permanece salvo no navegador até que você limpe os dados do site ou altere sua escolha no painel de preferências. Recursos de infraestrutura de entrega (CDN) podem utilizar identificadores técnicos temporários estritamente voltados à segurança e disponibilidade da rede."
              ]
            },
            {
              heading: "6. Como gerenciar preferências",
              paragraphs: [
                "Você pode aceitar todos os cookies, rejeitar categorias não essenciais ou personalizar sua escolha a qualquer momento clicando em “Preferências de Cookies” no rodapé do site, além de poder bloquear ou apagar cookies diretamente nas configurações do seu navegador."
              ]
            }
          ]
        },

        "termos-de-uso": {
          title: "Termos de Uso",
          kicker: "Documento 03 · Condições de Navegação",
          intro: "Estes Termos de Uso regulam o acesso e a navegação no site institucional da HOSHI. Ao utilizar estas páginas, o visitante concorda com as condições descritas abaixo.",
          sections: [
            {
              heading: "1. Regras de utilização do site",
              paragraphs: [
                "O site da HOSHI tem finalidade informativa e comercial, permitindo conhecer nossos serviços, planos, portfólio, metodologia e solicitar propostas ou demonstrações.",
                "O visitante compromete-se a utilizar o site de forma lícita, ética e compatível com sua finalidade, abstendo-se de tentar comprometer a disponibilidade, segurança ou integridade do ambiente."
              ]
            },
            {
              heading: "2. Propriedade intelectual",
              paragraphs: [
                "A marca HOSHI, textos institucionais, arquitetura visual, código-fonte, layout e capturas do sistema HOSHI LEGAL OS exibidas neste site pertencem à HOSHI ou são apresentados com autorização aplicável. Projetos de clientes exibidos no portfólio preservam a titularidade das respectivas marcas e domínios de seus proprietários."
              ]
            },
            {
              heading: "3. Responsabilidades",
              paragraphs: [
                "A HOSHI empenha-se em manter as informações do site atualizadas e o ambiente acessível, mas não garante disponibilidade ininterrupta diante de falhas de rede, manutenção de provedores ou fatores externos."
              ]
            },
            {
              heading: "4. Restrições de uso",
              paragraphs: [
                "É vedada a reprodução integral, cópia automatizada (scraping abusivo), redistribuição comercial não autorizada do layout ou uso da marca HOSHI de forma que sugira associação ou endosso inexistente."
              ]
            },
            {
              heading: "5. Links externos",
              paragraphs: [
                "Este site contém links para páginas externas (como portfólio de clientes, WhatsApp e Instagram). A HOSHI não controla nem se responsabiliza pelo conteúdo, disponibilidade ou políticas de privacidade de sites de terceiros."
              ]
            },
            {
              heading: "6. Atualizações dos termos",
              paragraphs: [
                "Estes Termos podem ser revisados a qualquer momento para refletir melhorias técnicas, novos serviços ou ajustes operacionais, passando a vigorar a partir da data de atualização indicada no topo da página."
              ]
            }
          ]
        },

        "aviso-legal": {
          title: "Aviso Legal",
          kicker: "Documento 04 · Transparência Institucional",
          intro: "Informações gerais sobre a natureza do site, escopo comercial e limites de responsabilidade aplicáveis à navegação.",
          sections: [
            {
              heading: "1. Identificação da HOSHI",
              paragraphs: [
                "Este site pertence à HOSHI, estúdio de desenvolvimento digital e tecnologia com atuação a partir do Rio de Janeiro · Brasil."
              ],
              placeholder: "Dados empresariais pendentes de inclusão: [Razão Social — a preencher] · [CNPJ — a preencher] · [Endereço completo — a preencher] · [E-mail oficial — a preencher]."
            },
            {
              heading: "2. Natureza institucional e comercial",
              paragraphs: [
                "O conteúdo publicado tem caráter exclusivamente informativo e comercial. Nenhuma página deste site constitui consultoria jurídica, contábil ou garantia de resultado financeiro específico."
              ]
            },
            {
              heading: "3. Informações sobre serviços e demonstrações",
              paragraphs: [
                "Descrições de planos, funcionalidades, prazos estimados e módulos avulsos servem como referência inicial. Todo projeto é formalizado mediante proposta comercial própria, com escopo, prazos e condições acordados entre as partes.",
                "Demonstrações identificadas como “Demonstração Conceitual” e dados ilustrativos exibidos em previews do HOSHI LEGAL OS são exemplos visuais para apresentação de interface e não representam clientes ou métricas reais de terceiros."
              ]
            },
            {
              heading: "4. Limitações de responsabilidade",
              paragraphs: [
                "Na extensão permitida pela legislação aplicável, a HOSHI não se responsabiliza por decisões tomadas exclusivamente com base em descrições gerais do site sem contratação e levantamento técnico formal, nem por indisponibilidades de serviços externos integrados."
              ]
            },
            {
              heading: "5. Canais oficiais de contato",
              paragraphs: [
                "Para atendimento comercial, suporte ou solicitações formais, utilize apenas os canais divulgados neste site:"
              ],
              list: [
                "WhatsApp comercial: +55 21 99506-0134",
                "Instagram oficial: @hoshi.sti (https://www.instagram.com/hoshi.sti/)",
                "Localidade: Rio de Janeiro · Brasil"
              ]
            }
          ]
        }
      }
    },

    offersCampaign: {
      name: "HOSHI SPECIAL OFFERS — DEZEMBRO 2026",
      endIso: "2026-12-31T23:59:59-03:00",
      hero: {
        eyebrow: "HOSHI SPECIAL OFFERS — DEZEMBRO 2026",
        title: "O próximo nível do seu negócio começa aqui.",
        subtitle: "Aproveite as condições especiais da HOSHI Legal Tech para desenvolver sua presença digital, modernizar sua empresa e transformar seus processos.",
        highlight: "Sites profissionais a partir de R$ 350,00.",
        complementary: "Websites, landing pages, dashboards, automações e soluções digitais desenvolvidas para empresas e profissionais que buscam eficiência, posicionamento e crescimento."
      },
      webOffers: [
        {
          id: "site-institucional-promocional",
          num: "OFERTA 01",
          title: "Site Institucional Profissional",
          normalPrice: "R$ 2.990,00",
          promoPrice: "R$ 350,00",
          badge: "OFERTA ESPECIAL — R$ 350,00",
          featured: true,
          description: "Desenvolvimento de website institucional para empresas e profissionais que desejam estabelecer uma presença digital profissional.",
          scope: [
            "Até 5 páginas",
            "Design profissional",
            "Layout responsivo",
            "Apresentação institucional",
            "Apresentação de serviços",
            "Formulário de contato",
            "Integração com WhatsApp",
            "SEO básico",
            "Duas rodadas de ajustes"
          ],
          disclaimer: "Sistemas personalizados, áreas restritas, funcionalidades avançadas e integrações complexas não fazem parte deste pacote.",
          ctaLabel: "QUERO MEU SITE"
        },
        {
          id: "reformulacao-modernizacao",
          num: "OFERTA 02",
          title: "Reformulação e Modernização de Site",
          normalPrice: "R$ 2.490,00",
          promoPrice: "R$ 1.790,00",
          badge: "CONDIÇÃO ESPECIAL",
          featured: false,
          description: "Modernização de websites existentes, com melhorias de interface, organização visual, experiência do usuário e apresentação profissional.",
          scope: [],
          disclaimer: null,
          ctaLabel: "CONTRATAR ESTA OFERTA"
        },
        {
          id: "landing-page-premium",
          num: "OFERTA 03",
          title: "Landing Page Premium",
          normalPrice: "R$ 1.490,00",
          promoPrice: "R$ 990,00",
          badge: "CONDIÇÃO ESPECIAL",
          featured: false,
          description: "Página estratégica para apresentação de produtos, serviços e campanhas comerciais.",
          scope: [
            "Design profissional",
            "Layout responsivo",
            "Estrutura comercial",
            "Formulário de conversão",
            "Integração com WhatsApp",
            "Organização estratégica das informações"
          ],
          disclaimer: null,
          ctaLabel: "CONTRATAR ESTA OFERTA"
        },
        {
          id: "pagina-de-captura",
          num: "OFERTA 04",
          title: "Página de Captura",
          normalPrice: "R$ 990,00",
          promoPrice: "R$ 497,00",
          badge: "CONDIÇÃO ESPECIAL",
          featured: false,
          description: "Página objetiva para captação de contatos e geração de oportunidades comerciais.",
          scope: [],
          disclaimer: null,
          ctaLabel: "CONTRATAR ESTA OFERTA"
        },
        {
          id: "otimizacao-velocidade-performance",
          num: "OFERTA 05",
          title: "Otimização de Velocidade e Performance",
          normalPrice: "R$ 790,00",
          promoPrice: "R$ 397,00",
          badge: "CONDIÇÃO ESPECIAL",
          featured: false,
          description: "Otimização técnica de websites existentes, buscando melhorar carregamento, desempenho e experiência de navegação.",
          scope: [],
          disclaimer: null,
          ctaLabel: "CONTRATAR ESTA OFERTA"
        }
      ],
      infrastructure: {
        title: "Sua empresa pronta para estar online.",
        service: "Configuração de Domínio, Hospedagem e SSL",
        previousRef: "R$ 590,00",
        annualPrice: "R$ 800,00",
        description: "Configuração da infraestrutura necessária para disponibilização do website na internet.",
        items: [
          "Configuração de domínio",
          "Configuração de hospedagem",
          "Certificado SSL",
          "Publicação do website",
          "Configuração técnica inicial",
          "Primeiro ano de hospedagem e domínio, conforme disponibilidade e condições do plano contratado"
        ],
        note: "Valor definido pela HOSHI para a modalidade anual de infraestrutura (não representa desconto sobre a referência anterior). Após o primeiro ano, a continuidade depende de renovação conforme as condições vigentes do plano contratado."
      },
      packages: [
        {
          id: "start-digital",
          num: "PACOTE 01",
          title: "START DIGITAL",
          price: "R$ 350,00",
          recommended: false,
          items: [
            "Website institucional promocional",
            "Até 5 páginas",
            "Design responsivo",
            "Formulário",
            "WhatsApp",
            "SEO básico"
          ],
          note: "Infraestrutura contratada separadamente.",
          ctaLabel: "QUERO MEU SITE"
        },
        {
          id: "presenca-digital-completa",
          num: "PACOTE 02",
          title: "PRESENÇA DIGITAL COMPLETA",
          price: "R$ 1.150,00",
          recommended: true,
          items: [
            "Website institucional promocional: R$ 350,00",
            "Configuração de infraestrutura anual: R$ 800,00",
            "Configuração de domínio",
            "Hospedagem do primeiro ano",
            "SSL",
            "Publicação do site"
          ],
          note: "Solução recomendada para quem deseja desenvolver e publicar seu website.",
          ctaLabel: "CONTRATAR ESTA OFERTA"
        },
        {
          id: "gestao-inteligente",
          num: "PACOTE 03",
          title: "GESTÃO INTELIGENTE",
          price: "A partir de R$ 990,00",
          recommended: false,
          items: [
            "Dashboard personalizado",
            "Indicadores empresariais",
            "Visualização de dados",
            "Organização de informações",
            "Painel de acompanhamento"
          ],
          note: "Valor inicial conforme escopo contratado. Projetos mais complexos dependem de orçamento.",
          ctaLabel: "SOLICITAR ORÇAMENTO"
        }
      ],
      customSolutions: {
        title: "Sua empresa pode operar de forma mais inteligente.",
        highlight: "PROJETOS A PARTIR DE R$ 990,00, CONFORME COMPLEXIDADE.",
        items: [
          "Dashboards empresariais",
          "Painéis de gestão",
          "Sistemas personalizados",
          "Automação de processos",
          "Integração entre plataformas",
          "Inteligência artificial aplicada aos negócios",
          "Ferramentas de organização empresarial"
        ],
        note: "Para serviços de automação, integrações e sistemas com escopo específico, realizamos análise e orçamento personalizado."
      },
      maintenance: {
        title: "Sua presença digital não termina na publicação.",
        subtitle: "Modalidades sugeridas de manutenção mensal, sujeitas à confirmação comercial antes da contratação.",
        plans: [
          {
            id: "manutencao-essencial",
            tier: "ESSENCIAL",
            price: "R$ 99,00/mês",
            items: [
              "Atualizações simples",
              "Suporte básico",
              "Acompanhamento técnico dentro do escopo"
            ]
          },
          {
            id: "manutencao-profissional",
            tier: "PROFISSIONAL",
            price: "R$ 199,00/mês",
            items: [
              "Benefícios do plano Essencial",
              "Até 2 horas mensais de alterações",
              "Melhorias simples no website"
            ]
          },
          {
            id: "manutencao-premium",
            tier: "PREMIUM",
            price: "R$ 349,00/mês",
            items: [
              "Benefícios do plano Profissional",
              "Até 5 horas mensais de melhorias",
              "Acompanhamento ampliado"
            ]
          }
        ],
        disclaimers: [
          "A manutenção é opcional.",
          "Horas não utilizadas não são acumulativas.",
          "Funcionalidades novas são orçadas separadamente.",
          "Hospedagem e domínio não estão automaticamente incluídos.",
          "Condições e prazos de atendimento deverão constar no contrato."
        ]
      },
      faqs: [
        {
          q: "O site de R$ 350,00 é um website completo?",
          a: "É um pacote institucional promocional com escopo delimitado de até 5 páginas. Projetos com funcionalidades avançadas são avaliados separadamente."
        },
        {
          q: "A hospedagem está incluída no valor de R$ 350,00?",
          a: "Não. A infraestrutura anual é contratada separadamente pelo valor de R$ 800,00."
        },
        {
          q: "O pacote de R$ 1.150,00 inclui o quê?",
          a: "Desenvolvimento do site institucional promocional e configuração da infraestrutura anual, conforme condições apresentadas."
        },
        {
          q: "O site funciona em celulares?",
          a: "Sim. Os websites promocionais possuem layout responsivo."
        },
        {
          q: "Posso solicitar alterações?",
          a: "Sim. O pacote contempla duas rodadas de ajustes dentro do escopo contratado."
        },
        {
          q: "A hospedagem precisa ser renovada?",
          a: "Sim. Após o primeiro ano, a continuidade depende de renovação conforme as condições vigentes."
        },
        {
          q: "Posso solicitar um sistema personalizado?",
          a: "Sim. A HOSHI desenvolve sistemas e soluções sob medida, mediante análise e orçamento."
        },
        {
          q: "Até quando as ofertas são válidas?",
          a: "As condições desta campanha são válidas para contratações realizadas até 31 de dezembro de 2026, às 23h59, horário de Brasília."
        }
      ]
    }
  };

  global.HOSHI_DATA = HOSHI_DATA;
})(window);
