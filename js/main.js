'use strict';

/* ================================================
   ISABOSK EDITORIAL — main.js
   ================================================ */

/* ========================
   CATALOG ITEMS
   (images/catalogos/ — un catálogo por grado)
======================== */
/* thumb  → tapa del libro mostrada en la grilla
   catalogSrc → imagen del catálogo del grado que abre en el modal */
const CATALOG_ITEMS = [
  {
    id: 'inicial-1',
    thumb:      'images/inicial/inicial_1.png',
    catalogSrc: 'images/catalogos/inicial_1.jpeg',
    title: 'Catálogo Inicial 1',
    grade: 'Nivel Inicial',
    description: 'Material educativo completo para el primer año del nivel inicial. Incluye Artes Plásticas y Caligrafía diseñadas para estimular el desarrollo integral del niño.',
  },
  {
    id: 'inicial-2',
    thumb:      'images/inicial/inicial_2.png',
    catalogSrc: 'images/catalogos/inicial_2.jpeg',
    title: 'Catálogo Inicial 2',
    grade: 'Nivel Inicial',
    description: 'Continuación de la colección inicial con actividades que refuerzan la motricidad fina, la expresión creativa y los primeros pasos en la lectoescritura.',
  },
  {
    id: 'primero',
    thumb:      'images/bitextos/1ro.png',
    catalogSrc: 'images/catalogos/primero.jpeg',
    title: 'Catálogo 1° Grado',
    grade: '1° Grado — Primaria',
    description: 'Colección completa para Primer Grado: Bitextos, Artes Plásticas, Lecturas y más. Materiales diseñados para acompañar el inicio de la etapa escolar.',
  },
  {
    id: 'segundo',
    thumb:      'images/bitextos/2do.png',
    catalogSrc: 'images/catalogos/segundo.jpeg',
    title: 'Catálogo 2° Grado',
    grade: '2° Grado — Primaria',
    description: 'Todo lo disponible para Segundo Grado: Bitextos, Artes Plásticas, Lecturas y Razonamiento. Una colección pedagógica completa para afianzar los aprendizajes.',
  },
  {
    id: 'tercero',
    thumb:      'images/bitextos/3ro.png',
    catalogSrc: 'images/catalogos/tercero.jpeg',
    title: 'Catálogo 3° Grado',
    grade: '3° Grado — Primaria',
    description: 'Materiales para Tercer Grado: Bitextos, Artes Plásticas, Lecturas y Razonamiento. Propuestas pedagógicas actualizadas para fortalecer las competencias de mediano ciclo.',
  },
  {
    id: 'cuarto',
    thumb:      'images/bitextos/4to.png',
    catalogSrc: 'images/catalogos/cuarto.jpeg',
    title: 'Catálogo 4° Grado',
    grade: '4° Grado — Primaria',
    description: 'Colección para Cuarto Grado con Bitextos, Artes Plásticas, Lecturas y Razonamiento. Diseñados para fortalecer competencias de comprensión lectora y pensamiento lógico.',
  },
  {
    id: 'quinto',
    thumb:      'images/bitextos/5to.png',
    catalogSrc: 'images/catalogos/quinto.jpeg',
    title: 'Catálogo 5° Grado',
    grade: '5° Grado — Primaria',
    description: 'Textos para Quinto Grado: Bitextos, Artes Plásticas, Lecturas y Razonamiento para consolidar el aprendizaje y preparar al alumno para el ciclo superior.',
  },
  {
    id: 'sexto',
    thumb:      'images/bitextos/6to.png',
    catalogSrc: 'images/catalogos/sexto.jpeg',
    title: 'Catálogo 6° Grado',
    grade: '6° Grado — Primaria',
    description: 'Colección completa para Sexto Grado. Bitextos, Artes Plásticas, Lecturas y Razonamiento para una formación integral antes del paso a secundaria.',
  },
];

const CATALOG_INITIAL = 3; // Inicial 1, Inicial 2, Primero

