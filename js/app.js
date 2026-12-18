/* Logique commune : en-tête, langue, pages d'accueil / catégorie / projet, visionneuse 3D */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const T = o => (typeof o === 'string' || !o) ? (o || '') : `<span class="fr">${o.fr || ''}</span><span class="en">${o.en || o.fr || ''}</span>`;
  const plain = o => (typeof o === 'string' || !o) ? (o || '') : (o.fr || '');
  const cat = id => CATEGORIES.find(c => c.id === id);
  const subOf = (c, id) => c && c.subs.find(s => s.id === id);
  const inCat = id => PROJECTS.filter(p => p.cat === id);
  const hasMedia = m => m && ((m.models || []).length + (m.videos || []).length + (m.images || []).length) > 0;
  const qs = new URLSearchParams(location.search);
  const page = document.body.dataset.page;

  /* ---------- Langue ---------- */
  function setLang(l) {
    document.documentElement.lang = l;
    $$('.lang button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === l)));
    try { localStorage.setItem('lang', l); } catch (e) {}
  }
  function initLang() {
    $$('.lang button').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));
    try { const s = localStorage.getItem('lang'); if (s === 'fr' || s === 'en') setLang(s); } catch (e) {}
  }

  /* ---------- En-tête / pied / visionneuse photo ---------- */
  function chrome(activeCat) {
    const home = page === 'home' ? '' : 'index.html';
    const nav = CATEGORIES.map(c =>
      `<a href="category.html?c=${c.id}" ${activeCat === c.id ? 'aria-current="page"' : ''}>${c.label}</a>`).join('');
    $('#top').innerHTML = `<div class="wrap">
      <a class="brand" href="index.html">${SITE.name}</a>
      <nav aria-label="Navigation">
        <a href="${home}#about"><span class="fr">À propos</span><span class="en">About</span></a>${nav}
        ${(SITE.contact.email || SITE.contact.linkedin) ? `<a href="${home}#contact">Contact</a>` : ''}</nav>
      <div class="lang" role="group" aria-label="Langue / Language">
        <button type="button" data-lang="fr" aria-pressed="true">FR</button>
        <button type="button" data-lang="en" aria-pressed="false">EN</button></div></div>`;
    $('#foot').innerHTML = `<div class="wrap"><span><strong>${SITE.name}</strong> · Tunis, <span class="fr">Tunisie</span><span class="en">Tunisia</span></span>
      <span>${SITE.headline.join(' | ')}</span></div>`;
    document.body.insertAdjacentHTML('beforeend', `<dialog id="lb" aria-label="Photos">
      <button class="lb-btn lb-close" type="button" aria-label="Fermer">✕</button>
      <button class="lb-btn lb-prev" type="button" aria-label="Précédente">‹</button>
      <img id="lb-img" alt=""><button class="lb-btn lb-next" type="button" aria-label="Suivante">›</button><p id="lb-cap"></p></dialog>`);
    initLang();
  }

  let lbList = [], lbIdx = 0;
  function lbShow() {
    $('#lb-img').src = lbList[lbIdx].file;
    $('#lb-cap').textContent = (lbIdx + 1) + ' / ' + lbList.length;
  }
  function openLb(list, i) {
    lbList = list; lbIdx = i; lbShow(); $('#lb').showModal();
  }
  function initLb() {
    const lb = $('#lb');
    const go = d => { lbIdx = (lbIdx + d + lbList.length) % lbList.length; lbShow(); };
    $('.lb-close').addEventListener('click', () => lb.close());
    $('.lb-prev').addEventListener('click', () => go(-1));
    $('.lb-next').addEventListener('click', () => go(1));
    lb.addEventListener('click', e => { if (e.target === lb) lb.close(); });
    lb.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') go(-1); if (e.key === 'ArrowRight') go(1); });
  }

  /* ---------- Média : 3D / vidéo / photos ---------- */
  const emptyMedia = () => `<div class="nomedia"><b><span class="fr">Médias à venir</span><span class="en">Media coming soon</span></b></div>`;

  /* Assemblage + bouton Composants (pièces en .glb) : tout sur UNE ligne
     (vues de l'assemblage + bouton Composants), avec retour à l'assemblage */
  function mount3DAssembly(panel, models, comps, extra) {
    if (!comps || !comps.length) { mount3D(panel, models, extra); return; }
    const showAssembly = () => {
      mount3D(panel, models, `<button type="button" class="btn-comp"><span class="fr">Composants</span><span class="en">Components</span> <b>(${comps.length})</b></button>`);
      $('.btn-comp', panel).addEventListener('click', showComponents);
    };
    const showComponents = () => {
      mount3D(panel, comps, `<button type="button" class="btn-comp back">← <span class="fr">Retour à l’assemblage</span><span class="en">Back to assembly</span></button>`);
      $('.btn-comp', panel).addEventListener('click', showAssembly);
    };
    showAssembly();
  }

  function mount3D(panel, models, extra) {
    const chipBtns = models.length > 1
      ? models.map((m, i) => `<button class="chip" type="button" data-i="${i}" aria-pressed="${i === 0}">${T(m.label || m.file)}</button>`).join('') : '';
    const chips = (chipBtns || extra) ? `<div class="chips">${chipBtns}${extra || ''}</div>` : '';
    panel.innerHTML = `${chips}
      <div class="stage viewer">
        <div class="dock" role="toolbar" aria-label="Contrôles 3D">
          <button type="button" data-view="iso">Iso</button>
          <button type="button" data-view="front"><span class="fr">Face</span><span class="en">Front</span></button>
          <button type="button" data-view="right"><span class="fr">Droite</span><span class="en">Right</span></button>
          <button type="button" data-view="top"><span class="fr">Dessus</span><span class="en">Top</span></button>
          <span class="sep" aria-hidden="true"></span>
          <button type="button" class="b-pan" aria-pressed="false"><span class="fr">Déplacer</span><span class="en">Pan</span></button>
          <button type="button" class="b-rot" aria-pressed="true"><span class="fr">Rotation auto</span><span class="en">Auto-rotate</span></button>
          <button type="button" class="b-reset"><span class="fr">Recentrer</span><span class="en">Reset</span></button>
          <button type="button" class="b-fs"><span class="fr">Plein écran</span><span class="en">Fullscreen</span></button>
        </div>
        <model-viewer src="${models[0].file}" alt="${plain(models[0].label)}" camera-controls auto-rotate auto-rotate-delay="4000"
          rotation-per-second="18deg" touch-action="pan-y" min-camera-orbit="-Infinity 0deg 5%" max-camera-orbit="Infinity 180deg 400%"
          interpolation-decay="70" shadow-intensity="0.7" shadow-softness="1" environment-image="neutral" tone-mapping="commerce"
          exposure="1.05" interaction-prompt="auto" reveal="auto" loading="eager"></model-viewer>
        <div class="notice" hidden><strong><span class="fr">Modèle 3D introuvable</span><span class="en">3D model not found</span></strong><code></code></div>
      </div>
      <p class="hint"><span class="fr">Glisser : pivoter · molette ou pincer : zoom · clic droit ou Maj + glisser : déplacer · double-clic : recentrer</span><span class="en">Drag: orbit · scroll or pinch: zoom · right-click or Shift + drag: pan · double-click: reset</span></p>`;

    const stage = $('.stage', panel), mv = $('model-viewer', panel), notice = $('.notice', stage);
    const panBtn = $('.b-pan', panel), rot = $('.b-rot', panel);
    let panMode = false, drag = null;
    customElements.whenDefined('model-viewer').then(() => {
      try { customElements.get('model-viewer').minimumRenderScale = 1; } catch (e) {}
    });
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { mv.removeAttribute('auto-rotate'); rot.setAttribute('aria-pressed', 'false'); }
    const updateTouch = () => mv.setAttribute('touch-action', (panMode || document.fullscreenElement) ? 'none' : 'pan-y');
    const resetView = () => {
      mv.cameraOrbit = 'auto auto auto'; mv.cameraTarget = 'auto auto auto'; mv.fieldOfView = 'auto';
      mv.jumpCameraToGoal?.();
    };
    rot.addEventListener('click', () => {
      const on = mv.hasAttribute('auto-rotate');
      on ? mv.removeAttribute('auto-rotate') : mv.setAttribute('auto-rotate', '');
      rot.setAttribute('aria-pressed', String(!on));
    });
    $('.b-reset', panel).addEventListener('click', resetView);
    mv.addEventListener('dblclick', resetView);
    $('.b-fs', panel).addEventListener('click', () => {
      document.fullscreenElement ? document.exitFullscreen() : stage.requestFullscreen?.();
    });
    stage.addEventListener('fullscreenchange', updateTouch);
    const views = { iso: '45deg 65deg auto', front: '0deg 90deg auto', right: '90deg 90deg auto', top: '0deg 1deg auto' };
    $$('[data-view]', panel).forEach(b => b.addEventListener('click', () => {
      mv.cameraTarget = 'auto auto auto'; mv.cameraOrbit = views[b.dataset.view];
    }));
    panBtn.addEventListener('click', () => {
      panMode = !panMode;
      panBtn.setAttribute('aria-pressed', String(panMode));
      stage.classList.toggle('panning', panMode);
      updateTouch();
    });
    mv.addEventListener('pointerdown', e => {
      if (!panMode || e.button > 0) return;
      e.stopPropagation(); drag = { x: e.clientX, y: e.clientY }; mv.setPointerCapture(e.pointerId);
    }, true);
    mv.addEventListener('pointermove', e => {
      if (!drag || !mv.getCameraOrbit) return;
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      drag.x = e.clientX; drag.y = e.clientY;
      const o = mv.getCameraOrbit(), t = mv.getCameraTarget();
      const k = 2 * o.radius * Math.tan(mv.getFieldOfView() * Math.PI / 360) / mv.clientHeight;
      const st = Math.sin(o.theta), ct = Math.cos(o.theta), sp = Math.sin(o.phi), cp = Math.cos(o.phi);
      mv.cameraTarget = (t.x - ct * dx * k - cp * st * dy * k) + 'm ' + (t.y + sp * dy * k) + 'm ' + (t.z + st * dx * k - cp * ct * dy * k) + 'm';
      mv.jumpCameraToGoal?.();
    });
    const end = () => { drag = null; };
    mv.addEventListener('pointerup', end); mv.addEventListener('pointercancel', end);
    mv.addEventListener('error', () => { notice.hidden = false; $('code', notice).textContent = mv.getAttribute('src'); });
    mv.addEventListener('load', () => { notice.hidden = true; });
    $$('.chip', panel).forEach(c => c.addEventListener('click', () => {
      const m = models[+c.dataset.i];
      $$('.chip', panel).forEach(x => x.setAttribute('aria-pressed', String(x === c)));
      notice.hidden = true; mv.alt = plain(m.label); mv.src = m.file;
    }));
  }

  function mountVideo(panel, videos) {
    const chips = videos.length > 1
      ? `<div class="chips">${videos.map((m, i) => `<button class="chip" type="button" data-i="${i}" aria-pressed="${i === 0}">${T(m.label || m.file)}</button>`).join('')}</div>` : '';
    panel.innerHTML = `${chips}<div class="vstage"><video controls playsinline preload="metadata" src="${videos[0].file}"></video>
      <div class="notice" hidden><strong><span class="fr">Vidéo introuvable ou illisible (utiliser du MP4 H.264)</span><span class="en">Video not found or unreadable (use H.264 MP4)</span></strong><code></code></div></div>`;
    const v = $('video', panel), n = $('.notice', panel);
    v.addEventListener('error', () => { n.hidden = false; $('code', n).textContent = v.getAttribute('src'); });
    $$('.chip', panel).forEach(c => c.addEventListener('click', () => {
      $$('.chip', panel).forEach(x => x.setAttribute('aria-pressed', String(x === c)));
      n.hidden = true; v.src = videos[+c.dataset.i].file;
    }));
  }

  function mountPhotos(panel, images) {
    let cur = 0;
    panel.innerHTML = `<div class="pstage"><button type="button" aria-label="Agrandir"><img src="${images[0].file}" alt="${plain(images[0].label)}"></button></div>
      ${images.length > 1 ? `<div class="thumbs">${images.map((m, i) => `<button type="button" data-i="${i}" aria-current="${i === 0}"><img src="${m.file}" alt=""></button>`).join('')}</div>` : ''}`;
    const img = $('.pstage img', panel);
    $$('.thumbs button', panel).forEach(b => b.addEventListener('click', () => {
      cur = +b.dataset.i; img.src = images[cur].file; img.alt = plain(images[cur].label);
      $$('.thumbs button', panel).forEach(x => x.setAttribute('aria-current', String(x === b)));
    }));
    $('.pstage button', panel).addEventListener('click', () => openLb(images, cur));
  }

  /* Monte le bloc média : onglets selon ce qui existe (3D, vidéo, photos) */
  function mountMedia(root, media) {
    if (!hasMedia(media)) { root.innerHTML = emptyMedia(); return; }
    const kinds = [];
    if ((media.models || []).length) kinds.push(['3d', '3D', '3D', (pn, ms) => mount3DAssembly(pn, ms, media.components, media.navExtra), media.models]);
    if ((media.videos || []).length) kinds.push(['vid', 'Vidéo', 'Video', mountVideo, media.videos]);
    if ((media.images || []).length) kinds.push(['img', 'Photos', 'Photos', mountPhotos, media.images]);
    root.innerHTML = (kinds.length > 1
      ? `<div class="mtabs" role="group" aria-label="Média">${kinds.map((k, i) => `<button type="button" data-k="${i}" aria-pressed="${i === 0}"><span class="fr">${k[1]}</span><span class="en">${k[2]}</span></button>`).join('')}</div>` : '')
      + '<div class="mbody"></div>';
    const body = $('.mbody', root);
    const show = i => {
      $$('.mtabs button', root).forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.k === i)));
      kinds[i][3](body, kinds[i][4]);
    };
    $$('.mtabs button', root).forEach(b => b.addEventListener('click', () => show(+b.dataset.k)));
    show(0);
  }

  /* ---------- ACCUEIL ---------- */
  function renderHome() {
    chrome();
    const top = $('#top');
    /* Couverture photo */
    const cover = $('.cover');
    if (SITE.heroImage) cover.style.backgroundImage = `url("${SITE.heroImage}")`;
    $('#cover-name').textContent = SITE.name;
    $('#cover-pill').innerHTML = SITE.headline.map((r, i) => (i ? '<i>|</i>' : '') + `<span>${r}</span>`).join('');
    /* En-tête transparent sur la photo, blanc ensuite */
    const onScroll = () => top.classList.toggle('over', scrollY < cover.offsetHeight - 80);
    onScroll(); addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onScroll);
    /* À propos */
    $('#who-text').innerHTML = SITE.about.map(x => `<p>${T(x)}</p>`).join('');
    const ph = $('#who-photo');
    if (SITE.portrait) ph.src = SITE.portrait; else ph.parentElement.hidden = true;
    /* Domaines */
    $('#domains').innerHTML = CATEGORIES.map((c, i) => {
      const n = inCat(c.id).length;
      return `<a class="domain" href="category.html?c=${c.id}">
        <span class="num">0${i + 1}</span>
        <div><h3>${T(c.title)}</h3><p class="d">${T(c.desc)}</p></div>
        <ul class="subs">${c.subs.map(s => `<li>${T(s.label)}</li>`).join('')}</ul>
        <span class="go">${n ? n + ' ' + (n > 1 ? '<span class="fr">projets</span><span class="en">projects</span>' : '<span class="fr">projet</span><span class="en">project</span>') : '<span class="fr">à venir</span><span class="en">coming soon</span>'} <b>→</b></span></a>`;
    }).join('');
    /* Contact (masqué tant qu'aucun lien n'est renseigné) */
    const c = SITE.contact, links = [];
    if (c.email) links.push(`<a class="btn primary" href="mailto:${c.email}">Email</a>`);
    if (c.linkedin) links.push(`<a class="btn" href="${c.linkedin}" target="_blank" rel="noopener">LinkedIn</a>`);
    $('#contact-links').innerHTML = links.join('');
    if (!links.length) {
      $('#contact').hidden = true;
      $$('#top nav a').forEach(a => { if (a.getAttribute('href').endsWith('#contact')) a.remove(); });
    }
  }

  /* ---------- CATÉGORIE ---------- */
  function renderCategory() {
    const c = cat(qs.get('c')) || CATEGORIES[0];
    let sub = qs.get('s');
    chrome(c.id);
    document.title = plain(c.title) + ' | ' + SITE.name;
    $('#crumbs').innerHTML = `<a href="index.html"><span class="fr">Accueil</span><span class="en">Home</span></a><span>/</span><span>${c.label}</span>`;
    $('#cat-title').innerHTML = T(c.title);
    $('#cat-desc').innerHTML = T(c.desc);
    const items = inCat(c.id);
    const draw = () => {
      $('#tree').innerHTML = `<p class="kicker"><span class="fr">Sous-divisions</span><span class="en">Sections</span></p>
        <button type="button" data-s="" aria-pressed="${!sub}"><span><span class="fr">Tous</span><span class="en">All</span></span><small>${items.length}</small></button>` +
        c.subs.map(s => `<button type="button" data-s="${s.id}" aria-pressed="${sub === s.id}"><span>${T(s.label)}</span><small>${items.filter(p => p.sub === s.id).length}</small></button>`).join('');
      $$('#tree button').forEach(b => b.addEventListener('click', () => {
        sub = b.dataset.s || null;
        history.replaceState(null, '', `category.html?c=${c.id}` + (sub ? `&s=${sub}` : ''));
        draw();
      }));
      const list = sub ? items.filter(p => p.sub === sub) : items;
      const s = subOf(c, sub);
      $('#list').innerHTML = (s ? `<h2 class="sub-title">${T(s.label)}</h2>` : '') + (list.length
        ? `<div class="grid">${list.map(cardHtml).join('')}</div>`
        : `<div class="empty"><b><span class="fr">Projets à venir</span><span class="en">Projects coming soon</span></b><span class="fr">Cette section sera complétée prochainement.</span><span class="en">This section will be filled in soon.</span></div>`);
      $$('.card .thumb img').forEach(i => i.addEventListener('error', () => i.remove()));
      initPreviews();
    };
    draw();
  }
  /* Aperçus 3D animés dans les cartes : chargés à l'approche de l'écran, libérés quand ils s'éloignent */
  let pvObserver = null;
  function initPreviews() {
    if (pvObserver) pvObserver.disconnect();
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    pvObserver = new IntersectionObserver(es => es.forEach(e => {
      const mv = e.target, th = mv.parentElement;
      if (e.isIntersecting) { if (!mv.getAttribute('src')) mv.setAttribute('src', mv.dataset.src); }
      else if (mv.getAttribute('src')) { mv.removeAttribute('src'); th.classList.remove('ready'); }
    }), { rootMargin: '250px 0px' });
    $$('.card model-viewer.pv').forEach(mv => {
      if (reduce) mv.removeAttribute('auto-rotate');
      mv.addEventListener('load', () => mv.parentElement.classList.add('ready'));
      mv.addEventListener('error', () => mv.parentElement.classList.remove('ready'));
      pvObserver.observe(mv);
    });
  }
  function cardHtml(p) {
    const m = p.media || {}, b = [];
    if ((m.models || []).length) b.push('3D');
    if ((m.videos || []).length) b.push('VIDEO');
    if ((m.images || []).length) b.push('PHOTOS');
    const s = subOf(cat(p.cat), p.sub);
    return `<a class="card" href="project.html?id=${p.id}"><div class="thumb">${p.cover ? `<img src="${p.cover}" alt="" loading="lazy">` : ''}
      ${(m.models || []).length ? `<model-viewer class="pv" data-src="${m.models[0].file}" alt="${plain(p.title)}" auto-rotate rotation-per-second="22deg"
        camera-orbit="35deg 70deg auto" disable-zoom disable-pan disable-tap interaction-prompt="none" shadow-intensity="0.6" shadow-softness="1"
        environment-image="neutral" tone-mapping="commerce" exposure="1.05" reveal="auto" loading="lazy"></model-viewer>` : ''}
      <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3zM12 12l8-4.5M12 12v9M12 12L4 7.5"/></svg></div>
      <h3>${T(p.title)}</h3><p class="s">${s ? T(s.label) : ''}</p>${b.length ? `<div class="badges">${b.map(x => `<span>${x}</span>`).join('')}</div>` : ''}</a>`;
  }


  /* ---------- PROJET À NIVEAUX : moule > assemblages > sous-assemblages ---------- */
  const flowUrl = (p, v) => `project.html?id=${p.id}` + (v ? `&v=${v}` : '');

  /* Monte un visualiseur quand il approche de l'écran, le libère quand il s'éloigne
     (évite de saturer le navigateur avec des dizaines de contextes WebGL) */
  function lazyMount(el, mount, unmount) {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { if (!el._on) { el._on = true; mount(el); } }
      else if (el._on) { el._on = false; unmount(el); }
    }), { rootMargin: '500px 0px' });
    io.observe(el);
  }
  const specRows = specs => `<dl class="specs">${(specs || []).map(([k, v]) => `<div><dt>${T(k)}</dt><dd>${T(v)}</dd></div>`).join('')}</dl>`;

  function renderLevel(p, c, s, lvl) {
    const f = p.flow, isA = lvl === 'assemblages';
    const title = isA ? { fr: 'Assemblages', en: 'Assemblies' } : { fr: 'Sous-assemblages', en: 'Sub-assemblies' };
    const hasSubs = (f.subs || []).length > 0;
    const lede = isA
      ? f.ledeA || { fr: `Le moule se compose de ${f.blocks.length} blocs. Chacun se manipule en 3D : pivoter, zoomer, changer de vue.`,
          en: `The mould is made of ${f.blocks.length} blocks. Each one can be explored in 3D: rotate, zoom, switch views.` }
      : { fr: `Les ${(f.subs || []).length} sous-assemblages, un par ligne : le descriptif à gauche, le modèle 3D à droite.`,
          en: `The ${(f.subs || []).length} sub-assemblies, one per row: description on the left, 3D model on the right.` };
    document.title = plain(title) + ' | ' + plain(p.title) + ' | ' + SITE.name;
    $('#crumbs').innerHTML = `<a href="index.html"><span class="fr">Accueil</span><span class="en">Home</span></a><span>/</span><a href="category.html?c=${c.id}">${c.label}</a><span>/</span><a href="category.html?c=${c.id}&s=${p.sub}">${s ? T(s.label) : ''}</a><span>/</span><a href="${flowUrl(p)}">${T(f.name)}</a>`
      + (isA ? `<span>/</span><span>${T(title)}</span>` : `<span>/</span><a href="${flowUrl(p, 'assemblages')}"><span class="fr">Assemblages</span><span class="en">Assemblies</span></a><span>/</span><span>${T(title)}</span>`);
    const back = isA
      ? `<a class="btn" href="${flowUrl(p)}">← <span class="fr">Retour au moule</span><span class="en">Back to the mould</span></a>`
      : `<a class="btn" href="${flowUrl(p, 'assemblages')}">← <span class="fr">Retour aux assemblages</span><span class="en">Back to assemblies</span></a>`;
    const next = (isA && hasSubs)
      ? `<a class="btn primary" href="${flowUrl(p, 'sous-assemblages')}"><span class="fr">Voir les sous-assemblages</span><span class="en">View the sub-assemblies</span> <span class="n">${f.subs.length}</span></a>` : '';
    const head = `<header class="lvl-head"><p class="eyebrow">${T(p.title)}</p><h1>${T(title)}</h1><p class="lede">${T(lede)}</p>
      <div class="flow-nav">${back}${next}</div>
      <p class="hint"><span class="fr">Glisser : pivoter · molette ou pincer : zoom · double-clic : recentrer</span><span class="en">Drag: orbit · scroll or pinch: zoom · double-click: reset</span></p></header>`;
    const mount = el => mount3D(el, [{ file: el.dataset.file, label: { fr: el.dataset.alt, en: el.dataset.alt } }]);
    const unmount = el => { el.innerHTML = ''; };

    if (isA) {
      $('#project').innerHTML = `<div class="lvl">${head}<div class="blk-grid">${f.blocks.map((b, i) => `<article class="blk">
        <div class="blk-view" data-file="${b.file}" data-alt="${plain(b.title).replace(/"/g, '&quot;')}"></div>
        <h2>${T(b.title)}</h2><p>${T(b.text)}</p>${specRows(b.specs)}</article>`).join('')}</div>
        <div class="flow-nav end">${back}${next}</div></div>`;
      $$('.blk-view').forEach(el => lazyMount(el, mount, unmount));
      return;
    }

    /* Sous-assemblages : liste verticale, descriptif à gauche, 3D à droite */
    $('#project').innerHTML = `<div class="lvl">${head}
      <ol class="steps sa-index">${f.subs.map((b, i) => `<li><a href="#sa${i}" data-i="${i}">${T(b.title)}</a></li>`).join('')}</ol>
      <div class="sa-list">${f.subs.map((b, i) => `<section class="sa-row${i === 0 ? ' on' : ''}" id="sa${i}" data-i="${i}">
        <div class="sa-text"><h2>${T(b.title)}</h2><p>${T(b.text)}</p>${specRows(b.specs)}</div>
        <div class="sa-media" data-file="${b.file}" data-alt="${plain(b.title).replace(/"/g, '&quot;')}"></div></section>`).join('')}</div>
      <div class="flow-nav end">${back}</div></div>`;
    $$('.sa-media').forEach(el => lazyMount(el, mount, unmount));
    /* même dynamique que les phases : la ligne au centre de l'écran est mise en avant */
    const idx = $$('.sa-index a');
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      $$('.sa-row').forEach(x => x.classList.toggle('on', x === e.target));
      idx.forEach(a => a.setAttribute('aria-current', String(+a.dataset.i === +e.target.dataset.i)));
    }), { rootMargin: '-35% 0px -55% 0px' });
    $$('.sa-row').forEach(x => io.observe(x));
  }

  /* ---------- PROJET ---------- */
  function renderProject() {
    const p = PROJECTS.find(x => x.id === qs.get('id'));
    if (!p) { chrome(); $('#project').innerHTML = `<div class="empty" style="margin:3rem 0"><b><span class="fr">Projet introuvable</span><span class="en">Project not found</span></b><a href="index.html"><span class="fr">Retour à l'accueil</span><span class="en">Back to home</span></a></div>`; return; }
    const c = cat(p.cat), s = subOf(c, p.sub);
    chrome(p.cat);
    document.title = plain(p.title) + ' | ' + SITE.name;
    const lvl = qs.get('v');
    if (p.flow && (lvl === 'assemblages' || (lvl === 'sous-assemblages' && (p.flow.subs || []).length))) { renderLevel(p, c, s, lvl); return; }
    const specs = (p.specs || []).map(([k, v]) => `<div><dt>${T(k)}</dt><dd>${T(v)}</dd></div>`).join('');
    const body = (p.body || []).map(x => `<p>${T(x)}</p>`).join('');
    const tools = (p.tools || []).length ? `<ul class="tags">${p.tools.map(t => `<li>${t}</li>`).join('')}</ul>` : '';
    const phases = p.phases || [];
    const flowBtn = p.flow ? `<a class="btn-comp go" href="${flowUrl(p, 'assemblages')}"><span class="fr">Voir les assemblages</span><span class="en">View the assemblies</span> <b>(${p.flow.blocks.length})</b></a>` : '';
    const phaseHtml = phases.length ? `<ol class="steps" id="steps">${phases.map((f, i) => `<li><a href="#ph${i}" data-i="${i}"><small>0${i + 1}</small>${T(f.title)}</a></li>`).join('')}</ol>
      <div class="phases">${phases.map((f, i) => `<section class="phase" id="ph${i}" data-i="${i}">
        ${f.tag ? `<span class="tag">${f.tag}</span>` : ''}<h2>${T(f.title)}</h2>${f.text ? `<p>${T(f.text)}</p>` : ''}
        ${(f.bullets || []).length ? `<ul>${f.bullets.map(b => `<li>${T(b)}</li>`).join('')}</ul>` : ''}</section>`).join('')}</div>` : '';
    $('#crumbs').innerHTML = `<a href="index.html"><span class="fr">Accueil</span><span class="en">Home</span></a><span>/</span><a href="category.html?c=${c.id}">${c.label}</a><span>/</span><a href="category.html?c=${c.id}&s=${p.sub}">${s ? T(s.label) : ''}</a>`;
    $('#project').innerHTML = `<div class="proj"><div class="proj-text">
        <p class="eyebrow">${s ? T(s.label) : c.label}</p><h1>${T(p.title)}</h1>
        ${p.tagline ? `<p class="tagline">${T(p.tagline)}</p>` : ''}
        ${specs ? `<dl class="specs">${specs}</dl>` : ''}${body ? `<div class="body">${body}</div>` : ''}${tools}${phaseHtml}</div>
      <div class="media" id="media"></div></div>`;
    const root = $('#media');
    if (phases.length) {
      let active = -1;
      const setPhase = i => {
        if (i === active) return; active = i;
        $$('.phase').forEach(x => x.classList.toggle('on', +x.dataset.i === i));
        $$('#steps a').forEach(x => x.setAttribute('aria-current', String(+x.dataset.i === i)));
        mountMedia(root, phases[i].media || {});
      };
      setPhase(0);
      const io = new IntersectionObserver(es => {
        es.forEach(e => { if (e.isIntersecting) setPhase(+e.target.dataset.i); });
      }, { rootMargin: '-35% 0px -55% 0px' });
      $$('.phase').forEach(x => io.observe(x));
    } else {
      let m = p.media || {};
      /* Product Design : une seule 3D par projet, sans components */
      if (p.cat === 'cad' && p.sub === 'product-design') m = { ...m, models: (m.models || []).slice(0, 1), components: [] };
      if (flowBtn) m = { ...m, navExtra: flowBtn };
      mountMedia(root, m);
    }
    const sib = inCat(p.cat), i = sib.indexOf(p);
    if (sib.length > 1) {
      const a = sib[(i - 1 + sib.length) % sib.length], b = sib[(i + 1) % sib.length];
      $('#pager').innerHTML = `<a href="project.html?id=${a.id}"><small>← <span class="fr">Précédent</span><span class="en">Previous</span></small><b>${T(a.title)}</b></a>
        <a class="next" href="project.html?id=${b.id}"><small><span class="fr">Suivant</span><span class="en">Next</span> →</small><b>${T(b.title)}</b></a>`;
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    if (page === 'home') renderHome();
    else if (page === 'category') renderCategory();
    else if (page === 'project') renderProject();
    initLb();
  });
})();
