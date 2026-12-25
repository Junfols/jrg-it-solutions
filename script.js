/* ==========================================================================
   SITE_CONFIG — Edit all JRG IT SOLUTIONS details here in one place!
   ========================================================================== */
const SITE_CONFIG = {
  brandName: 'JRG IT SOLUTIONS',
  eyebrow: 'Technology & Systems Engineering',
  heroTitle: 'Practical technology built for real work.',
  heroLead:
    'JRG IT SOLUTIONS designs custom web and software platforms, repairs and maintains hardware, builds clean office networks, and delivers smart solar electronics—backed by direct local IT support.',
  ownerName: 'Jungie Rafols Gomez',
  ownerTitle: 'Founder & Lead IT Specialist',
  ownerBio:
    'Direct accountability on every job—whether we are building a custom system for a local office, troubleshooting a mission-critical laptop, or wiring a clean business network in Camiguin and beyond.',
  missionText:
    'To equip local businesses, LGUs, and households with reliable software, honest hardware servicing, structured networks, and practical smart energy solutions—without unnecessary complexity.',
  visionText:
    "To be the community's most trusted engineering partner for everyday technology—known for neat craftsmanship, transparent advice, and responsive long-term support.",
  mainOffice: 'Bug-ong, Mambajao, Camiguin, Philippines',
  phones: ['0956 459 6949'],
  email: 'zemogz2015@gmail.com',
  coverageSummary: 'Mambajao, Camiguin & nearby municipalities — plus nationwide remote software/IT support.',
  social: {
    facebook: 'https://www.facebook.com/share/1FPpg2tPck/',
    website: '#top',
  },
  services: [
    {
      index: '01',
      title: 'Web & Software Development',
      desc: 'Custom websites, internal portals, booking tools, and business applications built for speed, security, and straightforward upkeep.',
      tags: ['Websites', 'Custom Apps', 'API & Hosting'],
      icon: `<polyline points="8 7 3 12 8 17"/><polyline points="16 7 21 12 16 17"/><line x1="14" y1="5" x2="10" y2="19"/>`,
    },
    {
      index: '02',
      title: 'PC / Laptop Repair & Hardware Maintenance',
      desc: 'Accurate diagnostics, SSD & RAM upgrades, thermal servicing, OS installation, and preventive maintenance for offices and personal units.',
      tags: ['Diagnostics', 'Upgrades', 'Office PM'],
      icon: `<rect x="3" y="4" width="18" height="12" rx="2"/><line x1="2" y1="20" x2="22" y2="20"/>`,
    },
    {
      index: '03',
      title: 'Networking & Structured Cabling',
      desc: 'Neat LAN layouts, router and switch rack dressing, business mesh WiFi, and reliable access point deployments with labeled cabling.',
      tags: ['Structured LAN', 'Rack Setup', 'Mesh WiFi'],
      icon: `<rect x="3" y="3" width="6" height="6" rx="1"/><rect x="15" y="3" width="6" height="6" rx="1"/><rect x="9" y="15" width="6" height="6" rx="1"/><path d="M6 9v3h12V9M12 12v3"/>`,
    },
    {
      index: '04',
      title: 'POS, Business & LGU Systems',
      desc: 'Tailored point-of-sale counters, inventory and billing software, records tracking, and practical citizen-facing digital systems.',
      tags: ['POS Setup', 'Inventory', 'LGU Workflows'],
      icon: `<rect x="3" y="4" width="18" height="16" rx="2"/><line x1="3" y1="10" x2="21" y2="10"/><line x1="9" y1="10" x2="9" y2="20"/>`,
    },
    {
      index: '05',
      title: 'IT Support & Consulting',
      desc: 'Responsive on-site and remote troubleshooting, hardware procurement guidance, data backups, security hygiene, and team training.',
      tags: ['Helpdesk', 'Backups', 'Advisory'],
      icon: `<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 0 1 4.6 1.3c0 1.7-2.1 2-2.1 3.7"/><circle cx="12" cy="17.5" r=".7" fill="currentColor" stroke="none"/>`,
    },
    {
      index: '06',
      title: 'Solar / Smart Tech & Electronics',
      desc: 'Practical backup power integration, solar-assisted setups, battery and inverter monitoring, and smart electronics configuration.',
      tags: ['Backup Power', 'Solar Ready', 'Smart Devices'],
      icon: `<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>`,
    },
  ],
  projects: [
    {
      src: 'assets/work_software.jpg',
      title: 'Custom Web & Workflow System',
      subtitle: 'Dashboard interface & internal process automation',
      category: 'software',
      label: 'Software & POS',
    },
    {
      src: 'assets/work_repair.jpg',
      title: 'Precision Laptop Servicing & Upgrade',
      subtitle: 'Full diagnostics, thermal maintenance & SSD/RAM tuning',
      category: 'hardware',
      label: 'Hardware & Repair',
    },
    {
      src: 'assets/work_cabling.jpg',
      title: 'Structured Network Rack Dressing',
      subtitle: 'Color-coded switch cabling & enterprise patch management',
      category: 'networking',
      label: 'Networking',
    },
    {
      src: 'assets/work_pos_support.jpg',
      title: 'Retail POS & Counter IT Deployment',
      subtitle: 'On-site terminal setup, router config & owner handover',
      category: 'software',
      label: 'Software & POS',
    },
    {
      src: 'assets/work_networking.jpg',
      title: 'Clean Wall-Mounted Wireless Setup',
      subtitle: 'Minimalist conduit routing for homes & small offices',
      category: 'networking',
      label: 'Networking',
    },
    {
      src: 'assets/work_smart_ap.jpg',
      title: 'Outdoor Smart Access Point Install',
      subtitle: 'Weather-conscious mounting for commercial & resort spaces',
      category: 'smart',
      label: 'Smart Tech',
    },
  ],
  testimonials: [
    {
      name: 'Maria Gonzales',
      role: 'Small Business Owner',
      avatar: 'assets/avatar_maria.jpg',
      quote:
        'Our laptops were revived quickly and the advice on upgrades was completely honest. Work feels much smoother now.',
    },
    {
      name: 'Enrico de la Cruz',
      role: 'Office Administrator',
      avatar: 'assets/avatar_enrico.jpg',
      quote:
        'Very neat structured cabling and dependable support whenever our team needs help with hardware or networking.',
    },
    {
      name: 'Jasmine Villamor',
      role: 'Operations Manager',
      avatar: 'assets/avatar_jasmine.jpg',
      quote:
        'Our custom business system and POS workflow were delivered ahead of schedule. Clear communication from start to finish.',
    },
  ],
};

