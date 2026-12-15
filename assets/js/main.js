/* ==========================================================================
   MAQUIPRES COL — Interactive Functionality
   ========================================================================== */

(() => {
  'use strict';

  const WHATSAPP_NUMBER = '573154109291';

  /* ---------- Sticky Header Elevation ---------- */
  const header = document.getElementById('siteHeader');
  const onScroll = () => {
    if (!header) return;
    header.classList.toggle('scrolled', window.scrollY > 24);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile Drawer Toggle ---------- */
  const navToggle = document.getElementById('navToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const closeDrawer = () => {
    if (!mobileDrawer || !navToggle) return;
    mobileDrawer.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  };

  if (navToggle && mobileDrawer) {
    navToggle.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeDrawer);
    });
  }

  /* ---------- Catalog Category Filtering ---------- */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const productCards = document.querySelectorAll('.product-card');
  const catalogCount = document.getElementById('catalogCount');

  const updateFilter = (category) => {
    let visibleCount = 0;
    productCards.forEach((card) => {
      const cardCat = card.dataset.category || '';
      const matches = category === 'all' || cardCat.split(' ').includes(category);
      card.classList.toggle('hidden', !matches);
      if (matches) visibleCount += 1;
    });

    if (catalogCount) {
      catalogCount.textContent =
        visibleCount === 1
          ? 'Mostrando 1 equipo'
          : `Mostrando ${visibleCount} equipos`;
    }
  };

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');
      updateFilter(btn.dataset.filter || 'all');
    });
  });

  /* ---------- Product Detail & Image Lightbox Modal ---------- */
  const modal = document.getElementById('productModal');
  const modalClose = document.getElementById('modalClose');
  const modalImg = document.getElementById('modalImg');
  const modalBadge = document.getElementById('modalBadge');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalSpecs = document.getElementById('modalSpecs');
  const modalWhatsapp = document.getElementById('modalWhatsapp');
  const modalQuoteBtn = document.getElementById('modalQuoteBtn');
  const equipoSelect = document.getElementById('equipo');

  const openProductModal = (card) => {
    if (!modal || !card) return;
    const img = card.querySelector('.product-media img');
    const badge = card.querySelector('.product-cat-badge');
    const title = card.querySelector('.product-title');
    const desc = card.querySelector('.product-desc');
    const specs = card.querySelectorAll('.spec-list li');
    const equipName = card.dataset.name || title?.textContent?.trim() || 'Equipo Maquipres';

    if (modalImg && img) {
      modalImg.src = img.src;
      modalImg.alt = img.alt;
    }
    if (modalBadge && badge) {
      modalBadge.textContent = badge.textContent;
    }
    if (modalTitle) {
      modalTitle.textContent = equipName;
    }
    if (modalDesc && desc) {
      modalDesc.textContent = desc.textContent;
    }
    if (modalSpecs) {
      modalSpecs.innerHTML = '';
      specs.forEach((li) => {
        modalSpecs.appendChild(li.cloneNode(true));
      });
    }

    const waText = encodeURIComponent(
      `Hola Maquipres Col, me interesa recibir información técnica y cotización del equipo: ${equipName}.`
    );
    if (modalWhatsapp) {
      modalWhatsapp.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${waText}`;
    }
    if (modalQuoteBtn) {
      modalQuoteBtn.onclick = () => {
        closeProductModal();
        if (equipoSelect) {
          for (const opt of equipoSelect.options) {
            if (opt.value.toLowerCase().includes(equipName.toLowerCase().slice(0, 12))) {
              equipoSelect.value = opt.value;
              break;
            }
          }
        }
        document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' });
      };
    }

    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
    modalClose?.focus();
  };

  const closeProductModal = () => {
    if (!modal) return;
    modal.classList.remove('open');
    document.body.style.overflow = '';
  };

  productCards.forEach((card) => {
    const media = card.querySelector('.product-media');
    const detailBtn = card.querySelector('.js-open-detail');
    media?.addEventListener('click', () => openProductModal(card));
    detailBtn?.addEventListener('click', () => openProductModal(card));
  });

  // Hero mini-cards also open the corresponding product modal
  document.querySelectorAll('[data-open-product]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const targetId = trigger.dataset.openProduct;
      const targetCard = document.querySelector(`.product-card[data-id="${targetId}"]`);
      if (targetCard) openProductModal(targetCard);
    });
  });

  modalClose?.addEventListener('click', closeProductModal);
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeProductModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeProductModal();
      closeDrawer();
    }
  });

  /* ---------- Interactive Photo Galleries (e.g. Planta de Ajonjolí) ---------- */
  document.querySelectorAll('.plant-gallery').forEach((gallery) => {
    const mainImg = gallery.querySelector('.plant-gallery-main img');
    const captionEl = gallery.querySelector('.plant-gallery-caption');
    const thumbs = gallery.querySelectorAll('.gallery-thumb');

    thumbs.forEach((thumb) => {
      thumb.addEventListener('click', () => {
        const src = thumb.dataset.src;
        const alt = thumb.dataset.alt || '';
        const caption = thumb.dataset.caption || '';
        if (mainImg && src) {
          mainImg.src = src;
          mainImg.alt = alt;
        }
        if (captionEl && caption) {
          captionEl.textContent = caption;
        }
        thumbs.forEach((t) => {
          t.classList.remove('active');
          t.setAttribute('aria-pressed', 'false');
        });
        thumb.classList.add('active');
        thumb.setAttribute('aria-pressed', 'true');
      });
    });
  });

  /* ---------- Lazy YouTube Video Embeds (Replaces Legacy Flash) ---------- */
  document.querySelectorAll('.video-facade').forEach((btn) => {
    btn.addEventListener('click', () => {
      const videoId = btn.dataset.youtubeId;
      const title = btn.dataset.videoTitle || 'Video Maquipres Col';
      if (!videoId) return;

      const iframe = document.createElement('iframe');
      iframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`;
      iframe.title = title;
      iframe.allow =
        'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      iframe.allowFullscreen = true;

      btn.replaceWith(iframe);
    });
  });

  /* ---------- Smart Quote Form (WhatsApp) ---------- */
  const quoteForm = document.getElementById('quoteForm');
  const formStatus = document.getElementById('formStatus');

  const getFormPayload = () => {
    const nombre = document.getElementById('nombre')?.value.trim() || '';
    const empresa = document.getElementById('empresa')?.value.trim() || '';
    const ciudad = document.getElementById('ciudad')?.value.trim() || '';
    const equipo = document.getElementById('equipo')?.value || '';
    const capacidad = document.getElementById('capacidad')?.value.trim() || '';
    const mensaje = document.getElementById('mensaje')?.value.trim() || '';

    const lines = [
      'Hola equipo de Maquipres Col, solicito una cotización:',
      `• Nombre: ${nombre}`,
      empresa ? `• Empresa / Asociación: ${empresa}` : null,
      ciudad ? `• Ciudad / País: ${ciudad}` : null,
      `• Equipo o planta de interés: ${equipo}`,
      capacidad ? `• Capacidad estimada: ${capacidad}` : null,
      mensaje ? `• Detalles adicionales: ${mensaje}` : null,
    ].filter(Boolean);

    return { nombre, equipo, text: lines.join('\n') };
  };

  if (quoteForm) {
    quoteForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!quoteForm.reportValidity()) return;
      const { text } = getFormPayload();
      const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
      window.open(url, '_blank', 'noopener,noreferrer');

      if (formStatus) {
        formStatus.textContent =
          '¡Listo! Se abrió WhatsApp con su solicitud de cotización lista para enviar.';
        formStatus.classList.add('show');
      }
    });
  }

  /* ---------- Scroll Reveal Animations ---------- */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('visible'));
  }

  /* ---------- Footer Year ---------- */
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
