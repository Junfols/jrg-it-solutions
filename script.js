/* ==========================================================================
   SITE_CONFIG — Edit your business details here in one place!
   ========================================================================== */
const SITE_CONFIG = {
  brandName: 'JRG IT SOLUTIONS',
  heroTitle: 'One-Stop IT Solution for Your Business',
  ceoName: 'JUAN DELA CRUZ — CEO / Owner',
  missionText:
    'To empower local communities with world-class, reliable, and affordable technology—from pure fiber internet and CCTV, to digital transformation and IT support.',
  visionText:
    "To be the region's leading technology partner, connecting homes and businesses to the future through innovation, integrity, and excellent service.",
  installFee: '₱2,500',
  mainOffice: 'Purok Sampaguita, Brgy. Poblacion, Your Municipality, Philippines 9100',
  branchOffice: 'National Highway, Brgy. Central, Nearby Town, Philippines 9103',
  phones: ['+63 900 123 4567', '+63 900 987 6543'],
  email: 'info@jrgitsolutions.com',
  coverageAreas: [
    'Poblacion',
    'Coastal Barangays',
    'Business District',
    'Alangilan',
    'Nearby Municipalities',
  ],
  coverageSummary: 'Poblacion, Coastal Barangays, Business District, and nearby municipalities.',
  social: {
    facebook: '#contact',
    website: '#top',
    youtube: '#contact',
  },
  plans: [
    {
      price: '₱1,000',
      period: '/mo',
      speed: 'Up to 25 Mbps',
      features: 'Unlimited Data · 24/7 Support · Fiber Optic Connection',
      value: 'Fiber Plan ₱1,000 (Up to 25 Mbps)',
      popular: false,
    },
    {
      price: '₱1,500',
      period: '/mo',
      speed: 'Up to 50 Mbps',
      features: 'Unlimited Data · 24/7 Support · Fiber Optic Connection',
      value: 'Fiber Plan ₱1,500 (Up to 50 Mbps)',
      popular: false,
    },
    {
      price: '₱2,000',
      period: '/mo',
      speed: 'Up to 100 Mbps',
      features: 'Unlimited Data · 24/7 Support · Fiber Optic Connection',
      value: 'Fiber Plan ₱2,000 (Up to 100 Mbps)',
      popular: true,
    },
    {
      price: '₱2,500',
      period: '/mo',
      speed: 'Up to 150 Mbps',
      features: 'Unlimited Data · 24/7 Support · Fiber Optic Connection',
      value: 'Fiber Plan ₱2,500 (Up to 150 Mbps)',
      popular: false,
    },
    {
      price: '₱3,000',
      period: '/mo',
      speed: 'Up to 200 Mbps',
      features: 'Unlimited Data · 24/7 Support · Fiber Optic Connection',
      value: 'Fiber Plan ₱3,000 (Up to 200 Mbps)',
      popular: false,
    },
    {
      price: 'Custom',
      period: '',
      speed: 'Enterprise/Biz plans—ask us',
      features: 'Unlimited Data · 24/7 Support · Fiber Optic Connection',
      value: 'Custom Enterprise / Business Plan',
      popular: false,
    },
  ],
  testimonials: [
    {
      name: 'Maria Gonzales',
      role: 'Home Fiber Subscriber',
      avatar: 'assets/avatar_maria.jpg',
      quote:
        'Super bilis ng installation at mabilis ang fiber internet. Thank you! Service is reliable even during heavy rain.',
    },
    {
      name: 'Enrico de la Cruz',
      role: 'Commercial Shop Owner',
      avatar: 'assets/avatar_enrico.jpg',
      quote:
        'Very responsive support team and the CCTV install was clean and reliable. Highly recommended for local businesses.',
    },
    {
      name: 'Jasmine Villamor',
      role: 'Resort & Office Manager',
      avatar: 'assets/avatar_jasmine.jpg',
      quote:
        'Our business software and office WiFi were delivered ahead of schedule. Thank you for the smooth transaction.',
    },
  ],
  activities: [
    { src: 'assets/activity_fiber.jpg', title: 'Residential Fiber Box Installation', category: 'fiber' },
    { src: 'assets/activity_cctv.jpg', title: 'Commercial CCTV Camera Mounting', category: 'cctv' },
    { src: 'assets/activity_software.jpg', title: 'Web & Software Development Team', category: 'it' },
    { src: 'assets/activity_router.jpg', title: 'Clean Dual-Band Router Setup', category: 'fiber' },
    { src: 'assets/activity_server.jpg', title: 'Enterprise Fiber Optic Rack', category: 'it' },
    { src: 'assets/activity_support.jpg', title: 'Small Business On-Site IT Support', category: 'it' },
    { src: 'assets/activity_splicing.jpg', title: 'Field Fusion Splicing & Testing', category: 'fiber' },
    { src: 'assets/activity_resort.jpg', title: 'Coastal Resort Outdoor WiFi AP', category: 'cctv' },
  ],
};

