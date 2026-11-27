/**
 * SPA ALPHA RECOVERY — MAIN SCRIPT
 * High-craft interaction design, physical animations, modal management,
 * testimonial carousel, and direct booking engine.
 */

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initMobileMenu();
  initScrollSpy();
  initScrollReveals();
  initServicesModal();
  initBookingModal();
  initTestimonialsCarousel();
  initAmbienceExperience();
  initBackToTop();
});

/* ==========================================================================
   1. NAVBAR & SCROLL BEHAVIOR
   ========================================================================== */
function initNavbar() {
  const header = document.querySelector('.site-header');
  if (!header) return;

  let isScrolled = false;
  let ticking = false;

  const updateHeader = () => {
    const shouldBeScrolled = window.scrollY > 40;
    if (shouldBeScrolled !== isScrolled) {
      isScrolled = shouldBeScrolled;
      header.classList.toggle('scrolled', isScrolled);
    }
    ticking = false;
  };

  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(updateHeader);
      ticking = true;
    }
  }, { passive: true });
  updateHeader();

  // Smooth scroll for internal links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        const navHeight = header.offsetHeight;
        const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - (navHeight - 10);
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });

        // Close mobile drawer if open
        closeMobileMenu();
      }
    });
  });
}

/* ==========================================================================
   2. MOBILE DRAWER MENU
   ========================================================================== */
let isMenuOpen = false;

function initMobileMenu() {
  const toggleBtn = document.querySelector('.mobile-toggle');
  const drawer = document.querySelector('.mobile-drawer');
  const backdrop = document.querySelector('.mobile-drawer-backdrop');

  if (!toggleBtn || !drawer || !backdrop) return;

  toggleBtn.addEventListener('click', () => {
    if (isMenuOpen) {
      closeMobileMenu();
    } else {
      openMobileMenu();
    }
  });

  backdrop.addEventListener('click', closeMobileMenu);

  // Close on ESC
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isMenuOpen) {
      closeMobileMenu();
    }
  });
}

function openMobileMenu() {
  const toggleBtn = document.querySelector('.mobile-toggle');
  const drawer = document.querySelector('.mobile-drawer');
  const backdrop = document.querySelector('.mobile-drawer-backdrop');
  if (!drawer) return;

  isMenuOpen = true;
  toggleBtn.classList.add('is-open');
  toggleBtn.setAttribute('aria-expanded', 'true');
  drawer.classList.add('is-open');
  backdrop.classList.add('is-open');
  document.body.style.overflow = 'hidden';
}

function closeMobileMenu() {
  const toggleBtn = document.querySelector('.mobile-toggle');
  const drawer = document.querySelector('.mobile-drawer');
  const backdrop = document.querySelector('.mobile-drawer-backdrop');
  if (!drawer) return;

  isMenuOpen = false;
  toggleBtn?.classList.remove('is-open');
  toggleBtn?.setAttribute('aria-expanded', 'false');
  drawer.classList.remove('is-open');
  backdrop?.classList.remove('is-open');
  document.body.style.overflow = '';
}

/* ==========================================================================
   3. SCROLL SPY ACTIVE NAV
   ========================================================================== */
function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.desktop-nav .nav-link, .mobile-nav-link');

  if (sections.length === 0 || navLinks.length === 0) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }, {
    rootMargin: '-20% 0px -60% 0px'
  });

  sections.forEach(section => observer.observe(section));
}

/* ==========================================================================
   4. SCROLL REVEAL ANIMATIONS
   ========================================================================== */
function initScrollReveals() {
  const revealElements = document.querySelectorAll('.reveal-item');
  if (revealElements.length === 0) return;

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-revealed');
        obs.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.08,
    rootMargin: '0px 0px 80px 0px'
  });

  revealElements.forEach(el => observer.observe(el));
}

/* ==========================================================================
   5. SERVICES DATA & DETAIL MODAL
   ========================================================================== */
