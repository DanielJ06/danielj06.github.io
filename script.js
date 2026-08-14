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
    document.querySelectorAll('.download-cv').forEach(link => {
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

  function applyLang(lang) {
    root.setAttribute('data-lang', lang);
    root.setAttribute('lang', lang === 'pt' ? 'pt-BR' : 'en');
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.dataset.i18n;
      if (TRANSLATIONS[lang][key] !== undefined) {
        el.innerHTML = TRANSLATIONS[lang][key];
      }
    });
    document.querySelectorAll('.lang-toggle button').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.lang === lang);
    });
    syncCvLink(lang);
  }

  const currentLang = () => root.getAttribute('data-lang') || 'en';

  applyLang(detectLang());

  document.querySelectorAll('.copy-email').forEach(btn => {
    let resetTimer = null;

    btn.addEventListener('click', () => {
      navigator.clipboard.writeText(btn.dataset.email).then(() => {
        window.cuelume?.play('success');
        const label = btn.querySelector('.copy-label');
        if (resetTimer) clearTimeout(resetTimer);

        label.classList.add('fade');
        btn.classList.add('copied');

        setTimeout(() => {
          label.textContent = TRANSLATIONS[currentLang()].cta_email_copied;
          label.classList.remove('fade');
        }, 150);

        resetTimer = setTimeout(() => {
          label.classList.add('fade');
          btn.classList.remove('copied');
          setTimeout(() => {
            label.textContent = TRANSLATIONS[currentLang()].cta_email;
            label.classList.remove('fade');
          }, 150);
        }, 2000);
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
      particle.className = 'photo-particle';
      particle.textContent = PARTICLE_EMOJIS[Math.floor(Math.random() * PARTICLE_EMOJIS.length)];
      particle.style.setProperty('--px', `${px}px`);
      particle.style.setProperty('--py', `${py}px`);
      particle.style.setProperty('--pr', `${rotation}deg`);

      particle.addEventListener('animationend', () => particle.remove());
      wrapEl.insertBefore(particle, photoEl);
    }
  }

  const heroPhotoWrap = document.querySelector('.hero-photo-wrap');
  const heroPhoto = document.querySelector('.hero-photo');
  if (heroPhoto && heroPhotoWrap) {
    heroPhoto.addEventListener('click', () => {
      heroPhoto.classList.remove('pulse');
      void heroPhoto.offsetWidth;
      heroPhoto.classList.add('pulse');
      spawnPhotoParticles(heroPhotoWrap, heroPhoto);
    });
    heroPhoto.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        heroPhoto.click();
      }
    });
  }

  document.querySelectorAll('.lang-toggle button').forEach(btn => {
    btn.addEventListener('click', () => {
      const selected = btn.dataset.lang;
      localStorage.setItem('lang', selected);
      applyLang(selected);
    });
  });
})();