/* ==========================================================================
   Helper: apply SITE_CONFIG values across the DOM
   ========================================================================== */
function applyConfig() {
  document.title = `${SITE_CONFIG.brandName} — Fast Fiber Internet, CCTV & IT Services`;
  document.querySelectorAll('[data-config]').forEach((el) => {
    const key = el.dataset.config;
    if (SITE_CONFIG[key]) el.textContent = SITE_CONFIG[key];
  });

  const ceoCaption = document.getElementById('ceoCaption');
  if (ceoCaption) ceoCaption.textContent = SITE_CONFIG.ceoName;

  const installFeeText = document.getElementById('installFeeText');
  if (installFeeText) installFeeText.textContent = SITE_CONFIG.installFee;

  const contactPhones = document.getElementById('contactPhones');
  if (contactPhones) contactPhones.textContent = SITE_CONFIG.phones.join(' | ');

  const emailLink = document.getElementById('contactEmailLink');
  if (emailLink) {
    emailLink.textContent = SITE_CONFIG.email;
    emailLink.href = `mailto:${SITE_CONFIG.email}`;
  }

  const chatHeader = document.getElementById('chatHeaderTitle');
  if (chatHeader) chatHeader.textContent = `${SITE_CONFIG.brandName.split(' ')[0]} Live Chat`;

  const yearEl = document.getElementById('footerYear');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
}

/* ==========================================================================
   Header scroll elevation, mobile drawer & active link highlight
   ========================================================================== */
function initNavigation() {
  const header = document.getElementById('siteHeader');
  const toggle = document.getElementById('menuToggle');
  const drawer = document.getElementById('mobileDrawer');

  const onScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > 12);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (toggle && drawer) {
    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      drawer.classList.toggle('open', !open);
      drawer.setAttribute('aria-hidden', String(open));
    });

    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        toggle.setAttribute('aria-expanded', 'false');
        drawer.classList.remove('open');
        drawer.setAttribute('aria-hidden', 'true');
      });
    });
  }

  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  if ('IntersectionObserver' in window) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            navLinks.forEach((a) => {
              a.classList.toggle('active', a.getAttribute('href') === `#${id}`);
            });
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );
    sections.forEach((sec) => spy.observe(sec));
  }
}

/* ==========================================================================
   Scroll Reveal Animations
   ========================================================================== */
function initReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('visible'));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  els.forEach((el) => observer.observe(el));
}

/* ==========================================================================
   Render Fiber Plans & Pre-fill Contact Form
   ========================================================================== */