const SERVICES_DATA = {
  jacuzzi: {
    title: 'Jacuzzi Premium Hidrotermal',
    image: 'Imagenes/Jacuzzi.jpg',
    duration: '45 a 60 Minutos',
    category: 'Hidroterapia Avanzada',
    description: 'Sumérgete en un circuito de agua mineralizada a 38°C constantes. Diseñado con chorros de presión milimétricos que liberan tensiones en espalda, hombros y extremidades, mientras la cromoterapia subacuática relaja el sistema nervioso.',
    perks: [
      'Agua cristalina desinfectada con ozono y sales purificadoras.',
      'Control de temperatura constante con hidro-jets multizona.',
      'Ambiente exclusivo con iluminación tenue y servicio de toallas térmicas.',
      'Copa de champagne o infusión detox incluida con tu sesión.'
    ]
  },
  sauna: {
    title: 'Sauna Finlandés en Madera de Cedro',
    image: 'Imagenes/Sauna.jpg',
    duration: '30 a 45 Minutos',
    category: 'Termoterapia & Desintoxicación',
    description: 'Nuestra cámara de sauna tradicional utiliza madera noble de cedro y piedras volcánicas de basalto. La termoterapia seca eleva la temperatura corporal, estimulando la eliminación de toxinas, purificando la piel y relajando la musculatura profunda.',
    perks: [
      'Piedras volcánicas con rocío de esencias de eucalipto silvestre.',
      'Iluminación indirecta cálida diseñada para máxima introspección.',
      'Ducha escocesa fría adyacente para contraste térmico revitalizante.',
      'Reducción comprobada del estrés y mejora de la calidad de sueño.'
    ]
  },
  descanso: {
    title: 'Zona de Descanso & Relajación Zen',
    image: 'Imagenes/ZonaDescanso.jpg',
    duration: 'Tiempo Ilimitado con tu Servicio',
    category: 'Paz Sensorial & Hidratación',
    description: 'Un oasis de silencio absoluto con chaise lounges ergonómicos en lino carbón, mantas de lana merina y luz de velas. El espacio perfecto para reposar entre sesiones, meditar o simplemente disfrutar de nuestras infusiones botánicas artesanales.',
    perks: [
      'Tumbonas anatómicas que alinean la columna y alivian la presión lumbar.',
      'Barra de infusiones orgánicas, té matcha y agua alcalina de cortesía.',
      'Ambiente sonoro binaural a baja frecuencia para relajación cerebral.',
      'Lecturas seleccionadas de bienestar y arquitectura zen.'
    ]
  },
  masajes: {
    title: 'Masajes Terapéuticos & Piedras Calientes',
    image: 'Imagenes/Masajes.jpg',
    duration: '60 a 90 Minutos',
    category: 'Terapia Manual Holística',
    description: 'Sesión personalizada guiada por terapeutas certificados. Combinamos técnicas de descontracturación profunda, drenaje y piedras basálticas calientes impregnadas en aceites esenciales puros para disolver nudos de tensión acumulados.',
    perks: [
      'Diagnóstico previo de zonas de sobrecarga muscular y postural.',
      'Aceites esenciales botánicos de primera presión en frío (lavanda y romero).',
      'Camilla calefaccionada con acolchado viscoelástico ergonómico.',
      'Técnicas de estiramiento asistido y liberación fascial.'
    ]
  }
};

function initServicesModal() {
  const modalBackdrop = document.getElementById('service-modal');
  const closeBtn = document.getElementById('service-modal-close');
  const serviceCards = document.querySelectorAll('.service-card');

  if (!modalBackdrop) return;

  const titleEl = document.getElementById('service-modal-title');
  const imgEl = document.getElementById('service-modal-img');
  const metaCategoryEl = document.getElementById('service-modal-category');
  const metaDurationEl = document.getElementById('service-modal-duration');
  const descEl = document.getElementById('service-modal-desc');
  const perksEl = document.getElementById('service-modal-perks');
  const bookBtn = document.getElementById('service-modal-book-btn');

  // Trigger from card CTA
  serviceCards.forEach(card => {
    const key = card.getAttribute('data-service');
    const triggerBtn = card.querySelector('.service-learn-more');

    const openService = (e) => {
      e?.preventDefault();
      const data = SERVICES_DATA[key];
      if (!data) return;

      titleEl.textContent = data.title;
      imgEl.src = data.image;
      imgEl.alt = data.title;
      metaCategoryEl.textContent = data.category;
      metaDurationEl.textContent = data.duration;
      descEl.textContent = data.description;

      perksEl.innerHTML = '';
      data.perks.forEach(perk => {
        const li = document.createElement('li');
        li.innerHTML = `
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
          <span>${perk}</span>
        `;
        perksEl.appendChild(li);
      });

      // Hook booking button to pre-select this service
      bookBtn.onclick = () => {
        closeModal(modalBackdrop);
        openBookingModalWithService(key);
      };

      openModal(modalBackdrop);
    };

    triggerBtn?.addEventListener('click', openService);
  });

  closeBtn?.addEventListener('click', () => closeModal(modalBackdrop));
  modalBackdrop.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) closeModal(modalBackdrop);
  });
}