/* ========================
   BOOK DATA
======================== */
const CATEGORIES = {
  inicial: {
    label: 'Inicial',
    books: [
      { src: 'images/inicial/inicial_1.png',   title: 'Inicial 1' },
      { src: 'images/inicial/inicial_2.png',   title: 'Inicial 2' },
      { src: 'images/inicial/cal_ini_1.png',   title: 'Caligrafía Inicial 1' },
      { src: 'images/inicial/cal_ini_2.png',   title: 'Caligrafía Inicial 2' },
    ],
  },
  bitextos: {
    label: 'Bitextos',
    books: [
      { src: 'images/bitextos/1ro.png', title: 'Bitextos 1°' },
      { src: 'images/bitextos/2do.png', title: 'Bitextos 2°' },
      { src: 'images/bitextos/3ro.png', title: 'Bitextos 3°' },
      { src: 'images/bitextos/4to.png', title: 'Bitextos 4°' },
      { src: 'images/bitextos/5to.png', title: 'Bitextos 5°' },
      { src: 'images/bitextos/6to.png', title: 'Bitextos 6°' },
    ],
  },
  artes_plasticas: {
    label: 'Artes Plásticas',
    books: [
      { src: 'images/ap_primaria/1ro_ap.png', title: 'Artes Plásticas 1°' },
      { src: 'images/ap_primaria/2do_ap.png', title: 'Artes Plásticas 2°' },
      { src: 'images/ap_primaria/3ro_ap.png', title: 'Artes Plásticas 3°' },
      { src: 'images/ap_primaria/4to_ap.png', title: 'Artes Plásticas 4°' },
      { src: 'images/ap_primaria/5to_ap.png', title: 'Artes Plásticas 5°' },
      { src: 'images/ap_primaria/6to_ap.png', title: 'Artes Plásticas 6°' },
      { src: 'images/calig/calig_1.png',       title: 'Caligrafía 1' },
      { src: 'images/calig/calig_2.png',       title: 'Caligrafía 2' },
    ],
  },
  lecturas: {
    label: 'Lecturas',
    books: [
      { src: 'images/lecturas/1ro_lec.png', title: 'Lecturas 1°' },
      { src: 'images/lecturas/2do_lec.png', title: 'Lecturas 2°' },
      { src: 'images/lecturas/3ro_lec.png', title: 'Lecturas 3°' },
      { src: 'images/lecturas/4to_lec.png', title: 'Lecturas 4°' },
      { src: 'images/lecturas/5to_lec.png', title: 'Lecturas 5°' },
      { src: 'images/lecturas/6to_lec.png', title: 'Lecturas 6°' },
    ],
  },
  razonamiento: {
    label: 'Razonamiento',
    books: [
      { src: 'images/razonamiento/2ro_rz.png', title: 'Razonamiento 2°' },
      { src: 'images/razonamiento/3ro_rz.png', title: 'Razonamiento 3°' },
      { src: 'images/razonamiento/4to_rz.png', title: 'Razonamiento 4°' },
      { src: 'images/razonamiento/5to_rz.png', title: 'Razonamiento 5°' },
      { src: 'images/razonamiento/6to_rz.png', title: 'Razonamiento 6°' },
    ],
  },
  artes_secundaria: {
    label: 'A. Plásticas Sec.',
    books: [
      { src: 'images/ap_secundaria/1ro_ap_secu.png', title: 'A.P. Secundaria 1°' },
      { src: 'images/ap_secundaria/2do_ap_secu.png', title: 'A.P. Secundaria 2°' },
      { src: 'images/ap_secundaria/3ro_ap_secu.png', title: 'A.P. Secundaria 3°' },
      { src: 'images/ap_secundaria/4to_ap_secu.png', title: 'A.P. Secundaria 4°' },
      { src: 'images/ap_secundaria/5to_ap_secu.png', title: 'A.P. Secundaria 5°' },
      { src: 'images/ap_secundaria/6to_ap_secu.png', title: 'A.P. Secundaria 6°' },
    ],
  },
};