function selectServiceForQuote(serviceValue, customNote) {
  const serviceSelect = document.getElementById('contactService');
  const msgInput = document.getElementById('contactMessage');
  const contactSection = document.getElementById('contact');

  if (serviceSelect) {
    serviceSelect.value = serviceValue;
  }
  if (msgInput && customNote && !msgInput.value.trim()) {
    msgInput.value = customNote;
  }
  if (contactSection) {
    contactSection.scrollIntoView({ behavior: 'smooth' });
  }
  setTimeout(() => {
    document.getElementById('contactName')?.focus({ preventScroll: true });
  }, 550);
}

function initPlans() {
  const grid = document.getElementById('plansGrid');
  if (!grid) return;

  grid.innerHTML = SITE_CONFIG.plans
    .map(
      (plan) => `
      <article class="plan-card reveal${plan.popular ? ' popular' : ''}">
        ${plan.popular ? '<span class="plan-ribbon">Most Popular</span>' : ''}
        <p class="plan-price">${plan.price}${plan.period ? `<span class="plan-period">${plan.period}</span>` : ''}</p>
        <p class="plan-speed">${plan.speed}</p>
        <p class="plan-features">${plan.features}</p>
        <button type="button" class="btn btn-outline-soft btn-block" data-plan-value="${plan.value}" data-plan-label="${plan.price} (${plan.speed})">
          Apply for This Plan
        </button>
      </article>
    `
    )
    .join('');

  grid.querySelectorAll('button[data-plan-value]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const val = btn.dataset.planValue;
      const label = btn.dataset.planLabel;
      selectServiceForQuote(
        val,
        `Hi! I would like to apply for the ${label} plan. My barangay/municipality is: `
      );
    });
  });

  const cctvBtn = document.getElementById('cctvQuoteBtn');
  if (cctvBtn) {
    cctvBtn.addEventListener('click', () => {
      selectServiceForQuote(
        'CCTV Installation',
        'Hi! I would like a free quote for CCTV installation. Number of cameras needed: '
      );
    });
  }
}

/* ==========================================================================
   Testimonials Carousel
   ========================================================================== */
function initTestimonials() {
  const track = document.getElementById('testimonialTrack');
  const dotsWrap = document.getElementById('testimonialDots');
  const prevBtn = document.getElementById('testimonialPrev');
  const nextBtn = document.getElementById('testimonialNext');
  if (!track || !dotsWrap) return;

  const starSvg = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.3 6.2 20.4l1.1-6.5-4.7-4.6 6.5-.9L12 2.5z"/></svg>`;

  track.innerHTML = SITE_CONFIG.testimonials
    .map(
      (item) => `
      <div class="testimonial-slide">
        <img src="${item.avatar}" alt="${item.name}" class="testimonial-avatar">
        <h3 class="testimonial-name">${item.name}</h3>
        <p class="testimonial-role">${item.role}</p>
        <div class="testimonial-stars" aria-label="5 out of 5 stars">${starSvg.repeat(5)}</div>
        <blockquote class="testimonial-quote">&ldquo;${item.quote}&rdquo;</blockquote>
      </div>
    `
    )
    .join('');

  dotsWrap.innerHTML = SITE_CONFIG.testimonials
    .map(
      (_, i) =>
        `<button type="button" class="dot-btn${i === 0 ? ' active' : ''}" role="tab" aria-selected="${i === 0}" aria-label="Show testimonial ${i + 1}" data-index="${i}"></button>`
    )
    .join('');

  let current = 0;
  const total = SITE_CONFIG.testimonials.length;
  let timer = null;

  const goTo = (index) => {
    current = (index + total) % total;
    track.style.transform = `translateX(-${current * 100}%)`;
    dotsWrap.querySelectorAll('.dot-btn').forEach((dot, i) => {
      dot.classList.toggle('active', i === current);
      dot.setAttribute('aria-selected', String(i === current));
    });
  };

  const resetTimer = () => {
    clearInterval(timer);
    timer = setInterval(() => goTo(current + 1), 6500);
  };

  prevBtn?.addEventListener('click', () => {
    goTo(current - 1);
    resetTimer();
  });
  nextBtn?.addEventListener('click', () => {
    goTo(current + 1);
    resetTimer();
  });
  dotsWrap.querySelectorAll('.dot-btn').forEach((dot) => {
    dot.addEventListener('click', () => {
      goTo(Number(dot.dataset.index));
      resetTimer();
    });
  });

  const viewport = track.closest('.testimonial-carousel');
  viewport?.addEventListener('mouseenter', () => clearInterval(timer));
  viewport?.addEventListener('mouseleave', resetTimer);
  resetTimer();
}