/* ==========================================================================
   6. BOOKING MODAL & WHATSAPP ENGINE
   ========================================================================== */
function initBookingModal() {
  const modal = document.getElementById('booking-modal');
  const closeBtn = document.getElementById('booking-modal-close');
  const openButtons = document.querySelectorAll('[data-open-booking]');
  const membershipButtons = document.querySelectorAll('[data-open-membership]');
  const form = document.getElementById('booking-form');
  const dateInput = document.getElementById('booking-date');

  if (!modal || !form) return;

  // Set min date to today
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
    dateInput.value = today;
  }

  openButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openModal(modal);
    });
  });

  membershipButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const planKey = btn.getAttribute('data-open-membership');
      openBookingModalWithService(planKey);
    });
  });

  closeBtn?.addEventListener('click', () => closeModal(modal));
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal(modal);
  });

  // Handle Form Submission
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('booking-name').value.trim();
    const phone = document.getElementById('booking-phone').value.trim();
    const serviceSelect = document.getElementById('booking-service');
    const serviceText = serviceSelect.options[serviceSelect.selectedIndex].text;
    const date = document.getElementById('booking-date').value;
    const time = document.getElementById('booking-time').value;
    const guests = document.getElementById('booking-guests').value;
    const notes = document.getElementById('booking-notes')?.value.trim() || 'Sin notas adicionales.';

    if (!name || !phone || !date || !time) {
      showToast('Por favor completa todos los campos requeridos.', 'error');
      return;
    }

    // Format WhatsApp message
    const message = `✨ *SOLICITUD DE RESERVA — SPA ALPHA RECOVERY* ✨\n\n` +
      `👤 *Nombre:* ${name}\n` +
      `📱 *Teléfono:* ${phone}\n` +
      `🧖‍♂️ *Servicio:* ${serviceText}\n` +
      `📅 *Fecha:* ${date}\n` +
      `⏰ *Horario sugerido:* ${time}\n` +
      `👥 *Invitados:* ${guests} persona(s)\n` +
      `💬 *Detalles especiales:* ${notes}\n\n` +
      `_Deseo confirmar la disponibilidad de esta sesión privada._`;

    // Direct WhatsApp API link with official business number
    const encodedMsg = encodeURIComponent(message);
    const waUrl = `https://wa.me/5215565304354?text=${encodedMsg}`;

    // Visual confirmation
    showToast('¡Solicitud registrada! Abriendo WhatsApp para confirmar tu cita...', 'success');
    closeModal(modal);
    form.reset();

    setTimeout(() => {
      window.open(waUrl, '_blank');
    }, 1000);
  });
}

function openBookingModalWithService(serviceKey) {
  const modal = document.getElementById('booking-modal');
  const serviceSelect = document.getElementById('booking-service');
  if (!modal || !serviceSelect) return;

  // Match select options by key
  for (let i = 0; i < serviceSelect.options.length; i++) {
    if (serviceSelect.options[i].value.toLowerCase().includes(serviceKey)) {
      serviceSelect.selectedIndex = i;
      break;
    }
  }

  openModal(modal);
}

/* Modal Helper Utilities */
function openModal(modalEl) {
  modalEl.classList.add('is-active');
  document.body.style.overflow = 'hidden';
}

function closeModal(modalEl) {
  modalEl.classList.remove('is-active');
  document.body.style.overflow = '';
}