/* ==========================================================================
   Apply SITE_CONFIG text values
   ========================================================================== */
function applyConfig() {
  document.title = `${SITE_CONFIG.brandName} — Software, Hardware, Networking & Smart Tech`;
  document.querySelectorAll('[data-config]').forEach((el) => {
    const key = el.dataset.config;
    if (SITE_CONFIG[key]) el.textContent = SITE_CONFIG[key];
  });

  const phonesEl = document.getElementById('contactPhones');
  if (phonesEl) {
    phonesEl.innerHTML = SITE_CONFIG.phones
      .map((num) => {
        const clean = num.replace(/\s+/g, '').replace(/^0/, '+63');
        return `<a href="tel:${clean}">${num}</a>`;
      })
      .join(' | ');
  }

  const emailLink = document.getElementById('contactEmailLink');
  if (emailLink) {
    emailLink.textContent = SITE_CONFIG.email;
    emailLink.href = `mailto:${SITE_CONFIG.email}`;
  }

  const fb = document.getElementById('socialFacebook');
  const web = document.getElementById('socialWebsite');
  const yt = document.getElementById('socialYoutube');
  if (fb && SITE_CONFIG.social.facebook) fb.href = SITE_CONFIG.social.facebook;
  if (web && SITE_CONFIG.social.website) web.href = SITE_CONFIG.social.website;
  if (yt && SITE_CONFIG.social.youtube) yt.href = SITE_CONFIG.social.youtube;

  const yearEl = document.getElementById('footerYear');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
}

/* ==========================================================================
   Render 6 Core Services + Sync Contact Dropdown
   ========================================================================== */
function jumpToContactWithService(serviceTitle) {
  const select = document.getElementById('contactService');
  const msg = document.getElementById('contactMessage');
  if (select) select.value = serviceTitle;
  if (msg && !msg.value.trim()) {
    msg.value = `Hi JRG IT SOLUTIONS! I would like to inquire about ${serviceTitle}. `;
  }
  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  setTimeout(() => document.getElementById('contactName')?.focus({ preventScroll: true }), 550);
}

function initServices() {
  const grid = document.getElementById('servicesGrid');
  const select = document.getElementById('contactService');
  if (!grid) return;

  grid.innerHTML = SITE_CONFIG.services
    .map(
      (svc) => `
      <article class="service-card reveal">
        <div class="service-top">
          <span class="service-index">${svc.index}</span>
          <svg class="service-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${svc.icon}</svg>
        </div>
        <h3>${svc.title}</h3>
        <p class="service-desc">${svc.desc}</p>
        <ul class="service-tags">
          ${svc.tags.map((t) => `<li>${t}</li>`).join('')}
        </ul>
        <button type="button" class="service-action" data-service="${svc.title}">
          <span>Request this service</span>
          <span aria-hidden="true">&rarr;</span>
        </button>
      </article>
    `
    )
    .join('');

  if (select) {
    SITE_CONFIG.services.forEach((svc) => {
      const opt = document.createElement('option');
      opt.value = svc.title;
      opt.textContent = svc.title;
      select.appendChild(opt);
    });
  }

  grid.querySelectorAll('.service-action').forEach((btn) => {
    btn.addEventListener('click', () => jumpToContactWithService(btn.dataset.service));
  });
}