/* ==========================================================================
   Company Activities Gallery (Filter + Pagination + Lightbox)
   ========================================================================== */
function initGallery() {
  const grid = document.getElementById('galleryGrid');
  const pagination = document.getElementById('galleryPagination');
  const filters = document.getElementById('galleryFilters');
  const lightbox = document.getElementById('galleryLightbox');
  const lbImg = document.getElementById('lightboxImage');
  const lbTitle = document.getElementById('lightboxTitle');
  const lbCounter = document.getElementById('lightboxCounter');
  if (!grid || !pagination || !lightbox) return;

  const PER_PAGE = 4;
  let activeFilter = 'all';
  let currentPage = 1;
  let filteredItems = [...SITE_CONFIG.activities];
  let activeLightboxIndex = 0;

  const openLightbox = (index) => {
    activeLightboxIndex = index;
    const item = filteredItems[activeLightboxIndex];
    lbImg.src = item.src;
    lbImg.alt = item.title;
    lbTitle.textContent = item.title;
    lbCounter.textContent = `${activeLightboxIndex + 1} / ${filteredItems.length}`;
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    lightbox.hidden = true;
    document.body.style.overflow = '';
  };

  const stepLightbox = (delta) => {
    activeLightboxIndex = (activeLightboxIndex + delta + filteredItems.length) % filteredItems.length;
    const item = filteredItems[activeLightboxIndex];
    lbImg.src = item.src;
    lbImg.alt = item.title;
    lbTitle.textContent = item.title;
    lbCounter.textContent = `${activeLightboxIndex + 1} / ${filteredItems.length}`;
  };

  // Preload all activity photos so filtering and page 2 render instantaneously
  SITE_CONFIG.activities.forEach((item) => {
    const pre = new Image();
    pre.src = item.src;
  });

  const renderGallery = () => {
    filteredItems =
      activeFilter === 'all'
        ? [...SITE_CONFIG.activities]
        : SITE_CONFIG.activities.filter((a) => a.category === activeFilter);

    const totalPages = Math.max(1, Math.ceil(filteredItems.length / PER_PAGE));
    if (currentPage > totalPages) currentPage = 1;

    const start = (currentPage - 1) * PER_PAGE;
    const slice = filteredItems.slice(start, start + PER_PAGE);

    grid.innerHTML = slice
      .map(
        (item, idx) => `
        <button type="button" class="gallery-item" data-lb-index="${start + idx}" aria-label="View ${item.title}">
          <img src="${item.src}" alt="${item.title}">
          <span class="gallery-item-overlay">${item.title}</span>
        </button>
      `
      )
      .join('');

    grid.querySelectorAll('.gallery-item').forEach((btn) => {
      btn.addEventListener('click', () => openLightbox(Number(btn.dataset.lbIndex)));
    });

    if (totalPages <= 1) {
      pagination.innerHTML = '';
      return;
    }

    let html = `<button type="button" class="page-btn" data-page="${currentPage - 1}" ${currentPage === 1 ? 'disabled' : ''}>Prev</button>`;
    for (let p = 1; p <= totalPages; p++) {
      html += `<button type="button" class="page-btn${p === currentPage ? ' active' : ''}" data-page="${p}" ${p === currentPage ? 'aria-current="page"' : ''}>${p}</button>`;
    }
    html += `<button type="button" class="page-btn" data-page="${currentPage + 1}" ${currentPage === totalPages ? 'disabled' : ''}>Next</button>`;
    pagination.innerHTML = html;

    pagination.querySelectorAll('.page-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = Number(btn.dataset.page);
        if (target >= 1 && target <= totalPages && target !== currentPage) {
          currentPage = target;
          renderGallery();
        }
      });
    });
  };

  filters?.querySelectorAll('.filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      filters.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeFilter = btn.dataset.filter;
      currentPage = 1;
      renderGallery();
    });
  });

  document.getElementById('lightboxClose')?.addEventListener('click', closeLightbox);
  document.getElementById('lightboxBackdrop')?.addEventListener('click', closeLightbox);
  document.getElementById('lightboxPrev')?.addEventListener('click', () => stepLightbox(-1));
  document.getElementById('lightboxNext')?.addEventListener('click', () => stepLightbox(1));

  document.addEventListener('keydown', (e) => {
    if (lightbox.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') stepLightbox(-1);
    if (e.key === 'ArrowRight') stepLightbox(1);
  });

  renderGallery();
}