/* ==========================================================================
   7. TESTIMONIALS CAROUSEL
   ========================================================================== */
function initTestimonialsCarousel() {
  const track = document.querySelector('.testimonials-track');
  const cards = document.querySelectorAll('.testimonial-card');
  const dotsContainer = document.querySelector('.carousel-dots');
  const prevBtn = document.querySelector('.carousel-prev');
  const nextBtn = document.querySelector('.carousel-next');

  if (!track || cards.length === 0) return;

  let currentIndex = 0;
  const totalSlides = cards.length;
  let autoplayTimer = null;

  // Build dots
  dotsContainer.innerHTML = '';
  cards.forEach((_, idx) => {
    const dot = document.createElement('button');
    dot.classList.add('dot-btn');
    dot.setAttribute('aria-label', `Ir al testimonio ${idx + 1}`);
    if (idx === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goToSlide(idx));
    dotsContainer.appendChild(dot);
  });

  const dots = dotsContainer.querySelectorAll('.dot-btn');

  function updateCarousel() {
    track.style.transform = `translateX(-${currentIndex * 100}%)`;
    dots.forEach((dot, idx) => {
      dot.classList.toggle('active', idx === currentIndex);
    });
  }

  function goToSlide(index) {
    currentIndex = index;
    updateCarousel();
    resetAutoplay();
  }

  function nextSlide() {
    currentIndex = (currentIndex + 1) % totalSlides;
    updateCarousel();
  }

  function prevSlide() {
    currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
    updateCarousel();
  }

  nextBtn?.addEventListener('click', () => {
    nextSlide();
    resetAutoplay();
  });

  prevBtn?.addEventListener('click', () => {
    prevSlide();
    resetAutoplay();
  });

  // Touch swipe support
  let touchStartX = 0;
  let touchEndX = 0;

  track.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  track.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    if (touchStartX - touchEndX > 50) {
      nextSlide();
      resetAutoplay();
    } else if (touchEndX - touchStartX > 50) {
      prevSlide();
      resetAutoplay();
    }
  }, { passive: true });

  // Autoplay
  function startAutoplay() {
    autoplayTimer = setInterval(nextSlide, 6500);
  }

  function resetAutoplay() {
    clearInterval(autoplayTimer);
    startAutoplay();
  }

  track.addEventListener('mouseenter', () => clearInterval(autoplayTimer));
  track.addEventListener('mouseleave', startAutoplay);

  startAutoplay();
}

/* ==========================================================================
   8. AMBIENCE & VIDEO EXPERIENCE MODAL
   ========================================================================== */