/* ==========================================================================
   Selected Work Gallery + Filter + Lightbox
   ========================================================================== */
function initWorkGallery() {
  const grid = document.getElementById('workGrid');
  const filters = document.getElementById('workFilters');
  const lightbox = document.getElementById('workLightbox');
  const lbImg = document.getElementById('lightboxImage');
  const lbTitle = document.getElementById('lightboxTitle');
  const lbTag = document.getElementById('lightboxTag');
  const lbCounter = document.getElementById('lightboxCounter');
  if (!grid || !lightbox) return;

  // Preload all project images so filtering opens crisply
  SITE_CONFIG.projects.forEach((p) => {
    const pre = new Image();
    pre.src = p.src;
  });

  let activeFilter = 'all';
  let visibleList = [...SITE_CONFIG.projects];
  let lbIndex = 0;

  const updateLightbox = () => {
    const item = visibleList[lbIndex];
    lbImg.src = item.src;
    lbImg.alt = item.title;
    lbTitle.textContent = item.title;
    lbTag.textContent = item.label;
    lbCounter.textContent = `${lbIndex + 1} / ${visibleList.length}`;
  };

  const openLightbox = (index) => {
    lbIndex = index;
    updateLightbox();
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    lightbox.hidden = true;
    document.body.style.overflow = '';
  };

  const stepLightbox = (delta) => {
    lbIndex = (lbIndex + delta + visibleList.length) % visibleList.length;
    updateLightbox();
  };

  const render = () => {
    visibleList =
      activeFilter === 'all'
        ? [...SITE_CONFIG.projects]
        : SITE_CONFIG.projects.filter((p) => p.category === activeFilter);

    grid.innerHTML = visibleList
      .map(
        (item, idx) => `
        <button type="button" class="work-card" data-index="${idx}" aria-label="View ${item.title}">
          <div class="work-thumb">
            <img src="${item.src}" alt="${item.title}">
          </div>
          <div class="work-body">
            <span class="mono-tag">${item.label}</span>
            <h3>${item.title}</h3>
            <p>${item.subtitle}</p>
          </div>
        </button>
      `
      )
      .join('');

    grid.querySelectorAll('.work-card').forEach((card) => {
      card.addEventListener('click', () => openLightbox(Number(card.dataset.index)));
    });
  };

  filters?.querySelectorAll('.filter-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      filters.querySelectorAll('.filter-tab').forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      activeFilter = tab.dataset.filter;
      render();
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

  render();
}

/* ==========================================================================
   Testimonials Stack
   ========================================================================== */
function initTestimonials() {
  const wrap = document.getElementById('testimonialsStack');
  if (!wrap) return;

  const star = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.3 6.2 20.4l1.1-6.5-4.7-4.6 6.5-.9L12 2.5z"/></svg>`;
  wrap.innerHTML = SITE_CONFIG.testimonials
    .map(
      (item) => `
      <article class="quote-row">
        <div class="quote-stars" aria-label="5 out of 5 stars">${star.repeat(5)}</div>
        <p class="quote-text">&ldquo;${item.quote}&rdquo;</p>
        <div class="quote-author">
          <img src="${item.avatar}" alt="${item.name}" class="quote-avatar">
          <div>
            <span class="quote-name">${item.name}</span>
            <span class="quote-role">${item.role}</span>
          </div>
        </div>
      </article>
    `
    )
    .join('');
}

/* ==========================================================================
   Navigation, Scroll Spy & Reveal
   ========================================================================== */
function initNavigation() {
  const header = document.getElementById('siteHeader');
  const toggle = document.getElementById('menuToggle');
  const drawer = document.getElementById('mobileDrawer');

  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 10);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (toggle && drawer) {
    toggle.addEventListener('click', () => {
      const expanded = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!expanded));
      drawer.classList.toggle('open', !expanded);
      drawer.setAttribute('aria-hidden', String(expanded));
    });
    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        toggle.setAttribute('aria-expanded', 'false');
        drawer.classList.remove('open');
        drawer.setAttribute('aria-hidden', 'true');
      });
    });
  }

  const sections = Array.from(document.querySelectorAll('main section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const updateActiveNav = () => {
    const marker = window.scrollY + 140;
    let currentId = '';
    for (const sec of sections) {
      if (sec.offsetTop <= marker) currentId = sec.id;
    }
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24 && sections.length) {
      currentId = sections[sections.length - 1].id;
    }
    navLinks.forEach((a) => {
      a.classList.toggle('active', a.getAttribute('href') === `#${currentId}`);
    });
  };
  window.addEventListener('scroll', updateActiveNav, { passive: true });
  updateActiveNav();
}

function initReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('visible'));
    return;
  }
  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );
  els.forEach((el) => obs.observe(el));
}

/* ==========================================================================
   Contact Form Validation & Reference Confirmation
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
      feedback.textContent = 'Please fill in your name, email address, and project/issue details.';
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      feedback.classList.add('error');
      feedback.textContent = 'Please enter a valid email address.';
      return;
    }

    const ref = `JRG-${Math.floor(100000 + Math.random() * 900000)}`;
    feedback.classList.add('success');
    feedback.textContent = `Thank you, ${name}! Reference ${ref} recorded${service ? ` for ${service}` : ''}. (Demo preview — connect Formspree, PHP, or Firebase to receive live submissions${phone ? `; phone noted: ${phone}` : ''}.)`;
    form.reset();
  });
}

/* ==========================================================================
   Minimal Floating JRG Assistant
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

  let greeted = false;

  const addBubble = (text, who) => {
    const div = document.createElement('div');
    div.className = `chat-bubble ${who}`;
    div.textContent = text;
    messages.appendChild(div);
    messages.scrollTop = messages.scrollHeight;
  };

  const replyFor = (raw) => {
    const q = raw.toLowerCase();
    if (q.includes('service') || q.includes('offer') || q.includes('unsa')) {
      return (
        'JRG IT SOLUTIONS offers 6 core practices:\n' +
        '1. Web & Software Development\n' +
        '2. PC / Laptop Repair & Maintenance\n' +
        '3. Networking & Structured Cabling\n' +
        '4. POS, Business & LGU Systems\n' +
        '5. IT Support & Consulting\n' +
        '6. Solar / Smart Tech & Electronics'
      );
    }
    if (q.includes('software') || q.includes('web') || q.includes('pos') || q.includes('lgu') || q.includes('app')) {
      return 'We build custom websites, inventory/billing tools, POS setups, and LGU workflow systems. Send your requirements in the Contact section for a tailored quote.';
    }
    if (q.includes('repair') || q.includes('laptop') || q.includes('pc') || q.includes('hardware') || q.includes('ayo')) {
      return 'We handle diagnostics, SSD/RAM upgrades, thermal cleaning, OS setup, and preventive office maintenance. Share your device model and issue via the consultation form.';
    }
    if (q.includes('network') || q.includes('cable') || q.includes('cabling') || q.includes('wifi') || q.includes('lan')) {
      return 'We design clean office LAN layouts, switch/router racks, mesh WiFi, and neatly routed access points. Request a site assessment anytime.';
    }
    if (q.includes('solar') || q.includes('smart') || q.includes('battery') || q.includes('inverter')) {
      return 'We assist with practical backup power, solar-ready inverter/battery setups, and smart electronics configuration for homes and small offices.';
    }
    if (q.includes('contact') || q.includes('phone') || q.includes('email') || q.includes('number') || q.includes('address')) {
      return `Phone: ${SITE_CONFIG.phones.join(' | ')}\nEmail: ${SITE_CONFIG.email}\nOffice: ${SITE_CONFIG.mainOffice}`;
    }
    return 'Ask me about Services, Software / POS, PC Repair, Networking, Solar Tech, or Contact details—or use the consultation form below.';
  };

  const setOpen = (open) => {
    panel.hidden = !open;
    launcher.setAttribute('aria-expanded', String(open));
    if (open && !greeted) {
      greeted = true;
      addBubble('Hi! I am the JRG IT SOLUTIONS assistant. Ask about our services, software/POS systems, repairs, networking, or solar tech.', 'bot');
    }
    if (open) setTimeout(() => input?.focus(), 100);
  };

  launcher.addEventListener('click', () => setOpen(panel.hidden));
  closeBtn?.addEventListener('click', () => setOpen(false));

  quickReplies?.querySelectorAll('.chip-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const label = btn.textContent;
      addBubble(label, 'user');
      setTimeout(() => addBubble(replyFor(btn.dataset.reply || label), 'bot'), 200);
    });
  });

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = input.value.trim();
    if (!val) return;
    addBubble(val, 'user');
    input.value = '';
    setTimeout(() => addBubble(replyFor(val), 'bot'), 240);
  });
}

/* ==========================================================================
   Boot
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  applyConfig();
  initServices();
  initWorkGallery();
  initTestimonials();
  initNavigation();
  initReveal();
  initContactForm();
  initChat();
});