/* ==========================================================================
   Contact Form (Client-side validation + instant feedback)
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('contactForm');
  const feedback = document.getElementById('formFeedback');
  if (!form || !feedback) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const phone = form.phone.value.trim();
    const service = form.service.value.trim();
    const message = form.message.value.trim();

    feedback.hidden = false;
    feedback.className = 'form-feedback';

    if (!name || !email || !message) {
      feedback.classList.add('error');
      feedback.textContent = 'Please complete your name, email address, and message before sending.';
      return;
    }

    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!emailOk) {
      feedback.classList.add('error');
      feedback.textContent = 'Please enter a valid email address.';
      return;
    }

    const refNo = `JRG-${Math.floor(100000 + Math.random() * 900000)}`;
    const serviceSummary = service ? ` regarding ${service}` : '';
    feedback.classList.add('success');
    feedback.textContent = `Thank you, ${name}! Your inquiry (${refNo})${serviceSummary} has been received in this demo preview. Connect this form to PHP, Formspree, or your email API to receive live submissions${phone ? ` (contact noted: ${phone})` : ''}.`;
    form.reset();
  });
}

/* ==========================================================================
   Live Chat Bot Widget
   ========================================================================== */
function initChat() {
  const launcher = document.getElementById('chatLauncher');
  const panel = document.getElementById('chatPanel');
  const closeBtn = document.getElementById('chatClose');
  const messages = document.getElementById('chatMessages');
  const form = document.getElementById('chatForm');
  const input = document.getElementById('chatInput');
  const quickReplies = document.getElementById('chatQuickReplies');
  if (!launcher || !panel || !messages) return;

  let initialized = false;

  const addBubble = (text, who) => {
    const div = document.createElement('div');
    div.className = `chat-bubble ${who}`;
    div.textContent = text;
    messages.appendChild(div);
    messages.scrollTop = messages.scrollHeight;
  };

  const replyFor = (raw) => {
    const q = raw.toLowerCase();
    if (q.includes('plan') || q.includes('price') || q.includes('mbps') || q.includes('rate') || q.includes('pila')) {
      return (
        'Fiber Optic Plans (Unlimited Data):\n' +
        '• ₱1,000/mo — Up to 25 Mbps\n' +
        '• ₱1,500/mo — Up to 50 Mbps\n' +
        '• ₱2,000/mo — Up to 100 Mbps\n' +
        '• ₱2,500/mo — Up to 150 Mbps\n' +
        '• ₱3,000/mo — Up to 200 Mbps\n' +
        '• Custom Enterprise plans available!'
      );
    }
    if (q.includes('install') || q.includes('fee')) {
      return `One-time installation fee is ${SITE_CONFIG.installFee} for standard installs. Site assessment may apply for special long-distance fiber runs.`;
    }
    if (q.includes('cover') || q.includes('area') || q.includes('location') || q.includes('asa')) {
      return `Coverage Areas: ${SITE_CONFIG.coverageAreas.join(', ')}. Send your barangay/municipality in the Contact form to confirm exact line availability!`;
    }
    if (q.includes('cctv') || q.includes('camera')) {
      return 'CCTV Installation pricing depends on camera/channel count and site layout. Tap "Get a Free Quote" in the CCTV banner so we can send an estimate.';
    }
    if (q.includes('apply') || q.includes('order') || q.includes('taod') || q.includes('kuha')) {
      return 'To apply, scroll down to the Contact Us form (or click "Apply for This Plan" on any card) and include your name, phone number, and barangay!';
    }
    if (q.includes('contact') || q.includes('phone') || q.includes('number') || q.includes('email')) {
      return `Call/Text: ${SITE_CONFIG.phones.join(' | ')}\nEmail: ${SITE_CONFIG.email}`;
    }
    if (q.includes('messenger') || q.includes('fb') || q.includes('facebook')) {
      return 'Connect your official Facebook Page / Messenger link inside SITE_CONFIG in script.js so visitors can message you directly!';
    }
    return 'Thanks for reaching out! Ask me about Plans, Install Fee, Coverage, CCTV, Apply, or Contact details.';
  };

  const setOpen = (open) => {
    panel.hidden = !open;
    launcher.setAttribute('aria-expanded', String(open));
    if (open && !initialized) {
      initialized = true;
      addBubble(
        `Hi! I'm the ${SITE_CONFIG.brandName.split(' ')[0]} assistant. Ask about Plans, Install Fee, Coverage, Apply, or Contact.`,
        'bot'
      );
    }
    if (open) {
      setTimeout(() => input?.focus(), 100);
    }
  };

  launcher.addEventListener('click', () => setOpen(panel.hidden));
  closeBtn?.addEventListener('click', () => setOpen(false));

  quickReplies?.querySelectorAll('.chip-btn').forEach((chip) => {
    chip.addEventListener('click', () => {
      const label = chip.textContent;
      addBubble(label, 'user');
      setTimeout(() => addBubble(replyFor(chip.dataset.reply || label), 'bot'), 220);
    });
  });

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    addBubble(text, 'user');
    input.value = '';
    setTimeout(() => addBubble(replyFor(text), 'bot'), 260);
  });
}