/* ========================
   HELPERS
======================== */
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function getAllBooks() {
  return Object.entries(CATEGORIES).flatMap(([, data]) =>
    data.books.map(b => ({ ...b, category: data.label }))
  );
}

function bookCardHTML(book, catKey) {
  return `
    <article class="book-card" data-book-key="${catKey}" data-book-title="${book.title}" tabindex="0" role="button" aria-label="Ver detalles de ${book.title}">
      <div class="book-card-img">
        <img src="${book.src}" alt="${book.title}" loading="lazy" decoding="async">
      </div>
      <p class="book-card-title">${book.title}</p>
    </article>`;
}

/* ========================
   MODAL
======================== */
function initModal() {
  const overlay = document.getElementById('modalOverlay');
  const closeBtn = document.getElementById('modalClose');
  if (!overlay || !closeBtn) return;

  closeBtn.addEventListener('click', closeModal);

  overlay.addEventListener('click', e => {
    if (e.target === overlay) closeModal();
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeModal();
  });

  // Cerrar modal antes de navegar a #contacto
  document.getElementById('modalCta')?.addEventListener('click', closeModal);
}

function openModal({ src, title, eyebrow = '', description = '', fullscreen = false }) {
  const overlay = document.getElementById('modalOverlay');
  if (!overlay) return;

  document.getElementById('modalImage').src = src;
  document.getElementById('modalImage').alt = title;
  document.getElementById('modalTitle').textContent = title;
  document.getElementById('modalEyebrow').textContent = eyebrow;
  document.getElementById('modalDesc').textContent = description;

  overlay.classList.toggle('fullscreen', fullscreen);
  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
  document.getElementById('modalClose').focus();
}

function closeModal() {
  const overlay = document.getElementById('modalOverlay');
  if (!overlay) return;
  overlay.classList.remove('open', 'fullscreen');
  document.body.style.overflow = '';
}

/* ========================
   HERO VISUAL
   Tapas fijas 1ro–4to de primaria — solo decorativo, sin modal ni click
======================== */
function initHeroVisual() {
  const el = document.getElementById('heroVisual');
  if (!el) return;

  const primaria14 = [
    { src: 'images/bitextos/1ro.png',        title: 'Bitextos 1°' },
    { src: 'images/ap_primaria/2do_ap.png',  title: 'Artes Plásticas 2°' },
    { src: 'images/lecturas/3ro_lec.png',    title: 'Lecturas 3°' },
    { src: 'images/razonamiento/4to_rz.png', title: 'Razonamiento 4°' },
  ];

  el.innerHTML = primaria14.map(b => `
    <div class="hero-book">
      <img src="${b.src}" alt="${b.title}" loading="eager" decoding="async">
    </div>`).join('');
}

/* ========================
   CATALOG
   (catálogos por grado, 3 visibles + Ver más)
======================== */
function catalogCardHTML(item, hidden = false) {
  const hiddenClass = hidden ? ' catalog-card--hidden' : '';
  return `
    <article class="catalog-card reveal${hiddenClass}" data-catalog-id="${item.id}" tabindex="0" role="button" aria-label="Ver catálogo ${item.title}">
      <div class="catalog-card-img">
        <img src="${item.thumb}" alt="${item.title}" loading="lazy" decoding="async">
      </div>
      <div class="catalog-card-body">
        <p class="catalog-card-title">${item.title}</p>
        <p class="catalog-card-cat">${item.grade}</p>
      </div>
    </article>`;
}

