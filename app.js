/**
 * UNTRA PORTFOLIO — app.js
 * Renderização dinâmica + Animações GSAP/Lenis
 */

(function () {
  'use strict';

  /* ============================================================
     0. VERIFICAÇÕES INICIAIS
  ============================================================ */
  if (!window.CONTEUDO) {
    console.error('[Untra] window.CONTEUDO não encontrado. Verifique conteudo.js');
    return;
  }

  const C = window.CONTEUDO;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ============================================================
     1. HELPERS
  ============================================================ */
  function qs(sel, ctx = document) { return ctx.querySelector(sel); }
  function qsa(sel, ctx = document) { return [...ctx.querySelectorAll(sel)]; }

  function el(tag, attrs = {}, ...children) {
    const e = document.createElement(tag);
    Object.entries(attrs).forEach(([k, v]) => {
      if (k === 'className') e.className = v;
      else if (k === 'dataset') Object.entries(v).forEach(([dk, dv]) => e.dataset[dk] = dv);
      else if (k === 'innerHTML') e.innerHTML = v;
      else e.setAttribute(k, v);
    });
    children.forEach(c => {
      if (typeof c === 'string') e.appendChild(document.createTextNode(c));
      else if (c) e.appendChild(c);
    });
    return e;
  }

  function formatTimecode(seconds, fps = 24) {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = Math.floor(seconds % 60);
    const f = Math.floor((seconds % 1) * fps);
    return [h, m, s, f].map(n => String(n).padStart(2, '0')).join(':');
  }

  function getYoutubeThumbnail(id) {
    return `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`;
  }

  function getYoutubeEmbedUrl(id) {
    return `https://www.youtube.com/embed/${id}?autoplay=1&rel=0&modestbranding=1`;
  }

  function getVimeoEmbedUrl(id) {
    return `https://player.vimeo.com/video/${id}?autoplay=1&color=E5B84B`;
  }

  function copyToClipboard(text, feedbackEl, msg = 'Copiado!') {
    navigator.clipboard.writeText(text).then(() => {
      feedbackEl.textContent = msg;
      feedbackEl.style.opacity = '1';
      setTimeout(() => {
        feedbackEl.style.opacity = '0';
        setTimeout(() => { feedbackEl.textContent = ''; }, 300);
      }, 2000);
    }).catch(() => {
      // Fallback
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.cssText = 'position:fixed;opacity:0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      feedbackEl.textContent = msg;
      feedbackEl.style.opacity = '1';
      setTimeout(() => {
        feedbackEl.style.opacity = '0';
        setTimeout(() => { feedbackEl.textContent = ''; }, 300);
      }, 2000);
    });
  }

  /* ============================================================
     2. RENDERIZAÇÃO DO CONTEÚDO
  ============================================================ */

  /* --- 2.1 Hero --- */
  function renderHero() {
    const id = C.identidade;

    // Fotos
    const heroRetrato = qs('#heroRetrato');
    const heroPlaceholder = qs('#heroRetratoPlaceholder');
    if (id.fotoHero) {
      heroRetrato.src = id.fotoHero;
      heroRetrato.style.display = 'block';
      if (heroPlaceholder) heroPlaceholder.classList.add('hidden');
    } else {
      heroRetrato.style.display = 'none';
    }

    // Descrição
    const descEl = qs('#heroDescricao');
    if (descEl) descEl.textContent = id.apresentacao;

    // Marquee Hero — duplicado para loop infinito
    const marqueeEl = qs('#heroMarquee');
    if (marqueeEl) {
      const textos = [
        id.atuacao, '·', 'Motion Design', '·', 'Video Editing', '·',
        id.atuacao, '·', 'Motion Design', '·', 'Video Editing', '·',
        id.atuacao, '·', 'Motion Design', '·', 'Video Editing', '·',
        id.atuacao, '·', 'Motion Design', '·', 'Video Editing', '·',
      ];
      // Render duplicado para seamless loop
      const fragment = document.createDocumentFragment();
      [0, 1].forEach(() => {
        const wrap = el('span', { className: 'marquee__item' });
        textos.forEach((t, i) => {
          if (t === '·') {
            wrap.appendChild(el('span', { className: 'marquee__sep' }, '·'));
          } else {
            wrap.appendChild(document.createTextNode(t));
          }
          if (i < textos.length - 1 && t !== '·' && textos[i + 1] !== '·') {
            wrap.appendChild(document.createTextNode(' '));
          }
        });
        fragment.appendChild(wrap);
      });
      marqueeEl.appendChild(fragment);
    }
  }

  /* --- 2.2 Trabalhos --- */
  function renderTrabalhos() {
    const categoriasEl = qs('#trabalhosCategorias');
    const filtrosEl = qs('#trabalhosFiltros');
    if (!categoriasEl || !filtrosEl) return;

    C.categorias.forEach((cat, catIdx) => {
      // Pill de filtro
      const totalVideos = cat.videos.length;
      const pill = el('a', {
        className: 'filtro-pill',
        href: `#cat-${cat.id}`,
        'data-section': cat.id,
      });
      pill.innerHTML = `${cat.nome} <span class="filtro-pill__count">${totalVideos}</span>`;
      filtrosEl.appendChild(pill);

      // Capítulo
      const capitulo = el('div', {
        className: 'capitulo',
        id: `cat-${cat.id}`,
      });

      // Faixa do capítulo
      const faixaClass = `capitulo__faixa capitulo__faixa--${cat.estilo}`;
      const numStr = `#${String(catIdx + 1).padStart(2, '0')}`;
      const faixa = el('div', { className: faixaClass });
      faixa.innerHTML = `
        <span class="capitulo__num">${numStr}</span>
        <span class="capitulo__nome">${cat.nome}</span>
        <span class="capitulo__count">${totalVideos} projeto${totalVideos !== 1 ? 's' : ''}</span>
      `;
      capitulo.appendChild(faixa);

      // Painel de vídeos
      const painel = el('div', { className: 'capitulo__painel' });

      // Detectar se todos são verticais (para carrossel no mobile)
      const todosVerticais = cat.videos.every(v => v.proporcao === '9:16');
      const gridClass = `videos-grid${todosVerticais ? ' videos-grid--carrossel' : ''}`;
      const grid = el('div', { className: gridClass });

      cat.videos.forEach((vid, vidIdx) => {
        const card = renderVideoCard(vid, vidIdx === 0, cat);
        grid.appendChild(card);
      });

      painel.appendChild(grid);
      capitulo.appendChild(painel);
      categoriasEl.appendChild(capitulo);
    });
  }

  function renderVideoCard(vid, isPrimeiro, cat) {
    const propMap = { '16:9': 'horizontal', '9:16': 'vertical', '1:1': 'quadrado' };
    const propClass = propMap[vid.proporcao] || 'horizontal';

    let cardClasses = `video-card video-card--${propClass}`;
    if (isPrimeiro && propClass === 'horizontal') cardClasses += ' video-card--primeiro';
    if (vid.tipo === 'externo') cardClasses += ' video-card--externo';

    const hasContent = vid.url && vid.url.trim() !== '';
    const isExterno = vid.tipo === 'externo';

    const card = el('div', {
      className: cardClasses,
      role: isExterno ? 'link' : 'button',
      tabindex: '0',
      'aria-label': `${vid.titulo}${isExterno ? ' — abre link externo' : ' — abrir player'}`,
      dataset: {
        tipo: vid.tipo,
        url: vid.url || '',
        titulo: vid.titulo,
        proporcao: vid.proporcao,
        categoria: cat.nome,
        cliente: vid.cliente || '',
        ano: vid.ano || '',
        descricao: vid.descricao || '',
      },
    });

    if (!hasContent) {
      // "Projeto em breve" placeholder
      card.innerHTML = `
        <div class="video-card__breve">
          <i data-lucide="film" style="width:32px;height:32px;opacity:.3"></i>
          <span class="video-card__breve-label">Projeto em breve</span>
        </div>
        <div class="video-card__info">
          <span class="video-card__titulo">${vid.titulo}</span>
        </div>
      `;
      card.style.cursor = 'default';
      return card;
    }

    // Thumbnail
    let thumbSrc = vid.capa || '';
    if (!thumbSrc && vid.tipo === 'youtube' && vid.url) {
      thumbSrc = getYoutubeThumbnail(vid.url);
    }

    if (thumbSrc) {
      const img = el('img', {
        className: 'video-card__thumb',
        src: thumbSrc,
        alt: vid.titulo,
        loading: 'lazy',
      });
      card.appendChild(img);
    } else {
      // Sem thumb: fundo grafite com ícone
      const placeholder = el('div', { className: 'video-card__breve' });
      placeholder.innerHTML = `<i data-lucide="play-circle" style="width:40px;height:40px;opacity:.3"></i>`;
      card.appendChild(placeholder);
    }

    // Vídeo de prévia local (hover mudo)
    if (vid.tipo === 'local' && vid.url) {
      const preview = el('video', {
        className: 'video-card__preview',
        src: vid.url,
        muted: '',
        loop: '',
        playsinline: '',
        preload: 'none',
      });
      card.appendChild(preview);
    }

    // Overlay gradiente
    card.appendChild(el('div', { className: 'video-card__overlay' }));

    // Info (título + play)
    const info = el('div', { className: 'video-card__info' });
    const tituloEl = el('span', { className: 'video-card__titulo' }, vid.titulo);
    info.appendChild(tituloEl);

    if (!isExterno) {
      const playBtn = el('div', { className: 'video-card__play', 'aria-hidden': 'true' });
      playBtn.innerHTML = `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>`;
      info.appendChild(playBtn);
    }

    card.appendChild(info);

    // Badge externo
    if (isExterno) {
      card.appendChild(el('span', { className: 'video-card__badge-externo' }, '↗ Externo'));
    }

    // Eventos
    if (isExterno && vid.url) {
      card.addEventListener('click', () => window.open(vid.url, '_blank', 'noopener,noreferrer'));
      card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); window.open(vid.url, '_blank', 'noopener,noreferrer'); } });
    } else if (hasContent) {
      card.addEventListener('click', () => abrirModal(vid));
      card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); abrirModal(vid); } });

      // Preview de vídeo local no hover (desktop)
      if (vid.tipo === 'local' && !('ontouchstart' in window)) {
        const previewEl = qs('.video-card__preview', card);
        if (previewEl) {
          let previewTimeout;
          card.addEventListener('mouseenter', () => {
            previewTimeout = setTimeout(() => {
              previewEl.load();
              previewEl.play().catch(() => {});
            }, 200);
          });
          card.addEventListener('mouseleave', () => {
            clearTimeout(previewTimeout);
            previewEl.pause();
            previewEl.src = '';
          });
        }
      }
    }

    return card;
  }

  /* --- 2.3 Sobre --- */
  function renderSobre() {
    const s = C.sobre;
    const id = C.identidade;

    // Foto sobre
    const sobreRetrato = qs('#sobreRetrato');
    const sobrePlaceholder = qs('#sobreRetratoPlaceholder');
    if (id.fotoSobre) {
      sobreRetrato.src = id.fotoSobre;
      sobreRetrato.style.display = 'block';
      if (sobrePlaceholder) sobrePlaceholder.classList.add('hidden');
    } else {
      sobreRetrato.style.display = 'none';
    }

    // Bio com marcações [[texto]]
    const bioEl = qs('#sobreBio');
    if (bioEl && s.bio) {
      bioEl.innerHTML = s.bio.map(paragrafo => {
        const html = paragrafo.replace(/\[\[(.+?)\]\]/g, (_, txt) => `<mark>${txt}</mark>`);
        return `<p>${html}</p>`;
      }).join('');
    }

    // Métricas
    const metricasEl = qs('#sobreMetricas');
    if (metricasEl && s.metricas) {
      metricasEl.innerHTML = s.metricas.map(m => `
        <div class="metrica" data-target="${m.numero}">
          <span class="metrica__numero" data-count="0">0<span class="metrica__sufixo">${m.sufixo || ''}</span></span>
          <span class="metrica__label">${m.label}</span>
        </div>
      `).join('');
    }

    // Ferramentas
    const ferramentasEl = qs('#sobreFerramentas');
    if (ferramentasEl && s.ferramentas) {
      ferramentasEl.innerHTML = s.ferramentas.map(f =>
        `<span class="ferramenta-pill">${f}</span>`
      ).join('');
    }

    // Disponibilidade
    const dispEl = qs('#sobreDisponibilidadeTexto');
    if (dispEl) dispEl.textContent = s.disponibilidade;
  }

  /* --- 2.4 Contato --- */
  function renderContato() {
    const ct = C.contato;
    const id = C.identidade;

    // Chamada e subtexto
    const chamadaEl = qs('#contatoChamada');
    if (chamadaEl) chamadaEl.textContent = ct.chamada;
    const subtextoEl = qs('#contatoSubtexto');
    if (subtextoEl) subtextoEl.textContent = ct.subtexto;

    // E-mail gigante — divide antes do @
    const emailLink = qs('#contatoEmailLink');
    const parte1 = qs('#contatoEmailParte1');
    const parte2 = qs('#contatoEmailParte2');
    if (emailLink && ct.email) {
      emailLink.href = `mailto:${ct.email}`;
      const parts = ct.email.split('@');
      if (parte1) parte1.textContent = parts[0];
      if (parte2) parte2.textContent = '@' + (parts[1] || '');
    }

    // Copiar e-mail
    const copiarEmailBtn = qs('#copiarEmailBtn');
    const emailFeedback = qs('#contatoFeedback');
    if (copiarEmailBtn && emailFeedback) {
      copiarEmailBtn.addEventListener('click', () => copyToClipboard(ct.email, emailFeedback, '✓ E-mail copiado!'));
    }

    // Discord
    const discordNick = qs('#contatoDiscordNick');
    const copiarDiscordBtn = qs('#copiarDiscordBtn');
    const discordFeedback = qs('#contatoDiscordFeedback');
    if (discordNick) discordNick.textContent = ct.discord;
    if (copiarDiscordBtn && discordFeedback) {
      copiarDiscordBtn.addEventListener('click', () => copyToClipboard(ct.discord, discordFeedback, '✓ Copiado!'));
    }

    // Redes sociais
    const redesEl = qs('#contatoRedes');
    if (redesEl && ct.redes) {
      ct.redes.filter(r => r.url).forEach(r => {
        const link = el('a', {
          className: 'rede-link',
          href: r.url,
          target: '_blank',
          rel: 'noopener noreferrer',
          'aria-label': r.nome,
        });
        link.innerHTML = `<i data-lucide="${r.icone}" aria-hidden="true"></i> ${r.nome}`;
        redesEl.appendChild(link);
      });
    }

    // Foto contato
    const contatoFoto = qs('#contatoFoto');
    const contatoFotoPlaceholder = qs('#contatoFotoPlaceholder');
    if (id.fotoContato) {
      contatoFoto.src = id.fotoContato;
      contatoFoto.style.display = 'block';
      if (contatoFotoPlaceholder) contatoFotoPlaceholder.classList.add('hidden');
    } else {
      contatoFoto.style.display = 'none';
    }

    // Marquee contato
    const contatoMarquee = qs('#contatoMarquee');
    if (contatoMarquee) {
      const textos = ['Vamos trabalhar juntos', '·', 'Entre em contato', '·',
        'Vamos trabalhar juntos', '·', 'Entre em contato', '·',
        'Vamos trabalhar juntos', '·', 'Entre em contato', '·',
        'Vamos trabalhar juntos', '·', 'Entre em contato', '·'];
      [0, 1].forEach(() => {
        const span = el('span', { className: 'marquee__item' });
        textos.forEach((t, i) => {
          if (t === '·') {
            span.appendChild(el('span', { className: 'marquee__sep' }, '·'));
          } else {
            span.appendChild(document.createTextNode(t));
          }
          if (i < textos.length - 1) span.appendChild(document.createTextNode(' '));
        });
        contatoMarquee.appendChild(span);
      });
    }
  }

  /* --- 2.5 Rodapé --- */
  function renderRodape() {
    const copy = qs('#rodapeCopy');
    if (copy) {
      const ano = new Date().getFullYear();
      copy.textContent = `© ${ano} ${C.identidade.nome} · ${C.identidade.nick}`;
    }
  }

  /* ============================================================
     3. MODAL DE VÍDEO
  ============================================================ */
  const modal = qs('#modalPlayer');
  let modalOrigem = null;
  let lenisInstance = null;

  function abrirModal(vid) {
    if (!modal) return;
    modalOrigem = document.activeElement;

    // Meta
    qs('#modalCategoria').textContent = vid.categoria || '';
    qs('#modalAno').textContent = vid.ano || '';
    qs('#modalTitulo').textContent = vid.titulo || '';
    qs('#modalDescricao').textContent = vid.descricao || '';

    // Wrapper de proporção
    const wrap = qs('#modalVideoWrap');
    wrap.className = 'modal-player__video-wrap';
    const propClassMap = { '16:9': '16-9', '9:16': '9-16', '1:1': '1-1' };
    wrap.classList.add(`modal-player__video-wrap--${propClassMap[vid.proporcao] || '16-9'}`);
    wrap.innerHTML = '';

    // Montar player
    if (vid.tipo === 'youtube') {
      const iframe = el('iframe', {
        src: getYoutubeEmbedUrl(vid.url),
        title: vid.titulo,
        allow: 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture',
        allowfullscreen: '',
        loading: 'lazy',
      });
      wrap.appendChild(iframe);

      // Link externo YouTube
      const externoLink = qs('#modalExterno');
      if (externoLink) {
        externoLink.href = `https://www.youtube.com/watch?v=${vid.url}`;
        externoLink.style.display = 'inline-flex';
      }
    } else if (vid.tipo === 'vimeo') {
      const iframe = el('iframe', {
        src: getVimeoEmbedUrl(vid.url),
        title: vid.titulo,
        allow: 'autoplay; fullscreen; picture-in-picture',
        allowfullscreen: '',
        loading: 'lazy',
      });
      wrap.appendChild(iframe);

      const externoLink = qs('#modalExterno');
      if (externoLink) {
        externoLink.href = `https://vimeo.com/${vid.url}`;
        externoLink.style.display = 'inline-flex';
      }
    } else if (vid.tipo === 'local') {
      const video = el('video', {
        src: vid.url,
        controls: '',
        autoplay: '',
        playsinline: '',
      });
      wrap.appendChild(video);

      const externoLink = qs('#modalExterno');
      if (externoLink) externoLink.style.display = 'none';
    }

    // Pausar Lenis
    if (lenisInstance) lenisInstance.stop();

    modal.showModal();
    document.body.style.overflow = 'hidden';

    // Foco no botão fechar
    setTimeout(() => {
      const fecharBtn = qs('#modalFechar', modal);
      if (fecharBtn) fecharBtn.focus();
    }, 50);
  }

  function fecharModal() {
    if (!modal || !modal.open) return;

    // Parar vídeos
    qsa('iframe, video', modal).forEach(el => {
      if (el.tagName === 'IFRAME') {
        const src = el.src;
        el.src = '';
        el.src = src; // Reset para parar
        el.src = '';
      } else {
        el.pause();
      }
    });

    modal.close();
    document.body.style.overflow = '';

    // Retomar Lenis
    if (lenisInstance) lenisInstance.start();

    // Devolver foco
    if (modalOrigem && typeof modalOrigem.focus === 'function') {
      setTimeout(() => modalOrigem.focus(), 50);
    }
  }

  function setupModal() {
    const fecharBtn = qs('#modalFechar');
    if (fecharBtn) fecharBtn.addEventListener('click', fecharModal);

    if (modal) {
      // Fechar ao clicar no backdrop
      modal.addEventListener('click', e => {
        const rect = modal.getBoundingClientRect();
        const isBackdrop = (
          e.clientX < rect.left || e.clientX > rect.right ||
          e.clientY < rect.top || e.clientY > rect.bottom
        );
        if (isBackdrop) fecharModal();
      });

      // Fechar com Escape (nativo do dialog, mas garantimos Lenis)
      modal.addEventListener('cancel', fecharModal);
    }
  }

  /* ============================================================
     4. LENIS + GSAP SCROLLTRIGGER
  ============================================================ */
  function initLenis() {
    if (!window.Lenis) return;

    lenisInstance = new Lenis({
      lerp: 0.08,
      smoothWheel: true,
      syncTouch: false,
    });

    // Integração com GSAP ticker
    if (window.gsap && window.ScrollTrigger) {
      gsap.registerPlugin(ScrollTrigger);

      gsap.ticker.add((time) => {
        lenisInstance.raf(time * 1000);
      });

      gsap.ticker.lagSmoothing(0);

      lenisInstance.on('scroll', ScrollTrigger.update);
    }

    return lenisInstance;
  }

  /* ============================================================
     5. HEADER — Timecode, Playhead, Scroll
  ============================================================ */
  function setupHeader() {
    const header = qs('#header');
    const timecodeEl = qs('#headerTimecode');
    const playheadEl = qs('#headerPlayhead');
    const totalDuration = 90; // 1m30s simulado

    function updateHeader() {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progresso = docHeight > 0 ? Math.min(scrollTop / docHeight, 1) : 0;

      // Playhead
      if (playheadEl) playheadEl.style.width = `${progresso * 100}%`;

      // Timecode
      if (timecodeEl) {
        const tempoAtual = progresso * totalDuration;
        timecodeEl.textContent = formatTimecode(tempoAtual);
      }

      // Fundo translúcido após 40px
      if (header) {
        if (scrollTop > 40) header.classList.add('is-scrolled');
        else header.classList.remove('is-scrolled');
      }

      // Nav link ativo
      qsa('.header__nav-link').forEach(link => {
        const id = link.getAttribute('href').replace('#', '');
        const sec = qs(`#${id}`);
        if (sec) {
          const rect = sec.getBoundingClientRect();
          if (rect.top <= 80 && rect.bottom > 80) {
            link.classList.add('is-ativo');
          } else {
            link.classList.remove('is-ativo');
          }
        }
      });
    }

    window.addEventListener('scroll', updateHeader, { passive: true });
    updateHeader();
  }

  /* ============================================================
     6. TIMECODE DO HUD (tempo real)
  ============================================================ */
  function setupHudTimecode() {
    const hudTimecode = qs('#hudTimecode');
    if (!hudTimecode) return;

    let startTime = performance.now();

    function atualizar() {
      const elapsed = (performance.now() - startTime) / 1000;
      hudTimecode.textContent = formatTimecode(elapsed);
      requestAnimationFrame(atualizar);
    }

    requestAnimationFrame(atualizar);
  }

  /* ============================================================
     7. ANIMAÇÕES GSAP
  ============================================================ */
  function initAnimacoes() {
    if (!window.gsap || !window.ScrollTrigger) return;

    gsap.registerPlugin(ScrollTrigger);

    /* ---- 7.1 Timeline de abertura (Hero) ---- */
    if (!reducedMotion) {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

      // Feixe de luz inicial
      const beamEl = document.createElement('div');
      beamEl.style.cssText = `
        position:fixed;inset:0;z-index:999;pointer-events:none;
        background:linear-gradient(135deg,rgba(229,184,75,0.15) 0%,rgba(200,16,46,0.1) 50%,transparent 100%);
        opacity:0;
      `;
      document.body.appendChild(beamEl);

      tl
        .to(beamEl, { opacity: 1, duration: 0.3 })
        .to(beamEl, { opacity: 0, duration: 0.5, onComplete: () => beamEl.remove() }, '+=0.1')

        // Pretítulo
        .to('.hero__pretitulo', { opacity: 1, y: 0, duration: 0.6 }, '-=0.2')

        // Letras do título em cascata
        .fromTo('.hero__titulo-palavra',
          { y: '110%', opacity: 0 },
          { y: '0%', opacity: 1, stagger: 0.08, duration: 0.8, ease: 'power4.out' },
          '-=0.3'
        )

        // Descrição e CTA
        .to('.hero__descricao', { opacity: 1, y: 0, duration: 0.6 }, '-=0.4')
        .to('.hero__ctas', { opacity: 1, y: 0, duration: 0.5 }, '-=0.3')

        // Visual
        .to('.hero__visual', { opacity: 1, duration: 0.1 }, '-=0.8')
        .fromTo('#heroRetratoWrap', { scale: 1.08 }, { scale: 1, duration: 1.2, ease: 'power3.out' }, '-=0.7')

        // Cantoneiras HUD enquadrando
        .to('.hud__canto', { opacity: 1, stagger: 0.1, duration: 0.4, ease: 'power2.out' }, '-=0.6')

        // Adesivo
        .to('.hero__adesivo', {
          opacity: 1,
          scale: 1,
          rotation: -4,
          duration: 0.5,
          ease: 'back.out(1.7)',
        }, '-=0.3')

        // Selo
        .to('.hero__selo', { opacity: 1, duration: 0.4 }, '-=0.2');

      // Inicializar estados (já definidos no CSS como opacity:0)
      gsap.set(['.hero__descricao', '.hero__ctas', '.hero__pretitulo'], { y: 20 });
    } else {
      // Sem animação — mostrar tudo imediatamente
      gsap.set(['.hero__pretitulo', '.hero__titulo-palavra', '.hero__descricao',
        '.hero__ctas', '.hero__visual', '.hud__canto', '.hero__adesivo', '.hero__selo'],
        { opacity: 1, y: 0, scale: 1 });
    }

    /* ---- 7.2 Parallax no retrato do Hero ---- */
    if (!reducedMotion) {
      ScrollTrigger.create({
        trigger: '.hero',
        start: 'top top',
        end: 'bottom top',
        scrub: 1,
        onUpdate: self => {
          gsap.set('#heroRetratoWrap', { y: self.progress * 60 });
        },
      });
    }

    /* ---- 7.3 Títulos de seção em cascata ---- */
    if (!reducedMotion) {
      qsa('.secao-titulo').forEach(titulo => {
        const chars = titulo.textContent.split('');
        titulo.innerHTML = chars.map(c =>
          c === ' ' ? ' ' : `<span class="char" style="display:inline-block;overflow:hidden"><span style="display:inline-block">${c}</span></span>`
        ).join('');

        const spans = qsa('.char > span', titulo);

        gsap.fromTo(spans,
          { y: '110%' },
          {
            y: '0%',
            stagger: 0.03,
            duration: 0.7,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: titulo,
              start: 'top 85%',
            },
          }
        );
      });
    }

    /* ---- 7.4 Cards de vídeo com stagger ---- */
    if (!reducedMotion) {
      qsa('.capitulo').forEach(cap => {
        const cards = qsa('.video-card', cap);
        gsap.fromTo(cards,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            stagger: 0.08,
            duration: 0.6,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: cap,
              start: 'top 80%',
            },
          }
        );
      });
    }

    /* ---- 7.5 Sublinhados da bio ---- */
    if (!reducedMotion) {
      ScrollTrigger.create({
        trigger: '#sobreBio',
        start: 'top 75%',
        onEnter: () => {
          qsa('#sobreBio mark').forEach((mark, i) => {
            setTimeout(() => mark.classList.add('animado'), i * 150);
          });
        },
      });
    }

    /* ---- 7.6 Contagem de métricas ---- */
    if (!reducedMotion) {
      ScrollTrigger.create({
        trigger: '#sobreMetricas',
        start: 'top 80%',
        once: true,
        onEnter: () => {
          qsa('.metrica', qs('#sobreMetricas')).forEach(metrica => {
            const target = parseInt(metrica.dataset.target, 10);
            const numEl = qs('.metrica__numero', metrica);
            const sufixo = qs('.metrica__sufixo', metrica);
            const sufixoTexto = sufixo ? sufixo.outerHTML : '';

            const obj = { val: 0 };
            gsap.to(obj, {
              val: target,
              duration: 2,
              ease: 'power2.out',
              snap: { val: 1 },
              onUpdate: () => {
                numEl.innerHTML = Math.round(obj.val) + sufixoTexto;
              },
            });
          });
        },
      });
    } else {
      // Sem animação: mostrar valores finais
      qsa('.metrica').forEach(metrica => {
        const target = parseInt(metrica.dataset.target, 10);
        const numEl = qs('.metrica__numero', metrica);
        const sufixo = qs('.metrica__sufixo', metrica);
        if (numEl) numEl.innerHTML = target + (sufixo ? sufixo.outerHTML : '');
      });
    }

    /* ---- 7.7 Velocidade do marquee com scroll ---- */
    if (!reducedMotion && lenisInstance) {
      let marqueeSpeed = 1;
      const marquees = qsa('.hero__marquee, .contato__marquee');

      lenisInstance.on('scroll', ({ velocity }) => {
        const spd = 1 + Math.abs(velocity) * 0.3;
        marqueeSpeed = spd;
        marquees.forEach(m => {
          m.style.animationPlayState = 'running';
          // Ajuste de velocidade via duration
          const base = m.classList.contains('contato__marquee') ? 25 : 20;
          m.style.animationDuration = `${Math.max(5, base / spd)}s`;
        });
      });
    }

    /* ---- 7.8 Microinterações 3D nos cards (desktop fino) ---- */
    if (!reducedMotion && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      qsa('.video-card').forEach(card => {
        const quickX = gsap.quickTo(card, 'rotateY', { duration: 0.4, ease: 'power3.out' });
        const quickY = gsap.quickTo(card, 'rotateX', { duration: 0.4, ease: 'power3.out' });

        card.addEventListener('mousemove', e => {
          const rect = card.getBoundingClientRect();
          const cx = rect.left + rect.width / 2;
          const cy = rect.top + rect.height / 2;
          const dx = (e.clientX - cx) / (rect.width / 2);
          const dy = (e.clientY - cy) / (rect.height / 2);

          quickX(dx * 6);
          quickY(-dy * 6);
        });

        card.addEventListener('mouseleave', () => {
          quickX(0);
          quickY(0);
        });

        gsap.set(card, { transformPerspective: 600, transformOrigin: 'center center' });
      });
    }

    /* ---- 7.9 Efeito magnético nos botões principais ---- */
    if (!reducedMotion && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      qsa('.btn--primario, .btn--pill').forEach(btn => {
        const quickX = gsap.quickTo(btn, 'x', { duration: 0.4, ease: 'power3.out' });
        const quickY = gsap.quickTo(btn, 'y', { duration: 0.4, ease: 'power3.out' });

        btn.addEventListener('mousemove', e => {
          const rect = btn.getBoundingClientRect();
          const cx = rect.left + rect.width / 2;
          const cy = rect.top + rect.height / 2;
          quickX((e.clientX - cx) * 0.3);
          quickY((e.clientY - cy) * 0.3);
        });

        btn.addEventListener('mouseleave', () => {
          quickX(0);
          quickY(0);
        });
      });
    }
  }

  /* ============================================================
     8. TRANSIÇÃO DE CORTE CINEMATOGRÁFICO
  ============================================================ */
  function setupTransicoes() {
    const overlay = qs('#cutOverlay');
    const faixa = qs('.cut-overlay__faixa');
    if (!overlay || !faixa || !window.gsap) return;

    function animarCorte(callback) {
      if (reducedMotion) {
        if (callback) callback();
        return;
      }

      const tl = gsap.timeline();
      tl
        .to(faixa, {
          y: '0%',
          duration: 0.25,
          ease: 'power4.in',
        })
        .call(() => {
          if (callback) callback();
        })
        .to(faixa, {
          y: '120%',
          duration: 0.35,
          ease: 'power4.out',
          delay: 0.05,
        });
    }

    // Links de navegação internos
    qsa('a[href^="#"]').forEach(link => {
      const href = link.getAttribute('href');
      const targetId = href.replace('#', '');
      const target = qs(href);
      if (!target) return;

      link.addEventListener('click', e => {
        e.preventDefault();

        animarCorte(() => {
          if (lenisInstance) {
            lenisInstance.scrollTo(target, { offset: -60, duration: 1.2 });
          } else {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        });
      });
    });
  }

  /* ============================================================
     9. INICIALIZAÇÃO
  ============================================================ */
  function init() {
    // 1. Renderizar conteúdo
    renderHero();
    renderTrabalhos();
    renderSobre();
    renderContato();
    renderRodape();

    // 2. Inicializar ícones Lucide
    if (window.lucide) {
      lucide.createIcons();
    }

    // 3. Lenis
    lenisInstance = initLenis();

    // 4. Header
    setupHeader();

    // 5. Timecode HUD
    setupHudTimecode();

    // 6. Modal
    setupModal();

    // 7. Animações (após próximo frame para o DOM estar pronto)
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        initAnimacoes();
        setupTransicoes();

        // Atualizar ícones Lucide novamente após renderização dinâmica
        if (window.lucide) {
          lucide.createIcons();
        }

        // Refresh ScrollTrigger após renderização
        if (window.ScrollTrigger) {
          ScrollTrigger.refresh();
        }
      });
    });
  }

  // Aguardar DOM
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
