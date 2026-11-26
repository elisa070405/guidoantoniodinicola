// Effetti dinamici del sito.
(function () {
  const ridotte = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.classList.add('js');

/*Comparsa progressiva degli elementi durante lo scorrimento */
  const daRivelare = document.querySelectorAll(
    '.scheda-info, .slideshow, .intestazione, .cv-profilo, .timeline > li, .riquadro, .banner, .libro, .video, .numero'
  );
  daRivelare.forEach((el) => {
    el.classList.add('rivela');
    // piccolo ritardo a cascata tra elementi fratelli
    const fratelli = Array.from(el.parentElement.children).filter((c) => c.classList.contains('rivela'));
    el.style.setProperty('--ritardo', Math.min(fratelli.indexOf(el), 5) * 90 + 'ms');
  });

  if (ridotte || !('IntersectionObserver' in window)) {
    daRivelare.forEach((el) => el.classList.add('visibile'));
  } else {
    const osservatore = new IntersectionObserver((voci) => {
      voci.forEach((v) => {
        if (v.isIntersecting) {
          v.target.classList.add('visibile');
          osservatore.unobserve(v.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    daRivelare.forEach((el) => osservatore.observe(el));
  }

/*Contatori animati */
  const contatori = document.querySelectorAll('[data-conta]');
  const anima = (el) => {
    const fine = parseInt(el.dataset.conta, 10);
    const suffisso = el.dataset.suffisso || '';
    if (ridotte) { el.textContent = fine + suffisso; return; }
    const durata = 1400;
    const inizio = performance.now();
    const passo = (t) => {
      const p = Math.min((t - inizio) / durata, 1);
      const facile = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(fine * facile) + suffisso;
      if (p < 1) requestAnimationFrame(passo);
    };
    requestAnimationFrame(passo);
  };
  if ('IntersectionObserver' in window) {
    const oss = new IntersectionObserver((voci) => {
      voci.forEach((v) => { if (v.isIntersecting) { anima(v.target); oss.unobserve(v.target); } });
    }, { threshold: 0.6 });
    contatori.forEach((c) => oss.observe(c));
  } else {
    contatori.forEach(anima);
  }

/*Barra di navigazione: ombra allo scorrimento, voce attiva, barra di avanzamento */
  const nav = document.querySelector('.nav');
  const avanzamento = document.querySelector('.avanzamento');
  const suSu = document.querySelector('.torna-su');
  const link = Array.from(document.querySelectorAll('.nav-link a'));
  const sezioni = link.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  const copertina = document.querySelector('.hero-copertina');

  const aggiorna = () => {
    const y = window.scrollY;
    const alt = document.documentElement.scrollHeight - window.innerHeight;
    nav.classList.toggle('scorsa', y > 10);
    if (avanzamento) avanzamento.style.transform = 'scaleX(' + (alt > 0 ? y / alt : 0) + ')';
    if (suSu) suSu.classList.toggle('mostra', y > 600);

    let attiva = null;
    sezioni.forEach((s, i) => { if (s.getBoundingClientRect().top < 140) attiva = i; });
    if (alt > 0 && y >= alt - 4) attiva = sezioni.length - 1; // in fondo alla pagina
    link.forEach((a, i) => a.classList.toggle('attivo', i === attiva));

    // leggero effetto parallasse sulla copertina
    if (copertina && !ridotte && y < 600) copertina.style.transform = 'translateY(' + y * 0.25 + 'px) scale(1.05)';
  };
  window.addEventListener('scroll', aggiorna, { passive: true });
  aggiorna();

  if (suSu) suSu.addEventListener('click', () => window.scrollTo({ top: 0, behavior: ridotte ? 'auto' : 'smooth' }));

/*Contatore delle visite (servizio gratuito senza registrazione) */
  const VISITE_PRECEDENTI = 171; // visite già contate dal vecchio sito su Notion
  const boxVisite = document.querySelector('.visite');
  const numVisite = document.getElementById('numero-visite');
  if (boxVisite && numVisite) {
    const giaContata = sessionStorage.getItem('visita-contata');
    const url = 'https://abacus.jasoncameron.dev/' + (giaContata ? 'get' : 'hit') + '/prof-guido-di-nicola/home';
    fetch(url)
      .then((r) => r.ok ? r.json() : Promise.reject())
      .then((d) => {
        try { sessionStorage.setItem('visita-contata', '1'); } catch (e) {}
        numVisite.textContent = (d.value + VISITE_PRECEDENTI).toLocaleString('it-IT');
        boxVisite.hidden = false;
      })
      .catch(() => {}); // se il servizio non risponde, il contatore resta nascosto
  }

/*Commenti con Giscus */
  const GISCUS = {
    repo: 'elisa070405/guidoantoniodinicola',
    repoId: 'R_kgDOV9X7SA',
    categoria: 'Announcements',
    categoriaId: 'DIC_kwDOV9X7SM4DMDNM'
  };
  const contenitore = document.querySelector('.giscus');
  if (contenitore) {
    const tema = new URL('assets/giscus-tema.css', document.baseURI).href;
    const s = document.createElement('script');
    s.src = 'https://giscus.app/client.js';
    s.async = true;
    s.crossOrigin = 'anonymous';
    const attributi = {
      'data-repo': GISCUS.repo,
      'data-repo-id': GISCUS.repoId,
      'data-category': GISCUS.categoria,
      'data-category-id': GISCUS.categoriaId,
      'data-mapping': 'pathname',
      'data-strict': '0',
      'data-reactions-enabled': '1',
      'data-emit-metadata': '0',
      'data-input-position': 'top',
      'data-theme': tema,
      'data-lang': 'it',
      'data-loading': 'lazy'
    };
    Object.entries(attributi).forEach(([k, v]) => s.setAttribute(k, v));
    contenitore.appendChild(s);
  }
})();