/* ==========================================================================
   Compact Visitor Status Widget (localStorage demo counter)
   ========================================================================== */
function initVisitorWidget() {
  const toggle = document.getElementById('visitorToggle');
  const details = document.getElementById('visitorDetails');
  const pillText = document.getElementById('visitorPillText');
  const totalEl = document.getElementById('visitorTotal');
  const onlineEl = document.getElementById('visitorOnline');
  const areaEl = document.getElementById('visitorArea');
  if (!toggle || !details) return;

  const baseVisits = 3142;
  let stored = Number(localStorage.getItem('jrg_demo_visits') || baseVisits);
  if (!sessionStorage.getItem('jrg_session_counted')) {
    stored += 1;
    sessionStorage.setItem('jrg_session_counted', '1');
    localStorage.setItem('jrg_demo_visits', String(stored));
  }

  const online = 2;
  const formatted = stored.toLocaleString();
  if (pillText) pillText.textContent = `${online} online · ${formatted} visits`;
  if (totalEl) totalEl.textContent = formatted;
  if (onlineEl) onlineEl.textContent = String(online);
  if (areaEl) areaEl.textContent = SITE_CONFIG.coverageAreas[0] || 'Local Area';

  toggle.addEventListener('click', () => {
    const open = details.hidden;
    details.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
  });
}

/* ==========================================================================
   Boot
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  applyConfig();
  initPlans();
  initTestimonials();
  initGallery();
  initNavigation();
  initReveal();
  initContactForm();
  initChat();
  initVisitorWidget();
});
