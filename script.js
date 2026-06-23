(function () {
  'use strict';

  /* ========================================
     PRODUCT DATA
     ======================================== */
  const products = [
    {
      id: 1,
      name: 'Blazer Estructurado',
      price: '$189.00',
      image: 'https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=600&q=80',
      alt: 'Blazer estructurado color camel',
    },
    {
      id: 2,
      name: 'Vestido Seda',
      price: '$145.00',
      image: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=600&q=80',
      alt: 'Vestido de seda color negro',
    },
    {
      id: 3,
      name: 'Camisa Blanca',
      price: '$89.00',
      image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&q=80',
      alt: 'Camisa blanca clásica',
    },
    {
      id: 4,
      name: 'Chaqueta Cuero',
      price: '$249.00',
      image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&q=80',
      alt: 'Chaqueta de cuero marrón',
    },
    {
      id: 5,
      name: 'Pantalón Sastre',
      price: '$129.00',
      image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&q=80',
      alt: 'Pantalón sastre color beige',
    },
    {
      id: 6,
      name: 'Abrigo Lana',
      price: '$325.00',
      image: 'https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?w=600&q=80',
      alt: 'Abrigo de lana color camel',
    },
  ];

  /* ========================================
     RENDER CATÁLOGO
     ======================================== */
  const grid = document.getElementById('catalogo-grid');

  function renderProducts() {
    if (!grid) return;

    grid.innerHTML = products
      .map(
        (p) => `
      <article class="product-card">
        <div class="product-card__image-wrapper">
          <img
            src="${p.image}"
            alt="${p.alt}"
            loading="lazy"
          />
        </div>
        <div class="product-card__body">
          <h3 class="product-card__name">${p.name}</h3>
          <p class="product-card__price">${p.price}</p>
          <button class="btn btn--card" data-id="${p.id}">Comprar ahora</button>
        </div>
      </article>
    `
      )
      .join('');
  }

  /* ========================================
     PRODUCT CLICK HANDLER
     ======================================== */
  function handleProductClick(e) {
    const btn = e.target.closest('.btn--card');
    if (!btn) return;

    const id = parseInt(btn.dataset.id, 10);
    const product = products.find((p) => p.id === id);
    if (!product) return;

    btn.textContent = '✓ Agregado';
    btn.style.borderColor = '#4caf50';
    btn.style.color = '#4caf50';

    setTimeout(() => {
      btn.textContent = 'Comprar ahora';
      btn.style.borderColor = '';
      btn.style.color = '';
    }, 2000);
  }

  /* ========================================
     HEADER SCROLL EFFECT
     ======================================== */
  const header = document.getElementById('header');

  function handleScroll() {
    if (!header) return;
    header.classList.toggle('scrolled', window.scrollY > 50);
  }

  /* ========================================
     BACK TO TOP
     ======================================== */
  const backToTop = document.getElementById('back-to-top');

  function handleBackToTopVisibility() {
    if (!backToTop) return;
    backToTop.classList.toggle('show', window.scrollY > 400);
  }

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ========================================
     MOBILE MENU
     ======================================== */
  const hamburger = document.getElementById('hamburger');
  const nav = document.getElementById('nav');

  function toggleMenu() {
    if (!hamburger || !nav) return;
    hamburger.classList.toggle('active');
    nav.classList.toggle('open');
  }

  function closeMenu() {
    if (!hamburger || !nav) return;
    hamburger.classList.remove('active');
    nav.classList.remove('open');
  }

  if (hamburger) {
    hamburger.addEventListener('click', toggleMenu);
  }

  // Close menu on link click
  if (nav) {
    nav.querySelectorAll('.nav__link').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });
  }

  /* ========================================
     EVENT LISTENERS
     ======================================== */
  window.addEventListener('scroll', handleScroll, { passive: true });
  window.addEventListener('scroll', handleBackToTopVisibility, { passive: true });

  if (grid) {
    grid.addEventListener('click', handleProductClick);
  }

  /* ========================================
     INIT
     ======================================== */
  renderProducts();
})();
