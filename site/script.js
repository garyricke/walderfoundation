/* =============================================================
   Walder Foundation 2026 — Impact Mosaic
   Interactivity mockups (no backend required)
   ============================================================= */

(() => {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const root = document.body;

  /* ---------- Mobile nav ---------- */
  const navToggle = document.getElementById('navToggle');
  const mobileNav = document.getElementById('mobileNav');
  navToggle?.addEventListener('click', () => {
    const open = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!open));
    navToggle.setAttribute('aria-label', open ? 'Open menu' : 'Close menu');
    mobileNav.hidden = open;
  });
  mobileNav?.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      navToggle.setAttribute('aria-expanded', 'false');
      mobileNav.hidden = true;
    });
  });

  /* ---------- Intent search stub ---------- */
  const intentMap = {
    scientist: {
      heading: "For scientists and researchers",
      body: `Explore the <a href="#impact">WISE Scales methodology</a>, the Biota Awards postdoctoral fellowship, and the Bailey Lab's open-access protocols. Our grantees publish their data under CC-BY-4.0.`
    },
    artist: {
      heading: "For artists and performing arts organizations",
      body: `The Platform Awards and our $3M capacity-building cohort are our primary channels for performing artists. Most calls are invitation-based; join the <a href="#partner">Idea Lab</a> for our next landscape analysis.`
    },
    resident: {
      heading: "For Chicago residents",
      body: `Meet the grantees working in your neighborhood — from <em>Englewood</em> to <em>Rogers Park</em>. The <a href="#chicago">Neighborhood Map</a> shows legal clinics, arts programs, and water-resilience projects near you.`
    },
    journalist: {
      heading: "For journalists",
      body: `Find our press kit, fact-checked impact figures, and biographies for Elizabeth Walder and program officers on our <a href="#news">News &amp; Press</a> page. Media inquiries: <em>press@walderfoundation.org</em>.`
    },
    funder: {
      heading: "For peer funders",
      body: `We co-invest with 24 regional and national funders. See our <a href="#partner">Grantmaking Lifecycle</a> and Collaborative Practice Library for shared reporting frameworks and landscape analyses.`
    },
    default: {
      heading: "We'll help you find what you need.",
      body: `Use the suggested prompts above, or try keywords like <em>WISE</em>, <em>Platform Awards</em>, <em>Biota</em>, <em>Solu</em>, <em>Englewood</em>, or <em>Jewish Life</em>. Our site is searchable in English, Spanish, and Hebrew.`
    }
  };

  const intentForm = document.getElementById('intentSearch');
  const intentInput = document.getElementById('intentInput');
  const intentResult = document.getElementById('intentResult');

  const renderIntent = (key) => {
    const item = intentMap[key] || intentMap.default;
    intentResult.innerHTML = `<h4>${item.heading}</h4><p>${item.body}</p>`;
    intentResult.hidden = false;
  };

  intentForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const q = intentInput.value.trim().toLowerCase();
    let key = 'default';
    if (/scientist|research|wise|crispr|lab/.test(q)) key = 'scientist';
    else if (/artist|music|stage|performer|platform/.test(q)) key = 'artist';
    else if (/resident|neighbor|chicago|englewood|community/.test(q)) key = 'resident';
    else if (/press|journal|media|reporter/.test(q)) key = 'journalist';
    else if (/funder|peer|philanthrop|grant-maker|grantmaker/.test(q)) key = 'funder';
    renderIntent(key);
  });

  document.querySelectorAll('.chip[data-intent]').forEach(chip => {
    chip.addEventListener('click', () => {
      intentInput.value = chip.textContent.trim();
      renderIntent(chip.dataset.intent);
      intentResult.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'nearest' });
    });
  });

  /* ---------- Animated counters (Impact Commons) ---------- */
  const counters = document.querySelectorAll('.counter');
  const easeOut = t => 1 - Math.pow(1 - t, 3);

  const formatNumber = (val, target) => {
    // Keep decimals if the target has them (e.g., 4.2, 12.5)
    const hasDecimal = !Number.isInteger(target);
    if (target >= 1000) return Math.round(val).toLocaleString();
    if (hasDecimal) return val.toFixed(1);
    return Math.round(val).toString();
  };

  const animateCounter = (el) => {
    const to = parseFloat(el.dataset.to);
    const prefix = el.dataset.prefix || '';
    const suffix = el.dataset.suffix || '';
    const duration = prefersReduced ? 0 : 1500;
    const start = performance.now();
    const tick = (now) => {
      const p = duration === 0 ? 1 : Math.min(1, (now - start) / duration);
      const current = to * easeOut(p);
      el.textContent = `${prefix}${formatNumber(current, to)}${suffix}`;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  counters.forEach(c => counterObserver.observe(c));

  /* ---------- Drill-down (Impact Commons) ---------- */
  const drillData = {
    arts: {
      heading: "Arts Capacity · $12.5M committed",
      body: `Across 150+ Chicago performing arts organizations, including a cohort of 19 mid-sized groups receiving $3M in multi-year capacity grants. Featured partners: Harris Theater, Chicago Opera Theater, Hubbard Street Dance, Lyric Unlimited. <a href="#voices">Read partner perspectives →</a>`
    },
    water: {
      heading: "Water Resilience · 4.2M people reached",
      body: `The Water Insecurity Experiences (WISE) Scales — co-developed with Dr. Sera Young at Northwestern — are now integrated in 3 national health systems and feed the UN 2030 Goal monitoring framework. <a href="#voices">Meet the research team →</a>`
    },
    jewish: {
      heading: "Jewish Education · $25M in capital projects",
      body: `Three flagship Chicago campuses — Ida Crown Jewish Academy, Chicagoland Jewish High School, and Lubavitch Girls High School — plus leadership development for 120+ educators. <a href="#">Explore the Jewish Life portfolio →</a>`
    },
    migration: {
      heading: "Migration Equity · 18,000 legal consultations",
      body: `Delivered through 24 neighborhood legal-aid hubs across Cook County, including our multi-year partnership with the DePaul University Asylum &amp; Immigration Law Clinic. <a href="#voices">See the clinic's story →</a>`
    },
    biota: {
      heading: "Biota Awards · 36 postdoctoral fellows",
      body: `A high-leverage fellowship supporting early-career scientists across 12 research institutions, including work on the Guiana Shield, CRISPR-based conservation tools, and biodiversity mapping. <a href="#">View the research catalog →</a>`
    }
  };

  const drilldownEl = document.getElementById('drilldown');
  document.querySelectorAll('.stat[data-drill]').forEach(btn => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.drill;
      const item = drillData[key];
      if (!item) return;
      drilldownEl.innerHTML = `<h4>${item.heading}</h4><p>${item.body}</p>`;
      drilldownEl.hidden = false;
      drilldownEl.focus?.();
    });
  });

  /* ---------- Play-button mock (Voice cards) ---------- */
  document.querySelectorAll('.play-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      btn.animate(
        [{ transform: 'translate(-50%, -50%) scale(1)' }, { transform: 'translate(-50%, -50%) scale(1.15)' }, { transform: 'translate(-50%, -50%) scale(1)' }],
        { duration: 360, easing: 'cubic-bezier(.2,.8,.2,1)' }
      );
      const card = btn.closest('.voice-card');
      const runtime = card?.querySelector('.voice-runtime');
      if (runtime) runtime.textContent = '▶  Loading…';
      setTimeout(() => {
        if (runtime) runtime.textContent = 'Preview (mock)';
      }, 700);
    });
  });

  /* ---------- A11y / Eco / Contrast dock ---------- */
  const dockTrigger = document.getElementById('dockTrigger');
  const dockPanel = document.getElementById('dockPanel');
  dockTrigger?.addEventListener('click', () => {
    const open = dockTrigger.getAttribute('aria-expanded') === 'true';
    dockTrigger.setAttribute('aria-expanded', String(!open));
    dockPanel.hidden = open;
  });
  document.addEventListener('click', (e) => {
    if (!dockPanel || dockPanel.hidden) return;
    if (!dockPanel.contains(e.target) && !dockTrigger.contains(e.target)) {
      dockTrigger.setAttribute('aria-expanded', 'false');
      dockPanel.hidden = true;
    }
  });

  const persist = (key, value) => {
    try { localStorage.setItem(key, value); } catch (_) {}
  };
  const restore = (key) => {
    try { return localStorage.getItem(key); } catch (_) { return null; }
  };

  const lowStim = document.getElementById('lowStim');
  const ecoMode = document.getElementById('ecoMode');
  const contrastMode = document.getElementById('contrastMode');
  const langSel = document.getElementById('langSel');

  const chicagoVideo = document.getElementById('chicagoVideo');
  const syncChicagoVideo = () => {
    if (!chicagoVideo) return;
    const shouldPause = root.dataset.stimulus === 'low' || root.dataset.eco === 'on' || prefersReduced;
    if (shouldPause) {
      chicagoVideo.pause();
      chicagoVideo.removeAttribute('autoplay');
    } else {
      const p = chicagoVideo.play();
      if (p && typeof p.catch === 'function') p.catch(() => {});
    }
  };

  const applyLowStim = (on) => { root.dataset.stimulus = on ? 'low' : 'full'; persist('walder_lowStim', on ? '1' : '0'); syncChicagoVideo(); };
  const applyEco     = (on) => { root.dataset.eco = on ? 'on' : 'off'; persist('walder_eco', on ? '1' : '0'); syncChicagoVideo(); };
  const applyContrast= (on) => { root.dataset.contrast = on ? 'high' : 'normal'; persist('walder_contrast', on ? '1' : '0'); };

  // restore
  if (restore('walder_lowStim') === '1' || prefersReduced) { lowStim.checked = true; applyLowStim(true); }
  if (restore('walder_eco') === '1') { ecoMode.checked = true; applyEco(true); }
  if (restore('walder_contrast') === '1') { contrastMode.checked = true; applyContrast(true); }
  syncChicagoVideo();

  lowStim?.addEventListener('change', (e) => applyLowStim(e.target.checked));
  ecoMode?.addEventListener('change', (e) => applyEco(e.target.checked));
  contrastMode?.addEventListener('change', (e) => applyContrast(e.target.checked));

  const langBanners = {
    en: null,
    es: { heading: "Página en español (demostración)", body: "Estamos mostrando una vista previa en inglés. La traducción al español con revisión humana estará disponible al lanzar." },
    he: { heading: "עברית (הדגמה)", body: "זוהי תצוגה מקדימה באנגלית. גרסה בעברית עם הגהה אנושית תושק עם פתיחת האתר." },
    pl: { heading: "Strona po polsku (demo)", body: "Wyświetlamy podgląd po angielsku. Polska wersja z korektą będzie dostępna wraz z publikacją." }
  };
  const langNote = document.createElement('div');
  langNote.className = 'drilldown';
  langNote.style.margin = '20px auto 0';
  langNote.style.maxWidth = '720px';
  langNote.hidden = true;
  intentForm?.appendChild(langNote);
  langSel?.addEventListener('change', (e) => {
    const val = e.target.value;
    const banner = langBanners[val];
    if (!banner) { langNote.hidden = true; return; }
    langNote.innerHTML = `<h4>${banner.heading}</h4><p>${banner.body}</p>`;
    langNote.hidden = false;
  });

  /* ---------- Scroll reveal ---------- */
  const revealTargets = document.querySelectorAll('.section-head, .mission-statement, .mission-meta, .node, .voice-card, .journey-card, .news-card, .legacy-media, .legacy-copy, .mini-map, .chicago-copy');
  revealTargets.forEach(el => el.classList.add('reveal'));
  if (!prefersReduced && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    revealTargets.forEach(el => io.observe(el));
  } else {
    revealTargets.forEach(el => el.classList.add('is-in'));
  }

  /* ---------- Chicago hub dot tooltips ---------- */
  const hubDots = document.querySelectorAll('.hub-dots circle');
  hubDots.forEach(dot => {
    const name = dot.dataset.hub;
    if (!name) return;
    const t = document.createElementNS('http://www.w3.org/2000/svg', 'title');
    t.textContent = name;
    dot.appendChild(t);
  });

  /* ---------- Focus open-search button -> intent input ---------- */
  document.getElementById('openSearch')?.addEventListener('click', (e) => {
    e.preventDefault();
    document.getElementById('intentInput')?.focus({ preventScroll: false });
    document.querySelector('.intent-search')?.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'center' });
  });

})();
