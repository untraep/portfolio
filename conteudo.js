/**
 * UNTRA PORTFOLIO — Arquivo Central de Configuração
 * =====================================================
 * Edite este arquivo para atualizar todo o conteúdo do site.
 * Não é necessário mexer em app.js ou index.html para mudar textos,
 * fotos, projetos ou dados de contato.
 */

window.CONTEUDO = {

  /* ============================================================
     IDENTIDADE
  ============================================================ */
  identidade: {
    nome: "Fernando",
    nick: "Untra",
    atuacao: "Editor de Vídeo & Motion Designer",
    etiquetaHero: "Video Editor & Motion",

    // Descrição curta exibida no Hero
    apresentacao: "Edição com ritmo, retenção e acabamento cinematográfico para marcas, criadores e projetos comerciais.",

    /**
     * FOTOS
     * Coloque as imagens na pasta /img/ e atualize os caminhos abaixo.
     * Deixe em string vazia ("") para exibir o placeholder estilizado.
     *
     * fotoHero: retrato 3:4 — aparece no Hero (lado direito)
     * fotoSobre: retrato 4:5 — aparece na seção Sobre
     * fotoContato: retrato 3:4 — aparece na seção Contato (menor)
     */
    fotoHero: "",
    fotoSobre: "",
    fotoContato: "",
  },

  /* ============================================================
     SOBRE / BIO
  ============================================================ */
  sobre: {
    /**
     * Bio exibida na seção Sobre.
     * Use [[texto]] para destacar trechos com sublinhado dourado animado.
     * Exemplo: "Sou [[editor de vídeo]] com foco em [[retenção]]."
     */
    bio: [
      "[[Editor de vídeo e motion designer]] com foco em conteúdo que prende, impacta e converte.",
      "Trabalho com [[marcas, criadores e projetos comerciais]] que precisam de mais do que cortes bonitos — precisam de [[ritmo, storytelling e acabamento profissional]].",
      "Do [[short-form]] que para o scroll ao [[long-form]] que mantém a audiência até o fim, cada frame é pensado com intenção.",
    ],

    /**
     * Métricas em destaque
     * numero: valor final da contagem animada
     * sufixo: símbolo ou texto após o número (ex: "+", "k", "%")
     * label: rótulo abaixo do número
     */
    metricas: [
      { numero: 3, sufixo: "+", label: "Anos de experiência" },
      { numero: 150, sufixo: "+", label: "Projetos entregues" },
      { numero: 100, sufixo: "M+", label: "Visualizações geradas" },
    ],

    // Ferramentas exibidas como pills
    ferramentas: [
      "Adobe Premiere Pro",
      "Adobe After Effects",
      "DaVinci Resolve",
      "CapCut Pro",
      "Audition",
    ],

    // Disponibilidade e prazos exibidos em bloco destacado
    disponibilidade: "Short-form: 12h a 24h · Long-form: até 72h · Atendimento: 17h às 01h (BRT)",
  },

  /* ============================================================
     CONTATO
  ============================================================ */
  contato: {
    /**
     * E-mail principal — substitua pelo seu e-mail real.
     * O site divide automaticamente antes do "@" para quebra visual.
     */
    email: "contato@untra.com",

    // Discord — só o nome de usuário, sem o "#" ou "discord.gg/"
    discord: "untraep",

    // Chamada e subtexto da seção de contato
    chamada: "Tem um projeto em mente?",
    subtexto: "Me chame pelo e-mail ou Discord. Respondo rápido — geralmente no mesmo dia.",

    /**
     * Redes sociais
     * Preencha o campo "url" com o link completo da sua rede.
     * Para ocultar uma rede, remova o objeto ou deixe url: "".
     * Ícones disponíveis do Lucide: instagram, youtube, globe (Behance/site).
     */
    redes: [
      {
        nome: "Instagram",
        url: "https://instagram.com/",   // ← substitua pelo seu @
        icone: "instagram",
      },
      {
        nome: "YouTube",
        url: "https://youtube.com/",     // ← substitua pelo seu canal
        icone: "youtube",
      },
      {
        nome: "Behance",
        url: "https://behance.net/",     // ← substitua pelo seu perfil
        icone: "globe",
      },
    ],
  },

  /* ============================================================
     PROJETOS / PORTFÓLIO
  ============================================================ */
  /**
   * Categorias de projetos.
   *
   * Cada categoria tem:
   *   id:        string única, sem espaços (usado como âncora)
   *   nome:      nome exibido
   *   estilo:    "vermelho" ou "preto" (cor da faixa do capítulo)
   *   videos:    array de objetos de vídeo (veja formato abaixo)
   *
   * Formato de cada vídeo:
   *   titulo:    string — título do projeto
   *   tipo:      "youtube" | "vimeo" | "local" | "externo"
   *   url:       string — ID do YouTube/Vimeo, caminho do .mp4 local, ou URL externa
   *   proporcao: "16:9" | "9:16" | "1:1"
   *   capa:      string — caminho da imagem de capa (opcional; deixe "" para auto)
   *   cliente:   string — nome do cliente (opcional)
   *   ano:       number — ano do projeto (opcional)
   *   descricao: string — descrição curta exibida no modal (opcional)
   *   destaque:  boolean — se true, o card ocupa largura total (primeiro horizontal)
   *
   * Tipos de URL:
   *   - YouTube: coloque apenas o ID do vídeo (ex: "dQw4w9WgXcQ")
   *   - Vimeo: coloque apenas o ID numérico (ex: "123456789")
   *   - Local: caminho relativo ao index.html (ex: "videos/meu-video.mp4")
   *   - Externo: URL completa — abre em nova aba, não abre modal
   */
  categorias: [

    /* ----------------------------------------------------------
       CATEGORIA 1: Comercial & Corporativo
    ---------------------------------------------------------- */
    {
      id: "comercial",
      nome: "Comercial & Corporativo",
      estilo: "vermelho",
      videos: [
        {
          titulo: "Projeto em Destaque 01",
          tipo: "youtube",
          url: "",             // ← coloque o ID do YouTube aqui
          proporcao: "16:9",
          capa: "",
          cliente: "Cliente A",
          ano: 2024,
          descricao: "Vídeo comercial produzido para campanha de lançamento de produto. Edição dinâmica com motion graphics integrados.",
          destaque: true,
        },
        {
          titulo: "Institucional Corporativo",
          tipo: "youtube",
          url: "",             // ← coloque o ID do YouTube aqui
          proporcao: "16:9",
          capa: "",
          cliente: "Cliente B",
          ano: 2024,
          descricao: "Vídeo institucional para apresentação da marca em eventos e redes sociais.",
          destaque: false,
        },
        {
          titulo: "Campanha de Produto",
          tipo: "youtube",
          url: "",             // ← coloque o ID do YouTube aqui
          proporcao: "16:9",
          capa: "",
          cliente: "Cliente C",
          ano: 2025,
          descricao: "Campanha de lançamento com foco em storytelling e identidade visual da marca.",
          destaque: false,
        },
      ],
    },

    /* ----------------------------------------------------------
       CATEGORIA 2: Long-form (YouTube / 15–20 min)
    ---------------------------------------------------------- */
    {
      id: "longform",
      nome: "Long-form",
      estilo: "preto",
      videos: [
        {
          titulo: "Documentário / Vlog Longo 01",
          tipo: "youtube",
          url: "",             // ← coloque o ID do YouTube aqui
          proporcao: "16:9",
          capa: "",
          cliente: "",
          ano: 2024,
          descricao: "Edição de vídeo longo com estrutura narrativa, cortes rítmicos e trilha sonora sincronizada. Duração: ~18 min.",
          destaque: true,
        },
        {
          titulo: "Podcast Visual Editado",
          tipo: "youtube",
          url: "",             // ← coloque o ID do YouTube aqui
          proporcao: "16:9",
          capa: "",
          cliente: "",
          ano: 2024,
          descricao: "Edição de podcast com múltiplas câmeras, textos animados e cortes de impacto para retenção.",
          destaque: false,
        },
        {
          titulo: "Série de Conteúdo — Ep. 01",
          tipo: "youtube",
          url: "",             // ← coloque o ID do YouTube aqui
          proporcao: "16:9",
          capa: "",
          cliente: "",
          ano: 2025,
          descricao: "Primeiro episódio de série com identidade visual própria, abertura animada e edição padronizada.",
          destaque: false,
        },
      ],
    },

    /* ----------------------------------------------------------
       CATEGORIA 3: Short-form (Reels / TikTok / Trailers)
    ---------------------------------------------------------- */
    {
      id: "shortform",
      nome: "Short-form",
      estilo: "vermelho",
      videos: [
        {
          titulo: "Reel de Impacto 01",
          tipo: "youtube",
          url: "",             // ← coloque o ID do YouTube aqui
          proporcao: "9:16",
          capa: "",
          cliente: "",
          ano: 2024,
          descricao: "Reel otimizado para Instagram e TikTok com edição rítmica, transições criativas e legendas animadas.",
          destaque: false,
        },
        {
          titulo: "TikTok Viral — Corte Rápido",
          tipo: "youtube",
          url: "",             // ← coloque o ID do YouTube aqui
          proporcao: "9:16",
          capa: "",
          cliente: "",
          ano: 2024,
          descricao: "Edição de corte rápido com sincronização musical, zoom dramático e texto animado.",
          destaque: false,
        },
        {
          titulo: "Trailer de Lançamento",
          tipo: "youtube",
          url: "",             // ← coloque o ID do YouTube aqui
          proporcao: "16:9",
          capa: "",
          cliente: "",
          ano: 2025,
          descricao: "Trailer de 60s para lançamento de produto/evento com ritmo cinematográfico e motion design.",
          destaque: false,
        },
      ],
    },

    /* ----------------------------------------------------------
       CATEGORIA 4: Motion Design
    ---------------------------------------------------------- */
    {
      id: "motion",
      nome: "Motion Design",
      estilo: "preto",
      videos: [
        {
          titulo: "Intro / Abertura Animada",
          tipo: "youtube",
          url: "",             // ← coloque o ID do YouTube aqui
          proporcao: "16:9",
          capa: "",
          cliente: "",
          ano: 2024,
          descricao: "Abertura animada para canal do YouTube com identidade visual consistente e transições suaves.",
          destaque: true,
        },
        {
          titulo: "Motion Graphics — Logo Reveal",
          tipo: "youtube",
          url: "",             // ← coloque o ID do YouTube aqui
          proporcao: "1:1",
          capa: "",
          cliente: "",
          ano: 2024,
          descricao: "Animação de logotipo para uso em redes sociais e apresentações comerciais.",
          destaque: false,
        },
        {
          titulo: "Infográfico Animado",
          tipo: "youtube",
          url: "",             // ← coloque o ID do YouTube aqui
          proporcao: "16:9",
          capa: "",
          cliente: "",
          ano: 2025,
          descricao: "Infográfico animado para apresentação de dados de forma visual e dinâmica.",
          destaque: false,
        },
      ],
    },

  ],

};
