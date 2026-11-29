/**
 * UNTRA PORTFOLIO — app.js
 * Clean 60fps Luxury UI · I18n (EN / PT-BR) · IntersectionObserver Reveals · Interactive Filters
 */

(function () {
  'use strict';

  if (!window.CONTEUDO) {
    console.error('[Untra] window.CONTEUDO não encontrado.');
    return;
  }

  const C = window.CONTEUDO;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const LANG_STORAGE_KEY = 'untra_lang';

  let currentLang = getInitialLang();
  let activeCategory = 'all';
  let metricsAnimated = false;
  let dossierIntroPlayed = false;
  let revealObserver = null;
  let metricsObserver = null;
  let dossierObserver = null;

  /* ============================================================
     1. I18N & HELPERS
  ============================================================ */
  function getInitialLang() {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === 'en' || saved === 'pt-br') return saved;
    } catch (_) {}
    return C.idiomaPadrao === 'pt-br' ? 'pt-br' : 'en';
  }

  function tVal(val) {
    if (val === null || val === undefined) return '';
    if (typeof val === 'object' && !Array.isArray(val)) {
      return val[currentLang] ?? val.en ?? val['pt-br'] ?? '';
    }
    return val;
  }

  function tUI(key) {
    const ui = C.ui || {};
    return (ui[currentLang] && ui[currentLang][key]) || (ui.en && ui.en[key]) || '';
  }

  function qs(sel, ctx = document) { return ctx.querySelector(sel); }
  function qsa(sel, ctx = document) { return [...ctx.querySelectorAll(sel)]; }

  function el(tag, attrs = {}, ...children) {
    const node = document.createElement(tag);
    Object.entries(attrs).forEach(([k, v]) => {
      if (k === 'className') node.className = v;
      else if (k === 'dataset') Object.entries(v).forEach(([dk, dv]) => { node.dataset[dk] = dv; });
      else if (k === 'innerHTML') node.innerHTML = v;
      else node.setAttribute(k, v);
    });
    children.forEach(c => {
      if (typeof c === 'string') node.appendChild(document.createTextNode(c));
      else if (c) node.appendChild(c);
    });
    return node;
  }

  function formatTimecode(seconds, fps = 24) {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = Math.floor(seconds % 60);
    const f = Math.floor((seconds % 1) * fps);
    return [h, m, s, f].map(n => String(n).padStart(2, '0')).join(':');
  }

  function getIconSvg(name) {
    const icons = {
      instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="19" height="19" x="2.5" y="2.5" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r="1.1" fill="currentColor" stroke="none"/></svg>',
      tiktok: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16.9 6.6c-1.1-.8-1.9-2-2.1-3.4h-3.1v12.1c0 1.4-1.1 2.5-2.5 2.5s-2.5-1.1-2.5-2.5 1.1-2.5 2.5-2.5c.3 0 .5 0 .8.1V9.7c-.3 0-.5-.1-.8-.1-3.1 0-5.6 2.5-5.6 5.6s2.5 5.6 5.6 5.6 5.6-2.5 5.6-5.6V9.2c1.2.9 2.6 1.4 4.2 1.4V7.5c-.7 0-1.5-.3-2.1-.9z" fill="currentColor" opacity="0.32" transform="translate(-1.1 -0.8)"/><path d="M16.9 6.6c-1.1-.8-1.9-2-2.1-3.4h-3.1v12.1c0 1.4-1.1 2.5-2.5 2.5s-2.5-1.1-2.5-2.5 1.1-2.5 2.5-2.5c.3 0 .5 0 .8.1V9.7c-.3 0-.5-.1-.8-.1-3.1 0-5.6 2.5-5.6 5.6s2.5 5.6 5.6 5.6 5.6-2.5 5.6-5.6V9.2c1.2.9 2.6 1.4 4.2 1.4V7.5c-.7 0-1.5-.3-2.1-.9z" fill="currentColor"/></svg>',
      youtube: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="4.5" width="20" height="15" rx="4.2" fill="none" stroke="currentColor" stroke-width="1.9"/><polygon points="10,9.1 16,12 10,14.9" fill="currentColor"/></svg>',
      discord: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19.8 5.4A16.5 16.5 0 0 0 15.7 4a11 11 0 0 0-.5 1 15.2 15.2 0 0 0-4.4 0A11 11 0 0 0 10.3 4a16.5 16.5 0 0 0-4.1 1.4C3.6 9.3 2.9 13.1 3.2 16.8a16.7 16.7 0 0 0 5 2.5 12.6 12.6 0 0 0 1.1-1.8 10.8 10.8 0 0 1-1.7-.8l.4-.3a11.8 11.8 0 0 0 10 0l.4.3a10.8 10.8 0 0 1-1.7.8 12.6 12.6 0 0 0 1.1 1.8 16.7 16.7 0 0 0 5-2.5c.4-4.3-.7-8-3-11.4zM9.2 14.5c-1 0-1.8-.9-1.8-2s.8-2 1.8-2 1.8.9 1.8 2-.8 2-1.8 2zm5.6 0c-1 0-1.8-.9-1.8-2s.8-2 1.8-2 1.8.9 1.8 2-.8 2-1.8 2z" fill="currentColor"/></svg>',
      mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="15" x="2" y="4.5" rx="2.5"/><path d="m2.8 5.8 7.9 5.9a2.2 2.2 0 0 0 2.6 0l7.9-5.9"/></svg>',
      globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>',
      film: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" opacity=".35" aria-hidden="true"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M7 3v18"/><path d="M3 7.5h4"/><path d="M3 12h18"/><path d="M3 16.5h4"/><path d="M17 3v18"/><path d="M17 7.5h4"/><path d="M17 16.5h4"/></svg>',
      playCircle: '<svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" stroke-width="1.6" opacity=".4" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polygon points="10 8 16 12 10 16 10 8"/></svg>',
    };
    return icons[name] || icons.globe;
  }

  function getSoftwareLogoSvg(sk) {
    const rawKey = (sk.id || sk.sigla || '').toLowerCase();
    const alias = { pr: 'premiere', ae: 'after-effects', ps: 'photoshop', '3d': 'blender', fl: 'fl-studio' };
    const key = alias[rawKey] || rawKey;
    const logos = {
      premiere: '<svg viewBox="0 0 36 36" aria-hidden="true"><rect width="36" height="36" fill="#00005B"/><text x="18" y="23.5" text-anchor="middle" fill="#9999FF" font-family="\'Plus Jakarta Sans\', \'Segoe UI\', sans-serif" font-weight="700" font-size="16.5" letter-spacing="-0.6">Pr</text></svg>',
      'after-effects': '<svg viewBox="0 0 36 36" aria-hidden="true"><rect width="36" height="36" fill="#120042"/><text x="18" y="23.5" text-anchor="middle" fill="#CF96FD" font-family="\'Plus Jakarta Sans\', \'Segoe UI\', sans-serif" font-weight="700" font-size="16.2" letter-spacing="-0.6">Ae</text></svg>',
      photoshop: '<svg viewBox="0 0 36 36" aria-hidden="true"><rect width="36" height="36" fill="#001E36"/><text x="18" y="23.5" text-anchor="middle" fill="#31A8FF" font-family="\'Plus Jakarta Sans\', \'Segoe UI\', sans-serif" font-weight="700" font-size="16.5" letter-spacing="-0.6">Ps</text></svg>',
      blender: '<svg viewBox="0 0 36 36" aria-hidden="true"><rect width="36" height="36" fill="#09101D"/><g fill="none" stroke="#EA7600" stroke-linecap="round"><path d="M16.2 15.2 L12.2 10" stroke-width="3.2"/><path d="M14 19.6 L6.8 18.2" stroke-width="3.2"/><path d="M15.4 23.8 L9.8 27.8" stroke-width="3.2"/></g><circle cx="20.6" cy="20.2" r="7.2" fill="#FFFFFF" stroke="#EA7600" stroke-width="3.2"/><circle cx="20.6" cy="20.2" r="3.1" fill="#265787"/></svg>',
      'fl-studio': '<svg viewBox="0 0 36 36" aria-hidden="true"><defs><linearGradient id="flFruitGrad" x1="12" y1="10" x2="24" y2="29" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#FFC233"/><stop offset="45%" stop-color="#FF7800"/><stop offset="100%" stop-color="#CC3700"/></linearGradient></defs><rect width="36" height="36" fill="#09101D"/><path d="M18.4 10.2 C19.2 7.4 21.8 6.4 23.2 7.2" fill="none" stroke="#68D328" stroke-width="1.9" stroke-linecap="round"/><path d="M18.2 10 C15 7.4 11.4 8 11.8 11 C14.2 11.6 16.6 11 18.2 10 Z" fill="#68D328"/><path d="M18.4 10.6 C14 10.8 12.6 14.8 13.1 18.8 C13.5 22.1 10.5 25.4 12 27.8 C14 30.3 20.8 28.5 24 23 C26.9 18 25.4 10.8 18.4 10.6 Z" fill="url(#flFruitGrad)"/><path d="M21.2 12.8 C23.4 14.2 23.8 17.6 22.2 21.2" fill="none" stroke="#FFE680" stroke-width="1.35" stroke-linecap="round" opacity="0.72"/></svg>',
    };
    return logos[key] || `<span class="skill-item__sigla">${sk.sigla || ''}</span>`;
  }

  function renderTickerItems(container, items) {
    if (!container || !Array.isArray(items)) return;
    container.innerHTML = '';
    const tokens = [];
    for (let rep = 0; rep < 4; rep++) {
      items.forEach(item => tokens.push(item, '•'));
    }
    const frag = document.createDocumentFragment();
    [0, 1].forEach(() => {
      const span = el('span', { className: 'marquee__item' });
      tokens.forEach(tok => {
        if (tok === '•') {
          span.appendChild(el('span', { className: 'marquee__sep' }, '•'));
        } else {
          span.appendChild(document.createTextNode(tok));
        }
      });
      frag.appendChild(span);
    });
    container.appendChild(frag);
  }

  /* ============================================================
     2. STATIC I18N BINDING & SECTION RENDERING
  ============================================================ */
  function applyStaticTranslations() {
    document.documentElement.lang = currentLang === 'pt-br' ? 'pt-BR' : 'en';
    document.title = tUI('pageTitle');

    const map = [
      ['#metaDescription', 'content', 'metaDescription'],
      ['#skipLink', 'text', 'skipLink'],
      ['#headerMarca', 'aria-label', 'headerBrandAria'],
      ['#headerHud', 'aria-label', 'headerTimecodeAria'],
      ['#headerNav', 'aria-label', 'navAria'],
      ['#langSwitch', 'aria-label', 'langAria'],
      ['#inicio', 'aria-label', 'heroSectionAria'],
      ['#heroCtaLabel', 'text', 'heroCta'],
      ['#gateEyebrow', 'text', 'gateEyebrow'],
      ['#gateVideoTitle', 'text', 'gateVideoTitle'],
      ['#gateVideoCta', 'text', 'gateVideoCta'],
      ['#gateDesignTitle', 'text', 'gateDesignTitle'],
      ['#gateDesignCta', 'text', 'gateDesignCta'],
      ['#gateBottomSpecs', 'text', 'gateBottomSpecs'],
      ['#trabalhos', 'aria-label', 'worksSectionAria'],
      ['#worksSubtitle', 'text', 'worksSubtitle'],
      ['#trabalhosTitulo', 'text', 'worksTitle'],
      ['#worksMetaBadge', 'text', 'worksCategoriesCount'],
      ['#designTrabalhos', 'aria-label', 'designSectionAria'],
      ['#designSubtitle', 'text', 'designSubtitle'],
      ['#designTitulo', 'text', 'designTitle'],
      ['#designMetaBadge', 'text', 'designMetaBadge'],
      ['#tabDesignAll', 'text', 'designTabAll'],
      ['#tabDesignThumbnails', 'text', 'designTabThumbnails'],
      ['#tabDesignGameArt', 'text', 'designTabGameArt'],
      ['#workBackBtnLabel', 'text', 'worksAllCategories'],
      ['#workTabs', 'aria-label', 'worksFilterAria'],
      ['#sobre', 'aria-label', 'aboutSectionAria'],
      ['#sobrePortraitStatus', 'text', 'aboutPortraitStatus'],
      ['#sobrePortraitFooter', 'text', 'aboutPortraitFooter'],
      ['#sobreManifestoTag', 'text', 'aboutManifestoTag'],
      ['#sobreSpecsTitle', 'text', 'aboutSpecsTitle'],
      ['#sobreMetricas', 'aria-label', 'aboutMetricsAria'],
      ['#sobreSoftwareTitle', 'text', 'aboutSoftwareTitle'],
      ['#sobreSoftwareSkills', 'aria-label', 'aboutToolsAria'],
      ['#sobreSoftTitle', 'text', 'aboutSoftTitle'],
      ['#sobreAvailLabel', 'text', 'aboutAvailLabel'],
      ['#sobreStartCtaLabel', 'text', 'aboutStartProjectCta'],
      ['#sobreSocialsList', 'aria-label', 'socialAria'],
      ['#contato', 'aria-label', 'contactSectionAria'],
      ['#contatoEyebrow', 'text', 'contactEyebrow'],
      ['#contatoEmailLink', 'aria-label', 'contactEmailAria'],
      ['#copiarEmailBtn', 'aria-label', 'copyEmailAria'],
      ['#copiarEmailLabel', 'text', 'copyEmailBtn'],
      ['#copiarDiscordBtn', 'aria-label', 'copyDiscordAria'],
      ['#contatoRedes', 'aria-label', 'socialAria'],
      ['#rodapeVoltarLabel', 'text', 'footerBackTop'],
      ['#modalPlayer', 'aria-label', 'modalAria'],
      ['#modalFechar', 'aria-label', 'modalCloseAria'],
      ['#modalFecharLabel', 'text', 'modalClose'],
      ['#modalExternoLabel', 'text', 'modalOpenExternal'],
    ];

    map.forEach(([sel, attr, key]) => {
      const node = qs(sel);
      const val = tUI(key);
      if (!node || !val) return;
      if (attr === 'text') node.textContent = val;
      else node.setAttribute(attr, val);
    });

    qsa('[data-i18n]').forEach(node => {
      const val = tUI(node.dataset.i18n);
      if (val) node.textContent = val;
    });

    const clEl = qs('#dossierClearanceLabel');
    if (clEl) {
      clEl.textContent = currentLang === 'pt-br' ? 'ARQUIVO DESCLASSIFICADO' : 'DECLASSIFIED RECORD';
    }
    const tzKeyEl = qs('#sobreTzKey');
    if (tzKeyEl) {
      tzKeyEl.textContent = currentLang === 'pt-br' ? 'FUSO HORÁRIO' : 'LOCAL TIME';
    }

    const langSwitch = qs('#langSwitch');
    if (langSwitch) {
      qsa('.lang-switch__btn', langSwitch).forEach(btn => {
        const active = btn.dataset.lang === currentLang;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
    }
  }

  function renderHero() {
    const id = C.identidade;
    const retrato = qs('#heroRetrato');
    const variantRetrato = qs('#heroVariantRetrato');
    const riftImg = qs('#heroRiftImg');
    const placeholder = qs('#heroRetratoPlaceholder');

    if (retrato) {
      if (id.fotoHero && id.fotoHero.trim() !== '') {
        retrato.src = id.fotoHero;
        retrato.alt = `${id.nome} ${id.nick} — ${tVal(id.atuacao)}`;
        retrato.style.display = 'block';
        if (placeholder) placeholder.classList.add('hidden');
      } else {
        retrato.style.display = 'none';
        retrato.removeAttribute('src');
        if (placeholder) placeholder.classList.remove('hidden');
      }
    }

    if (variantRetrato) {
      if (id.fotoHeroVariant && id.fotoHeroVariant.trim() !== '') {
        variantRetrato.src = id.fotoHeroVariant;
        variantRetrato.style.display = 'block';
      } else {
        variantRetrato.style.display = 'none';
        variantRetrato.removeAttribute('src');
      }
    }

    if (riftImg && id.fotoRift && id.fotoRift.trim() !== '') {
      riftImg.src = id.fotoRift;
    }

    const atuacaoEl = qs('#heroAtuacao');
    if (atuacaoEl) atuacaoEl.textContent = tVal(id.atuacao);

    const descEl = qs('#heroDescricao');
    if (descEl) descEl.textContent = tVal(id.apresentacao);

    renderTickerItems(qs('#heroMarquee'), tUI('heroMarqueeItems'));
  }

  function normalizeCategory(catId) {
    if (!catId) return 'all';
    const c = String(catId).toLowerCase().trim();
    if (c === 'comercial') return 'promotional';
    if (c === 'motion') return 'visualizers';
    return c;
  }

  function renderTrabalhos() {
    const gridEl = qs('#categoriesGrid');
    const tabsEl = qs('#workTabs');
    const badgeEl = qs('#worksMetaBadge');
    const backBtnLabel = qs('#workBackBtnLabel');

    if (badgeEl) {
      const totalAll = C.categorias.reduce((acc, cat) => acc + cat.videos.length, 0);
      const catCount = String(C.categorias.length).padStart(2, '0');
      badgeEl.textContent = `${catCount} ${currentLang === 'pt-br' ? 'CATEGORIAS' : 'CATEGORIES'} · ${String(totalAll).padStart(2, '0')} ${currentLang === 'pt-br' ? 'PROJETOS' : 'CURATED EDITS'}`;
    }

    if (backBtnLabel) {
      backBtnLabel.textContent = tUI('worksAllCategories') || (currentLang === 'pt-br' ? '← TODAS AS CATEGORIAS' : '← ALL CATEGORIES');
    }

    // Render 3x2 Category Grid
    if (gridEl) {
      gridEl.innerHTML = '';
      C.categorias.forEach((cat, idx) => {
        const catNome = tVal(cat.nome);
        const tagline = tVal(cat.tagline);
        const totalVideos = cat.videos.length;
        const countLabel = totalVideos === 1 ? tUI('projectSingular') : tUI('projectPlural');
        const numStr = `// ${String(idx + 1).padStart(2, '0')}`;
        const badgeStr = `${String(totalVideos).padStart(2, '0')} ${countLabel.toUpperCase()}`;

        const card = el('article', {
          className: 'category-card reveal',
          dataset: { cat: cat.id },
          role: 'button',
          tabindex: '0',
          'aria-label': `${catNome} — ${totalVideos} ${countLabel}`,
        });

        const media = cat.capaAnimada || {};
        const videoHtml = `
          <video class="category-card__video" autoplay loop muted playsinline poster="${media.poster || ''}" preload="metadata">
            ${media.mp4 ? `<source src="${media.mp4}" type="video/mp4">` : ''}
            ${media.gif ? `<img class="category-card__img" src="${media.gif}" alt="${catNome}" loading="lazy">` : ''}
          </video>
        `;

        card.innerHTML = `
          <div class="category-card__media">
            ${videoHtml}
            <span class="category-card__badge-num">${numStr}</span>
            <span class="category-card__badge-count">${badgeStr}</span>
          </div>
          <div class="category-card__body">
            <div class="category-card__header-row">
              <h3 class="category-card__title">${catNome}</h3>
              <div class="category-card__action">
                <span>${tUI('worksViewProjects') || (currentLang === 'pt-br' ? 'VER ↗' : 'VIEW ↗')}</span>
                <svg class="category-card__arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M7 17L17 7"/><path d="M7 7h10v10"/>
                </svg>
              </div>
            </div>
            ${tagline ? `<p class="category-card__desc">${tagline}</p>` : ''}
          </div>
        `;

        card.addEventListener('click', () => openCategory(cat.id, true, true));
        card.addEventListener('keydown', e => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openCategory(cat.id, true, true);
          }
        });

        gridEl.appendChild(card);
      });
    }

    // Render Quick Category Switcher Tabs in Top Nav Bar
    if (tabsEl) {
      tabsEl.innerHTML = '';
      C.categorias.forEach(cat => {
        const catNome = tVal(cat.nome);
        const count = cat.videos.length;
        const tabBtn = el('button', {
          type: 'button',
          className: `work-tab${activeCategory === cat.id ? ' is-active' : ''}`,
          dataset: { cat: cat.id },
          'aria-pressed': activeCategory === cat.id ? 'true' : 'false',
        });
        tabBtn.innerHTML = `${catNome} <span class="work-tab__count">${count}</span>`;
        tabBtn.addEventListener('click', () => openCategory(cat.id, true, false));
        tabsEl.appendChild(tabBtn);
      });
    }

    // Refresh active category detail view if a category is open
    if (activeCategory && activeCategory !== 'all') {
      openCategory(activeCategory, false, false);
    }
  }

  function openCategory(rawCatId, updateUrl = false, smoothScroll = false) {
    const hubEl = qs('#trabalhosHub');
    const detalheEl = qs('#trabalhosDetalhe');
    const viewEl = qs('#workCategoryView');
    const tabsEl = qs('#workTabs');
    if (!hubEl || !detalheEl) return;

    const targetId = normalizeCategory(rawCatId);
    const isAll = !targetId || targetId === 'all';

    if (isAll) {
      activeCategory = 'all';
      hubEl.classList.remove('is-hidden');
      detalheEl.classList.add('is-hidden');
      if (viewEl) viewEl.innerHTML = '';
      if (tabsEl) {
        qsa('.work-tab', tabsEl).forEach(tb => {
          tb.classList.remove('is-active');
          tb.setAttribute('aria-pressed', 'false');
        });
      }
      if (updateUrl) {
        const u = new URL(window.location.href);
        u.searchParams.delete('cat');
        u.searchParams.set('mode', 'video');
        window.history.replaceState({ cat: 'all', mode: 'video' }, '', u.toString());
      }
      if (smoothScroll) {
        const sec = qs('#trabalhos');
        if (sec) sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      observeElements();
      return;
    }

    const catIdx = C.categorias.findIndex(c => c.id === targetId);
    if (catIdx === -1) {
      openCategory('all', updateUrl, smoothScroll);
      return;
    }

    const cat = C.categorias[catIdx];
    activeCategory = cat.id;

    hubEl.classList.add('is-hidden');
    detalheEl.classList.remove('is-hidden');

    if (tabsEl) {
      qsa('.work-tab', tabsEl).forEach(tb => {
        const isAct = tb.dataset.cat === cat.id;
        tb.classList.toggle('is-active', isAct);
        tb.setAttribute('aria-pressed', isAct ? 'true' : 'false');
      });
    }

    if (viewEl) {
      viewEl.innerHTML = '';
      const catNome = tVal(cat.nome);
      const totalVideos = cat.videos.length;
      const countLabel = totalVideos === 1 ? tUI('projectSingular') : tUI('projectPlural');
      const numStr = `#${String(catIdx + 1).padStart(2, '0')}`;

      const capitulo = el('div', {
        className: `capitulo capitulo--${cat.id}`,
        id: `cat-${cat.id}`,
      });

      const header = el('div', { className: 'capitulo__header reveal is-visible' });
      header.innerHTML = `
        <span class="capitulo__num">${numStr}</span>
        <h3 class="capitulo__nome">${catNome}</h3>
        <span class="capitulo__rule" aria-hidden="true"></span>
        <span class="capitulo__count">${totalVideos} ${countLabel}</span>
      `;
      capitulo.appendChild(header);

      const grid = el('div', { className: 'videos-grid' });
      cat.videos.forEach((vid, idx) => {
        grid.appendChild(renderVideoCard(vid, idx, cat));
      });
      capitulo.appendChild(grid);
      viewEl.appendChild(capitulo);
    }

    if (updateUrl) {
      const u = new URL(window.location.href);
      u.searchParams.set('cat', cat.id);
      u.searchParams.delete('mode');
      window.history.replaceState({ cat: cat.id }, '', u.toString());
    }

    if (smoothScroll) {
      const sec = qs('#trabalhos');
      if (sec) sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    observeElements();
  }

  function renderVideoCard(vid, idx, cat) {
    const titulo = tVal(vid.titulo);
    const descricao = tVal(vid.descricao);
    const catNome = tVal(cat.nome);
    const isDestaque = Boolean(vid.destaque) || (cat.id !== 'shortform' && idx === 0);
    const hasContent = vid.url && vid.url.trim() !== '';
    const isExterno = vid.tipo === 'externo';

    let cardClasses = 'video-card reveal';
    if (isDestaque) cardClasses += ' video-card--destaque';
    if (isExterno) cardClasses += ' video-card--externo';

    const card = el('div', {
      className: cardClasses,
      role: hasContent ? (isExterno ? 'link' : 'button') : 'article',
      tabindex: hasContent ? '0' : '-1',
      'aria-label': hasContent ? `${titulo}${isExterno ? tUI('externalAriaSuffix') : tUI('playerAriaSuffix')}` : titulo,
    });

    if (isDestaque) {
      card.appendChild(el('span', { className: 'video-card__badge-featured' }, tUI('worksFeaturedBadge')));
    }

    if (isExterno && hasContent) {
      card.appendChild(el('span', { className: 'video-card__badge-externo' }, tUI('externalBadge')));
    }

    if (!hasContent) {
      const metaParts = [tVal(vid.cliente), vid.ano].filter(Boolean).join(' · ');
      card.innerHTML += `
        <div class="video-card__breve">
          ${getIconSvg('film')}
          <span class="video-card__breve-label">${tUI('comingSoon')}</span>
        </div>
        <div class="video-card__overlay"></div>
        <div class="video-card__info">
          <div class="video-card__text">
            ${metaParts ? `<span class="video-card__meta">${metaParts}</span>` : ''}
            <span class="video-card__titulo">${titulo}</span>
          </div>
        </div>
      `;
      card.style.cursor = 'default';
      return card;
    }

    let thumbSrc = vid.capa || '';
    if (!thumbSrc && vid.tipo === 'youtube' && vid.url) {
      thumbSrc = `https://i.ytimg.com/vi/${vid.url}/maxresdefault.jpg`;
    }

    if (thumbSrc) {
      const thumbImg = el('img', {
        className: 'video-card__thumb',
        src: thumbSrc,
        alt: titulo || 'VSL preview',
        loading: 'lazy',
      });
      if (!vid.capa && vid.tipo === 'youtube' && vid.url) {
        thumbImg.addEventListener('error', () => {
          if (!thumbImg.dataset.fallbackUsed) {
            thumbImg.dataset.fallbackUsed = '1';
            thumbImg.src = `https://i.ytimg.com/vi/${vid.url}/hqdefault.jpg`;
          }
        });
      }
      card.appendChild(thumbImg);
    } else {
      card.appendChild(el('div', {
        className: 'video-card__breve',
        innerHTML: getIconSvg('playCircle'),
      }));
    }

    card.appendChild(el('div', { className: 'video-card__overlay' }));

    const metaParts = [tVal(vid.cliente), vid.ano].filter(Boolean).join(' · ');
    const info = el('div', { className: 'video-card__info' });
    info.innerHTML = `
      <div class="video-card__text">
        ${metaParts ? `<span class="video-card__meta">${metaParts}</span>` : ''}
        <span class="video-card__titulo">${titulo}</span>
      </div>
      ${!isExterno ? '<div class="video-card__play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></div>' : ''}
    `;
    card.appendChild(info);

    if (isExterno) {
      card.addEventListener('click', () => window.open(vid.url, '_blank', 'noopener,noreferrer'));
      card.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          window.open(vid.url, '_blank', 'noopener,noreferrer');
        }
      });
    } else {
      const modalData = { ...vid, titulo, descricao, categoria: catNome };
      if (vid.cleanPlayer && /^https?:$/i.test(window.location.protocol)) {
        card.addEventListener('pointerenter', () => loadYouTubeApi(), { once: true });
      }
      card.addEventListener('click', () => abrirModal(modalData));
      card.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          abrirModal(modalData);
        }
      });
    }

    return card;
  }

  function renderSobre() {
    const s = C.sobre;
    const id = C.identidade;
    const ct = C.contato;

    const retrato = qs('#sobreRetrato');
    const placeholder = qs('#sobreRetratoPlaceholder');
    if (retrato) {
      if (id.fotoSobre && id.fotoSobre.trim() !== '') {
        retrato.src = id.fotoSobre;
        retrato.alt = `${id.nome} ${id.nick} — ${tVal(id.atuacao)}`;
        retrato.style.display = 'block';
        if (placeholder) placeholder.classList.add('hidden');
      } else {
        retrato.style.display = 'none';
        retrato.removeAttribute('src');
        if (placeholder) placeholder.classList.remove('hidden');
      }
    }

    const footerMeta = tUI('aboutPortraitFooter') || '';
    const [subIdRaw, subTzRaw] = footerMeta.split('•').map(part => part.trim());
    const subIdEl = qs('#sobreSubjectId');
    const subTzEl = qs('#sobreSubjectTz');
    if (subIdEl && subIdRaw) subIdEl.textContent = subIdRaw;
    if (subTzEl && subTzRaw) subTzEl.textContent = subTzRaw;

    const manifestoTitulo = qs('#sobreManifestoTitulo');
    if (manifestoTitulo && s.manifestoTitulo) {
      manifestoTitulo.textContent = tVal(s.manifestoTitulo);
    }

    const bioEl = qs('#sobreBio');
    const bioList = tVal(s.bio);
    if (bioEl && Array.isArray(bioList)) {
      const unlockedCls = dossierIntroPlayed || reducedMotion ? ' is-unlocked' : '';
      bioEl.innerHTML = bioList.map(p => {
        const html = p.replace(/\[\[(.+?)\]\]/g, (_, txt) => {
          const safe = txt.replace(/"/g, '&quot;');
          return `<strong class="dossier-redact${unlockedCls}" data-final="${safe}">${txt}</strong>`;
        });
        return `<p>${html}</p>`;
      }).join('');
    }

    const metricasEl = qs('#sobreMetricas');
    if (metricasEl && Array.isArray(s.metricas)) {
      const unlockedCls = dossierIntroPlayed || reducedMotion ? ' is-unlocked' : '';
      metricasEl.innerHTML = s.metricas.map(m => {
        const detalhe = m.detalhe ? `<span class="metrica__detalhe">${tVal(m.detalhe)}</span>` : '';
        return `
          <div class="metrica${unlockedCls}" data-target="${m.numero}">
            <div class="metrica__redact-wrap">
              <span class="metrica__numero" data-count="${m.numero}">${m.numero}<span class="metrica__sufixo">${m.sufixo || ''}</span></span>
              <span class="metrica__redact-bar" aria-hidden="true"></span>
            </div>
            <span class="metrica__label">${tVal(m.label)}</span>
            ${detalhe}
          </div>
        `;
      }).join('');
    }

    const stackEl = qs('#sobreSoftwareSkills');
    if (stackEl && Array.isArray(s.softwareSkills)) {
      stackEl.innerHTML = s.softwareSkills.map(sk => `
        <div class="skill-item vibranium-target" tabindex="0">
          <div class="skill-item__badge" aria-hidden="true">${getSoftwareLogoSvg(sk)}</div>
          <div class="skill-item__info">
            <span class="skill-item__nome">${sk.nome}</span>
            <span class="skill-item__desc">${tVal(sk.desc)}</span>
          </div>
        </div>
      `).join('');
    }

    const specsEl = qs('#sobreSoftSkills');
    if (specsEl && Array.isArray(s.softSkills)) {
      specsEl.innerHTML = s.softSkills.map(item =>
        `<li class="soft-skill vibranium-target" tabindex="0"><span>${tVal(item)}</span></li>`
      ).join('');
    }

    const dispEl = qs('#sobreDisponibilidadeTexto');
    if (dispEl) dispEl.textContent = tVal(s.disponibilidade);

    const socialsEl = qs('#sobreSocialsList');
    if (socialsEl && ct) {
      const items = [];
      if (Array.isArray(ct.redes)) {
        ct.redes.filter(r => r.url).forEach(r => {
          items.push({ label: r.nome, href: r.url, icone: r.icone, external: true });
        });
      }
      if (ct.discord) {
        items.push({ label: `@${ct.discord}`, href: '#contato', icone: 'discord', external: false });
      }
      if (ct.email) {
        items.push({ label: ct.email, href: `mailto:${ct.email}`, icone: 'mail', external: false });
      }

      socialsEl.innerHTML = items.map(item => `
        <a
          class="ops-social"
          href="${item.href}"
          ${item.external ? 'target="_blank" rel="noopener noreferrer"' : ''}
          aria-label="${item.label}"
        >
          ${getIconSvg(item.icone)}
          <span>${item.label}</span>
        </a>
      `).join('');
    }
  }

  function renderContato() {
    const ct = C.contato;
    const id = C.identidade;

    const chamadaEl = qs('#contatoChamada');
    if (chamadaEl) chamadaEl.textContent = tVal(ct.chamada);

    const subtextoEl = qs('#contatoSubtexto');
    if (subtextoEl) subtextoEl.textContent = tVal(ct.subtexto);

    const discordIcon = qs('#contatoDiscordIcon');
    if (discordIcon) discordIcon.innerHTML = getIconSvg('discord');

    const discordNick = qs('#contatoDiscordNick');
    if (discordNick) discordNick.textContent = `@${ct.discord}`;

    const emailIcon = qs('#contatoEmailIcon');
    if (emailIcon) emailIcon.innerHTML = getIconSvg('mail');

    const quickEmail = qs('#contatoQuickEmail');
    const quickEmailText = qs('#contatoQuickEmailText');
    if (quickEmail && ct.email) quickEmail.href = `mailto:${ct.email}`;
    if (quickEmailText && ct.email) quickEmailText.textContent = ct.email;

    const emailLink = qs('#contatoEmailLink');
    const parte1 = qs('#contatoEmailParte1');
    const parte2 = qs('#contatoEmailParte2');
    if (emailLink && ct.email) {
      emailLink.href = `mailto:${ct.email}`;
      const [local, domain] = ct.email.split('@');
      if (parte1) parte1.textContent = local;
      if (parte2) parte2.textContent = domain ? `@${domain}` : '';
    }

    const redesEl = qs('#contatoRedes');
    if (redesEl && ct) {
      redesEl.innerHTML = '';
      if (Array.isArray(ct.redes)) {
        ct.redes.filter(r => r.url).forEach(r => {
          const a = el('a', {
            className: 'rede-link',
            href: r.url,
            target: '_blank',
            rel: 'noopener noreferrer',
            'aria-label': r.nome,
          });
          a.innerHTML = `${getIconSvg(r.icone)} <span>${r.nome}</span>`;
          redesEl.appendChild(a);
        });
      }
      if (ct.discord) {
        const dcBtn = el('button', {
          type: 'button',
          className: 'rede-link',
          'aria-label': `Discord @${ct.discord}`,
        });
        dcBtn.innerHTML = `${getIconSvg('discord')} <span>@${ct.discord}</span>`;
        dcBtn.addEventListener('click', () => qs('#copiarDiscordBtn')?.click());
        redesEl.appendChild(dcBtn);
      }
      if (ct.email) {
        const emLink = el('a', {
          className: 'rede-link',
          href: `mailto:${ct.email}`,
          'aria-label': ct.email,
        });
        emLink.innerHTML = `${getIconSvg('mail')} <span>${ct.email}</span>`;
        redesEl.appendChild(emLink);
      }
    }

    const foto = qs('#contatoFoto');
    const placeholder = qs('#contatoFotoPlaceholder');
    if (foto) {
      if (id.fotoContato && id.fotoContato.trim() !== '') {
        foto.src = id.fotoContato;
        foto.alt = `${id.nome} ${id.nick}`;
        foto.style.display = 'block';
        if (placeholder) placeholder.classList.add('hidden');
      } else {
        foto.style.display = 'none';
        if (placeholder) placeholder.classList.remove('hidden');
      }
    }

    renderTickerItems(qs('#contatoMarquee'), tUI('contactMarqueeItems'));
  }

  let activeDesignCat = 'all';

  function initBaSlider(slider) {
    let isDragging = false;
    let hasInteracted = false;

    function updateSplit(clientX) {
      const rect = slider.getBoundingClientRect();
      if (!rect.width) return;
      let pct = ((clientX - rect.left) / rect.width) * 100;
      pct = Math.max(0, Math.min(100, pct));
      slider.style.setProperty('--split', `${pct.toFixed(2)}%`);
      if (!hasInteracted) {
        hasInteracted = true;
        slider.classList.add('has-interacted');
      }
    }

    slider.addEventListener('pointerdown', e => {
      isDragging = true;
      slider.classList.add('is-dragging');
      try { slider.setPointerCapture(e.pointerId); } catch (_) {}
      updateSplit(e.clientX);
    });

    slider.addEventListener('pointermove', e => {
      if (!isDragging) return;
      updateSplit(e.clientX);
    });

    const stopDrag = e => {
      if (isDragging) {
        isDragging = false;
        slider.classList.remove('is-dragging');
        try { slider.releasePointerCapture(e.pointerId); } catch (_) {}
      }
    };

    slider.addEventListener('pointerup', stopDrag);
    slider.addEventListener('pointercancel', stopDrag);

    // Keyboard support (ArrowLeft / ArrowRight)
    slider.addEventListener('keydown', e => {
      let cur = parseFloat(slider.style.getPropertyValue('--split')) || 50;
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        cur = Math.max(0, cur - 5);
        slider.style.setProperty('--split', `${cur}%`);
        slider.classList.add('has-interacted');
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        cur = Math.min(100, cur + 5);
        slider.style.setProperty('--split', `${cur}%`);
        slider.classList.add('has-interacted');
      }
    });
  }

  function createDesignCard(proj) {
    const card = el('article', {
      className: 'design-card reveal',
      dataset: { id: proj.id, cat: proj.categoriaId || 'all', aspect: proj.aspect || '16:9' }
    });

    if (proj.before && proj.after) {
      // Interactive Before & After Comparison Slider
      const slider = el('div', {
        className: 'ba-slider',
        dataset: { id: proj.id },
        tabIndex: 0,
        role: 'region',
        ariaLabel: `${tVal(proj.titulo)} — Before & After Comparison`
      });

      // 1. Before Image (Bottom Layer)
      const beforeImg = el('img', {
        className: 'ba-slider__img ba-slider__img--before',
        src: proj.before,
        alt: `${tVal(proj.titulo)} - Raw`,
        loading: 'lazy'
      });
      const beforeBadge = el('span', { className: 'ba-slider__badge ba-slider__badge--before' }, tUI('baBefore'));

      // 2. After Image (Top Layer with clip-path)
      const afterImg = el('img', {
        className: 'ba-slider__img ba-slider__img--after',
        src: proj.after,
        alt: `${tVal(proj.titulo)} - Final`,
        loading: 'lazy'
      });
      const afterBadge = el('span', { className: 'ba-slider__badge ba-slider__badge--after' }, tUI('baAfter'));

      // 3. Draggable Line & Handle
      const handle = el('div', { className: 'ba-slider__handle', ariaHidden: 'true' });
      const line = el('div', { className: 'ba-slider__line' });
      const btn = el('div', { className: 'ba-slider__btn', ariaLabel: 'Drag to compare before and after' });
      btn.innerHTML = `
        <svg class="ba-slider__arrows" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="15 18 9 12 15 6"></polyline>
        </svg>
        <svg class="ba-slider__arrows" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="9 18 15 12 9 6"></polyline>
        </svg>
      `;
      handle.appendChild(line);
      handle.appendChild(btn);

      // 4. Instructional Hint Pill
      const hint = el('span', { className: 'ba-slider__hint' }, tUI('baHint'));

      slider.appendChild(beforeImg);
      slider.appendChild(beforeBadge);
      slider.appendChild(afterImg);
      slider.appendChild(afterBadge);
      slider.appendChild(handle);
      slider.appendChild(hint);

      initBaSlider(slider);
      card.appendChild(slider);
    } else {
      // Fallback media frame
      const media = el('div', { className: 'design-card__media' });
      if (proj.capa && proj.capa.trim() !== '') {
        const bg = el('div', {
          className: 'design-card__backdrop',
          style: `background-image: url('${proj.capa}')`
        });
        media.appendChild(bg);
      }
      card.appendChild(media);
    }

    // Card body
    const body = el('div', { className: 'design-card__body' });
    const topRow = el('div', { style: 'display: flex; align-items: center; justify-content: space-between; gap: 8px;' });
    topRow.appendChild(el('span', { className: 'design-card__cat' }, tVal(proj.categoria)));
    if (proj.tag) {
      topRow.appendChild(el('span', { className: 'design-card__media-badge', style: 'position: static;' }, proj.tag));
    }
    body.appendChild(topRow);

    body.appendChild(el('h3', { className: 'design-card__title' }, tVal(proj.titulo)));
    body.appendChild(el('p', { className: 'design-card__desc' }, tVal(proj.descricao)));

    card.appendChild(body);
    return card;
  }

  function filterDesignCards(cat) {
    activeDesignCat = cat || 'all';
    const tabs = qsa('.design-tab');
    tabs.forEach(tab => {
      const isSel = tab.dataset.cat === activeDesignCat;
      tab.classList.toggle('is-active', isSel);
      tab.setAttribute('aria-selected', isSel ? 'true' : 'false');
    });

    const chapters = qsa('.design-category-chapter');
    chapters.forEach(chap => {
      const chapCat = chap.dataset.cat;
      const visible = activeDesignCat === 'all' || chapCat === activeDesignCat;
      chap.classList.toggle('is-hidden', !visible);
    });

    // Update URL param silently when in design mode
    try {
      const url = new URL(window.location.href);
      if (activeMode === 'design') {
        url.searchParams.set('mode', 'design');
        if (activeDesignCat !== 'all') {
          url.searchParams.set('cat', activeDesignCat);
        } else {
          url.searchParams.delete('cat');
        }
        window.history.replaceState({}, '', url.toString());
      }
    } catch (_) {}
  }

  function setupDesignTabs() {
    const tabs = qsa('.design-tab');
    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        filterDesignCards(tab.dataset.cat);
      });
    });
  }

  function renderDesignTrabalhos() {
    const container = qs('#designGrid');
    if (!container || !C.design) return;

    // Build categories list from C.design.categorias
    const rawCats = Array.isArray(C.design.categorias) ? C.design.categorias.filter(c => c.id !== 'all') : [];
    const allProjs = Array.isArray(C.design.projetos) ? C.design.projetos : [];

    const cats = rawCats.length > 0 ? rawCats.map(cat => ({
      ...cat,
      projetos: cat.projetos || allProjs.filter(p => p.categoriaId === cat.id)
    })) : [
      {
        id: 'thumbnails',
        nome: { en: 'Thumbnails & Content Creation', 'pt-br': 'Thumbnails & Criação de Conteúdo' },
        tagline: { en: 'High-CTR YouTube Packaging, Retention Visuals & Digital Composition', 'pt-br': 'Embalagem Visual para YouTube, Alto CTR & Composição Digital' },
        projetos: allProjs.filter(p => p.categoriaId === 'thumbnails')
      },
      {
        id: 'gameart',
        nome: { en: 'Game Art & 3D Composition', 'pt-br': 'Game Art & Composição 3D' },
        tagline: { en: '3D Character Lighting, Shading, Scene VFX & Multiverse Key Art', 'pt-br': 'Iluminação 3D de Personagens, Shading, VFX de Cena & Key Art' },
        projetos: allProjs.filter(p => p.categoriaId === 'gameart')
      }
    ];

    // Update tab counts
    const countAll = qs('#countDesignAll');
    if (countAll) countAll.textContent = `(${String(cats.length).padStart(2, '0')})`;
    cats.forEach(cat => {
      const tabCount = qs(`#countDesign${cat.id.charAt(0).toUpperCase() + cat.id.slice(1)}`);
      if (tabCount) tabCount.textContent = `(${String(cat.projetos.length).padStart(2, '0')})`;
    });

    container.innerHTML = '';
    cats.forEach((cat, idx) => {
      const catNome = tVal(cat.nome);
      const tagline = tVal(cat.tagline);
      const projs = cat.projetos || [];
      const numStr = `// ${String(idx + 1).padStart(2, '0')}`;
      const badgeStr = `${String(projs.length).padStart(2, '0')} ${projs.length === 1 ? (currentLang === 'pt-br' ? 'PROJETO' : 'PROJECT') : (currentLang === 'pt-br' ? 'PROJETOS' : 'PROJECTS')}`;

      const chapter = el('section', {
        className: 'design-category-chapter reveal',
        dataset: { cat: cat.id }
      });

      const header = el('header', { className: 'design-category-chapter__header' });
      header.innerHTML = `
        <div class="design-category-chapter__top">
          <div class="design-category-chapter__title-group">
            <span class="design-category-chapter__num">${numStr}</span>
            <h3 class="design-category-chapter__title">${catNome}</h3>
          </div>
          <span class="design-category-chapter__badge">${badgeStr}</span>
        </div>
        ${tagline ? `<p class="design-category-chapter__tagline">${tagline}</p>` : ''}
      `;
      chapter.appendChild(header);

      const projsGrid = el('div', { className: 'design-grid-inner' });
      projs.forEach(proj => {
        const card = createDesignCard(proj);
        projsGrid.appendChild(card);
      });
      chapter.appendChild(projsGrid);

      container.appendChild(chapter);
    });

    filterDesignCards(activeDesignCat);
  }

  function renderRodape() {
    const copy = qs('#rodapeCopy');
    if (copy) {
      const ano = new Date().getFullYear();
      copy.textContent = `© ${ano} ${C.identidade.nome.toUpperCase()} // ${C.identidade.nick.toUpperCase()}`;
    }
  }

  function renderAllContent() {
    applyStaticTranslations();
    renderHero();
    renderTrabalhos();
    renderDesignTrabalhos();
    renderSobre();
    renderContato();
    renderRodape();
    observeElements();
  }

  /* ============================================================
     3. WORK HUB, ENTRANCE GATE & CLIPBOARD ACTIONS
  ============================================================ */
  let activeMode = 'video';
  let isGateLocked = true;
  let gateTimecodeRaf = null;
  const gateLoadTime = performance.now();

  function startGateTimecodeLoop() {
    if (gateTimecodeRaf) cancelAnimationFrame(gateTimecodeRaf);
    const videoTcEl = qs('#videoHoverTc');
    const hudTcEl = qs('#hudTimecode');
    if (!videoTcEl && !hudTcEl) return;

    let lastFpsTick = 0;
    const fpsInterval = 1000 / 24; // 41.666ms per frame (24fps SMPTE)

    function tick(now) {
      if (!isGateLocked) return;
      if (now - lastFpsTick >= fpsInterval) {
        lastFpsTick = now - ((now - lastFpsTick) % fpsInterval);
        const elapsedSec = (now - gateLoadTime) / 1000 + 1.0;
        const tcStr = formatTimecode(elapsedSec, 24);
        if (videoTcEl) videoTcEl.textContent = tcStr;
        if (hudTcEl) hudTcEl.textContent = tcStr;
      }
      gateTimecodeRaf = requestAnimationFrame(tick);
    }
    gateTimecodeRaf = requestAnimationFrame(tick);
  }

  function playTacticalShutterEntrance() {
    const shutter = qs('#tacticalShutter');
    if (!shutter) return;

    if (reducedMotion) {
      shutter.classList.add('is-opened');
      shutter.style.pointerEvents = 'none';
      startGateTimecodeLoop();
      return;
    }

    // 1. Initial State: panels closed at center, central seam flashes for 180ms
    document.body.classList.add('is-shutter-animating');
    shutter.style.pointerEvents = 'auto';

    // 2. Opening duration ~850ms + 180ms initial lock = ~1030ms (~1.1s)
    setTimeout(() => {
      shutter.classList.add('is-opened');
      shutter.style.pointerEvents = 'none';
      document.body.classList.remove('is-shutter-animating');
      startGateTimecodeLoop();
    }, 1040);
  }

  function setPortfolioMode(mode) {
    activeMode = mode === 'design' ? 'design' : 'video';

    // Update toggle buttons in header
    qsa('#headerModeToggle .mode-toggle__btn').forEach(btn => {
      const match = btn.dataset.mode === activeMode;
      btn.classList.toggle('is-active', match);
      btn.setAttribute('aria-checked', match ? 'true' : 'false');
    });

    // Update nav link for "Work"
    const navWork = qs('#headerNavLinkWork');
    if (navWork) {
      navWork.setAttribute('href', activeMode === 'design' ? '#designTrabalhos' : '#trabalhos');
    }

    // Toggle section visibility
    const secVideo = qs('#trabalhos');
    const secDesign = qs('#designTrabalhos');

    if (activeMode === 'video') {
      if (secVideo) {
        secVideo.classList.remove('is-hidden');
        qsa('.reveal', secVideo).forEach(r => r.classList.add('is-visible'));
      }
      if (secDesign) secDesign.classList.add('is-hidden');
    } else {
      if (secVideo) secVideo.classList.add('is-hidden');
      if (secDesign) {
        secDesign.classList.remove('is-hidden');
        qsa('.reveal', secDesign).forEach(r => r.classList.add('is-visible'));
      }
    }
  }

  function enterPortfolio(mode, updateUrl = true, immediate = false) {
    const targetMode = mode === 'design' ? 'design' : 'video';
    const targetId = targetMode === 'design' ? '#designTrabalhos' : '#trabalhos';

    const performUnlock = () => {
      isGateLocked = false;
      if (gateTimecodeRaf) {
        cancelAnimationFrame(gateTimecodeRaf);
        gateTimecodeRaf = null;
      }
      const visualEl = qs('#heroVisual');
      if (visualEl) {
        visualEl.classList.remove('is-active-glow');
        visualEl.classList.remove('is-hovering');
      }
      document.documentElement.classList.remove('is-gate-locked');
      document.body.classList.remove('is-gate-locked');
      setPortfolioMode(targetMode);

      if (updateUrl) {
        const url = new URL(window.location.href);
        url.searchParams.delete('cat');
        url.searchParams.set('mode', targetMode);
        window.history.replaceState({ mode: targetMode }, '', url.toString());
      }

      window.scrollTo({ top: 0, behavior: immediate ? 'instant' : 'smooth' });

      setTimeout(() => {
        observeElements();
      }, 100);
    };

    if (immediate || reducedMotion) {
      const shutter = qs('#tacticalShutter');
      if (shutter) {
        shutter.classList.add('is-opened');
        shutter.style.pointerEvents = 'none';
      }
      performUnlock();
    } else {
      const wipe = qs('#gateWipe');
      if (wipe) {
        // Fast tactical wipe ~350ms with 1px mode color flash blade (red for video, gold for design)
        wipe.className = 'gate-wipe';
        if (targetMode === 'design') {
          wipe.classList.add('gate-wipe--design');
        } else {
          wipe.classList.add('gate-wipe--video');
        }
        void wipe.offsetWidth; // Force reflow
        wipe.classList.add('is-active');

        // Unlock screen at midpoint when dry wipe covers display (~170ms)
        setTimeout(() => {
          performUnlock();
        }, 170);

        // Clear wipe class after completion
        setTimeout(() => {
          wipe.classList.remove('is-active', 'gate-wipe--video', 'gate-wipe--design');
        }, 360);
      } else {
        performUnlock();
      }
    }
  }

  function lockGate(updateUrl = true) {
    isGateLocked = true;
    document.documentElement.classList.add('is-gate-locked');
    document.body.classList.add('is-gate-locked');
    window.scrollTo({ top: 0, behavior: 'instant' });

    startGateTimecodeLoop();

    if (updateUrl) {
      const url = new URL(window.location.href);
      url.searchParams.delete('mode');
      url.searchParams.delete('cat');
      window.history.replaceState({ gate: 'locked' }, '', url.pathname);
    }

    setTimeout(() => {
      window.dispatchEvent(new Event('resize'));
    }, 50);
  }

  function setupEntranceGate() {
    const wingVideo = qs('#wingVideo');
    const wingDesign = qs('#wingDesign');
    const enterVideoBtn = qs('#enterVideoBtn');
    const enterDesignBtn = qs('#enterDesignBtn');
    const posterGate = qs('#posterGate');

    const handleVideoClick = (e) => {
      e.stopPropagation();
      enterPortfolio('video', true, false);
    };
    if (wingVideo) wingVideo.addEventListener('click', handleVideoClick);
    if (enterVideoBtn) enterVideoBtn.addEventListener('click', handleVideoClick);

    const handleDesignClick = (e) => {
      e.stopPropagation();
      enterPortfolio('design', true, false);
    };
    if (wingDesign) wingDesign.addEventListener('click', handleDesignClick);
    if (enterDesignBtn) enterDesignBtn.addEventListener('click', handleDesignClick);

    // VIDEO wing hover effects: mutual dimming
    if (wingVideo && posterGate) {
      wingVideo.addEventListener('mouseenter', () => {
        posterGate.classList.add('is-hovering-video');
        posterGate.classList.remove('is-hovering-design');
      });

      wingVideo.addEventListener('mouseleave', () => {
        posterGate.classList.remove('is-hovering-video');
      });
    }

    // DESIGN wing hover: mutual dimming
    if (wingDesign && posterGate) {
      wingDesign.addEventListener('mouseenter', () => {
        posterGate.classList.add('is-hovering-design');
        posterGate.classList.remove('is-hovering-video');
      });

      wingDesign.addEventListener('mouseleave', () => {
        posterGate.classList.remove('is-hovering-design');
      });
    }

    // Brand logo click returns to gate
    const brand = qs('#headerMarca');
    if (brand) {
      brand.addEventListener('click', (e) => {
        e.preventDefault();
        lockGate(true);
      });
    }

    // Header Mode Switcher buttons
    const modeToggle = qs('#headerModeToggle');
    if (modeToggle) {
      modeToggle.addEventListener('click', (e) => {
        const btn = e.target.closest('.mode-toggle__btn');
        if (!btn) return;
        const targetMode = btn.dataset.mode;
        if (targetMode && targetMode !== activeMode) {
          enterPortfolio(targetMode, true, false);
        }
      });
    }
  }

  function setupWorkHubInteractions() {
    const backBtn = qs('#workBackBtn');
    if (backBtn) {
      backBtn.addEventListener('click', () => openCategory('all', true, true));
    }

    window.addEventListener('popstate', () => {
      const p = new URLSearchParams(window.location.search);
      const modeParam = p.get('mode');
      const catParam = p.get('cat');

      if (catParam) {
        enterPortfolio('video', false, true);
        openCategory(catParam, false, false);
      } else if (modeParam === 'design') {
        enterPortfolio('design', false, true);
      } else if (modeParam === 'video') {
        enterPortfolio('video', false, true);
        openCategory('all', false, false);
      } else {
        lockGate(false);
      }
    });
  }

  function setupLanguageSwitch() {
    const clEl = qs('#dossierClearanceLabel');
    if (clEl) {
      clEl.textContent = currentLang === 'pt-br' ? 'ARQUIVO DESCLASSIFICADO' : 'DECLASSIFIED RECORD';
    }
    const tzKeyEl = qs('#sobreTzKey');
    if (tzKeyEl) {
      tzKeyEl.textContent = currentLang === 'pt-br' ? 'FUSO HORÁRIO' : 'LOCAL TIME';
    }

    const langSwitch = qs('#langSwitch');
    if (!langSwitch) return;
    langSwitch.addEventListener('click', e => {
      const btn = e.target.closest('.lang-switch__btn');
      if (!btn) return;
      const lang = btn.dataset.lang;
      if (!lang || lang === currentLang || (lang !== 'en' && lang !== 'pt-br')) return;
      currentLang = lang;
      try { localStorage.setItem(LANG_STORAGE_KEY, lang); } catch (_) {}
      renderAllContent();
    });
  }

  function writeClipboard(text) {
    const fallbackCopy = () => {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.cssText = 'position:fixed;top:-999px;opacity:0';
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      try { document.execCommand('copy'); } catch (_) {}
      document.body.removeChild(ta);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).catch(fallbackCopy);
    }
    return Promise.resolve().then(fallbackCopy);
  }

  function setupCopyButtons() {
    const copiarEmailBtn = qs('#copiarEmailBtn');
    const copiarEmailLabel = qs('#copiarEmailLabel');
    const emailFeedback = qs('#contatoFeedback');
    let emailTimer;

    if (copiarEmailBtn) {
      copiarEmailBtn.addEventListener('click', () => {
        writeClipboard(C.contato.email).then(() => {
          clearTimeout(emailTimer);
          const successMsg = tUI('copyEmailSuccess');
          copiarEmailBtn.classList.add('is-copied');
          if (copiarEmailLabel) copiarEmailLabel.textContent = successMsg;
          if (emailFeedback) {
            emailFeedback.textContent = successMsg;
            emailFeedback.style.opacity = '1';
          }
          emailTimer = setTimeout(() => {
            copiarEmailBtn.classList.remove('is-copied');
            if (copiarEmailLabel) copiarEmailLabel.textContent = tUI('copyEmailBtn');
            if (emailFeedback) emailFeedback.style.opacity = '0';
          }, 2200);
        });
      });
    }

    const copiarDiscordBtn = qs('#copiarDiscordBtn');
    const discordFeedback = qs('#contatoDiscordFeedback');
    let discordTimer;

    if (copiarDiscordBtn && discordFeedback) {
      copiarDiscordBtn.addEventListener('click', () => {
        writeClipboard(C.contato.discord).then(() => {
          clearTimeout(discordTimer);
          discordFeedback.textContent = tUI('copyDiscordSuccess');
          discordTimer = setTimeout(() => {
            discordFeedback.textContent = '';
          }, 2000);
        });
      });
    }
  }

  /* ============================================================
     4. MODAL VIDEO PLAYER & MINIMAL VSL CUSTOM CONTROLLER
  ============================================================ */
  const modal = qs('#modalPlayer');
  let modalOrigem = null;
  let ytApiPromise = null;
  let activeYtPlayer = null;
  let vslPollTimer = null;
  let vslModalSession = 0;

  let savedPlayerVolume = 100;
  let savedPlayerMuted = false;
  try {
    const storedVol = localStorage.getItem('untra_player_vol');
    if (storedVol !== null) {
      const parsedVol = parseInt(storedVol, 10);
      if (!Number.isNaN(parsedVol)) savedPlayerVolume = Math.max(0, Math.min(100, parsedVol));
    }
    savedPlayerMuted = localStorage.getItem('untra_player_muted') === '1';
  } catch (_) {}
  let lastNonZeroVolume = savedPlayerVolume > 0 ? savedPlayerVolume : 80;

  function persistVolumePref() {
    try {
      localStorage.setItem('untra_player_vol', String(savedPlayerVolume));
      localStorage.setItem('untra_player_muted', savedPlayerMuted ? '1' : '0');
    } catch (_) {}
  }

  function formatPlayerClock(totalSec) {
    const safe = Math.max(0, Math.floor(totalSec || 0));
    const h = Math.floor(safe / 3600);
    const m = Math.floor((safe % 3600) / 60);
    const s = safe % 60;
    const mm = String(m).padStart(2, '0');
    const ss = String(s).padStart(2, '0');
    return h > 0 ? `${h}:${mm}:${ss}` : `${mm}:${ss}`;
  }

  function loadYouTubeApi() {
    if (window.YT && typeof window.YT.Player === 'function') {
      return Promise.resolve(window.YT);
    }
    if (ytApiPromise) return ytApiPromise;

    ytApiPromise = new Promise(resolve => {
      let settled = false;
      const done = val => {
        if (settled) return;
        settled = true;
        resolve(val);
      };

      const prevReady = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        if (typeof prevReady === 'function') prevReady();
        done(window.YT || null);
      };

      if (!qs('#yt-iframe-api')) {
        const tag = document.createElement('script');
        tag.id = 'yt-iframe-api';
        tag.src = 'https://www.youtube.com/iframe_api';
        tag.onerror = () => done(null);
        document.head.appendChild(tag);
      }

      setTimeout(() => done((window.YT && window.YT.Player) ? window.YT : null), 3500);
    });

    return ytApiPromise;
  }

  function destroyVslPlayer() {
    if (vslPollTimer) {
      clearInterval(vslPollTimer);
      vslPollTimer = null;
    }
    if (activeYtPlayer && typeof activeYtPlayer.destroy === 'function') {
      try { activeYtPlayer.destroy(); } catch (_) {}
    }
    activeYtPlayer = null;
  }

  const PLAYER_SVGS = {
    play: '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><polygon points="7,4 20,12 7,20"/></svg>',
    pause: '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>',
    volHigh: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>',
    volLow: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>',
    volOff: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="22" y1="9" x2="16" y2="15"/><line x1="16" y1="9" x2="22" y2="15"/></svg>',
  };

  function createVslControlsController({ onTogglePlay, onSeekFraction, onRateChange, onVolumeChange }) {
    const controlsEl = qs('#modalVslControls');
    const playBtn = qs('#vslPlayBtn');
    const scrubber = qs('#vslScrubber');
    const timeEl = qs('#vslTime');
    const speedsWrap = qs('#vslSpeeds');
    const muteBtn = qs('#vslMuteBtn');
    const volumeSlider = qs('#vslVolumeSlider');
    const volumePctEl = qs('#vslVolumePct');
    const fsBtn = qs('#vslFsBtn');
    const stageEl = qs('#modalStage');

    if (controlsEl) controlsEl.classList.remove('hidden');

    let isSeeking = false;
    let desiredRate = 1;
    let curDuration = 0;

    if (scrubber) {
      scrubber.value = '0';
      scrubber.style.setProperty('--pct', '0%');
    }
    if (timeEl) timeEl.textContent = '00:00 / 00:00';
    if (playBtn) playBtn.innerHTML = PLAYER_SVGS.play;
    if (speedsWrap) {
      qsa('.vsl-speed-btn', speedsWrap).forEach(b => {
        b.classList.toggle('is-active', parseFloat(b.dataset.rate) === 1);
      });
    }

    const syncVolumeUI = () => {
      const effectiveVol = (savedPlayerMuted || savedPlayerVolume <= 0) ? 0 : savedPlayerVolume;
      if (volumeSlider) {
        volumeSlider.value = String(effectiveVol);
        volumeSlider.style.setProperty('--pct', `${effectiveVol}%`);
      }
      if (volumePctEl) {
        volumePctEl.textContent = `${effectiveVol}%`;
      }
      if (muteBtn) {
        muteBtn.innerHTML = effectiveVol === 0
          ? PLAYER_SVGS.volOff
          : effectiveVol <= 50
            ? PLAYER_SVGS.volLow
            : PLAYER_SVGS.volHigh;
      }
    };

    const emitVolume = () => {
      syncVolumeUI();
      if (typeof onVolumeChange === 'function') {
        const effectiveVol = savedPlayerMuted ? 0 : savedPlayerVolume;
        onVolumeChange(effectiveVol, savedPlayerMuted || effectiveVol === 0);
      }
    };

    syncVolumeUI();

    if (playBtn) {
      playBtn.onclick = () => {
        if (typeof onTogglePlay === 'function') onTogglePlay();
      };
    }

    if (scrubber) {
      scrubber.oninput = () => {
        isSeeking = true;
        const frac = parseFloat(scrubber.value) / 1000;
        scrubber.style.setProperty('--pct', `${(frac * 100).toFixed(2)}%`);
        if (curDuration > 0 && timeEl) {
          timeEl.textContent = `${formatPlayerClock(curDuration * frac)} / ${formatPlayerClock(curDuration)}`;
        }
      };
      scrubber.onchange = () => {
        const frac = parseFloat(scrubber.value) / 1000;
        if (typeof onSeekFraction === 'function') onSeekFraction(frac);
        isSeeking = false;
      };
    }

    if (speedsWrap) {
      speedsWrap.onclick = e => {
        const btn = e.target.closest('.vsl-speed-btn');
        if (!btn) return;
        const rate = parseFloat(btn.dataset.rate) || 1;
        desiredRate = rate;
        qsa('.vsl-speed-btn', speedsWrap).forEach(b => {
          b.classList.toggle('is-active', parseFloat(b.dataset.rate) === rate);
        });
        if (typeof onRateChange === 'function') onRateChange(rate);
      };
    }

    if (volumeSlider) {
      volumeSlider.oninput = () => {
        const nextVol = Math.max(0, Math.min(100, parseInt(volumeSlider.value, 10) || 0));
        savedPlayerVolume = nextVol;
        if (nextVol > 0) {
          lastNonZeroVolume = nextVol;
          savedPlayerMuted = false;
        } else {
          savedPlayerMuted = true;
        }
        persistVolumePref();
        emitVolume();
      };
    }

    if (muteBtn) {
      muteBtn.onclick = () => {
        savedPlayerMuted = !savedPlayerMuted;
        if (!savedPlayerMuted && savedPlayerVolume <= 0) {
          savedPlayerVolume = lastNonZeroVolume > 0 ? lastNonZeroVolume : 80;
        }
        persistVolumePref();
        emitVolume();
      };
    }

    if (fsBtn && stageEl) {
      fsBtn.onclick = () => {
        if (document.fullscreenElement === stageEl) {
          document.exitFullscreen().catch(() => {});
        } else if (stageEl.requestFullscreen) {
          stageEl.requestFullscreen().catch(() => {});
        }
      };
    }

    return {
      setPlaying(playing) {
        if (playBtn) playBtn.innerHTML = playing ? PLAYER_SVGS.pause : PLAYER_SVGS.play;
      },
      setDuration(dur) {
        if (dur > 0) curDuration = dur;
      },
      syncTimeline(curSec, durSec) {
        if (durSec > 0) curDuration = durSec;
        const dur = Math.max(0, curDuration || 0);
        const cur = Math.max(0, Math.min(dur || curSec, curSec || 0));
        const pct = dur > 0 ? Math.min(100, (cur / dur) * 100) : 0;
        if (scrubber && !isSeeking) {
          scrubber.value = String(Math.round(pct * 10));
          scrubber.style.setProperty('--pct', `${pct.toFixed(2)}%`);
        }
        if (timeEl) {
          timeEl.textContent = `${formatPlayerClock(cur)} / ${formatPlayerClock(dur)}`;
        }
      },
      getDesiredRate() {
        return desiredRate;
      },
      applyVolume: emitVolume,
    };
  }

  function mountLocalVideoPlayer(wrap, vid) {
    const videoEl = el('video', {
      src: vid.url,
      autoplay: '',
      playsinline: '',
      style: 'cursor: pointer;',
    });
    if (vid.capa) videoEl.setAttribute('poster', vid.capa);
    wrap.appendChild(videoEl);

    const togglePlay = () => {
      if (videoEl.paused) {
        videoEl.play().catch(() => {});
      } else {
        videoEl.pause();
      }
    };

    const ctrl = createVslControlsController({
      onTogglePlay: togglePlay,
      onSeekFraction: frac => {
        const dur = videoEl.duration || 0;
        if (dur > 0) {
          videoEl.currentTime = dur * frac;
          if (videoEl.paused) videoEl.play().catch(() => {});
        }
      },
      onRateChange: rate => {
        videoEl.playbackRate = rate;
      },
      onVolumeChange: (vol, muted) => {
        videoEl.volume = Math.max(0, Math.min(1, vol / 100));
        videoEl.muted = Boolean(muted || vol === 0);
      },
    });

    ctrl.applyVolume();
    videoEl.addEventListener('click', togglePlay);
    videoEl.addEventListener('loadedmetadata', () => {
      ctrl.syncTimeline(videoEl.currentTime, videoEl.duration);
    });
    videoEl.addEventListener('timeupdate', () => {
      ctrl.syncTimeline(videoEl.currentTime, videoEl.duration);
    });
    videoEl.addEventListener('play', () => ctrl.setPlaying(true));
    videoEl.addEventListener('pause', () => ctrl.setPlaying(false));
    videoEl.addEventListener('ended', () => {
      ctrl.setPlaying(false);
      ctrl.syncTimeline(0, videoEl.duration);
    });
  }

  function mountCleanYouTubePlayer(wrap, vid, sessionToken) {
    const host = el('div', { id: 'modalYtHost' });
    const posterSrc = vid.capa || (vid.url ? `https://i.ytimg.com/vi/${vid.url}/maxresdefault.jpg` : '');
    const shield = el('div', {
      className: 'vsl-shield is-masked',
      role: 'button',
      tabindex: '0',
      'aria-label': 'Play / Pause',
      innerHTML: `${posterSrc ? `<img class="vsl-shield__poster" src="${posterSrc}" alt="" aria-hidden="true">` : ''}<div class="vsl-shield__center">${PLAYER_SVGS.play}</div>`,
    });
    const posterImg = qs('.vsl-shield__poster', shield);
    if (posterImg && !vid.capa && vid.url) {
      posterImg.addEventListener('error', () => {
        if (!posterImg.dataset.fallbackUsed) {
          posterImg.dataset.fallbackUsed = '1';
          posterImg.src = `https://i.ytimg.com/vi/${vid.url}/hqdefault.jpg`;
        }
      });
    }
    wrap.appendChild(host);
    wrap.appendChild(shield);

    let curState = -1;
    let curDuration = 0;
    let usingFallbackIframe = false;

    const ytCmd = (func, args = []) => {
      if (activeYtPlayer && typeof activeYtPlayer[func] === 'function') {
        activeYtPlayer[func](...args);
        return;
      }
      const ifr = qs('iframe', wrap);
      if (ifr && ifr.contentWindow) {
        ifr.contentWindow.postMessage(JSON.stringify({ event: 'command', func, args }), '*');
      }
    };

    const togglePlay = () => {
      if (curState === 1) {
        ytCmd('pauseVideo');
        ctrl.setPlaying(false);
        shield.classList.add('is-masked');
        if (usingFallbackIframe) curState = 2;
      } else {
        ytCmd('playVideo');
        ctrl.setPlaying(true);
        if (usingFallbackIframe) {
          curState = 1;
          shield.classList.add('is-started');
          shield.classList.remove('is-masked');
        }
      }
    };

    const ctrl = createVslControlsController({
      onTogglePlay: togglePlay,
      onSeekFraction: frac => {
        if (activeYtPlayer && typeof activeYtPlayer.getDuration === 'function') {
          curDuration = activeYtPlayer.getDuration() || curDuration;
        }
        if (curDuration > 0) {
          ytCmd('seekTo', [curDuration * frac, true]);
          if (curState !== 1) ytCmd('playVideo');
        }
      },
      onRateChange: rate => {
        ytCmd('setPlaybackRate', [rate]);
      },
      onVolumeChange: (vol, muted) => {
        if (muted || vol === 0) {
          ytCmd('mute');
        } else {
          ytCmd('unMute');
          ytCmd('setVolume', [vol]);
        }
      },
    });

    shield.onclick = togglePlay;
    shield.onkeydown = e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        togglePlay();
      }
    };

    const isHttpOrigin = /^https?:$/i.test(window.location.protocol);
    if (!isHttpOrigin) {
      usingFallbackIframe = true;
      wrap.replaceChild(el('iframe', {
        src: `https://www.youtube.com/embed/${vid.url}?autoplay=1&controls=0&disablekb=1&fs=0&iv_load_policy=3&modestbranding=1&rel=0&playsinline=1&enablejsapi=1`,
        title: vid.titulo || 'Video player',
        allow: 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture',
      }), host);
      setTimeout(() => {
        curState = 1;
        ctrl.setPlaying(true);
        ctrl.applyVolume();
        shield.classList.add('is-started');
        shield.classList.remove('is-masked');
      }, 650);
      return;
    }

    loadYouTubeApi().then(YT => {
      if (sessionToken !== vslModalSession || !modal.open) return;

      if (!YT || typeof YT.Player !== 'function') {
        usingFallbackIframe = true;
        wrap.replaceChild(el('iframe', {
          src: `https://www.youtube.com/embed/${vid.url}?autoplay=1&controls=0&disablekb=1&fs=0&iv_load_policy=3&modestbranding=1&rel=0&playsinline=1&enablejsapi=1`,
          title: vid.titulo || 'Video player',
          allow: 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture',
        }), host);
        setTimeout(() => {
          curState = 1;
          ctrl.setPlaying(true);
          ctrl.applyVolume();
          shield.classList.add('is-started');
          shield.classList.remove('is-masked');
        }, 650);
        return;
      }

      activeYtPlayer = new YT.Player(host, {
        videoId: vid.url,
        playerVars: {
          autoplay: 1,
          controls: 0,
          disablekb: 1,
          fs: 0,
          iv_load_policy: 3,
          modestbranding: 1,
          rel: 0,
          playsinline: 1,
          origin: window.location.origin,
        },
        events: {
          onReady: ev => {
            if (sessionToken !== vslModalSession) return;
            curDuration = ev.target.getDuration() || 0;
            ev.target.setPlaybackRate(ctrl.getDesiredRate());
            ctrl.applyVolume();
            ev.target.playVideo();
            ctrl.syncTimeline(0, curDuration);
            vslPollTimer = setInterval(() => {
              if (!activeYtPlayer || typeof activeYtPlayer.getCurrentTime !== 'function') return;
              const d = activeYtPlayer.getDuration() || curDuration;
              if (d > 0) curDuration = d;
              ctrl.syncTimeline(activeYtPlayer.getCurrentTime(), curDuration);
            }, 250);
          },
          onStateChange: ev => {
            curState = ev.data;
            if (ev.data === YT.PlayerState.PLAYING) {
              curDuration = ev.target.getDuration() || curDuration;
              const rate = ctrl.getDesiredRate();
              if (typeof ev.target.getPlaybackRate === 'function' && ev.target.getPlaybackRate() !== rate) {
                ev.target.setPlaybackRate(rate);
              }
              ctrl.setPlaying(true);
              shield.classList.add('is-started');
              setTimeout(() => {
                if (curState === YT.PlayerState.PLAYING) shield.classList.remove('is-masked');
              }, 160);
            } else if (ev.data === YT.PlayerState.PAUSED) {
              ctrl.setPlaying(false);
              shield.classList.add('is-masked');
            } else if (ev.data === YT.PlayerState.ENDED) {
              ctrl.setPlaying(false);
              shield.classList.add('is-masked');
              ctrl.syncTimeline(0, curDuration);
            }
          },
          onError: () => {
            shield.classList.remove('is-masked');
          },
        },
      });
    });
  }

  function abrirModal(vid) {
    if (!modal) return;
    modalOrigem = document.activeElement;
    vslModalSession += 1;
    const sessionToken = vslModalSession;
    destroyVslPlayer();

    const isClean = Boolean(vid.cleanPlayer);
    modal.classList.toggle('modal-player--minimal', isClean);

    qs('#modalCategoria').textContent = vid.categoria || '';
    qs('#modalAno').textContent = isClean ? '' : (vid.ano || '');
    qs('#modalTitulo').textContent = isClean ? '' : (vid.titulo || '');
    qs('#modalDescricao').textContent = isClean ? '' : (vid.descricao || '');

    const infoEl = qs('#modalInfo');
    if (infoEl) infoEl.classList.toggle('hidden', isClean);

    const controlsEl = qs('#modalVslControls');
    if (controlsEl) controlsEl.classList.add('hidden');

    const wrap = qs('#modalVideoWrap');
    wrap.className = 'modal-player__video-wrap';
    const propMap = { '16:9': '16-9', '9:16': '9-16', '1:1': '1-1' };
    wrap.classList.add(`modal-player__video-wrap--${propMap[vid.proporcao] || '16-9'}`);
    wrap.innerHTML = '';

    const externoLink = qs('#modalExterno');

    modal.showModal();
    document.body.style.overflow = 'hidden';

    if (vid.tipo === 'youtube') {
      if (externoLink) {
        if (isClean) {
          externoLink.style.display = 'none';
          externoLink.removeAttribute('href');
        } else {
          externoLink.href = `https://www.youtube.com/watch?v=${vid.url}`;
          externoLink.style.display = 'inline-flex';
        }
      }
      mountCleanYouTubePlayer(wrap, vid, sessionToken);
    } else if (vid.tipo === 'vimeo') {
      wrap.appendChild(el('iframe', {
        src: `https://player.vimeo.com/video/${vid.url}?autoplay=1&color=D4AF37`,
        title: vid.titulo,
        allow: 'autoplay; fullscreen; picture-in-picture',
        allowfullscreen: '',
        loading: 'lazy',
      }));
      if (externoLink) {
        externoLink.href = `https://vimeo.com/${vid.url}`;
        externoLink.style.display = 'inline-flex';
      }
    } else if (vid.tipo === 'embed') {
      wrap.appendChild(el('iframe', {
        src: vid.url,
        title: vid.titulo || 'Video player',
        allow: 'autoplay; fullscreen; picture-in-picture',
        allowfullscreen: '',
        loading: 'lazy',
        style: 'width: 100%; height: 100%; border: 0; background: #0c0524;',
      }));
      if (externoLink) {
        if (isClean) {
          externoLink.style.display = 'none';
          externoLink.removeAttribute('href');
        } else {
          externoLink.href = vid.url;
          externoLink.style.display = 'inline-flex';
        }
      }
    } else if (vid.tipo === 'local') {
      mountLocalVideoPlayer(wrap, vid);
      if (externoLink) externoLink.style.display = 'none';
    }

    setTimeout(() => {
      const fecharBtn = qs('#modalFechar', modal);
      if (fecharBtn) fecharBtn.focus();
    }, 40);
  }

  function fecharModal() {
    if (!modal || !modal.open) return;

    vslModalSession += 1;
    destroyVslPlayer();
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }

    qsa('iframe, video', modal).forEach(m => {
      if (m.tagName === 'IFRAME') m.src = '';
      else m.pause();
    });

    const wrap = qs('#modalVideoWrap');
    if (wrap) wrap.innerHTML = '';
    const controlsEl = qs('#modalVslControls');
    if (controlsEl) controlsEl.classList.add('hidden');
    modal.classList.remove('modal-player--minimal');

    modal.close();
    document.body.style.overflow = '';

    if (modalOrigem && typeof modalOrigem.focus === 'function') {
      setTimeout(() => modalOrigem.focus(), 40);
    }
  }

  function setupModal() {
    const fecharBtn = qs('#modalFechar');
    if (fecharBtn) fecharBtn.addEventListener('click', fecharModal);
    if (!modal) return;

    modal.addEventListener('click', e => {
      if (e.target === modal) {
        fecharModal();
      }
    });

    modal.addEventListener('cancel', fecharModal);
  }

  /* ============================================================
     5. NAVBAR TIMECODE, HUD SPOTLIGHT & INTERSECTION OBSERVER
  ============================================================ */
  function setupHeaderAndScroll() {
    const header = qs('#header');
    const timecodeEl = qs('#headerTimecode');
    const playheadEl = qs('#headerPlayhead');
    const totalDuration = 90;

    function updateScrollUI() {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progresso = docHeight > 0 ? Math.min(Math.max(scrollTop / docHeight, 0), 1) : 0;

      if (playheadEl) playheadEl.style.width = `${progresso * 100}%`;
      if (timecodeEl) timecodeEl.textContent = formatTimecode(progresso * totalDuration);
      if (header) header.classList.toggle('is-scrolled', scrollTop > 40);

      qsa('.header__nav-link').forEach(link => {
        const targetId = link.getAttribute('href').replace('#', '');
        const sec = qs(`#${targetId}`);
        if (!sec) return;
        const rect = sec.getBoundingClientRect();
        link.classList.toggle('is-ativo', rect.top <= 110 && rect.bottom > 110);
      });

      qsa('.reveal:not(.is-visible)').forEach(elNode => {
        const r = elNode.getBoundingClientRect();
        if (r.top < window.innerHeight * 0.98 && r.bottom > 0) {
          elNode.classList.add('is-visible');
        }
      });

      if (!dossierIntroPlayed) {
        const df = qs('#sobreFrame') || qs('#sobre');
        if (df) {
          const r = df.getBoundingClientRect();
          if (r.top < window.innerHeight * 0.94 && r.bottom > 40) {
            playDossierIntro();
          }
        }
      }
    }

    window.addEventListener('scroll', updateScrollUI, { passive: true });
    window.addEventListener('resize', updateScrollUI, { passive: true });
    updateScrollUI();
  }

  function setupHudClock() {
    const hudEl = qs('#hudTimecode');
    if (!hudEl || reducedMotion) return;
    const start = performance.now();

    function tick(now) {
      hudEl.textContent = formatTimecode((now - start) / 1000);
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  function setupMultiverseRift() {
    const hero = qs('#inicio');
    const visual = qs('#heroVisual');
    const baseImg = qs('#heroRetrato');
    const variantImg = qs('#heroVariantRetrato');
    const riftImg = qs('#heroRiftImg');
    const canvas = qs('#heroRiftCanvas');
    if (!hero || !visual || !baseImg || !variantImg || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const hoverQuery = window.matchMedia('(hover: hover) and (pointer: fine)');

    function seeded(i, salt) {
      const s = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453123;
      return s - Math.floor(s);
    }

    // Parse live CSS object-position (desktop: "50% 18%", tablet: "50% 15%", mobile: "50% 0%")
    function parseObjPos() {
      const raw = window.getComputedStyle(baseImg).objectPosition || '50% 18%';
      const parts = raw.trim().split(/\s+/);
      const mapToken = (tok, fallback) => {
        if (!tok) return fallback;
        if (tok === 'center') return 0.5;
        if (tok === 'left' || tok === 'top') return 0;
        if (tok === 'right' || tok === 'bottom') return 1;
        if (tok.endsWith('%')) return parseFloat(tok) / 100;
        return fallback;
      };
      return {
        x: mapToken(parts[0], 0.5),
        y: mapToken(parts[1], 0.18),
      };
    }

    // Sub-pixel object-fit: cover rect matching live CSS .hero__stage transform
    function getCoverBox() {
      const natW = variantImg.naturalWidth || baseImg.naturalWidth || 1024;
      const natH = variantImg.naturalHeight || baseImg.naturalHeight || 612;
      const visRect = visual.getBoundingClientRect();
      const elRect = baseImg.getBoundingClientRect();
      const elLeft = elRect.left - visRect.left;
      const elTop = elRect.top - visRect.top;
      const elW = elRect.width || visRect.width || 1;
      const elH = elRect.height || visRect.height || 1;
      const pos = parseObjPos();
      const scale = Math.max(elW / natW, elH / natH);
      const drawW = natW * scale;
      const drawH = natH * scale;
      const drawX = elLeft + (elW - drawW) * pos.x;
      const drawY = elTop + (elH - drawH) * pos.y;
      return { drawX, drawY, drawW, drawH, natW, natH, visW: visRect.width, visH: visRect.height };
    }

    // Offscreen 256x153 alpha lookup from fernando-variant.png for millimetric subject detection
    const HIT_W = 256;
    const HIT_H = 153;
    let hitAlpha = null;

    function buildSubjectHitMap() {
      if (!variantImg.complete || !variantImg.naturalWidth) return;
      try {
        const off = document.createElement('canvas');
        off.width = HIT_W;
        off.height = HIT_H;
        const octx = off.getContext('2d');
        if (!octx) return;
        octx.drawImage(variantImg, 0, 0, HIT_W, HIT_H);
        hitAlpha = octx.getImageData(0, 0, HIT_W, HIT_H).data;
      } catch (err) {
        hitAlpha = null; // Fallback cleanly on restricted file:// origins
      }
    }

    if (variantImg.complete && variantImg.naturalWidth) {
      buildSubjectHitMap();
    } else {
      variantImg.addEventListener('load', buildSubjectHitMap);
    }

    function sampleAlpha(ux, vy) {
      if (ux < 0 || ux > 1 || vy < 0 || vy > 1) return 0;
      if (hitAlpha) {
        const px = Math.min(HIT_W - 1, Math.max(0, Math.floor(ux * HIT_W)));
        const py = Math.min(HIT_H - 1, Math.max(0, Math.floor(vy * HIT_H)));
        const a = hitAlpha[(py * HIT_W + px) * 4 + 3];
        if (a > 18) return a;
        // Extend hitbox across full shoulder & chest span marked in red
        if (vy >= 0.52 && vy <= 0.98 && ux >= 0.16 && ux <= 0.84) return 255;
        return a;
      }
      return (ux > 0.16 && ux < 0.84 && vy > 0.02 && vy < 0.98) ? 255 : 0;
    }

    // Extended lower cutoff right above the specs bar to include full chest/shoulders
    function getCutoffY() {
      const h = visual.clientHeight || window.innerHeight || 800;
      const w = visual.clientWidth || window.innerWidth || 1200;
      if (w < 900) {
        const vr = visual.getBoundingClientRect();
        const ir = baseImg.getBoundingClientRect();
        return Math.min(h * 0.94, (ir.bottom - vr.top) * 1.04);
      }
      return h * 0.94;
    }

    // Activate over Fernando + generous ~70px halo down through chest hitbox
    function isPointOnSubject(lx, ly) {
      if (ly > getCutoffY()) return false;
      const box = getCoverBox();
      const u = (lx - box.drawX) / box.drawW;
      const v = (ly - box.drawY) / box.drawH;
      if (sampleAlpha(u, v) > 18) return true;
      const halo = 70;
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        const hx = lx + Math.cos(a) * halo;
        const hy = ly + Math.sin(a) * halo;
        if (hy > getCutoffY()) continue;
        const hu = (hx - box.drawX) / box.drawW;
        const hv = (hy - box.drawY) / box.drawH;
        if (sampleAlpha(hu, hv) > 18) return true;
      }
      return false;
    }

    // Spring-physics fractured shards: ALL 13 main shards + 8 bold outer shards break apart, drift, & respond to mouse impulses
    const glassShards = [];
    const outerHull = [];
    const coreVerts = Array.from({ length: 6 }, (_, k) => {
      const a = (k / 6) * Math.PI * 2 + (seeded(k, 21) - 0.5) * 0.35;
      const r = 0.23 + seeded(k, 22) * 0.14;
      return { x: 0.05 + Math.cos(a) * r, y: -0.04 + Math.sin(a) * r, a, r };
    });
    const kcx = coreVerts.reduce((s, v) => s + v.x, 0) / coreVerts.length;
    const kcy = coreVerts.reduce((s, v) => s + v.y, 0) / coreVerts.length;
    glassShards.push({
      cx: kcx,
      cy: kcy,
      verts: coreVerts,
      angle: 0.4,
      baseGap: 1.2,
      floatAmp: 2.8,
      floatLat: 2.2,
      rotAmp: 0.075,
      followRate: 0.36,
      lagRefract: 0.12,
      phaseA: 0.5,
      phaseB: 1.7,
      freqA: 2.0,
      freqB: 1.6,
      hue: 'blue',
      opacity: 1,
      ax: 0,
      ay: 0,
      curRot: 0,
    });

    const ringNodes = coreVerts.map((cv, k) => {
      const a = cv.a + (seeded(k, 23) - 0.5) * 0.22;
      const r = 0.54 + (seeded(k, 24) - 0.5) * 0.14;
      return { x: Math.cos(a) * r, y: Math.sin(a) * r, a, r };
    });

    const outerNodes = ringNodes.map((rn, k) => {
      const a = rn.a + (seeded(k, 25) - 0.5) * 0.18;
      const r = (k % 2 === 0 ? 1.00 : 0.86) + (seeded(k, 26) - 0.5) * 0.16;
      return { x: Math.cos(a) * r, y: Math.sin(a) * r, a, r };
    });

    const midFollowRates = [0.22, 0.16, 0.115, 0.18, 0.088, 0.14];
    const outerFollowRates = [0.075, 0.048, 0.068, 0.036, 0.092, 0.042];

    for (let k = 0; k < 6; k++) {
      const next = (k + 1) % 6;
      const cA = coreVerts[k];
      const cB = coreVerts[next];
      const rA = ringNodes[k];
      const rB = ringNodes[next];
      const oA = outerNodes[k];
      const oB = outerNodes[next];

      const midAngle = rA.a + (((rB.a - rA.a + Math.PI * 2) % (Math.PI * 2)) || Math.PI / 3) * 0.5;
      const peakR = Math.max(oA.r, oB.r) + 0.04 + seeded(k, 27) * 0.12;
      const peakA = midAngle + (seeded(k, 28) - 0.5) * 0.18;
      const oPeak = { x: Math.cos(peakA) * peakR, y: Math.sin(peakA) * peakR };

      outerHull.push(
        { x: oA.x * 0.90, y: oA.y * 0.90 },
        { x: oPeak.x * 0.90, y: oPeak.y * 0.90 }
      );

      // Middle ring irregular shard with individual follow inertia
      const midVerts = [cA, rA, rB, cB];
      const mcx = midVerts.reduce((s, v) => s + v.x, 0) / midVerts.length;
      const mcy = midVerts.reduce((s, v) => s + v.y, 0) / midVerts.length;
      glassShards.push({
        cx: mcx,
        cy: mcy,
        verts: midVerts,
        angle: midAngle,
        baseGap: 2.2 + seeded(k, 17) * 1.6,
        floatAmp: 3.2 + seeded(k, 10) * 1.8,
        floatLat: (seeded(k, 11) - 0.5) * 2.8,
        rotAmp: 0.075 + seeded(k, 12) * 0.045,
        followRate: midFollowRates[k % midFollowRates.length],
        lagRefract: 0.08 + seeded(k, 18) * 0.06,
        phaseA: seeded(k, 13) * Math.PI * 2,
        phaseB: seeded(k, 14) * Math.PI * 2,
        freqA: 2.0 + seeded(k, 15) * 1.6,
        freqB: 1.6 + seeded(k, 16) * 1.6,
        hue: k % 3 === 0 ? 'pink' : k % 2 === 0 ? 'blue' : 'violet',
        opacity: 1,
        ax: 0,
        ay: 0,
        curRot: 0,
      });

      // Outer shard with deep trailing follow inertia so existing pieces fan out into a trail
      const id = 10 + k;
      const spreadScale = 1.02 + seeded(id, 17) * 0.09;
      const outerVerts = [
        { x: rA.x * 1.02, y: rA.y * 1.02 },
        { x: oA.x * spreadScale, y: oA.y * spreadScale },
        { x: oPeak.x * spreadScale, y: oPeak.y * spreadScale },
        { x: oB.x * spreadScale, y: oB.y * spreadScale },
        { x: rB.x * 1.02, y: rB.y * 1.02 },
      ];
      const ocx = outerVerts.reduce((s, v) => s + v.x, 0) / outerVerts.length;
      const ocy = outerVerts.reduce((s, v) => s + v.y, 0) / outerVerts.length;
      glassShards.push({
        cx: ocx,
        cy: ocy,
        verts: outerVerts,
        angle: peakA,
        baseGap: 3.8 + seeded(id, 17) * 2.6,
        floatAmp: 3.8 + seeded(id, 10) * 2.2,
        floatLat: (seeded(id, 11) - 0.5) * 3.2,
        rotAmp: 0.095 + seeded(id, 12) * 0.055,
        followRate: outerFollowRates[k % outerFollowRates.length],
        lagRefract: 0.05 + seeded(id, 18) * 0.05,
        phaseA: seeded(id, 13) * Math.PI * 2,
        phaseB: seeded(id, 14) * Math.PI * 2,
        freqA: 2.1 + seeded(id, 15) * 1.8,
        freqB: 1.7 + seeded(id, 16) * 1.7,
        hue: id % 3 === 0 ? 'pink' : id % 2 === 0 ? 'blue' : 'violet',
        opacity: 0.98,
        ax: 0,
        ay: 0,
        curRot: 0,
      });
    }

    // 8 detached glass chunks with heavy staggered lag (form smooth lingering trail)
    const chunkRates = [0.055, 0.032, 0.072, 0.028, 0.044, 0.064, 0.036, 0.050];
    const outerChunks = Array.from({ length: 8 }, (_, i) => {
      const a = (i / 8) * Math.PI * 2 + (seeded(i, 30) - 0.5) * 0.48;
      const size = 9 + seeded(i, 32) * 9;
      const distR = 0.96 + seeded(i, 31) * 0.30;
      return {
        angle: a,
        distR,
        size,
        phaseA: seeded(i, 33) * Math.PI * 2,
        phaseB: seeded(i, 34) * Math.PI * 2,
        freqA: 1.7 + seeded(i, 35) * 1.9,
        freqB: 1.5 + seeded(i, 36) * 1.7,
        floatAmp: 3.6 + seeded(i, 37) * 3.0,
        rotOffset: seeded(i, 38) * Math.PI * 2,
        rotAmp: 0.13 + seeded(i, 39) * 0.10,
        followRate: chunkRates[i % chunkRates.length],
        rimColor: i % 3 === 0 ? 'rgba(244, 114, 182, 0.85)' : i % 2 === 0 ? 'rgba(147, 197, 253, 0.90)' : 'rgba(255, 255, 255, 0.86)',
        pts: [0, 1, 2, 3].map(k => {
          const ka = (k / 4) * Math.PI * 2 + (seeded(i * 5 + k, 43) - 0.5) * 0.55;
          const kr = 0.55 + seeded(i * 5 + k, 44) * 0.65;
          return { x: Math.cos(ka) * kr, y: Math.sin(ka) * kr };
        }),
        ax: 0,
        ay: 0,
        curRot: 0,
      };
    });

    const hairlineCracks = Array.from({ length: 8 }, (_, i) => ({
      angle: (i / 8) * Math.PI * 2 + (seeded(i, 40) - 0.5) * 0.45,
      rStart: 0.20 + seeded(i, 41) * 0.18,
      rEnd: 0.88 + seeded(i, 42) * 0.32,
      zigs: [seeded(i, 43) - 0.5, seeded(i, 44) - 0.5, seeded(i, 45) - 0.5].map(v => v * 0.48),
      color: i % 3 === 0 ? '#F472B6' : i % 2 === 0 ? '#93C5FD' : '#E9D5FF',
    }));

    // Trail ribbon for both kinetic mouse swipe wake ("delay da passada do mouse") and Shield Ricochet
    const TRAIL_LIFE_CURSOR = 980;
    const TRAIL_LIFE_RICOCHET = 1350;
    const MAX_TRAIL_NODES = 240;
    const trailNodes = [];
    let trailSeq = 0;
    let lastTrailX = 0;
    let lastTrailY = 0;
    let hasTrailAnchor = false;

    // Mouse idle & disintegration controller
    let mouseIdleTimer = null;
    let isMouseDisintegrating = false;
    let isShieldDecaying = false;
    let disintegrateStart = 0;
    const MOUSE_IDLE_DELAY = 650; // ~0.65s pause before idle disintegration begins
    const DISINTEGRATE_DURATION = 560; // Smooth ~0.56s dispersion & fade-out

    function spawnTrailNode(nx, ny, vx, vy, baseR, isRicochetShot, nowTs) {
      if (reducedMotion || ny > getCutoffY()) return;
      const s = ++trailSeq;
      const lifeMs = isRicochetShot ? TRAIL_LIFE_RICOCHET : TRAIL_LIFE_CURSOR;
      const count = isRicochetShot ? 5 : 4;
      const pieces = Array.from({ length: count }, (_, i) => {
        const ang = seeded(s * 13 + i, 50) * Math.PI * 2;
        const rad = isRicochetShot
          ? baseR * (0.14 + seeded(s * 13 + i, 51) * 0.82)
          : baseR * (0.16 + seeded(s * 13 + i, 51) * 0.68);
        const size = (isRicochetShot ? 13 : 11) + seeded(s * 13 + i, 52) * (isRicochetShot ? 14 : 12);
        const rot0 = seeded(s * 13 + i, 53) * Math.PI * 2;
        const spin = (seeded(s * 13 + i, 54) - 0.5) * 1.1;
        const floatFreq = 1.8 + seeded(s * 13 + i, 55) * 1.6;
        const floatAmp = 2.2 + seeded(s * 13 + i, 56) * 2.8;
        const sides = i % 2 === 0 ? 3 : 4;
        const pts = Array.from({ length: sides }, (__, k) => {
          const ka = (k / sides) * Math.PI * 2 + (seeded(s * 29 + i * 7 + k, 57) - 0.5) * 0.52;
          const kr = 0.54 + seeded(s * 29 + i * 7 + k, 58) * 0.62;
          return { x: Math.cos(ka) * kr, y: Math.sin(ka) * kr };
        });
        return {
          ox: Math.cos(ang) * rad,
          oy: Math.sin(ang) * rad,
          ang,
          size,
          rot0,
          spin,
          floatFreq,
          floatAmp,
          pts,
          rim: i % 3 === 0 ? 'rgba(244, 114, 182, 0.80)' : i % 2 === 0 ? 'rgba(147, 197, 253, 0.86)' : 'rgba(255, 255, 255, 0.82)',
        };
      });

      trailNodes.push({
        x: nx,
        y: ny,
        vx: Math.max(-20, Math.min(20, vx)),
        vy: Math.max(-20, Math.min(20, vy)),
        bornAt: typeof nowTs === 'number' ? nowTs : performance.now(),
        lifeMs,
        isRicochet: !!isRicochetShot,
        pieces,
      });

      if (trailNodes.length > MAX_TRAIL_NODES) {
        trailNodes.shift();
      }
    }

    // Optional external shield sprite hook (uses clean procedural metallic Canvas shield if unset)
    const customShieldSrc = visual.dataset.shieldSrc || '';
    let customShieldImg = null;
    if (customShieldSrc) {
      customShieldImg = new Image();
      customShieldImg.src = customShieldSrc;
    }

    // Autonomous "Shield Ricochet" kinetic reveal (runs when idle on desktop or on mobile)
    const impactPulses = [];
    let ricochet = null;
    let bounceBurst = 0;
    let shieldSpin = 0;
    let shieldVelX = 0;
    let shieldVelY = 0;
    let lastPatternIdx = -1;
    let lastUserMoveTime = 0;
    let ricochetTimerId = null;

    function calcShieldRadius() {
      const w = visual.clientWidth || 1200;
      const h = visual.clientHeight || 800;
      if (w < 900) return Math.min(w * 0.088, 32);
      return Math.min(Math.max(Math.min(w * 0.026, h * 0.045), 34), 44);
    }

    // Renders a metallic Vibranium Captain America Shield with spinning brushed grain & fixed studio lighting
    function drawShieldDisc(targetCtx, radius, spinAngle, lightOpacity) {
      if (customShieldImg && customShieldImg.complete && customShieldImg.naturalWidth > 0) {
        targetCtx.save();
        targetCtx.beginPath();
        targetCtx.arc(0, 0, radius, 0, Math.PI * 2);
        targetCtx.clip();
        targetCtx.rotate(spinAngle);
        targetCtx.globalAlpha *= lightOpacity;
        targetCtx.drawImage(customShieldImg, -radius, -radius, radius * 2, radius * 2);
        targetCtx.restore();
        return;
      }

      targetCtx.save();
      targetCtx.globalAlpha *= lightOpacity;

      // Concentric brushed-metal bands (spin-independent base tonal gradient from top-left key light)
      const redGrad = targetCtx.createLinearGradient(-radius, -radius, radius, radius);
      redGrad.addColorStop(0, '#E11D48');
      redGrad.addColorStop(0.28, '#B91C1C');
      redGrad.addColorStop(0.68, '#7F1D1D');
      redGrad.addColorStop(1, '#450A0A');

      const steelGrad = targetCtx.createLinearGradient(-radius, -radius, radius, radius);
      steelGrad.addColorStop(0, '#F8FAFC');
      steelGrad.addColorStop(0.35, '#CBD5E1');
      steelGrad.addColorStop(0.7, '#64748B');
      steelGrad.addColorStop(1, '#334155');

      const blueGrad = targetCtx.createLinearGradient(-radius * 0.4, -radius * 0.4, radius * 0.4, radius * 0.4);
      blueGrad.addColorStop(0, '#2563EB');
      blueGrad.addColorStop(0.45, '#1E3A8A');
      blueGrad.addColorStop(1, '#0B132B');

      const r1 = radius;
      const r2 = radius * 0.785;
      const r3 = radius * 0.565;
      const r4 = radius * 0.365;

      // Outer crimson ring
      targetCtx.beginPath();
      targetCtx.arc(0, 0, r1, 0, Math.PI * 2);
      targetCtx.fillStyle = redGrad;
      targetCtx.fill();

      // Silver Vibranium ring
      targetCtx.beginPath();
      targetCtx.arc(0, 0, r2, 0, Math.PI * 2);
      targetCtx.fillStyle = steelGrad;
      targetCtx.fill();

      // Inner crimson ring
      targetCtx.beginPath();
      targetCtx.arc(0, 0, r3, 0, Math.PI * 2);
      targetCtx.fillStyle = redGrad;
      targetCtx.fill();

      // Central cobalt-navy medallion
      targetCtx.beginPath();
      targetCtx.arc(0, 0, r4, 0, Math.PI * 2);
      targetCtx.fillStyle = blueGrad;
      targetCtx.fill();

      // Subtle milled bevel grooves between rings
      [r2, r3, r4].forEach(rr => {
        targetCtx.beginPath();
        targetCtx.arc(0, 0, rr, 0, Math.PI * 2);
        targetCtx.strokeStyle = 'rgba(10, 12, 22, 0.55)';
        targetCtx.lineWidth = Math.max(1, radius * 0.026);
        targetCtx.stroke();

        targetCtx.beginPath();
        targetCtx.arc(0, 0, rr - radius * 0.014, -Math.PI * 0.9, -Math.PI * 0.1);
        targetCtx.strokeStyle = 'rgba(255, 255, 255, 0.36)';
        targetCtx.lineWidth = Math.max(0.7, radius * 0.015);
        targetCtx.stroke();
      });

      // Rotating spun-metal texture + faceted 5-point chrome star
      targetCtx.save();
      targetCtx.rotate(spinAngle);

      // Subtle brushed circular anisotropy highlight wedges
      for (let i = 0; i < 2; i++) {
        const wa = i * Math.PI;
        targetCtx.beginPath();
        targetCtx.moveTo(0, 0);
        targetCtx.arc(0, 0, r1 * 0.98, wa - 0.32, wa + 0.32);
        targetCtx.closePath();
        targetCtx.fillStyle = 'rgba(255, 255, 255, 0.08)';
        targetCtx.fill();
      }

      // Crisp beveled 5-pointed star (10 radial facets catching light as it spins)
      const outerStar = r4 * 0.93;
      const innerStar = outerStar * 0.382;
      for (let k = 0; k < 5; k++) {
        const aTip = -Math.PI * 0.5 + (k * Math.PI * 2) / 5;
        const aPrev = aTip - Math.PI / 5;
        const aNext = aTip + Math.PI / 5;
        const tx = Math.cos(aTip) * outerStar;
        const ty = Math.sin(aTip) * outerStar;
        const px = Math.cos(aPrev) * innerStar;
        const py = Math.sin(aPrev) * innerStar;
        const nx = Math.cos(aNext) * innerStar;
        const ny = Math.sin(aNext) * innerStar;

        // Left bevel facet
        targetCtx.beginPath();
        targetCtx.moveTo(0, 0);
        targetCtx.lineTo(px, py);
        targetCtx.lineTo(tx, ty);
        targetCtx.closePath();
        targetCtx.fillStyle = '#F8FAFC';
        targetCtx.fill();

        // Right bevel facet
        targetCtx.beginPath();
        targetCtx.moveTo(0, 0);
        targetCtx.lineTo(tx, ty);
        targetCtx.lineTo(nx, ny);
        targetCtx.closePath();
        targetCtx.fillStyle = '#94A3B8';
        targetCtx.fill();
      }
      targetCtx.restore();

      // Static studio specular sheen & dark lower rim (keeps world lighting grounded while spinning)
      const sheen = targetCtx.createLinearGradient(-r1 * 0.85, -r1 * 0.85, r1 * 0.85, r1 * 0.85);
      sheen.addColorStop(0, 'rgba(255, 255, 255, 0.34)');
      sheen.addColorStop(0.28, 'rgba(255, 255, 255, 0.08)');
      sheen.addColorStop(0.55, 'rgba(0, 0, 0, 0)');
      sheen.addColorStop(1, 'rgba(0, 0, 0, 0.34)');
      targetCtx.beginPath();
      targetCtx.arc(0, 0, r1, 0, Math.PI * 2);
      targetCtx.fillStyle = sheen;
      targetCtx.fill();

      // Subtle cool rim edge matching multiverse scene light
      targetCtx.beginPath();
      targetCtx.arc(0, 0, r1 - 0.6, 0, Math.PI * 2);
      targetCtx.strokeStyle = 'rgba(226, 232, 240, 0.45)';
      targetCtx.lineWidth = 1.25;
      targetCtx.stroke();

      targetCtx.restore();
    }

    // Draws shield with integrated shadow, directional velocity motion blur & aerodynamic tilt
    function drawCaptainShield(cx, cy, radius, spinAngle, vx, vy, alpha) {
      if (alpha <= 0.02) return;
      const speed = Math.hypot(vx, vy);
      const ux = speed > 0.5 ? vx / speed : 1;
      const uy = speed > 0.5 ? vy / speed : 0;
      const travelAng = Math.atan2(uy, ux);
      const blurLen = Math.min(26, speed * 1.15);

      ctx.save();
      ctx.globalAlpha = alpha;

      // 1. Soft directional drop shadow + cold Vibranium ambient glow behind shield
      ctx.save();
      ctx.translate(cx - ux * 4, cy + Math.max(5, Math.abs(uy) * 6));
      const shad = ctx.createRadialGradient(0, 0, radius * 0.35, 0, 0, radius * 1.38);
      shad.addColorStop(0, 'rgba(4, 4, 12, 0.65)');
      shad.addColorStop(0.65, 'rgba(59, 130, 246, 0.22)');
      shad.addColorStop(1, 'rgba(139, 92, 246, 0)');
      ctx.fillStyle = shad;
      ctx.beginPath();
      ctx.arc(0, 0, radius * 1.38, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // 2. Directional motion-blur ghosts stretched subtly backward along trajectory vector
      if (blurLen > 3) {
        [0.45, 0.9, 1.35].forEach((step, idx) => {
          const bx = cx - ux * blurLen * step;
          const by = cy - uy * blurLen * step;
          const ghostAlpha = (0.20 - idx * 0.055) * Math.min(1, blurLen / 12);
          if (ghostAlpha <= 0.01) return;
          ctx.save();
          ctx.translate(bx, by);
          ctx.rotate(travelAng);
          ctx.scale(1.12, 0.90);
          ctx.rotate(-travelAng);
          drawShieldDisc(ctx, radius * 0.96, spinAngle - step * 0.5, ghostAlpha);
          ctx.restore();
        });

        // Sleek aerodynamic slipstream arcs framing the spinning rim
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.strokeStyle = `rgba(191, 219, 254, ${(0.34 * Math.min(1, blurLen / 14)).toFixed(2)})`;
        ctx.lineWidth = 1.4;
        [-1, 1].forEach(side => {
          const perpX = -uy * radius * 0.88 * side;
          const perpY = ux * radius * 0.88 * side;
          ctx.beginPath();
          ctx.moveTo(cx + perpX - ux * radius * 0.2, cy + perpY - uy * radius * 0.2);
          ctx.lineTo(cx + perpX - ux * (radius * 0.7 + blurLen * 1.9), cy + perpY - uy * (radius * 0.7 + blurLen * 1.9));
          ctx.stroke();
        });
        ctx.restore();
      }

      // 3. Main metallic shield disc with slight aerodynamic perspective along flight angle
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(travelAng);
      ctx.scale(0.95, 0.90);
      ctx.rotate(-travelAng);
      drawShieldDisc(ctx, radius, spinAngle, 1);
      ctx.restore();

      ctx.restore();
    }

    function buildRicochetPath(w, h, cutoffY) {
      const isMob = w < 900;
      const shieldR = calcShieldRadius();
      const leftX = isMob ? Math.max(10, shieldR * 0.45) : Math.max(18, shieldR * 0.5);
      const rightX = isMob ? w - Math.max(10, shieldR * 0.45) : w - Math.max(12, shieldR * 0.40);
      const topY = isMob ? Math.max(66, h * 0.09) : Math.max(18, h * 0.022);
      const botY = isMob ? Math.min(h * 0.62, cutoffY - 8) : Math.min(h * 0.78, cutoffY - shieldR * 0.65);
      const spanX = rightX - leftX;
      const spanY = botY - topY;
      const j = (amp) => (Math.random() - 0.5) * 2 * amp;

      let pat = Math.floor(Math.random() * 4);
      if (pat === lastPatternIdx) pat = (pat + 1) % 4;
      lastPatternIdx = pat;

      let pts;
      if (pat === 0) {
        // 2 crisp bounces: Right entry -> Top border -> Left frame border -> Diagonal exit across chest star
        pts = [
          { x: rightX + shieldR * 1.45, y: topY + spanY * (0.48 + j(0.06)), wall: null },
          { x: leftX + spanX * (0.46 + j(0.08)), y: topY, wall: 'top' },
          { x: leftX, y: topY + spanY * (0.58 + j(0.07)), wall: 'left' },
          { x: rightX + shieldR * 1.55, y: topY + spanY * (0.84 + j(0.05)), wall: null },
        ];
      } else if (pat === 1) {
        // 2 crisp bounces: Lower-left -> Right screen border -> Top screen border -> Lower-right exit
        pts = [
          { x: leftX - shieldR * 0.65, y: topY + spanY * (0.76 + j(0.06)), wall: null },
          { x: rightX, y: topY + spanY * (0.42 + j(0.07)), wall: 'right' },
          { x: leftX + spanX * (0.38 + j(0.08)), y: topY, wall: 'top' },
          { x: rightX + shieldR * 1.55, y: topY + spanY * (0.74 + j(0.07)), wall: null },
        ];
      } else if (pat === 2) {
        // 1 sharp V-bounce off left border: Upper-right -> Left border bounce -> Down-right exit across chest star
        pts = [
          { x: rightX + shieldR * 1.45, y: topY + spanY * (0.14 + j(0.05)), wall: null },
          { x: leftX, y: topY + spanY * (0.50 + j(0.07)), wall: 'left' },
          { x: rightX + shieldR * 1.55, y: topY + spanY * (0.82 + j(0.06)), wall: null },
        ];
      } else {
        // 2 crisp bounces: Mid-left -> Top border -> Right screen border -> Lower-left exit across chest star
        pts = [
          { x: leftX - shieldR * 0.60, y: topY + spanY * (0.60 + j(0.07)), wall: null },
          { x: leftX + spanX * (0.48 + j(0.08)), y: topY, wall: 'top' },
          { x: rightX, y: topY + spanY * (0.52 + j(0.07)), wall: 'right' },
          { x: leftX - shieldR * 0.65, y: topY + spanY * (0.88 + j(0.04)), wall: null },
        ];
      }

      const segLens = [];
      let totalLen = 0;
      for (let i = 0; i < pts.length - 1; i++) {
        const len = Math.hypot(pts[i + 1].x - pts[i].x, pts[i + 1].y - pts[i].y);
        segLens.push(len);
        totalLen += len;
      }

      // Readable metallic shield velocity (~1.15s–1.65s across 1-2 angled ricochets)
      const pxPerSec = isMob ? 640 : 1040;
      const totalDur = Math.max(1150, Math.min(1680, (totalLen / pxPerSec) * 1000));
      let acc = 0;
      const cumTimes = [0];
      segLens.forEach(len => {
        acc += (len / Math.max(1, totalLen)) * totalDur;
        cumTimes.push(acc);
      });

      return {
        pts,
        cumTimes,
        totalDur,
        startTime: performance.now(),
        lastBounceIdx: -1,
        spinSpeed: 23 + Math.random() * 6,
      };
    }

    let viewW = 0;
    let viewH = 0;
    let dpr = 1;
    let active = false;
    let hasInitAnchors = false;
    let leadX = 0;
    let leadY = 0;
    let targetX = 0;
    let targetY = 0;
    let curRadius = 0;
    let targetRadius = 0;
    let lastFrameNow = 0;
    let rafId = null;

    function syncCanvasSize() {
      const w = visual.clientWidth || 1;
      const h = visual.clientHeight || 1;
      const nextDpr = Math.min(window.devicePixelRatio || 1, 2);
      if (w !== viewW || h !== viewH || nextDpr !== dpr) {
        viewW = w;
        viewH = h;
        dpr = nextDpr;
        canvas.width = Math.round(viewW * dpr);
        canvas.height = Math.round(viewH * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
    }

    // Compact red-square footprint (~95-130px total broken glass cluster)
    function calcMaxRadius() {
      const w = visual.clientWidth || 1200;
      const h = visual.clientHeight || 800;
      if (w < 900) return Math.min(w * 0.12, 48);
      return Math.min(Math.max(Math.min(w * 0.036, h * 0.056), 46), 62);
    }

    function renderFrame(now) {
      syncCanvasSize();
      const rawDt = lastFrameNow ? Math.min(40, Math.max(4, now - lastFrameNow)) : 16.6667;
      lastFrameNow = now;
      const dtNorm = rawDt / 16.6667;
      const tSec = now * 0.001;
      const maxR = calcMaxRadius();
      const maxAllowedY = getCutoffY();
      let idleDisAlpha = 1;

      if (reducedMotion) {
        ricochet = null;
        isShieldDecaying = false;
        bounceBurst = 0;
        impactPulses.length = 0;
        leadX = targetX;
        leadY = targetY;
        curRadius = active ? maxR : 0;
        trailNodes.length = 0;
        glassShards.forEach(sh => { sh.ax = leadX; sh.ay = leadY; sh.curRot = 0; });
        outerChunks.forEach(ch => { ch.ax = leadX; ch.ay = leadY; ch.curRot = 0; });
      } else {
        // Advance autonomous Captain Shield Ricochet if active
        const shieldR = calcShieldRadius();
        if (ricochet) {
          const elapsed = now - ricochet.startTime;
          if (elapsed >= ricochet.totalDur) {
            ricochet = null;
            isShieldDecaying = true;
            shieldVelX = 0;
            shieldVelY = 0;
            hasTrailAnchor = false;
            targetRadius = 0;
            curRadius = 0;
            // Shield vanished: immediately extinguish glow; trail decays smoothly frame-by-frame
            if (!active || isMouseDisintegrating) {
              visual.classList.remove('is-active-glow');
              visual.classList.remove('is-hovering');
            }
          } else {
            const { pts, cumTimes } = ricochet;
            let segIdx = 0;
            while (segIdx < cumTimes.length - 2 && elapsed >= cumTimes[segIdx + 1]) {
              segIdx++;
            }
            if (segIdx > ricochet.lastBounceIdx && segIdx > 0 && segIdx < pts.length - 1) {
              ricochet.lastBounceIdx = segIdx;
              const bp = pts[segIdx];
              if (bp.wall) {
                impactPulses.push({
                  x: bp.x,
                  y: bp.y,
                  wall: bp.wall,
                  bornAt: now,
                  lifeMs: 440,
                  sparks: Array.from({ length: 9 }, (_, i) => ({
                    spread: ((i - 4) / 4) * 0.92 + (seeded(trailSeq + i, 71) - 0.5) * 0.16,
                    speed: 52 + seeded(trailSeq + i, 72) * 58,
                    len: 8 + seeded(trailSeq + i, 73) * 14,
                    hot: i % 3 === 0,
                  })),
                });
                bounceBurst = 0.28;
              }
            }
            const segStart = cumTimes[segIdx];
            const segDur = Math.max(1, cumTimes[segIdx + 1] - segStart);
            const segT = Math.max(0, Math.min(1, (elapsed - segStart) / segDur));
            const prevLeadX = leadX;
            const prevLeadY = leadY;
            targetX = pts[segIdx].x + (pts[segIdx + 1].x - pts[segIdx].x) * segT;
            targetY = pts[segIdx].y + (pts[segIdx + 1].y - pts[segIdx].y) * segT;
            shieldVelX = ((targetX - prevLeadX) / Math.max(8, rawDt)) * 16.6667;
            shieldVelY = ((targetY - prevLeadY) / Math.max(8, rawDt)) * 16.6667;
            shieldSpin += ricochet.spinSpeed * (1 + bounceBurst * 0.75) * (rawDt / 1000);
            targetRadius = shieldR * 1.14;
          }
        } else {
          shieldVelX *= 0.8;
          shieldVelY *= 0.8;
        }

        const driving = (active && !isMouseDisintegrating) || !!ricochet;
        const leadRate = ricochet ? 0.88 : 0.40;
        const leadAlpha = 1 - Math.pow(1 - leadRate, dtNorm);
        leadX += (targetX - leadX) * leadAlpha;
        leadY += (targetY - leadY) * leadAlpha;

        bounceBurst *= Math.pow(0.84, dtNorm);
        if (bounceBurst < 0.005) bounceBurst = 0;

        const radRate = targetRadius > curRadius ? (ricochet ? 0.34 : 0.24) : (isMouseDisintegrating ? 0.035 : 0.055);
        curRadius += (targetRadius - curRadius) * (1 - Math.pow(1 - radRate, dtNorm));

        if (isMouseDisintegrating && !ricochet) {
          const elapsedDis = Math.max(0, now - disintegrateStart);
          const progressDis = Math.min(1, elapsedDis / DISINTEGRATE_DURATION);
          // Smooth sine ease-out: shards and residual swipe trail dissolve to 0
          idleDisAlpha = Math.max(0, Math.cos(progressDis * Math.PI * 0.5));
          curRadius *= Math.pow(0.955, dtNorm);

          // Drift shards gently outward as they disintegrate into the void
          const drift = dtNorm * 0.90 * (0.4 + progressDis);
          glassShards.forEach(sh => {
            sh.ax += Math.cos(sh.angle) * drift;
            sh.ay += Math.sin(sh.angle) * drift;
            sh.curRot += Math.sin(tSec * sh.freqB + sh.phaseA) * 0.015 * dtNorm;
          });
          outerChunks.forEach(ch => {
            ch.ax += Math.cos(ch.angle) * drift * 1.15;
            ch.ay += Math.sin(ch.angle) * drift * 1.15;
            ch.curRot += Math.sin(tSec * ch.freqB + ch.phaseA) * 0.02 * dtNorm;
          });

          // Smoothly dissolve remaining mouse trail nodes alongside the cluster
          trailNodes.forEach(tn => {
            if (!tn.isRicochet) tn.bornAt -= rawDt * 1.15;
          });

          if (progressDis >= 1) {
            active = false;
            curRadius = 0;
            isMouseDisintegrating = false;
            hasInitAnchors = false;
            hasTrailAnchor = false;
            for (let i = trailNodes.length - 1; i >= 0; i--) {
              if (!trailNodes[i].isRicochet) trailNodes.splice(i, 1);
            }
          }
        } else {
          if (isShieldDecaying && !ricochet) {
            trailNodes.forEach(tn => {
              if (tn.isRicochet) tn.bornAt -= rawDt * 1.35;
            });
          }

          // Update each existing shard's independent world-space inertia anchor ("delay da passada")
          glassShards.forEach(sh => {
            const stepA = 1 - Math.pow(1 - sh.followRate, dtNorm);
            sh.ax += (leadX - sh.ax) * stepA;
            sh.ay += (leadY - sh.ay) * stepA;
            const lagX = leadX - sh.ax;
            const lagY = leadY - sh.ay;
            const targetRot = (lagX * Math.sin(sh.angle) - lagY * Math.cos(sh.angle)) * 0.0028 +
              Math.sin(tSec * sh.freqB + sh.phaseA) * sh.rotAmp;
            sh.curRot += (targetRot - sh.curRot) * stepA;
          });

          outerChunks.forEach(ch => {
            const stepA = 1 - Math.pow(1 - ch.followRate, dtNorm);
            ch.ax += (leadX - ch.ax) * stepA;
            ch.ay += (leadY - ch.ay) * stepA;
            const lagX = leadX - ch.ax;
            const lagY = leadY - ch.ay;
            const targetRot = (lagX * Math.sin(ch.angle) - lagY * Math.cos(ch.angle)) * 0.0036 +
              Math.sin(tSec * ch.freqB + ch.phaseA) * ch.rotAmp;
            ch.curRot += (targetRot - ch.curRot) * stepA;
          });
        }

        // Continuous trail nodes along filtered path (both mouse swipe wake & Shield Ricochet wake)
        const spawnDist = ricochet ? 9 : 11;
        const spawnRadius = ricochet ? shieldR * 1.08 : maxR;
        if (driving && curRadius >= 4) {
          if (!hasTrailAnchor) {
            lastTrailX = leadX;
            lastTrailY = leadY;
            hasTrailAnchor = true;
          } else {
            const dx = leadX - lastTrailX;
            const dy = leadY - lastTrailY;
            const dist = Math.hypot(dx, dy);
            if (dist >= spawnDist) {
              const steps = Math.min(6, Math.floor(dist / spawnDist));
              for (let s = 1; s <= steps; s++) {
                const frac = s / steps;
                spawnTrailNode(lastTrailX + dx * frac, lastTrailY + dy * frac, dx / steps, dy / steps, spawnRadius, !!ricochet, now);
              }
              lastTrailX = leadX;
              lastTrailY = leadY;
            }
          }
        }

        for (let i = trailNodes.length - 1; i >= 0; i--) {
          if (now - trailNodes[i].bornAt >= trailNodes[i].lifeMs) {
            trailNodes.splice(i, 1);
          }
        }
        if (trailNodes.length === 0) {
          isShieldDecaying = false;
        }
        for (let i = impactPulses.length - 1; i >= 0; i--) {
          if (now - impactPulses[i].bornAt >= impactPulses[i].lifeMs) {
            impactPulses.splice(i, 1);
          }
        }
      }

      ctx.clearRect(0, 0, viewW, viewH);

      if (!active && !ricochet && curRadius < 0.8 && trailNodes.length === 0 && impactPulses.length === 0) {
        curRadius = 0;
        hasInitAnchors = false;
        lastFrameNow = 0;
        visual.classList.remove('is-hovering');
        visual.style.removeProperty('--spot-x');
        visual.style.removeProperty('--spot-y');
        rafId = null;
        return;
      }

      const readyVariant = variantImg.complete && variantImg.naturalWidth > 0;
      if (!readyVariant) {
        rafId = requestAnimationFrame(renderFrame);
        return;
      }

      const effRadius = curRadius * (1 + bounceBurst);
      const openRatio = Math.min(1.25, effRadius / Math.max(1, maxR));
      const shardAlpha = Math.min(1, openRatio * 1.45) * idleDisAlpha;
      const box = getCoverBox();
      const hasRiftImg = riftImg && riftImg.complete && riftImg.naturalWidth > 0;

      // Bounding scissor encompasses lead anchor + ALL decoupled trailing shards + echoes + impact pulses
      let minX = leadX - maxR * 2.4;
      let minY = leadY - maxR * 2.4;
      let maxX = leadX + maxR * 2.4;
      let maxY = leadY + maxR * 2.4;
      const shardPad = maxR * 1.65;
      glassShards.forEach(sh => {
        if (sh.ax - shardPad < minX) minX = sh.ax - shardPad;
        if (sh.ay - shardPad < minY) minY = sh.ay - shardPad;
        if (sh.ax + shardPad > maxX) maxX = sh.ax + shardPad;
        if (sh.ay + shardPad > maxY) maxY = sh.ay + shardPad;
      });
      outerChunks.forEach(ch => {
        if (ch.ax - shardPad < minX) minX = ch.ax - shardPad;
        if (ch.ay - shardPad < minY) minY = ch.ay - shardPad;
        if (ch.ax + shardPad > maxX) maxX = ch.ax + shardPad;
        if (ch.ay + shardPad > maxY) maxY = ch.ay + shardPad;
      });
      const trailPad = maxR * 1.35;
      trailNodes.forEach(tn => {
        if (tn.x - trailPad < minX) minX = tn.x - trailPad;
        if (tn.y - trailPad < minY) minY = tn.y - trailPad;
        if (tn.x + trailPad > maxX) maxX = tn.x + trailPad;
        if (tn.y + trailPad > maxY) maxY = tn.y + trailPad;
      });
      impactPulses.forEach(ip => {
        if (ip.x - 68 < minX) minX = ip.x - 68;
        if (ip.y - 68 < minY) minY = ip.y - 68;
        if (ip.x + 68 > maxX) maxX = ip.x + 68;
        if (ip.y + 68 > maxY) maxY = ip.y + 68;
      });
      const clipX = Math.max(0, minX);
      const clipY = Math.max(0, minY);
      const clipRight = Math.min(viewW, maxX);
      const clipBottom = Math.min(viewH, maxY, maxAllowedY);
      const clipW = Math.max(1, clipRight - clipX);
      const clipH = Math.max(0, clipBottom - clipY);

      if (clipH <= 0) {
        rafId = null;
        return;
      }

      // Draws Spider-Verse multiverse behind transparent edges + aligned Captain Fernando inside shard
      function fillShardContent(offX, offY, alpha, anchorX, anchorY) {
        const ax = anchorX !== undefined ? anchorX : leadX;
        const ay = anchorY !== undefined ? anchorY : leadY;
        const safeAlpha = Math.max(0, Math.min(1, alpha));
        if (safeAlpha <= 0.001) return;
        ctx.save();
        ctx.globalAlpha = safeAlpha;
        ctx.fillStyle = '#0c0524';
        ctx.fillRect(clipX, clipY, clipW, clipH);
        if (hasRiftImg) {
          ctx.globalAlpha = 0.96 * safeAlpha;
          const rw = Math.max(effRadius * 3.8, 280);
          const rh = rw * 0.56;
          ctx.drawImage(
            riftImg,
            ax - rw * 0.5 + offX * 0.35,
            ay - rh * 0.5 + offY * 0.35,
            rw,
            rh
          );
        }
        ctx.globalAlpha = safeAlpha;
        ctx.drawImage(variantImg, box.drawX + offX, box.drawY + offY, box.drawW, box.drawH);
        ctx.restore();
      }

      const isGlowing = (!isMouseDisintegrating && active && curRadius >= 1) || !!ricochet;
      visual.classList.toggle('is-active-glow', isGlowing);
      visual.classList.toggle('is-hovering', isGlowing);
      visual.style.setProperty('--spot-x', `${((leadX / viewW) * 100).toFixed(2)}%`);
      visual.style.setProperty('--spot-y', `${((leadY / viewH) * 100).toFixed(2)}%`);

      ctx.save();
      ctx.beginPath();
      ctx.rect(clipX, clipY, clipW, clipH);
      ctx.clip();

      // 0. Smooth decaying trail ribbon (cursor swipe wake & Shield Ricochet wake)
      trailNodes.forEach(tn => {
        const rawLife = Math.max(0, Math.min(1, 1 - (now - tn.bornAt) / tn.lifeMs));
        const holdCurve = Math.min(1, rawLife * 1.55);
        // Smooth sine ease for ultra-gradual fade-out without abrupt steps, synced with mouse disintegration
        const disMul = (!tn.isRicochet && isMouseDisintegrating && !ricochet) ? idleDisAlpha : 1;
        const easeLife = Math.sin(holdCurve * Math.PI * 0.5) * disMul;
        const fadeOut = 1 - rawLife;
        if (easeLife < 0.008) return;

        tn.pieces.forEach(p => {
          const wob = Math.sin(tSec * p.floatFreq + p.rot0) * p.floatAmp * (0.45 + fadeOut);
          const px = tn.x + p.ox + tn.vx * fadeOut + Math.cos(p.ang) * wob;
          const py = tn.y + p.oy + tn.vy * fadeOut + Math.sin(p.ang) * wob;
          // Shard smoothly scales down to 0 as easeLife approaches 0
          const sz = p.size * (0.20 + 0.80 * easeLife) * easeLife;
          const rot = p.rot0 + p.spin * fadeOut;

          ctx.save();
          ctx.translate(px, py);
          ctx.rotate(rot);
          ctx.beginPath();
          p.pts.forEach((pt, idx) => (idx === 0 ? ctx.moveTo(pt.x * sz, pt.y * sz) : ctx.lineTo(pt.x * sz, pt.y * sz)));
          ctx.closePath();

          ctx.save();
          ctx.clip();
          ctx.rotate(-rot);
          ctx.translate(-px, -py);
          fillShardContent(tn.vx * 0.10, tn.vy * 0.10, easeLife, tn.x, tn.y);
          ctx.restore();

          ctx.globalAlpha = 0.65 * easeLife;
          ctx.strokeStyle = p.rim;
          ctx.lineWidth = Math.max(0.2, 0.85 * easeLife);
          ctx.stroke();
          ctx.restore();
        });
      });

      if (curRadius >= 0.8) {
        const keyShard = glassShards[0];
        // 1. Subtle soft glowing seam aura centered on leading keystone
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        const seamR = effRadius * 0.68;
        const crackGlow = ctx.createRadialGradient(keyShard.ax, keyShard.ay, seamR * 0.05, keyShard.ax, keyShard.ay, seamR);
        crackGlow.addColorStop(0, `rgba(196, 181, 253, ${(0.34 * shardAlpha).toFixed(2)})`);
        crackGlow.addColorStop(0.55, `rgba(124, 58, 237, ${(0.22 * shardAlpha).toFixed(2)})`);
        crackGlow.addColorStop(1, 'rgba(59, 130, 246, 0)');
        ctx.fillStyle = crackGlow;
        ctx.beginPath();
        ctx.arc(keyShard.ax, keyShard.ay, seamR, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // 2. Render ALL 13 decoupled shards at their OWN lagging world positions (sh.ax, sh.ay)
        glassShards.forEach(sh => {
          const floatWave = reducedMotion ? 0 : Math.sin(tSec * sh.freqA + sh.phaseA);
          const latWave = reducedMotion ? 0 : Math.cos(tSec * sh.freqB + sh.phaseB);
          const floatR = (sh.baseGap + floatWave * sh.floatAmp) * openRatio;
          const floatT = latWave * sh.floatLat * openRatio;
          const offX = Math.cos(sh.angle) * floatR - Math.sin(sh.angle) * floatT;
          const offY = Math.sin(sh.angle) * floatR + Math.cos(sh.angle) * floatT;
          const scalePulse = 1 + (reducedMotion ? 0 : floatWave * 0.035);

          const baseX = sh.ax + offX;
          const baseY = sh.ay + offY;
          const pivotX = baseX + sh.cx * effRadius;
          const pivotY = baseY + sh.cy * effRadius;

          ctx.save();
          ctx.translate(pivotX, pivotY);
          ctx.rotate(sh.curRot * openRatio);
          ctx.scale(scalePulse, scalePulse);
          ctx.translate(-pivotX, -pivotY);

          ctx.beginPath();
          sh.verts.forEach((v, idx) => {
            const vx = baseX + v.x * effRadius;
            const vy = baseY + v.y * effRadius;
            if (idx === 0) ctx.moveTo(vx, vy);
            else ctx.lineTo(vx, vy);
          });
          ctx.closePath();

          ctx.save();
          ctx.strokeStyle = `rgba(6, 4, 14, ${(0.72 * shardAlpha).toFixed(2)})`;
          ctx.lineWidth = 1.05;
          ctx.stroke();
          ctx.restore();

          ctx.save();
          ctx.clip();
          const lagRefX = (sh.ax - leadX) * sh.lagRefract + offX * 0.35;
          const lagRefY = (sh.ay - leadY) * sh.lagRefract + offY * 0.35;
          fillShardContent(lagRefX, lagRefY, sh.opacity * shardAlpha, sh.ax, sh.ay);

          const glintAlpha = 0.03 + 0.13 * Math.max(0, latWave);
          const glassGrad = ctx.createLinearGradient(
            pivotX - effRadius * 0.35,
            pivotY - effRadius * 0.35,
            pivotX + effRadius * 0.35,
            pivotY + effRadius * 0.35
          );
          glassGrad.addColorStop(0, `rgba(255, 255, 255, ${glintAlpha.toFixed(2)})`);
          glassGrad.addColorStop(0.55, 'rgba(255, 255, 255, 0)');
          glassGrad.addColorStop(1, 'rgba(147, 197, 253, 0.05)');
          ctx.fillStyle = glassGrad;
          ctx.fillRect(clipX, clipY, clipW, clipH);
          ctx.restore();

          const rimAlpha = (0.50 + 0.42 * Math.abs(floatWave)) * shardAlpha;
          ctx.strokeStyle = sh.hue === 'pink'
            ? `rgba(244, 114, 182, ${(rimAlpha * 0.85).toFixed(2)})`
            : sh.hue === 'blue'
              ? `rgba(147, 197, 253, ${rimAlpha.toFixed(2)})`
              : `rgba(255, 255, 255, ${(rimAlpha * 0.85).toFixed(2)})`;
          ctx.lineWidth = 0.85;
          ctx.stroke();

          ctx.restore();
        });

        // 3. Smooth cracks & 8 lagging outer chunks trailing behind cursor inertia
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        hairlineCracks.forEach(cr => {
          let px = keyShard.ax + Math.cos(cr.angle) * effRadius * cr.rStart;
          let py = keyShard.ay + Math.sin(cr.angle) * effRadius * cr.rStart;
          const total = effRadius * (cr.rEnd - cr.rStart);
          const seg = total / cr.zigs.length;
          let ang = cr.angle;
          ctx.beginPath();
          ctx.moveTo(px, py);
          cr.zigs.forEach(z => {
            ang += z;
            px += Math.cos(ang) * seg;
            py += Math.sin(ang) * seg;
            ctx.lineTo(px, py);
          });
          ctx.strokeStyle = cr.color;
          ctx.globalAlpha = 0.58 * openRatio * idleDisAlpha;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        });
        ctx.restore();

        ctx.save();
        outerChunks.forEach(ch => {
          const wave = reducedMotion ? 0 : Math.sin(tSec * ch.freqA + ch.phaseA);
          const floatDist = effRadius * ch.distR + wave * ch.floatAmp * openRatio;
          const ang = ch.angle + (reducedMotion ? 0 : Math.cos(tSec * ch.freqB + ch.phaseB) * 0.08);
          const sx = ch.ax + Math.cos(ang) * floatDist;
          const sy = ch.ay + Math.sin(ang) * floatDist;
          const srot = ch.rotOffset + ch.curRot * openRatio;
          const sz = ch.size * openRatio;

          ctx.save();
          ctx.translate(sx, sy);
          ctx.rotate(srot);
          ctx.beginPath();
          ch.pts.forEach((p, idx) => (idx === 0 ? ctx.moveTo(p.x * sz, p.y * sz) : ctx.lineTo(p.x * sz, p.y * sz)));
          ctx.closePath();

          ctx.save();
          ctx.clip();
          ctx.rotate(-srot);
          ctx.translate(-sx, -sy);
          fillShardContent(Math.cos(ang) * 3, Math.sin(ang) * 3, 0.96 * openRatio * idleDisAlpha, ch.ax, ch.ay);
          ctx.restore();

          ctx.globalAlpha = 0.70 * openRatio * idleDisAlpha;
          ctx.strokeStyle = ch.rimColor;
          ctx.lineWidth = Math.max(0.2, 0.85 * Math.min(1, openRatio * 1.5));
          ctx.stroke();
          ctx.restore();
        });
        ctx.restore();
      }

      ctx.restore(); // end unified bounding scissor

      // 4. Crisp edge impact micro energy pulse & spark spray at bounce contact points
      if (!reducedMotion && impactPulses.length > 0) {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        impactPulses.forEach(ip => {
          const age = Math.min(1, (now - ip.bornAt) / ip.lifeMs);
          const ease = 1 - Math.pow(1 - age, 3);
          const alpha = (1 - age) * (1 - age);
          const normAngle = ip.wall === 'top'
            ? Math.PI * 0.5
            : ip.wall === 'bottom'
              ? -Math.PI * 0.5
              : ip.wall === 'left'
                ? 0
                : Math.PI;

          // Bright kinetic point-of-contact micro flash
          const flash = ctx.createRadialGradient(ip.x, ip.y, 1, ip.x, ip.y, 34 * (1 - age * 0.35));
          flash.addColorStop(0, `rgba(255, 255, 255, ${(0.95 * alpha).toFixed(2)})`);
          flash.addColorStop(0.35, `rgba(147, 197, 253, ${(0.68 * alpha).toFixed(2)})`);
          flash.addColorStop(1, 'rgba(139, 92, 246, 0)');
          ctx.fillStyle = flash;
          ctx.beginPath();
          ctx.arc(ip.x, ip.y, 34, 0, Math.PI * 2);
          ctx.fill();

          // Compressed shockwave ellipse
          ctx.save();
          ctx.translate(ip.x, ip.y);
          ctx.rotate(normAngle);
          ctx.scale(0.38, 1);
          ctx.beginPath();
          ctx.arc(0, 0, 8 + 46 * ease, -Math.PI * 0.65, Math.PI * 0.65);
          ctx.strokeStyle = `rgba(191, 219, 254, ${(0.78 * alpha).toFixed(2)})`;
          ctx.lineWidth = 2.4 * (1 - age) + 0.6;
          ctx.stroke();
          ctx.restore();

          // High-speed directional metal/energy sparks rebounding off wall impact
          (ip.sparks || []).forEach(sp => {
            const rayAng = normAngle + sp.spread;
            const d0 = sp.speed * ease * 0.48;
            const d1 = d0 + sp.len * (1 - age * 0.55);
            ctx.beginPath();
            ctx.moveTo(ip.x + Math.cos(rayAng) * d0, ip.y + Math.sin(rayAng) * d0);
            ctx.lineTo(ip.x + Math.cos(rayAng) * d1, ip.y + Math.sin(rayAng) * d1);
            ctx.strokeStyle = sp.hot
              ? `rgba(255, 255, 255, ${(0.95 * alpha).toFixed(2)})`
              : `rgba(147, 197, 253, ${(0.76 * alpha).toFixed(2)})`;
            ctx.lineWidth = sp.hot ? 1.8 : 1.1;
            ctx.stroke();
          });
        });
        ctx.restore();
      }

      // 5. Spinning metallic Captain America Shield leading the ricochet reveal
      if (!reducedMotion && ricochet) {
        const elapsed = now - ricochet.startTime;
        const enterFade = Math.min(1, elapsed / 75);
        const exitFade = Math.min(1, Math.max(0, (ricochet.totalDur - elapsed) / 90));
        const shieldAlpha = enterFade * exitFade;
        drawCaptainShield(leadX, leadY, calcShieldRadius(), shieldSpin, shieldVelX, shieldVelY, shieldAlpha);
      }

      const anyLagging = glassShards.some(sh => Math.hypot(leadX - sh.ax, leadY - sh.ay) > 0.35) ||
        outerChunks.some(ch => Math.hypot(leadX - ch.ax, leadY - ch.ay) > 0.35);

      if (!reducedMotion && (active || !!ricochet || curRadius > 0.6 || trailNodes.length > 0 || impactPulses.length > 0 || anyLagging)) {
        rafId = requestAnimationFrame(renderFrame);
      } else {
        rafId = null;
        lastFrameNow = 0;
      }
    }

    function scheduleRender() {
      if (!rafId) {
        lastFrameNow = 0;
        rafId = requestAnimationFrame(renderFrame);
      }
    }

    function toVisualCoords(clientX, clientY) {
      const rect = visual.getBoundingClientRect();
      return {
        x: clientX - rect.left,
        y: clientY - rect.top,
        w: rect.width,
        h: rect.height,
      };
    }

    function triggerDisintegration(immediate = false) {
      if (!active && curRadius < 0.5) return;
      isMouseDisintegrating = true;
      disintegrateStart = performance.now() - (immediate ? DISINTEGRATE_DURATION * 0.65 : 0);
      targetRadius = 0;
      if (!ricochet) {
        visual.classList.remove('is-active-glow');
        visual.classList.remove('is-hovering');
      }
      scheduleRender();
    }

    function openAt(lx, ly) {
      ricochet = null;
      isShieldDecaying = false;
      bounceBurst = 0;
      targetX = lx;
      targetY = ly;

      const wasDisintegrating = isMouseDisintegrating;
      isMouseDisintegrating = false;
      disintegrateStart = 0;

      if (!hasInitAnchors || curRadius < 1 || (wasDisintegrating && Math.hypot(lx - leadX, ly - leadY) > 120)) {
        leadX = lx;
        leadY = ly;
        lastTrailX = lx;
        lastTrailY = ly;
        glassShards.forEach(sh => { sh.ax = lx; sh.ay = ly; sh.curRot = 0; });
        outerChunks.forEach(ch => { ch.ax = lx; ch.ay = ly; ch.curRot = 0; });
        hasInitAnchors = true;
        hasTrailAnchor = true;
      }

      active = true;
      targetRadius = calcMaxRadius();
      if (curRadius < targetRadius * 0.72) {
        curRadius = targetRadius * 0.72;
      }
      visual.classList.add('is-active-glow');
      visual.classList.add('is-hovering');
      scheduleRender();

      // Reset inactivity timer: if mouse stops moving, disintegrate shards and extinguish glow
      if (mouseIdleTimer) clearTimeout(mouseIdleTimer);
      mouseIdleTimer = setTimeout(() => {
        triggerDisintegration(false);
      }, MOUSE_IDLE_DELAY);
    }

    function closeRift() {
      if (mouseIdleTimer) {
        clearTimeout(mouseIdleTimer);
        mouseIdleTimer = null;
      }
      triggerDisintegration(true);
    }

    function triggerRicochet() {
      if (reducedMotion || document.hidden) return;
      const heroRect = hero.getBoundingClientRect();
      const heroVisible = heroRect.bottom > 120 && heroRect.top < window.innerHeight * 0.85;
      if (!heroVisible) return;
      const w = visual.clientWidth || 1;
      const h = visual.clientHeight || 1;
      const path = buildRicochetPath(w, h, getCutoffY());
      const startPt = path.pts[0];

      ricochet = path;
      isShieldDecaying = false;
      hasTrailAnchor = false;
      visual.classList.add('is-active-glow');
      const nextPt = path.pts[1] || startPt;
      const dLen = Math.max(1, Math.hypot(nextPt.x - startPt.x, nextPt.y - startPt.y));
      shieldVelX = ((nextPt.x - startPt.x) / dLen) * 16;
      shieldVelY = ((nextPt.y - startPt.y) / dLen) * 16;
      targetX = startPt.x;
      targetY = startPt.y;
      leadX = startPt.x;
      leadY = startPt.y;
      glassShards.forEach(sh => { sh.ax = startPt.x; sh.ay = startPt.y; sh.curRot = 0; });
      outerChunks.forEach(ch => { ch.ax = startPt.x; ch.ay = startPt.y; ch.curRot = 0; });
      hasInitAnchors = true;
      targetRadius = calcShieldRadius() * 1.14;
      curRadius = Math.max(curRadius, targetRadius * 0.55);
      scheduleRender();
      return path;
    }

    function scheduleNextRicochet(delayMs) {
      if (ricochetTimerId) clearTimeout(ricochetTimerId);
      if (reducedMotion) return;
      const wait = delayMs !== undefined ? delayMs : (2500 + Math.random() * 1000);
      ricochetTimerId = setTimeout(() => {
        const now = performance.now();
        const userMoving = now - lastUserMoveTime < 2200;
        const heroRect = hero.getBoundingClientRect();
        const heroVisible = heroRect.bottom > 120 && heroRect.top < window.innerHeight * 0.85;

        if (!document.hidden && heroVisible && !active && !ricochet && !userMoving && curRadius < 8) {
          const shot = triggerRicochet();
          const flightDur = shot ? shot.totalDur : 1300;
          scheduleNextRicochet(flightDur + 2500 + Math.random() * 900);
        } else {
          scheduleNextRicochet(800 + Math.random() * 450);
        }
      }, wait);
    }

    hero.addEventListener('mousemove', e => {
      lastUserMoveTime = performance.now();
      if (!hoverQuery.matches) return;
      if (e.target.closest('.hero__texto, a, button')) {
        if (active) closeRift();
        return;
      }
      const pos = toVisualCoords(e.clientX, e.clientY);
      if (pos.x < 0 || pos.x > pos.w || pos.y < 0 || pos.y > pos.h) {
        if (active) closeRift();
        return;
      }
      openAt(pos.x, pos.y);
    });

    hero.addEventListener('mouseleave', () => {
      if (hoverQuery.matches) closeRift();
    });

    // Touch / non-hover tap toggle strictly inside Fernando's silhouette
    hero.addEventListener('click', e => {
      lastUserMoveTime = performance.now();
      if (hoverQuery.matches) return;
      if (e.target.closest('.hero__texto, a, button')) return;
      const pos = toVisualCoords(e.clientX, e.clientY);
      if (!isPointOnSubject(pos.x, pos.y)) {
        if (active) closeRift();
        return;
      }
      if (active) {
        closeRift();
      } else {
        openAt(pos.x, pos.y);
      }
    });

    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && !reducedMotion) {
        scheduleNextRicochet(2400);
      }
    });

    window.addEventListener('resize', () => {
      if (active) {
        targetRadius = calcMaxRadius();
        scheduleRender();
      }
    }, { passive: true });

    // Kick off first idle/mobile Shield Ricochet ~1.15s after initial paint
    scheduleNextRicochet(1150);
  }

  function animateMetricNumbers() {
    if (metricsAnimated) return;
    metricsAnimated = true;

    const metricNodes = qsa('#sobreMetricas .metrica');
    if (!metricNodes.length) return;

    if (reducedMotion) {
      metricNodes.forEach(m => {
        const target = parseInt(m.dataset.target, 10) || 0;
        const numEl = qs('.metrica__numero', m);
        const sufEl = qs('.metrica__sufixo', m);
        if (numEl) numEl.innerHTML = target + (sufEl ? sufEl.outerHTML : '');
      });
      return;
    }

    const duration = 560;
    const startTime = performance.now();

    function step() {
      const elapsed = Math.max(0, performance.now() - startTime);
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);

      metricNodes.forEach(m => {
        const target = parseInt(m.dataset.target, 10) || 0;
        const numEl = qs('.metrica__numero', m);
        const sufEl = qs('.metrica__sufixo', m);
        if (numEl) {
          numEl.innerHTML = Math.round(target * eased) + (sufEl ? sufEl.outerHTML : '');
        }
      });

      if (progress < 1) {
        requestAnimationFrame(step);
      }
    }

    requestAnimationFrame(step);
  }

  function scrambleTextDecode(node, finalStr, durationMs) {
    if (!node || !finalStr) return;
    if (reducedMotion) {
      node.textContent = finalStr;
      return;
    }
    const glyphs = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%';
    const start = performance.now();

    function step() {
      const elapsed = Math.max(0, performance.now() - start);
      const progress = Math.min(1, elapsed / durationMs);
      const lockedLen = Math.floor(progress * finalStr.length);
      let out = '';
      for (let i = 0; i < finalStr.length; i++) {
        const ch = finalStr[i];
        if (i < lockedLen || ch === ' ' || ch === '-' || ch === '—') {
          out += ch;
        } else {
          out += glyphs[Math.floor(Math.random() * glyphs.length)];
        }
      }
      node.textContent = out;
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        node.textContent = finalStr;
      }
    }
    requestAnimationFrame(step);
  }

  function playDossierIntro() {
    if (dossierIntroPlayed) return;
    dossierIntroPlayed = true;

    const photoWrap = qs('#dossierPhoto');
    const redacts = qsa('.dossier-redact');
    const metricEls = qsa('#sobreMetricas .metrica');

    if (reducedMotion) {
      redacts.forEach(r => r.classList.add('is-unlocked'));
      metricEls.forEach(m => m.classList.add('is-unlocked'));
      animateMetricNumbers();
      return;
    }

    // 1. Rapid 5-frame Marvel Flipbook once on section entry (~460ms)
    if (photoWrap) {
      photoWrap.classList.add('is-flipbook');
      setTimeout(() => photoWrap.classList.remove('is-flipbook'), 520);
    }

    // 2. Declassified redaction bar slide + brief character decode on manifesto highlights & metrics
    redacts.forEach((node, idx) => {
      const finalTxt = node.dataset.final || node.textContent;
      setTimeout(() => {
        node.classList.add('is-unlocked');
        if (finalTxt) scrambleTextDecode(node, finalTxt, 320);
      }, 80 + idx * 95);
    });

    metricEls.forEach((m, idx) => {
      setTimeout(() => m.classList.add('is-unlocked'), 90 + idx * 75);
    });
    setTimeout(animateMetricNumbers, 100);
  }

  function triggerVibraniumWave(targetEl, clientX, clientY) {
    if (!targetEl || reducedMotion) return;
    const rect = targetEl.getBoundingClientRect();
    const x = typeof clientX === 'number' && clientX > 0 ? clientX - rect.left : rect.width * 0.5;
    const y = typeof clientY === 'number' && clientY > 0 ? clientY - rect.top : rect.height * 0.5;

    const existing = qsa('.vibranium-wave', targetEl);
    if (existing.length >= 2) existing[0].remove();

    const wave = el('span', { className: 'vibranium-wave' });
    wave.style.left = `${x}px`;
    wave.style.top = `${y}px`;
    targetEl.appendChild(wave);
    setTimeout(() => wave.remove(), 660);
  }

  function setupDossierInteractions() {
    const section = qs('#sobre');
    const bpWrap = qs('#dossierBlueprintWrap');
    if (!section) return;

    // Vibranium kinetic pulse on hover (pointer) and click/keyboard
    section.addEventListener('mouseover', e => {
      const target = e.target.closest('.vibranium-target');
      if (!target || target.contains(e.relatedTarget)) return;
      triggerVibraniumWave(target, e.clientX, e.clientY);
    });

    section.addEventListener('click', e => {
      const target = e.target.closest('.vibranium-target');
      if (!target) return;
      triggerVibraniumWave(target, e.clientX, e.clientY);
    });

    // Blueprint Shield subtle mouse parallax
    if (bpWrap && !reducedMotion && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      let bpRaf = null;
      let targetBpX = 0;
      let targetBpY = 0;

      section.addEventListener('mousemove', e => {
        const rect = section.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        targetBpX = nx * 28;
        targetBpY = ny * 22;
        if (!bpRaf) {
          bpRaf = requestAnimationFrame(() => {
            bpWrap.style.setProperty('--bp-x', `${targetBpX.toFixed(1)}px`);
            bpWrap.style.setProperty('--bp-y', `${targetBpY.toFixed(1)}px`);
            bpRaf = null;
          });
        }
      }, { passive: true });

      section.addEventListener('mouseleave', () => {
        bpWrap.style.setProperty('--bp-x', '0px');
        bpWrap.style.setProperty('--bp-y', '0px');
      });
    }
  }

  function observeElements() {
    const reveals = qsa('.reveal:not(.is-visible)');
    if (!('IntersectionObserver' in window) || reducedMotion) {
      reveals.forEach(r => r.classList.add('is-visible'));
      playDossierIntro();
      return;
    }

    if (!revealObserver) {
      revealObserver = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        });
      }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });
    }

    reveals.forEach(elNode => {
      const rect = elNode.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        elNode.classList.add('is-visible');
      } else {
        revealObserver.observe(elNode);
      }
    });

    const dossierFrame = qs('#sobreFrame') || qs('#sobre');
    if (dossierFrame && !dossierIntroPlayed) {
      const rect = dossierFrame.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92 && rect.bottom > 40) {
        playDossierIntro();
      } else {
        if (!dossierObserver) {
          dossierObserver = new IntersectionObserver((entries, obs) => {
            if (entries.some(e => e.isIntersecting)) {
              playDossierIntro();
              obs.disconnect();
            }
          }, { threshold: 0.14 });
        }
        dossierObserver.observe(dossierFrame);
      }
    }

    const metricContainer = qs('#sobreMetricas');
    if (metricContainer && !metricsAnimated) {
      if (!metricsObserver) {
        metricsObserver = new IntersectionObserver((entries, obs) => {
          if (entries.some(e => e.isIntersecting)) {
            playDossierIntro();
            obs.disconnect();
          }
        }, { threshold: 0.2 });
      }
      metricsObserver.observe(metricContainer);
    }
  }

  /* ============================================================
     6. BOOTSTRAP
  ============================================================ */
  function init() {
    renderAllContent();
    setupLanguageSwitch();
    setupEntranceGate();
    setupWorkHubInteractions();
    setupDesignTabs();
    setupCopyButtons();
    setupModal();
    setupHeaderAndScroll();
    setupHudClock();
    setupMultiverseRift();
    setupDossierInteractions();

    // Check direct link URL parameter (?mode=design, ?mode=video, ?cat=...)
    const urlParams = new URLSearchParams(window.location.search);
    const modeParam = urlParams.get('mode');
    const catParam = urlParams.get('cat');
    const hasBypassParam = !!(modeParam || catParam);

    if (hasBypassParam) {
      const shutter = qs('#tacticalShutter');
      if (shutter) {
        shutter.classList.add('is-opened');
        shutter.style.pointerEvents = 'none';
      }
    }

    if (modeParam === 'design') {
      enterPortfolio('design', false, true);
      if (catParam) filterDesignCards(catParam);
      setTimeout(() => {
        const sec = qs('#designTrabalhos');
        if (sec) sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 180);
    } else if (catParam) {
      enterPortfolio('video', false, true);
      openCategory(catParam, false, false);
      setTimeout(() => {
        const sec = qs('#trabalhos');
        if (sec) sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 180);
    } else if (modeParam === 'video') {
      enterPortfolio('video', false, true);
      openCategory('all', false, false);
    } else {
      lockGate(false);
      playTacticalShutterEntrance();
      openCategory('all', false, false);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