function initCatalog() {
  const grid = document.getElementById('catalogGrid');
  if (!grid) return;

  grid.innerHTML = CATALOG_ITEMS.map((item, i) =>
    catalogCardHTML(item, i >= CATALOG_INITIAL)
  ).join('');

  // Botón "Ver más" si hay catálogos ocultos
  if (CATALOG_ITEMS.length > CATALOG_INITIAL) {
    const wrap = document.createElement('div');
    wrap.className = 'show-more-wrap';
    wrap.id = 'catalogShowMore';
    wrap.innerHTML = `<button class="btn btn--outline show-more-btn" type="button">Ver más catálogos</button>`;
    grid.after(wrap);

    wrap.querySelector('.show-more-btn').addEventListener('click', () => {
      grid.classList.add('show-all');
      wrap.remove();
      setTimeout(initScrollReveal, 60);
    });
  }

  // Abrir modal al hacer clic en tarjeta
  function handleCatalogClick(el) {
    const id = el.dataset.catalogId;
    const item = CATALOG_ITEMS.find(c => c.id === id);
    if (item) openModal({ src: item.catalogSrc, title: item.title, eyebrow: item.grade, description: item.description, fullscreen: true });
  }

  grid.addEventListener('click', e => {
    const card = e.target.closest('[data-catalog-id]');
    if (card) handleCatalogClick(card);
  });

  grid.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      const card = e.target.closest('[data-catalog-id]');
      if (card) { e.preventDefault(); handleCatalogClick(card); }
    }
  });
}

/* ========================
   TEXTOS / TABS
   (muestra 1ro–4to grado, Ver más para 5to–6to)
======================== */
let activeTab = 'inicial';

function initTextos() {
  const tabsEl = document.getElementById('categoryTabs');
  const gridEl = document.getElementById('booksGrid');
  if (!tabsEl || !gridEl) return;

  tabsEl.innerHTML = Object.entries(CATEGORIES).map(([key, data]) =>
    `<button class="tab-btn${key === activeTab ? ' active' : ''}" data-category="${key}" type="button">
      ${data.label}
    </button>`
  ).join('');

  tabsEl.addEventListener('click', e => {
    const btn = e.target.closest('.tab-btn');
    if (!btn) return;
    switchTab(btn.dataset.category);
  });

  // Clic en tarjeta → modal con info del libro
  gridEl.addEventListener('click', e => {
    const card = e.target.closest('.book-card');
    if (!card) return;
    const key = card.dataset.bookKey;
    const title = card.dataset.bookTitle;
    const src = card.querySelector('img')?.src ?? '';
    const catLabel = CATEGORIES[key]?.label ?? '';
    openModal({
      src,
      title,
      eyebrow: catLabel,
      description: `${title} — colección de ${catLabel} de IsaBosk Editorial.`,
    });
  });

  gridEl.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      const card = e.target.closest('.book-card');
      if (card) { e.preventDefault(); card.click(); }
    }
  });

  renderBooks(activeTab);
}

function switchTab(key) {
  if (!CATEGORIES[key] || key === activeTab) return;
  activeTab = key;
  document.querySelectorAll('.tab-btn').forEach(b =>
    b.classList.toggle('active', b.dataset.category === key)
  );
  renderBooks(key);
}

function renderBooks(key) {
  const grid = document.getElementById('booksGrid');
  if (!grid) return;

  const books = CATEGORIES[key]?.books ?? [];

  // Animación de entrada
  grid.style.animation = 'none';
  void grid.offsetHeight;
  grid.style.animation = '';

  // Mostrar todos los libros de la categoría
  grid.innerHTML = books.map(b => bookCardHTML(b, key)).join('');
}

/* ========================
   ABOUT VISUAL
   Muestra las tapas de Razonamiento — solo decorativo
======================== */
function initAboutVisual() {
  const el = document.getElementById('aboutVisual');
  if (!el) return;

  const razonamientoBooks = CATEGORIES.razonamiento.books;

  el.innerHTML = razonamientoBooks.slice(0, 4).map(b => `
    <div class="about-book">
      <img src="${b.src}" alt="${b.title}" loading="lazy" decoding="async">
    </div>`).join('');
}

