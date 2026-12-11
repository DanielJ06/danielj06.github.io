(() => {
  const root = document.documentElement;
  const CV_FILES = {
    en: {
      href: 'assets/Daniel_Rodrigues_CV_EN.docx',
      filename: 'Daniel_Rodrigues_CV_EN.docx',
    },
    pt: {
      href: 'assets/Daniel_Rodrigues_CV_PT.docx',
      filename: 'Daniel_Rodrigues_CV_PT.docx',
    },
  };

  function syncCvLink(lang) {
    const cvFile = CV_FILES[lang] || CV_FILES.en;
    document.querySelectorAll('[data-cv-link]').forEach(link => {
      link.setAttribute('href', cvFile.href);
      link.setAttribute('download', cvFile.filename);
    });
  }

  const BRAZIL_TIMEZONES = new Set([
    'America/Sao_Paulo',
    'America/Bahia',
    'America/Fortaleza',
    'America/Recife',
    'America/Araguaina',
    'America/Maceio',
    'America/Belem',
    'America/Noronha',
    'America/Manaus',
    'America/Campo_Grande',
    'America/Cuiaba',
    'America/Porto_Velho',
    'America/Boa_Vista',
    'America/Rio_Branco',
    'America/Santarem',
    'America/Eirunepe',
  ]);

  function detectLang() {
    if (location.pathname.startsWith('/pt')) return 'pt';
    const forced = new URLSearchParams(window.location.search).get('lang');
    if (forced === 'pt' || forced === 'en') return forced;

    const saved = localStorage.getItem('lang');
    if (saved === 'pt' || saved === 'en') return saved;

    const languages = navigator.languages?.length
      ? navigator.languages
      : [navigator.language];

    if (languages.some(locale => String(locale).toLowerCase().startsWith('pt'))) {
      return 'pt';
    }

    try {
      const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
      if (BRAZIL_TIMEZONES.has(timeZone)) return 'pt';
    } catch (_) {}

    return 'en';
  }

  let onLangChange = () => {};

  function applyLang(lang) {
    root.setAttribute('data-lang', lang);
    root.setAttribute('lang', lang === 'pt' ? 'pt-BR' : 'en');
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.dataset.i18n;
      if (TRANSLATIONS[lang][key] !== undefined) {
        el.innerHTML = TRANSLATIONS[lang][key];
      }
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(el => {
      const key = el.dataset.i18nAria;
      if (TRANSLATIONS[lang][key]) {
        el.setAttribute('aria-label', TRANSLATIONS[lang][key]);
      }
    });
    document.querySelectorAll('[data-case]').forEach(btn => {
      const study = CASE_STUDIES[btn.dataset.case];
      if (!study) return;
      btn.setAttribute('aria-label', `${TRANSLATIONS[lang].case_open}: ${TRANSLATIONS[lang][study.keys.role]}`);
    });
    document.querySelectorAll('button[data-lang]').forEach(btn => {
      btn.setAttribute('aria-pressed', String(btn.dataset.lang === lang));
    });
    document.title = TRANSLATIONS[lang].page_title;
    const description = TRANSLATIONS[lang].page_description;
    document.querySelectorAll(
      'meta[name="description"], meta[property="og:description"], meta[name="twitter:description"]'
    ).forEach(el => el.setAttribute('content', description));
    document.querySelectorAll(
      'meta[property="og:title"], meta[name="twitter:title"]'
    ).forEach(el => el.setAttribute('content', TRANSLATIONS[lang].page_title));
    syncCvLink(lang);
    onLangChange();
  }

  const currentLang = () => root.getAttribute('data-lang') || 'en';

  applyLang(detectLang());

  document.querySelectorAll('[data-copy-email]').forEach(btn => {
    let resetTimer = null;

    function flashLabel(key, { success = false } = {}) {
      const label = btn.querySelector('.text-action__label, .button__label');
      if (resetTimer) clearTimeout(resetTimer);

      label.classList.add('is-swapping');
      btn.classList.toggle('is-success', success);

      setTimeout(() => {
        label.textContent = TRANSLATIONS[currentLang()][key];
        label.classList.remove('is-swapping');
      }, 150);

      resetTimer = setTimeout(() => {
        label.classList.add('is-swapping');
        btn.classList.remove('is-success');
        setTimeout(() => {
          label.textContent = TRANSLATIONS[currentLang()].cta_email;
          label.classList.remove('is-swapping');
        }, 150);
      }, 2000);
    }

    btn.addEventListener('click', () => {
      if (!navigator.clipboard?.writeText) {
        flashLabel('cta_email_failed');
        return;
      }

      navigator.clipboard.writeText(btn.dataset.copyEmail).then(() => {
        window.cuelume?.play('success');
        flashLabel('cta_email_copied', { success: true });
      }).catch(() => {
        flashLabel('cta_email_failed');
      });
    });
  });

  const PARTICLE_EMOJIS = ['☕', '🚀', '🎨', '🦜'];
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function spawnPhotoParticles(wrapEl, photoEl) {
    if (reduceMotion) return;
    const count = 8;

    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() * 0.5 - 0.25);
      const distance = 70 + Math.random() * 55;
      const px = Math.cos(angle) * distance;
      const py = Math.sin(angle) * distance;
      const rotation = (Math.random() * 240 - 120).toFixed(0);

      const particle = document.createElement('span');
      particle.className = 'avatar__particle';
      particle.textContent = PARTICLE_EMOJIS[Math.floor(Math.random() * PARTICLE_EMOJIS.length)];
      particle.style.setProperty('--px', `${px}px`);
      particle.style.setProperty('--py', `${py}px`);
      particle.style.setProperty('--pr', `${rotation}deg`);

      particle.addEventListener('animationend', () => particle.remove());
      wrapEl.insertBefore(particle, photoEl);
    }
  }

  const heroPhotoWrap = document.querySelector('[data-avatar]');
  const heroPhoto = heroPhotoWrap?.querySelector('.avatar__image');
  if (heroPhoto && heroPhotoWrap) {
    heroPhoto.addEventListener('click', () => {
      heroPhoto.classList.remove('is-pulsing');
      void heroPhoto.offsetWidth;
      heroPhoto.classList.add('is-pulsing');
      spawnPhotoParticles(heroPhotoWrap, heroPhoto);
    });
    heroPhoto.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        heroPhoto.click();
      }
    });
  }

  document.querySelectorAll('[data-year]').forEach(el => {
    el.textContent = String(new Date().getFullYear());
  });

  document.querySelectorAll('button[data-lang]').forEach(btn => {
    btn.addEventListener('click', () => {
      const selected = btn.dataset.lang;
      localStorage.setItem('lang', selected);
      applyLang(selected);
      history.replaceState(null, '', selected === 'pt' ? '/pt/' : '/');
    });
  });

  /* ─────────────────────────────────────────────────────────
   * ANIMATION STORYBOARD — case sheet
   *
   *    0ms   overlay fades, sheet + content slide as one unit (320ms)
   *  ~360ms remaining screenshots attach after the slide settles
   * ───────────────────────────────────────────────────────── */
  const SHEET = {
    duration: 320,
    dismissPx: 120,
    dismissVel: 0.45,
    filmFirst: 4,
  };

  const sheet = document.querySelector('.sheet');
  const panel = sheet?.querySelector('.sheet__panel');
  const overlay = sheet?.querySelector('.sheet__scrim');
  const handle = sheet?.querySelector('.sheet__handle');
  const scroller = sheet?.querySelector('.sheet__scroll');
  const bodyEl = sheet?.querySelector('.sheet__body');

  if (sheet && panel && overlay && handle && scroller && bodyEl) {
    let openId = null;
    let lastTrigger = null;
    let closeTimer = null;
    let animTimer = null;
    let filmTimer = null;
    let historyPushed = false;
    let lockY = 0;
    const warmed = new Set();

    const t = () => TRANSLATIONS[currentLang()] || TRANSLATIONS.en;

    function escapeHtml(value) {
      return String(value)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
    }

    function lockBody() {
      lockY = window.scrollY;
      document.documentElement.classList.add('is-scroll-locked');
      document.body.classList.add('is-scroll-locked');
      document.body.style.position = 'fixed';
      document.body.style.top = `-${lockY}px`;
      document.body.style.left = '0';
      document.body.style.right = '0';
      document.body.style.width = '100%';
      [...document.body.children].forEach(el => {
        if (el !== sheet) el.inert = true;
      });
    }

    function unlockBody() {
      document.documentElement.classList.remove('is-scroll-locked');
      document.body.classList.remove('is-scroll-locked');
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.left = '';
      document.body.style.right = '';
      document.body.style.width = '';
      window.scrollTo(0, lockY);
      [...document.body.children].forEach(el => {
        el.inert = false;
      });
    }

    function markAnimating() {
      sheet.classList.add('is-animating');
      if (animTimer) clearTimeout(animTimer);
      animTimer = setTimeout(() => {
        sheet.classList.remove('is-animating');
        animTimer = null;
      }, SHEET.duration + 40);
    }

    function focusables() {
      return [...panel.querySelectorAll('button, a[href]')]
        .filter(el => !el.disabled && el.getAttribute('aria-hidden') !== 'true');
    }

    function caseShots(study) {
      return Array.isArray(study.screenshots) ? study.screenshots : [];
    }

    function warmCase(id) {
      const study = CASE_STUDIES[id];
      if (!study || warmed.has(id)) return;
      warmed.add(id);
      const srcs = [study.icon, ...caseShots(study).slice(0, 2)].filter(Boolean);
      srcs.forEach(src => {
        const img = new Image();
        img.decoding = 'async';
        img.src = src;
        img.decode?.().catch(() => {});
      });
    }

    function filmImg(src, index) {
      const eager = index < SHEET.filmFirst;
      return `<img class="filmstrip__image" src="${escapeHtml(src)}" alt="" width="390" height="844" loading="${eager ? 'eager' : 'lazy'}" decoding="async" draggable="false">`;
    }

    function filmSlots(srcs, loaded) {
      return srcs.map((src, i) => (
        i < loaded
          ? `<figure class="filmstrip__frame">${filmImg(src, i)}</figure>`
          : `<figure class="filmstrip__frame" data-src="${escapeHtml(src)}"></figure>`
      )).join('');
    }

    function filmstrip(study, srcs, loaded) {
      if (!srcs.length) return '';
      const label = currentLang() === 'pt' ? 'Capturas de tela' : 'Screenshots';
      return `
        <div class="filmstrip" role="region" aria-label="${label}">
          <div class="filmstrip__track">
            ${filmSlots(srcs, loaded)}
          </div>
        </div>
      `;
    }

    function bindFilmImages(root) {
      if (!root || reduceMotion) return;
      root.querySelectorAll('img').forEach(img => {
        if (img.dataset.filmBound) return;
        img.dataset.filmBound = '1';
        if (img.complete && img.naturalWidth) return;
        img.classList.add('is-pending');
        const done = () => img.classList.remove('is-pending');
        img.addEventListener('load', done, { once: true });
        img.addEventListener('error', done, { once: true });
      });
    }

    function clearFilmTimer() {
      if (!filmTimer) return;
      clearTimeout(filmTimer);
      filmTimer = null;
    }

    function hydrateFilm(track) {
      if (!track) return;
      track.querySelectorAll('figure[data-src]').forEach((figure, i) => {
        const src = figure.dataset.src;
        figure.removeAttribute('data-src');
        figure.innerHTML = filmImg(src, SHEET.filmFirst + i);
      });
      bindFilmImages(track);
    }

    function queueRestFilm(id) {
      filmTimer = setTimeout(() => {
        filmTimer = null;
        if (openId !== id) return;
        hydrateFilm(bodyEl.querySelector('.filmstrip__track'));
      }, reduceMotion ? 0 : SHEET.duration + 40);
    }

    function bindFilmTrack(track) {
      if (!track) return;
      bindFilmImages(track);

      track.scrollLeft = 0;
      if (reduceMotion) return;

      let dest = 0;
      let raf = 0;

      const maxScroll = () => Math.max(0, track.scrollWidth - track.clientWidth);

      function stopEase() {
        if (raf) cancelAnimationFrame(raf);
        raf = 0;
        dest = track.scrollLeft;
      }

      function ease() {
        const next = track.scrollLeft + (dest - track.scrollLeft) * 0.2;
        if (Math.abs(dest - next) < 0.5) {
          track.scrollLeft = dest;
          raf = 0;
          return;
        }
        track.scrollLeft = next;
        raf = requestAnimationFrame(ease);
      }

      track.addEventListener('pointerdown', stopEase);

      track.addEventListener('wheel', event => {
        if (track.scrollWidth <= track.clientWidth + 1) return;
        if (event.deltaY <= 0) return;

        const absX = Math.abs(event.deltaX);
        const absY = Math.abs(event.deltaY);
        if (absX >= absY) return;

        const sheetMax = scroller.scrollHeight - scroller.clientHeight;
        if (scroller.scrollTop < sheetMax - 1) return;

        const max = maxScroll();
        const left = track.scrollLeft;
        if (left >= max - 1) return;

        event.preventDefault();
        const scale = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? track.clientWidth : 1;
        dest = Math.max(0, Math.min(max, (raf ? dest : left) + event.deltaY * scale));
        if (!raf) raf = requestAnimationFrame(ease);
      }, { passive: false });
    }

    function renderCase(id, { deferFilm = false } = {}) {
      const study = CASE_STUDIES[id];
      if (!study) return;
      const ui = t();
      const keys = study.keys || {};
      const role = ui[keys.role] || study.id;
      const downloads = (keys.downloads && ui[keys.downloads]) || '';
      const context = (keys.context && ui[keys.context]) || '';
      const detail = (keys.detail && ui[keys.detail]) || '';
      const insight = (keys.insight && ui[keys.insight]) || '';
      const headClass = study.featured ? 'media-header media-header--featured' : 'media-header';
      const iconClass = study.featured ? 'app-icon app-icon--lg media-header__media' : 'app-icon media-header__media';
      const shots = caseShots(study);
      const split = deferFilm && !reduceMotion && shots.length > SHEET.filmFirst;
      const loaded = split ? SHEET.filmFirst : shots.length;

      clearFilmTimer();
      bodyEl.innerHTML = `
        <article class="detail">
          <div class="${headClass}">
            <img class="${iconClass}" src="${escapeHtml(study.icon)}" alt="" width="48" height="48">
            <div class="media-header__body">
              <h2 class="media-header__title" id="case-sheet-title">${escapeHtml(role)}</h2>
              ${downloads ? `<span class="media-header__subtitle">${escapeHtml(downloads)}</span>` : ''}
            </div>
          </div>
          <div class="prose">
            ${context ? `<p class="prose__lead" id="case-sheet-context">${context}</p>` : ''}
            ${detail ? `<p class="prose__body" id="case-sheet-copy">${detail}</p>` : ''}
            ${insight ? `<p class="prose__note" id="case-sheet-insight">${insight}</p>` : ''}
          </div>
          ${filmstrip(study, shots, loaded)}
        </article>
      `;

      const describedBy = detail
        ? 'case-sheet-copy'
        : context
          ? 'case-sheet-context'
          : insight
            ? 'case-sheet-insight'
            : '';
      if (describedBy) panel.setAttribute('aria-describedby', describedBy);
      else panel.removeAttribute('aria-describedby');

      scroller.scrollTop = 0;
      bindFilmTrack(bodyEl.querySelector('.filmstrip__track'));
      if (split) queueRestFilm(id);
    }

    function openSheet(id, trigger) {
      const study = CASE_STUDIES[id];
      if (!study) return;

      if (closeTimer) {
        clearTimeout(closeTimer);
        closeTimer = null;
      }

      const alreadyOpen = openId !== null;
      openId = id;
      lastTrigger = trigger || lastTrigger;
      warmCase(id);
      renderCase(id, { deferFilm: !alreadyOpen });
      sheet.hidden = false;

      if (!alreadyOpen) {
        lockBody();
        markAnimating();
        requestAnimationFrame(() => {
          sheet.classList.add('is-open');
        });
        if (!historyPushed) {
          history.pushState({ caseSheet: id }, '');
          historyPushed = true;
        }
      }

      const closeBtn = sheet.querySelector('.sheet__close');
      closeBtn?.focus({ preventScroll: true });
    }

    function closeSheet({ fromPop } = {}) {
      if (!openId) return;
      openId = null;
      markAnimating();
      sheet.classList.remove('is-open', 'is-dragging');
      panel.style.transform = '';
      overlay.style.opacity = '';

      const finish = () => {
        clearFilmTimer();
        sheet.hidden = true;
        bodyEl.innerHTML = '';
        unlockBody();
        lastTrigger?.focus({ preventScroll: true });
      };

      if (reduceMotion) {
        finish();
      } else {
        closeTimer = setTimeout(finish, SHEET.duration);
      }

      if (historyPushed && !fromPop) {
        historyPushed = false;
        history.back();
      } else {
        historyPushed = false;
      }
    }

    onLangChange = () => {
      if (openId) renderCase(openId, { deferFilm: false });
    };

    const idle = window.requestIdleCallback || (cb => setTimeout(cb, 400));
    idle(() => warmCase('inhotim'));

    document.querySelectorAll('[data-case]').forEach(btn => {
      const warm = () => warmCase(btn.dataset.case);
      btn.addEventListener('pointerenter', warm);
      btn.addEventListener('pointerdown', warm);
      btn.addEventListener('focus', warm);
      btn.addEventListener('click', () => openSheet(btn.dataset.case, btn));
    });

    sheet.querySelectorAll('[data-case-close]').forEach(el => {
      el.addEventListener('click', () => closeSheet());
    });

    document.addEventListener('keydown', event => {
      if (!openId) return;
      if (event.key === 'Escape') {
        event.preventDefault();
        closeSheet();
        return;
      }
      if (event.key !== 'Tab') return;
      const nodes = focusables();
      if (!nodes.length) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
        last.scrollIntoView({ block: 'nearest', behavior: reduceMotion ? 'auto' : 'smooth' });
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
        first.scrollIntoView({ block: 'nearest', behavior: reduceMotion ? 'auto' : 'smooth' });
      }
    });

    window.addEventListener('popstate', () => {
      if (openId) closeSheet({ fromPop: true });
    });

    let drag = null;

    function pointerTarget(event) {
      return event.target.closest('button, a');
    }

    function onPointerDown(event, fromHandle) {
      if (event.pointerType === 'mouse' && event.button !== 0) return;
      if (pointerTarget(event)) return;
      if (event.target.closest('.filmstrip__track')) return;
      if (!fromHandle && scroller.scrollTop > 1) return;
      drag = {
        fromHandle,
        startY: event.clientY,
        startX: event.clientX,
        startT: event.timeStamp,
        lastY: event.clientY,
        lastT: event.timeStamp,
        active: false,
      };
      try { event.currentTarget.setPointerCapture(event.pointerId); } catch (_) {}
    }

    function onPointerMove(event) {
      if (!drag || !openId) return;
      const dy = event.clientY - drag.startY;
      const dx = event.clientX - drag.startX;
      drag.lastY = event.clientY;
      drag.lastT = event.timeStamp;

      if (!drag.fromHandle && Math.abs(dx) > Math.abs(dy) + 4) {
        drag = null;
        return;
      }
      if (dy <= 0) {
        if (drag.active) {
          panel.style.transform = '';
          overlay.style.opacity = '';
          sheet.classList.remove('is-dragging');
          drag.active = false;
        }
        return;
      }
      if (dy > 8) {
        drag.active = true;
        sheet.classList.add('is-dragging');
        if (event.cancelable) event.preventDefault();
      }
      if (!drag.active) return;
      panel.style.transform = `translateY(${dy}px)`;
      overlay.style.opacity = String(Math.max(0.14, 1 - dy / 560));
    }

    function onPointerUp(event) {
      if (!drag) return;
      const dy = Math.max(0, event.clientY - drag.startY);
      const elapsed = Math.max(1, event.timeStamp - drag.startT);
      const velocity = dy / elapsed;
      const shouldClose = drag.active && (dy > SHEET.dismissPx || (dy > 36 && velocity > SHEET.dismissVel));
      sheet.classList.remove('is-dragging');
      panel.style.transform = '';
      overlay.style.opacity = '';
      drag = null;
      if (shouldClose) closeSheet();
    }

    handle.addEventListener('pointerdown', event => onPointerDown(event, true));
    scroller.addEventListener('pointerdown', event => onPointerDown(event, false));
    panel.addEventListener('pointermove', onPointerMove);
    panel.addEventListener('pointerup', onPointerUp);
    panel.addEventListener('pointercancel', onPointerUp);
  }
})();
