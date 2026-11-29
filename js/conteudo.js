/**
 * UNTRA PORTFOLIO — Arquivo Central de Configuração
 * =====================================================
 * Edite este arquivo para atualizar todo o conteúdo do site.
 * Suporta strings simples ("Texto") ou bilingues ({ en: "...", "pt-br": "..." }).
 * Idioma padrão: Inglês ("en"), com alternância para Português ("pt-br").
 */

window.CONTEUDO = {

  // Idioma padrão ao abrir o site pela primeira vez ("en" ou "pt-br")
  idiomaPadrao: "en",

  /* ============================================================
     TEXTOS DE INTERFACE (UI / Menu / Botões / Labels)
  ============================================================ */
  ui: {
    en: {
      pageTitle: "Untra — Video Editor & Motion Design",
      metaDescription: "Portfolio of Fernando Untra — Video Editor & Motion Designer",
      skipLink: "Skip to works",
      headerBrandAria: "Back to top",
      headerTimecodeAria: "Scroll timecode",
      navAria: "Main navigation",
      navWorks: "Work",
      navAbout: "About",
      navContact: "Contact",
      langAria: "Switch language",
      heroSectionAria: "Opening — Untra",
      heroCta: "View work",
      heroMarqueeItems: ["Video Editor & Motion Designer", "Motion Design", "Video Editing"],
      worksSectionAria: "Portfolio works",
      worksTitle: "WORK",
      worksSubtitle: "// SELECTED ARCHIVE",
      worksFilterAria: "Filter by category",
      worksFilterAll: "All",
      worksAllCategories: "← All Categories",
      worksViewProjects: "View projects ↗",
      worksCategoriesCount: "06 Categories · Curated Archives",
      worksFeaturedBadge: "FEATURED",
      gateEyebrow: "A PORTFOLIO BY",
      gateVideoLabel: "01 // VIDEO",
      gateVideoTitle: "VIDEO",
      gateVideoSub: "Editing · Motion · VSL · Reels",
      gateVideoCta: "ENTER VIDEO WORK",
      gateDesignLabel: "02 // DESIGN",
      gateDesignTitle: "DESIGN",
      gateDesignSub: "Thumbnails · Visuals · Direction",
      gateDesignCta: "ENTER DESIGN WORK",
      gateBottomSpecs: "VIDEO EDITING · MOTION DESIGN · CREATIVE DIRECTION · BRT (UTC-3)",
      gateEnterBtn: "ENTER",
      gateSelectTag: "SELECT SPECIALIZATION TO ENTER",
      designSectionAria: "Portfolio design works",
      designTitle: "DESIGN WORK",
      designSubtitle: "// SELECTED VISUAL ARCHIVE",
      designMetaBadge: "02 CATEGORIES · 03 PROJECTS · BEFORE & AFTER",
      designTabAll: "ALL CATEGORIES",
      designTabThumbnails: "THUMBNAILS & CONTENT",
      designTabGameArt: "GAME ART & 3D",
      baBefore: "RAW // BEFORE",
      baAfter: "FINAL // AFTER",
      baHint: "◀ DRAG TO COMPARE ▶",
      modeVideo: "VIDEO",
      modeDesign: "DESIGN",
      projectSingular: "project",
      projectPlural: "projects",
      comingSoon: "Coming soon",
      externalBadge: "↗ External",
      externalAriaSuffix: " — opens external link",
      playerAriaSuffix: " — open player",
      aboutSectionAria: "About Fernando Untra",
      aboutTitle: "ABOUT ME",
      aboutPortraitStatus: "AVAILABLE",
      aboutPortraitFooter: "FERNANDO UNTRA • BRT (UTC-3)",
      aboutManifestoTag: "// 02 · MANIFESTO",
      aboutSpecsTitle: "// TRACK RECORD",
      aboutSoftwareTitle: "// SOFTWARE STACK",
      aboutSoftTitle: "// CORE SPECS",
      aboutAvailLabel: "// OPERATIONS",
      aboutStartProjectCta: "START A PROJECT",
      aboutMetricsAria: "Professional metrics",
      aboutToolsAria: "Tools used",
      contactSectionAria: "Get in touch",
      contactEyebrow: "// 03 · CONTACT",
      contactMarqueeItems: ["LET'S WORK TOGETHER", "GET IN TOUCH"],
      contactEmailAria: "Send email",
      copyEmailBtn: "Copy email",
      copyEmailAria: "Copy email address",
      copyEmailSuccess: "COPIED ✓",
      copyDiscordAria: "Copy Discord username",
      copyDiscordSuccess: "COPIED ✓",
      socialAria: "Social links",
      footerBackTop: "Back to top",
      modalAria: "Video player",
      modalClose: "Close",
      modalCloseAria: "Close player",
      modalOpenExternal: "Open on YouTube/Vimeo",
      noscriptWarning: "JavaScript is disabled. Some features will not be available.",
    },
    "pt-br": {
      pageTitle: "Untra — Editor de Vídeo & Motion Design",
      metaDescription: "Portfólio de Fernando Untra — Editor de Vídeo e Motion Designer",
      skipLink: "Pular para os trabalhos",
      headerBrandAria: "Voltar ao início",
      headerTimecodeAria: "Timecode de rolagem",
      navAria: "Navegação principal",
      navWorks: "Trabalhos",
      navAbout: "Sobre",
      navContact: "Contato",
      langAria: "Alterar idioma",
      heroSectionAria: "Abertura — Untra",
      heroCta: "Ver trabalhos",
      heroMarqueeItems: ["Editor de Vídeo & Motion Designer", "Motion Design", "Video Editing"],
      worksSectionAria: "Portfólio de trabalhos",
      worksTitle: "TRABALHOS",
      worksSubtitle: "// ARQUIVO SELECIONADO",
      worksFilterAria: "Filtrar por categoria",
      worksFilterAll: "Todos",
      worksAllCategories: "← Todas as Categorias",
      worksViewProjects: "Ver projetos ↗",
      worksCategoriesCount: "06 Categorias · Arquivo Selecionado",
      worksFeaturedBadge: "DESTAQUE",
      gateEyebrow: "PORTFÓLIO DE",
      gateVideoLabel: "01 // VÍDEO",
      gateVideoTitle: "VÍDEO",
      gateVideoSub: "Edição · Motion · VSL · Reels",
      gateVideoCta: "ENTRAR EM VÍDEO",
      gateDesignLabel: "02 // DESIGN",
      gateDesignTitle: "DESIGN",
      gateDesignSub: "Thumbnails · Visuais · Direção",
      gateDesignCta: "ENTRAR EM DESIGN",
      gateBottomSpecs: "EDIÇÃO DE VÍDEO · MOTION DESIGN · DIREÇÃO CRIATIVA · BRT (UTC-3)",
      gateEnterBtn: "ENTRAR",
      gateSelectTag: "SELECIONE UMA ÁREA PARA ENTRAR",
      designSectionAria: "Portfólio de trabalhos de design",
      designTitle: "DESIGN WORK",
      designSubtitle: "// ARQUIVO VISUAL SELECIONADO",
      designMetaBadge: "02 CATEGORIAS · 03 PROJETOS · ANTES & DEPOIS",
      designTabAll: "TODAS AS CATEGORIAS",
      designTabThumbnails: "THUMBNAILS & CONTEÚDO",
      designTabGameArt: "GAME ART & 3D",
      baBefore: "BRUTO // ANTES",
      baAfter: "FINAL // DEPOIS",
      baHint: "◀ ARRASTE PARA COMPARAR ▶",
      modeVideo: "VÍDEO",
      modeDesign: "DESIGN",
      projectSingular: "projeto",
      projectPlural: "projetos",
      comingSoon: "Em breve",
      externalBadge: "↗ Externo",
      externalAriaSuffix: " — abre link externo",
      playerAriaSuffix: " — abrir player",
      aboutSectionAria: "Sobre Fernando Untra",
      aboutTitle: "SOBRE MIM",
      aboutPortraitStatus: "DISPONÍVEL",
      aboutPortraitFooter: "FERNANDO UNTRA • BRT (UTC-3)",
      aboutManifestoTag: "// 02 · MANIFESTO",
      aboutSpecsTitle: "// RESULTADOS",
      aboutSoftwareTitle: "// SOFTWARE STACK",
      aboutSoftTitle: "// CORE SPECS",
      aboutAvailLabel: "// OPERAÇÃO",
      aboutStartProjectCta: "INICIAR PROJETO",
      aboutMetricsAria: "Métricas profissionais",
      aboutToolsAria: "Ferramentas utilizadas",
      contactSectionAria: "Entre em contato",
      contactEyebrow: "// 03 · CONTATO",
      contactMarqueeItems: ["VAMOS TRABALHAR JUNTOS", "ENTRE EM CONTATO"],
      contactEmailAria: "Enviar e-mail",
      copyEmailBtn: "Copiar e-mail",
      copyEmailAria: "Copiar endereço de e-mail",
      copyEmailSuccess: "COPIADO ✓",
      copyDiscordAria: "Copiar usuário Discord",
      copyDiscordSuccess: "COPIADO ✓",
      socialAria: "Redes sociais",
      footerBackTop: "Voltar ao início",
      modalAria: "Player de vídeo",
      modalClose: "Fechar",
      modalCloseAria: "Fechar player",
      modalOpenExternal: "Abrir no YouTube/Vimeo",
      noscriptWarning: "JavaScript está desativado. Algumas funcionalidades não estarão disponíveis.",
    },
  },

  /* ============================================================
     IDENTIDADE
  ============================================================ */
  identidade: {
    nome: "Fernando",
    nick: "Untra",
    atuacao: {
      en: "Video Editor & Motion Designer",
      "pt-br": "Editor de Vídeo & Motion Designer",
    },
    etiquetaHero: "Video Editor & Motion",

    // Descrição curta exibida no Hero
    apresentacao: {
      en: "Editing with pacing, retention, and cinematic finish for brands, creators, and commercial projects.",
      "pt-br": "Edição com ritmo, retenção e acabamento cinematográfico para marcas, criadores e projetos comerciais.",
    },

    /**
     * FOTOS
     * Coloque as imagens na pasta /img/ e atualize os caminhos abaixo.
     * Deixe em string vazia ("") para exibir o placeholder estilizado.
     */
    fotoHero: "img/fernando.jpg",
    fotoHeroVariant: "img/fernando-variant.png",
    fotoRift: "img/multiverse-shards.jpg",
    fotoSobre: "img/fernando-about.jpg",
    fotoContato: "img/fernando-about.jpg",
  },

  /* ============================================================
     SOBRE / BIO
  ============================================================ */
  sobre: {
    manifestoTitulo: {
      en: "Every frame has intent.",
      "pt-br": "Cada frame tem intenção.",
    },

    /**
     * Bio exibida no card Manifesto (máx. 1–2 termos entre [[...]] em branco puro).
     */
    bio: {
      en: [
        "[[Video editor and motion designer]] crafting visuals built to hook, retain, and convert. I partner with brands, creators, and commercial teams who need more than pretty cuts — they need [[narrative pacing and a cinematic finish]].",
      ],
      "pt-br": [
        "[[Editor de vídeo e motion designer]] criando narrativas visuais feitas para prender, reter e converter. Trabalho com marcas, criadores e projetos comerciais que exigem mais do que cortes bonitos — exigem [[ritmo narrativo e acabamento cinematográfico]].",
      ],
    },

    /**
     * Track Record — 3 colunas internas separadas por divisórias verticais
     */
    metricas: [
      {
        numero: 3,
        sufixo: "+",
        label: { en: "Years", "pt-br": "Anos" },
        detalhe: {
          en: "Editing & motion design",
          "pt-br": "Edição & motion design",
        },
      },
      {
        numero: 150,
        sufixo: "+",
        label: { en: "Projects", "pt-br": "Projetos" },
        detalhe: {
          en: "Delivered worldwide",
          "pt-br": "Entregues para marcas",
        },
      },
      {
        numero: 100,
        sufixo: "M+",
        label: { en: "Views", "pt-br": "Views" },
        detalhe: {
          en: "Across social & YouTube",
          "pt-br": "Em alcance orgânico",
        },
      },
    ],

    // Software Stack exibida com logos oficiais coloridas no Dossiê
    softwareSkills: [
      {
        id: "premiere",
        sigla: "Pr",
        nome: "Adobe Premiere Pro",
        desc: { en: "narrative cuts, rhythmic pacing", "pt-br": "cortes narrativos, ritmo e fluxo" },
      },
      {
        id: "after-effects",
        sigla: "Ae",
        nome: "Adobe After Effects",
        desc: { en: "motion graphics, compositing", "pt-br": "motion graphics, composição" },
      },
      {
        id: "photoshop",
        sigla: "Ps",
        nome: "Adobe Photoshop",
        desc: { en: "thumbnails, compositing assets", "pt-br": "thumbnails, design e recorte" },
      },
      {
        id: "blender",
        sigla: "3D",
        nome: "Blender 3D",
        desc: { en: "3D scenes, CGI & spatial motion", "pt-br": "cenas 3D, CGI e motion espacial" },
      },
      {
        id: "fl-studio",
        sigla: "FL",
        nome: "FL Studio",
        desc: { en: "sound design, beat & audio mix", "pt-br": "sound design, beats e mixagem" },
      },
    ],

    // Soft Skills exibidas no Dossiê
    softSkills: [
      { en: "Retention & Storytelling", "pt-br": "Retenção & Storytelling" },
      { en: "Rhythm & Musical Sync", "pt-br": "Ritmo & Sync Musical" },
      { en: "Fast Turnaround", "pt-br": "Agilidade na Entrega" },
      { en: "Creative Direction", "pt-br": "Direção Criativa" },
    ],

    // Mantido por compatibilidade
    ferramentas: [
      "Adobe Premiere Pro",
      "Adobe After Effects",
      "Adobe Photoshop",
      "Blender 3D",
      "FL Studio",
    ],

    // Disponibilidade e prazos exibidos em formato HUD
    disponibilidade: {
      en: "Short-form: 12h–24h • Long-form: up to 72h • 5 PM – 1 AM BRT",
      "pt-br": "Short-form: 12h–24h • Long-form: até 72h • 17h – 01h BRT",
    },
  },

  /* ============================================================
     CONTATO
  ============================================================ */
  contato: {
    email: "untrabusiness@gmail.com",
    discord: "untraep",

    chamada: {
      en: "Got a project in mind?",
      "pt-br": "Tem um projeto em mente?",
    },
    subtexto: {
      en: "Reach out via email or Discord. I reply fast — usually the same day.",
      "pt-br": "Me chame pelo e-mail ou Discord. Respondo rápido — geralmente no mesmo dia.",
    },

    redes: [
      {
        nome: "Instagram",
        url: "https://www.instagram.com/seufeh/",
        icone: "instagram",
      },
      {
        nome: "TikTok",
        url: "https://www.tiktok.com/@seufeh",
        icone: "tiktok",
      },
      {
        nome: "YouTube",
        url: "https://youtube.com/",
        icone: "youtube",
      },
    ],
  },

  /* ============================================================
     PROJETOS / PORTFÓLIO (6 CATEGORIAS · GRADE INTERATIVA 3x2)
  ============================================================ */
  categorias: [

    /* ----------------------------------------------------------
       CATEGORIA 1: Video Sales Letter (vsl)
    ---------------------------------------------------------- */
    {
      id: "vsl",
      nome: { en: "Video Sales Letter", "pt-br": "Video Sales Letter" },
      tagline: { en: "Direct Response, Retention & Conversion Hooks", "pt-br": "Resposta Direta, Retenção & Conversão" },
      estilo: "vermelho",
      capaAnimada: {
        mp4: "img/covers/vsl.mp4",
        poster: "img/covers/vsl-poster.jpg",
        gif: "img/covers/vsl.gif",
      },
      videos: [
        {
          titulo: { en: "Sales Letter I — Narrative Hook", "pt-br": "Sales Letter I — Gancho Narrativo" },
          tipo: "youtube",
          url: "B9OmSKPYkGU",
          proporcao: "16:9",
          capa: "img/vsl-01.jpg",
          cliente: { en: "Direct Response", "pt-br": "Resposta Direta" },
          ano: "",
          descricao: "",
          cleanPlayer: true,
          destaque: true,
        },
        {
          titulo: { en: "Sales Letter II — Value Framing", "pt-br": "Sales Letter II — Dinâmica Visual" },
          tipo: "youtube",
          url: "DPlQQ7pUaV4",
          proporcao: "16:9",
          capa: "img/vsl-02.jpg",
          cliente: { en: "High Retention", "pt-br": "Alta Retenção" },
          ano: "",
          descricao: "",
          cleanPlayer: true,
          destaque: false,
        },
        {
          titulo: { en: "Sales Letter III — Editorial Cut", "pt-br": "Sales Letter III — Corte Editorial" },
          tipo: "youtube",
          url: "zANoGqciQUg",
          proporcao: "16:9",
          capa: "img/vsl-03.jpg",
          cliente: { en: "Studio Motion", "pt-br": "Estúdio & Motion" },
          ano: "",
          descricao: "",
          cleanPlayer: true,
          destaque: false,
        },
      ],
    },

    /* ----------------------------------------------------------
       CATEGORIA 2: Commercial / Promotional (promotional)
    ---------------------------------------------------------- */
    {
      id: "promotional",
      nome: { en: "Commercial / Promotional", "pt-br": "Comercial / Promocional" },
      tagline: { en: "Brand Films, Product Launches & High-End Ads", "pt-br": "Filmes Institucionais, Campanhas & Lançamentos" },
      estilo: "vermelho",
      capaAnimada: {
        mp4: "img/covers/promotional.mp4",
        poster: "img/covers/promotional-poster.jpg",
        gif: "img/covers/promotional.gif",
      },
      videos: [
        {
          titulo: { en: "Tilore // Brand & Apparel Promo", "pt-br": "Tilore // Moda Urbana & Promo" },
          tipo: "youtube",
          url: "H6xm9ukDT2M",
          proporcao: "9:16",
          capa: "",
          cliente: { en: "Tilore Streetwear", "pt-br": "Tilore Streetwear" },
          ano: 2024,
          descricao: {
            en: "Dynamic promotional vertical edit showcasing fashion and urban apparel with rhythmic cuts and energetic transitions.",
            "pt-br": "Edição promocional vertical dinâmica destacando moda urbana com cortes rítmicos e transições enérgicas.",
          },
          cleanPlayer: true,
          destaque: true,
        },
        {
          titulo: { en: "Fretadojá // Institutional & Mobility", "pt-br": "Fretadojá // Institucional & Mobilidade" },
          tipo: "youtube",
          url: "gNxE_RC0yss",
          proporcao: "16:9",
          capa: "",
          cliente: { en: "Fretadojá", "pt-br": "Fretadojá" },
          ano: 2024,
          descricao: {
            en: "Corporate promotional film highlighting modern corporate mobility, intelligent transit, and logistics solutions.",
            "pt-br": "Filme institucional e comercial destacando soluções de mobilidade corporativa inteligente e logística de transporte.",
          },
          cleanPlayer: true,
          destaque: false,
        },
        {
          titulo: { en: "VIG FULL // Commercial Campaign", "pt-br": "VIG FULL // Campanha Comercial" },
          tipo: "youtube",
          url: "Bew85ny6hFY",
          proporcao: "16:9",
          capa: "",
          cliente: { en: "VIG", "pt-br": "VIG" },
          ano: 2024,
          descricao: {
            en: "High-impact commercial video produced with cinematic motion graphics and high retention pacing.",
            "pt-br": "Vídeo comercial de alto impacto produzido com motion design cinematográfico e retenção focada em conversão.",
          },
          cleanPlayer: true,
          destaque: false,
        },
      ],
    },

    /* ----------------------------------------------------------
       CATEGORIA 3: Long-Form (longform)
    ---------------------------------------------------------- */
    {
      id: "longform",
      nome: { en: "Long-Form", "pt-br": "Vídeos Longos" },
      tagline: { en: "YouTube Documentaries, Visual Podcasts & Episodic", "pt-br": "Documentários para YouTube, Podcasts & Séries" },
      estilo: "preto",
      capaAnimada: {
        mp4: "img/covers/longform.mp4",
        poster: "img/covers/longform-poster.jpg",
        gif: "img/covers/longform.gif",
      },
      videos: [
        {
          titulo: { en: "Taxas e Pacotes Negados // Analysis & Narrative", "pt-br": "Taxas e Pacotes Negados // Análise & Storytelling" },
          tipo: "youtube",
          url: "N3Mlp2MRYTs",
          proporcao: "16:9",
          capa: "",
          cliente: { en: "YouTube Long-Form", "pt-br": "YouTube Vídeo Longo" },
          ano: 2024,
          descricao: {
            en: "Engaging educational long-form edit exploring import fees, customs hurdles, and logistics with dynamic infographics.",
            "pt-br": "Edição longa explicativa e dinâmica sobre taxas alfandegárias, retenções e logística com infográficos claros.",
          },
          cleanPlayer: true,
          destaque: true,
        },
        {
          titulo: { en: "Malas de Viagem CSSBuy // Unboxing & Haul", "pt-br": "Malas de Viagem CSSBuy // Unboxing & Haul" },
          tipo: "youtube",
          url: "E8Z18FLPtr0",
          proporcao: "16:9",
          capa: "",
          cliente: { en: "Haul & Review", "pt-br": "Haul & Review" },
          ano: 2024,
          descricao: {
            en: "Complete travel luggage review and unboxing edit with B-roll transitions, text overlays, and narrative flow.",
            "pt-br": "Review e unboxing completo de malas de viagem com cortes fluidos, overlays de texto e narrativa leve.",
          },
          cleanPlayer: true,
          destaque: false,
        },
        {
          titulo: { en: "Bolsa e Carteira CSSBuy // Fashion & Retention", "pt-br": "Bolsa e Carteira CSSBuy // Haul de Moda & Retenção" },
          tipo: "youtube",
          url: "T_YRgYwjSsg",
          proporcao: "16:9",
          capa: "",
          cliente: { en: "Fashion Haul", "pt-br": "Haul de Moda" },
          ano: 2024,
          descricao: {
            en: "Product haul showcasing accessories with close-up macro shots, smooth sound design, and consistent audience pacing.",
            "pt-br": "Apresentação detalhada de acessórios com planos aproximados, sonorização imersiva e retenção constante.",
          },
          cleanPlayer: true,
          destaque: false,
        },
        {
          titulo: { en: "Unboxing Tiger CSSBuy // High-Paced Delivery", "pt-br": "Unboxing Tiger CSSBuy // Ritmo & Motion" },
          tipo: "youtube",
          url: "1fzj51g0DwI",
          proporcao: "16:9",
          capa: "",
          cliente: { en: "Streetwear Unboxing", "pt-br": "Unboxing Streetwear" },
          ano: 2024,
          descricao: {
            en: "Flagship unboxing video paired with the custom 3D high-CTR thumbnail, dynamic pacing, and comedic punch-ins.",
            "pt-br": "Vídeo de unboxing principal que acompanha a thumbnail 3D de alto CTR, ritmo dinâmico e cortes expressivos.",
          },
          cleanPlayer: true,
          destaque: false,
        },
      ],
    },

    /* ----------------------------------------------------------
       CATEGORIA 4: Short-Form (shortform)
    ---------------------------------------------------------- */
    {
      id: "shortform",
      nome: { en: "Short-Form (Reels & TikTok)", "pt-br": "Short-Form (Reels & TikTok)" },
      tagline: { en: "Fast-Paced Viral Edits, Kinetic Typography & Hooks", "pt-br": "Cortes Virais, Tipografia Cinética & Ganchos Rápidos" },
      estilo: "vermelho",
      capaAnimada: {
        mp4: "img/covers/shortform.mp4",
        poster: "img/covers/shortform-poster.jpg",
        gif: "img/covers/shortform.gif",
      },
      videos: [
        {
          titulo: { en: "High-Impact Reel // Kinetic Motion & Cuts", "pt-br": "Reel de Alto Impacto // Motion Cinético & Cortes" },
          tipo: "embed",
          url: "https://www-ccv.adobe.io/v1/player/ccv/3bI4EVKEknm/embed?bgcolor=%23191919&lazyLoading=true&api_key=BehancePro2View",
          proporcao: "9:16",
          capa: "img/reels-01.jpg",
          cliente: "Reels / TikTok",
          ano: 2024,
          descricao: {
            en: "Fast-paced vertical edit featuring dynamic zooms, kinetic text animation, sound design, and high retention pacing.",
            "pt-br": "Edição vertical dinâmica com zooms rápidos, tipografia cinética, sound design e ritmo de altíssima retenção.",
          },
          cleanPlayer: false,
          destaque: true,
        },
        {
          titulo: { en: "Viral Short // Rhythm & Transitions", "pt-br": "Short Viral // Ritmo & Transições Criativas" },
          tipo: "embed",
          url: "https://www-ccv.adobe.io/v1/player/ccv/CfsHTpDMGHU/embed?bgcolor=%23191919&lazyLoading=true&api_key=BehancePro2View",
          proporcao: "9:16",
          capa: "img/reels-02.jpg",
          cliente: "Reels / TikTok",
          ano: 2024,
          descricao: {
            en: "Retention-engineered short-form content with beat-synced motion graphics and punchy visual hooks.",
            "pt-br": "Conteúdo short-form projetado para retenção com motion graphics no beat e ganchos visuais marcantes.",
          },
          cleanPlayer: false,
          destaque: false,
        },
        {
          titulo: { en: "Social Teaser // Visual Narrative & Sound", "pt-br": "Teaser Social // Narrativa Visual & Áudio" },
          tipo: "embed",
          url: "https://www-ccv.adobe.io/v1/player/ccv/HjvyWm2cpd3/embed?bgcolor=%23191919&lazyLoading=true&api_key=BehancePro2View",
          proporcao: "9:16",
          capa: "img/reels-03.jpg",
          cliente: "Reels / TikTok",
          ano: 2024,
          descricao: {
            en: "Punchy short-form storytelling cut for high mobile engagement, bold color contrast, and seamless looping.",
            "pt-br": "Storytelling ágil para mobile com contraste de cores marcante, transições invisíveis e loop perfeito.",
          },
          cleanPlayer: false,
          destaque: false,
        },
        {
          titulo: { en: "The Last of Us // Lore & Motion Edit", "pt-br": "The Last of Us // Curiosidade & Motion" },
          tipo: "local",
          url: "img/reels-04.mp4",
          proporcao: "9:16",
          capa: "img/reels-04.jpg",
          cliente: "Reels / TikTok",
          ano: 2025,
          descricao: {
            en: "Dynamic vertical storytelling exploring The Last of Us and Cordyceps lore with animated grid motion, visual cutaways, and rhythmic captions.",
            "pt-br": "Edição vertical dinâmica explorando a lore de The Last of Us e Cordyceps com grid animado, inserções visuais e legendas rítmicas.",
          },
          cleanPlayer: false,
          destaque: false,
        },
      ],
    },

    /* ----------------------------------------------------------
       CATEGORIA 5: Gameplay (gameplay)
    ---------------------------------------------------------- */
    {
      id: "gameplay",
      nome: { en: "Gameplay", "pt-br": "Gameplay" },
      tagline: { en: "Montages, High-Octane Fragmovies & Stream Highlights", "pt-br": "Montagens, Fragmovies & Melhores Momentos" },
      estilo: "vermelho",
      capaAnimada: {
        mp4: "img/covers/gameplay.mp4",
        poster: "img/covers/gameplay-poster.jpg",
        gif: "img/covers/gameplay.gif",
      },
      videos: [
        {
          titulo: { en: "Pennywise Roblox // Suspense & Sound Design", "pt-br": "Pennywise Roblox // Suspense & Sound Design" },
          tipo: "youtube",
          url: "ZLViCt5wHuA",
          proporcao: "16:9",
          capa: "",
          cliente: { en: "Roblox Gaming", "pt-br": "Roblox Gaming" },
          ano: 2024,
          descricao: {
            en: "Atmospheric horror gameplay edit featuring tension building, custom SFX mixing, dynamic zoom-ins, and pacing.",
            "pt-br": "Edição atmosférica de gameplay com construção de tensão, mixagem sonora imersiva e zooms dinâmicos.",
          },
          cleanPlayer: true,
          destaque: true,
        },
        {
          titulo: { en: "Stumble Guys // Fast-Paced Comedy & Cuts", "pt-br": "Stumble Guys // Cortes Rápidos & Comédia" },
          tipo: "youtube",
          url: "_Q_YNCJQq6k",
          proporcao: "16:9",
          capa: "",
          cliente: { en: "Party Gaming", "pt-br": "Party Gaming" },
          ano: 2024,
          descricao: {
            en: "High-energy gameplay montage filled with comedic sound effects, tracking memes, and fast-paced retention cuts.",
            "pt-br": "Montagem eletrizante de gameplay recheada de efeitos cômicos, sincronização rítmica e cortes rápidos.",
          },
          cleanPlayer: true,
          destaque: false,
        },
        {
          titulo: { en: "FNAF: Doom // Cinematic Horror Highlights", "pt-br": "FNAF: Doom // Destaques Cinematográficos de Terror" },
          tipo: "youtube",
          url: "tYOPBfhMK7M",
          proporcao: "16:9",
          capa: "",
          cliente: { en: "Horror Gameplay", "pt-br": "Horror Gameplay" },
          ano: 2024,
          descricao: {
            en: "Cinematic horror gameplay compilation featuring beat-synced jumpscares, color grading, and custom audio layers.",
            "pt-br": "Compilação de gameplay de terror com jumpscares no beat, color grading sombrio e camadas sonoras personalizadas.",
          },
          cleanPlayer: true,
          destaque: false,
        },
        {
          titulo: { en: "Crab Game // Velocity Ramps & Chaotic Timing", "pt-br": "Crab Game // Curvas de Velocidade & Timing Cômico" },
          tipo: "youtube",
          url: "6KDHDGlBIzA",
          proporcao: "16:9",
          capa: "",
          cliente: { en: "Competitive Gaming", "pt-br": "Gaming Competitivo" },
          ano: 2024,
          descricao: {
            en: "Fast and punchy multiplayer highlight reel with camera shakes, velocity curve ramping, and comedic timing.",
            "pt-br": "Highlights caóticos de multiplayer com curvas de velocidade, screen shakes e timing cômico afiado.",
          },
          cleanPlayer: true,
          destaque: false,
        },
      ],
    },

    /* ----------------------------------------------------------
       CATEGORIA 6: Motion Design / Visualizers (visualizers)
    ---------------------------------------------------------- */
    {
      id: "visualizers",
      nome: { en: "Visualizers & Music Videos", "pt-br": "Visualizers & Clipes Musicais" },
      tagline: { en: "Loop Screens, Audio Reactives & Official Music Videos", "pt-br": "Loop Screens, Telas Reativas & Clipes Musicais Oficiais" },
      estilo: "preto",
      capaAnimada: {
        mp4: "img/covers/visualizers.mp4",
        poster: "img/covers/visualizers-poster.jpg",
        gif: "img/covers/visualizers.gif",
      },
      videos: [
        {
          titulo: { en: "Haiuk, Untra - Vibe Especial // Visualizer", "pt-br": "Haiuk, Untra - Vibe Especial // Visualizer" },
          tipo: "youtube",
          url: "EwMbVKOJgfQ",
          proporcao: "16:9",
          capa: "",
          cliente: { en: "Haiuk & Untra", "pt-br": "Haiuk & Untra" },
          ano: 2024,
          descricao: {
            en: "Official hypnotic loop screen visualizer with audio-reactive glow, rhythmic pulsing, and neon aesthetics.",
            "pt-br": "Visualizer oficial em loop contínuo com iluminação reativa ao beat, pulsação sonora e estética neon.",
          },
          cleanPlayer: true,
          destaque: true,
        },
        {
          titulo: { en: "UNTRA - Desce // Official Loop Screen", "pt-br": "UNTRA - Desce // Loop Screen Oficial" },
          tipo: "youtube",
          url: "FHwVuqmtedg",
          proporcao: "16:9",
          capa: "",
          cliente: { en: "Untra Records", "pt-br": "Untra Records" },
          ano: 2024,
          descricao: {
            en: "Atmospheric loop screen visualizer synchronizing 3D visuals, typography, and trap beat rhythm.",
            "pt-br": "Loop screen visualizer atmosférico com animação gráfica contínua sincronizada ao beat de trap.",
          },
          cleanPlayer: true,
          destaque: false,
        },
        {
          titulo: { en: "ST - Perguntam Como Faz Hit // Visualizer", "pt-br": "ST - Perguntam Como Faz Hit // Visualizer" },
          tipo: "youtube",
          url: "a_zf9V3yKec",
          proporcao: "16:9",
          capa: "",
          cliente: { en: "ST", "pt-br": "ST" },
          ano: 2024,
          descricao: {
            en: "Motion design visualizer featuring stylized typography, chromatic aberration, and particle effects.",
            "pt-br": "Motion visualizer com tipografia estilizada, aberração cromática e partículas dinâmicas.",
          },
          cleanPlayer: true,
          destaque: false,
        },
        {
          titulo: { en: "Nemez // Vertical Visualizer Loop", "pt-br": "Nemez // Visualizer Loop Vertical" },
          tipo: "youtube",
          url: "x89pCkyBrAQ",
          proporcao: "9:16",
          capa: "",
          cliente: { en: "Nemez", "pt-br": "Nemez" },
          ano: 2024,
          descricao: {
            en: "Vertical 9:16 loop screen tailored for mobile music releases, TikTok sounds, and Instagram Reels promo.",
            "pt-br": "Loop screen vertical 9:16 otimizado para lançamentos musicais em Reels, TikTok e Shorts.",
          },
          cleanPlayer: true,
          destaque: false,
        },
        {
          titulo: { en: "ST - Blocos em cima de Blocos ft. sheff_G1 // Music Video", "pt-br": "ST - Blocos em cima de Blocos ft. sheff_G1 // Clipe Oficial" },
          tipo: "youtube",
          url: "Wci9s5GGDOI",
          proporcao: "16:9",
          capa: "",
          cliente: { en: "ST ft. sheff_G1", "pt-br": "ST ft. sheff_G1" },
          ano: 2024,
          descricao: {
            en: "Official music video with aggressive sync cuts, film grain, speed ramping, and tactical street grading.",
            "pt-br": "Videoclipe oficial com cortes rítmicos agressivos, granulação de película, speed ramping e color grading urbano.",
          },
          cleanPlayer: true,
          destaque: false,
        },
        {
          titulo: { en: "ST - CHANEL // Official Music Video", "pt-br": "ST - CHANEL // Clipe Oficial" },
          tipo: "youtube",
          url: "srVAhsOOa8k",
          proporcao: "16:9",
          capa: "",
          cliente: { en: "ST", "pt-br": "ST" },
          ano: 2024,
          descricao: {
            en: "Cinematic trap music video featuring smooth camera movements, speed ramps, and stylized night palette.",
            "pt-br": "Clipe de trap com movimentação fluida de câmera, acelerações rítmicas e paleta noturna estilizada.",
          },
          cleanPlayer: true,
          destaque: false,
        },
      ],
    },

  ],

  /* ============================================================
     DESIGN WORK (PORTFÓLIO DE DESIGN & VISUAIS)
  ============================================================ */
  design: {
    titulo: { en: "DESIGN WORK", "pt-br": "DESIGN WORK" },
    subtitulo: { en: "// SELECTED VISUAL ARCHIVE", "pt-br": "// ARQUIVO VISUAL SELECIONADO" },
    badge: { en: "02 CATEGORIES · 03 PROJECTS · BEFORE & AFTER", "pt-br": "02 CATEGORIAS · 03 PROJETOS · ANTES & DEPOIS" },
    categorias: [
      {
        id: "thumbnails",
        nome: { en: "Thumbnails & Content Creation", "pt-br": "Thumbnails & Criação de Conteúdo" },
        tagline: { en: "High-CTR YouTube Packaging, Retention Visuals & Digital Composition", "pt-br": "Embalagem Visual para YouTube, Alto CTR & Composição Digital" },
        projetos: [
          {
            id: "thumb-unboxing",
            categoriaId: "thumbnails",
            titulo: { en: "YouTube Thumbnail // Tiger Unboxing", "pt-br": "Thumbnail de YouTube // Unboxing Tiger" },
            categoria: { en: "Thumbnails & Content", "pt-br": "Thumbnails & Conteúdo" },
            tag: "HIGH-CTR THUMBNAIL",
            aspect: "16:9",
            ano: 2025,
            descricao: {
              en: "Full transformation from raw mobile room capture to high-retention YouTube packaging: precision cutout, 3D element integration, punchy typographic hierarchy, and cinematic lighting grading.",
              "pt-br": "Transformação completa de foto bruta de celular em embalagem visual de alta retenção: recorte de precisão, iluminação tridimensional, inserção de elementos 3D (caixa personalizada), color grading cinematográfico e tipografia de alto impacto.",
            },
            before: "img/design/thumb-unboxing-before.jpg",
            after: "img/design/thumb-unboxing-after.jpg",
          },
        ],
      },
      {
        id: "gameart",
        nome: { en: "Game Art & 3D Composition", "pt-br": "Game Art & Composição 3D" },
        tagline: { en: "3D Character Lighting, Shading, Scene VFX & Multiverse Key Art", "pt-br": "Iluminação 3D de Personagens, Shading, VFX de Cena & Key Art" },
        projetos: [
          {
            id: "gameart-fortnite",
            categoriaId: "gameart",
            titulo: { en: "Fortnite Trio // 3D Lighting & Shading", "pt-br": "Fortnite Trio // Iluminação & Shading 3D" },
            categoria: { en: "Game Art & 3D", "pt-br": "Game Art & 3D" },
            tag: "3D SCENE & LIGHTING",
            aspect: "16:9",
            ano: 2025,
            descricao: {
              en: "Raw 3D character staging transformed with studio key lighting, volumetric rim lights, atmospheric depth, metallic shader highlights on Catwoman's leather suit, and color grading tailored for game art.",
              "pt-br": "Cena 3D com personagens do Fortnite (Aura, Mulher-Gato e Camuflada): iluminação customizada de estúdio, rim lights com destaque volumétrico, reflexos metálicos na roupa de couro e color grading atmosférico para game art.",
            },
            before: "img/design/gameart-fortnite-before.jpg",
            after: "img/design/gameart-fortnite-after.jpg",
          },
          {
            id: "gameart-spiderman",
            categoriaId: "gameart",
            titulo: { en: "Spider-Verse Multiverse // 3D Key Art & VFX", "pt-br": "Spider-Verse Multiverso // Key Art & VFX 3D" },
            categoria: { en: "Game Art & 3D", "pt-br": "Game Art & 3D" },
            tag: "3D COMPOSITING & VFX",
            aspect: "16:9",
            ano: 2025,
            descricao: {
              en: "Cinematic multiverse composition: 3D character poses (Tom Holland, Miles Morales, Gwen Stacy, Tobey Maguire, Andrew Garfield, Doctor Strange) elevated with digital battle damage, cosmic nebulae, glowing portal particle bursts, and lunar lighting.",
              "pt-br": "Composição cinematográfica multiverso: modelos 3D dos Homens-Aranha e Doutor Estranho elevados com pintura digital de ferimentos, iluminação volumétrica, nebulosa cósmica, portais mágicos com faíscas reativas e lua em alta fidelidade.",
            },
            before: "img/design/gameart-spiderman-before.png",
            after: "img/design/gameart-spiderman-after.jpg",
          },
        ],
      },
    ],
    // Array plano mantido para retrocompatibilidade
    projetos: [
      {
        id: "thumb-unboxing",
        categoriaId: "thumbnails",
        titulo: { en: "YouTube Thumbnail // Tiger Unboxing", "pt-br": "Thumbnail de YouTube // Unboxing Tiger" },
        categoria: { en: "Thumbnails & Content", "pt-br": "Thumbnails & Conteúdo" },
        tag: "HIGH-CTR THUMBNAIL",
        aspect: "16:9",
        ano: 2025,
        descricao: {
          en: "Full transformation from raw mobile room capture to high-retention YouTube packaging: precision cutout, 3D element integration, punchy typographic hierarchy, and cinematic lighting grading.",
          "pt-br": "Transformação completa de foto bruta de celular em embalagem visual de alta retenção: recorte de precisão, iluminação tridimensional, inserção de elementos 3D (caixa personalizada), color grading cinematográfico e tipografia de alto impacto.",
        },
        before: "img/design/thumb-unboxing-before.jpg",
        after: "img/design/thumb-unboxing-after.jpg",
      },
      {
        id: "gameart-fortnite",
        categoriaId: "gameart",
        titulo: { en: "Fortnite Trio // 3D Lighting & Shading", "pt-br": "Fortnite Trio // Iluminação & Shading 3D" },
        categoria: { en: "Game Art & 3D", "pt-br": "Game Art & 3D" },
        tag: "3D SCENE & LIGHTING",
        aspect: "16:9",
        ano: 2025,
        descricao: {
          en: "Raw 3D character staging transformed with studio key lighting, volumetric rim lights, atmospheric depth, metallic shader highlights on Catwoman's leather suit, and color grading tailored for game art.",
          "pt-br": "Cena 3D com personagens do Fortnite (Aura, Mulher-Gato e Camuflada): iluminação customizada de estúdio, rim lights com destaque volumétrico, reflexos metálicos na roupa de couro e color grading atmosférico para game art.",
        },
        before: "img/design/gameart-fortnite-before.jpg",
        after: "img/design/gameart-fortnite-after.jpg",
      },
      {
        id: "gameart-spiderman",
        categoriaId: "gameart",
        titulo: { en: "Spider-Verse Multiverse // 3D Key Art & VFX", "pt-br": "Spider-Verse Multiverso // Key Art & VFX 3D" },
        categoria: { en: "Game Art & 3D", "pt-br": "Game Art & 3D" },
        tag: "3D COMPOSITING & VFX",
        aspect: "16:9",
        ano: 2025,
        descricao: {
          en: "Cinematic multiverse composition: 3D character poses (Tom Holland, Miles Morales, Gwen Stacy, Tobey Maguire, Andrew Garfield, Doctor Strange) elevated with digital battle damage, cosmic nebulae, glowing portal particle bursts, and lunar lighting.",
          "pt-br": "Composição cinematográfica multiverso: modelos 3D dos Homens-Aranha e Doutor Estranho elevados com pintura digital de ferimentos, iluminação volumétrica, nebulosa cósmica, portais mágicos com faíscas reativas e lua em alta fidelidade.",
        },
        before: "img/design/gameart-spiderman-before.png",
        after: "img/design/gameart-spiderman-after.jpg",
      },
    ],
  },

};