/* ========================
   NAVBAR
======================== */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const toggle = document.getElementById('navToggle');
  const menu   = document.getElementById('navMenu');

  if (!navbar || !toggle || !menu) return;

  const onScroll = () => navbar.classList.toggle('scrolled', window.scrollY > 20);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  toggle.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  });

  menu.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      menu.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });

  document.querySelectorAll('.dropdown-link[data-category]').forEach(link => {
    link.addEventListener('click', () => {
      const cat = link.dataset.category;
      setTimeout(() => switchTab(cat), 350);
    });
  });
}

/* ========================
   SCROLL REVEAL
======================== */
function initScrollReveal() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });

  document.querySelectorAll('.reveal:not(.visible)').forEach(el => observer.observe(el));
}

/* ========================
   CONTACT FORM → send-mail.php
======================== */
function initContactForm() {
  const form   = document.getElementById('contactForm');
  const status = document.getElementById('formStatus');
  const btn    = document.getElementById('submitBtn');
  if (!form || !status || !btn) return;

  function showStatus(msg, ok) {
    status.textContent = msg;
    status.className   = 'form-status visible ' + (ok ? 'status-ok' : 'status-err');
    if (ok) setTimeout(clearStatus, 7000);
  }

  function clearStatus() {
    status.className = 'form-status';
    status.textContent = '';
  }

  function setLoading(loading) {
    btn.disabled = loading;
    btn.classList.toggle('btn--loading', loading);
    btn.querySelector('.btn-text').textContent = loading ? 'Enviando…' : 'Enviar mensaje';
  }

  form.addEventListener('submit', async e => {
    e.preventDefault();
    clearStatus();

    const name    = form.name.value.trim();
    const email   = form.email.value.trim();
    const message = form.message.value.trim();
    const website = (form.website?.value ?? '').trim(); // honeypot

    if (!name || !email || !message) {
      showStatus('Por favor, completá todos los campos.', false);
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showStatus('Ingresá un correo electrónico válido.', false);
      return;
    }

    setLoading(true);

    try {
      const res = await fetch('send-mail.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message, website }),
      });

      if (!res.ok) throw new Error('HTTP ' + res.status);

      const data = await res.json();

      if (data.success) {
        form.reset();
        showStatus('¡Mensaje enviado con éxito! Te contactaremos a la brevedad.', true);
      } else {
        showStatus(data.error || 'Error al enviar. Intentá nuevamente.', false);
      }
    } catch {
      showStatus('Error de conexión. Verificá tu internet e intentá de nuevo.', false);
    } finally {
      setLoading(false);
    }
  });
}

/* ========================
   DARK MODE
   Auto: sigue la preferencia del SO.
   Manual: el botón guarda la elección en localStorage.
======================== */
function initDarkMode() {
  const btn = document.getElementById('themeToggle');
  if (!btn) return;

  const saved        = localStorage.getItem('isabosk-theme');
  const prefersDark  = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const startDark    = saved === 'dark' || (!saved && prefersDark);

  function applyTheme(dark) {
    document.documentElement.classList.toggle('dark', dark);
    btn.setAttribute('aria-label', dark ? 'Activar modo claro' : 'Activar modo oscuro');
  }

  applyTheme(startDark);

  // Escuchar cambios del SO solo cuando el usuario no forzó ningún tema
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
    if (!localStorage.getItem('isabosk-theme')) applyTheme(e.matches);
  });

  btn.addEventListener('click', () => {
    const isDark = !document.documentElement.classList.contains('dark');
    applyTheme(isDark);
    localStorage.setItem('isabosk-theme', isDark ? 'dark' : 'light');
  });
}

/* ========================
   FOOTER YEAR
======================== */
function initFooter() {
  const el = document.getElementById('footerYear');
  if (el) el.textContent = new Date().getFullYear();
}

/* ========================
   BOOT
======================== */
document.addEventListener('DOMContentLoaded', () => {
  initDarkMode();   // primero, evita flash de tema incorrecto
  initModal();
  initNavbar();
  initHeroVisual();
  initCatalog();
  initTextos();
  initAboutVisual();
  initContactForm();
  initFooter();
  setTimeout(initScrollReveal, 80);
});