function initAmbienceExperience() {
  const modal = document.getElementById('video-modal');
  const openBtn = document.getElementById('open-experience-btn');
  const closeBtn = document.getElementById('video-modal-close');
  const soundBtn = document.getElementById('toggle-sound-btn');
  const canvas = document.getElementById('ambience-canvas');

  if (!modal || !openBtn || !canvas) return;

  let audioCtx = null;
  let isSoundPlaying = false;
  let oscillators = [];
  let animFrameId = null;

  // Open modal
  openBtn.addEventListener('click', () => {
    openModal(modal);
    startCanvasAnimation();
  });

  // Close modal
  const handleClose = () => {
    closeModal(modal);
    stopCanvasAnimation();
    if (isSoundPlaying) toggleSound();
  };

  closeBtn?.addEventListener('click', handleClose);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) handleClose();
  });

  // Sound toggle (Web Audio API Spa Harmonics)
  soundBtn?.addEventListener('click', toggleSound);

  function toggleSound() {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }

    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }

    if (!isSoundPlaying) {
      // Create soothing 432Hz ambient chord (Tibetan singing bowl tone)
      const freqs = [108, 216, 324, 432];
      oscillators = freqs.map((f, i) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(f, audioCtx.currentTime);

        // Low volume warmth
        gain.gain.setValueAtTime(0.04 / (i + 1), audioCtx.currentTime);

        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start();
        return { osc, gain };
      });

      isSoundPlaying = true;
      soundBtn.innerHTML = `
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
          <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path>
        </svg>
        <span>Silenciar Sonido Zen</span>
      `;
    } else {
      oscillators.forEach(({ osc, gain }) => {
        gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.4);
        setTimeout(() => osc.stop(), 400);
      });
      oscillators = [];
      isSoundPlaying = false;
      soundBtn.innerHTML = `
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
          <line x1="23" y1="9" x2="17" y2="15"></line>
          <line x1="17" y1="9" x2="23" y2="15"></line>
        </svg>
        <span>Activar Sonido Zen</span>
      `;
    }
  }

  // Canvas Water Caustics Relaxation Animation
  const ctx = canvas.getContext('2d');
  let t = 0;

  function resizeCanvas() {
    canvas.width = canvas.parentElement.clientWidth;
    canvas.height = canvas.parentElement.clientHeight;
  }

  function startCanvasAnimation() {
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    animateCanvas();
  }

  function stopCanvasAnimation() {
    if (animFrameId) cancelAnimationFrame(animFrameId);
    window.removeEventListener('resize', resizeCanvas);
  }

  function animateCanvas() {
    t += 0.015;
    const w = canvas.width;
    const h = canvas.height;

    // Background deep night spa gradient
    const bgGrad = ctx.createLinearGradient(0, 0, 0, h);
    bgGrad.addColorStop(0, '#06080b');
    bgGrad.addColorStop(1, '#020304');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, w, h);

    // Flowing water caustic waves with turquoise and amber glow
    for (let i = 0; i < 4; i++) {
      ctx.beginPath();
      const yOffset = h * 0.4 + i * 40;
      ctx.moveTo(0, yOffset);

      for (let x = 0; x <= w; x += 20) {
        const wave = Math.sin(x * 0.008 + t + i * 1.2) * 25 + Math.cos(x * 0.004 - t * 0.8) * 15;
        ctx.lineTo(x, yOffset + wave);
      }

      ctx.lineTo(w, h);
      ctx.lineTo(0, h);
      ctx.closePath();

      const waterGrad = ctx.createLinearGradient(0, yOffset, 0, h);
      if (i % 2 === 0) {
        waterGrad.addColorStop(0, `rgba(18, 230, 200, ${0.12 - i * 0.02})`);
        waterGrad.addColorStop(1, 'rgba(6, 12, 18, 0.4)');
      } else {
        waterGrad.addColorStop(0, `rgba(198, 161, 91, ${0.08 - i * 0.015})`);
        waterGrad.addColorStop(1, 'rgba(12, 10, 6, 0.3)');
      }

      ctx.fillStyle = waterGrad;
      ctx.fill();
    }

    // Candlelight flicker particles
    for (let p = 0; p < 8; p++) {
      const px = (w * 0.15 * p + Math.sin(t * 1.5 + p) * 20) % w;
      const py = h * 0.75 + Math.cos(t * 2 + p) * 10;
      const glow = ctx.createRadialGradient(px, py, 0, px, py, 25);
      glow.addColorStop(0, 'rgba(255, 230, 160, 0.7)');
      glow.addColorStop(0.5, 'rgba(198, 161, 91, 0.2)');
      glow.addColorStop(1, 'transparent');

      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(px, py, 25, 0, Math.PI * 2);
      ctx.fill();
    }

    animFrameId = requestAnimationFrame(animateCanvas);
  }
}

/* ==========================================================================
   9. TOAST NOTIFICATIONS SYSTEM
   ========================================================================== */
function showToast(message, type = 'info') {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `
    <div class="toast-icon">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
        <polyline points="22 4 12 14.01 9 11.01"></polyline>
      </svg>
    </div>
    <div class="toast-text">${message}</div>
  `;

  container.appendChild(toast);

  // Trigger animation
  requestAnimationFrame(() => {
    toast.classList.add('is-visible');
  });

  // Auto remove
  setTimeout(() => {
    toast.classList.remove('is-visible');
    setTimeout(() => toast.remove(), 300);
  }, 4500);
}

/* ==========================================================================
   10. BACK TO TOP
   ========================================================================== */
function initBackToTop() {
  const backBtn = document.querySelector('.back-to-top-btn');
  if (!backBtn) return;

  backBtn.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}
