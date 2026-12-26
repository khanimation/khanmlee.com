/* khanmlee.com — GSAP Motion Choreography, Interactive Mini-Demos & Swipe-to-Dismiss Sheet */
const DETAILS = {
  boothpass: {
    tag: 'Founder & Architect, getboothpass.com',
    title: 'BoothPass',
    bannerTitle: 'BoothPass',
    bannerSub: 'Cashless event wallets & QR ticketing for schools, PTAs, and community carnivals',
    lead: 'End-to-end event commerce platform built to replace paper tickets and cash boxes at school carnivals, PTAs, and church fundraisers—designed for volunteer speed and treasurer clarity.',
    points: [
      'Full-stack architecture: 5 TypeScript microservices + PWA (gateway, events, wallet, payments, raffle) backed by Neon Postgres and Stripe Connect.',
      'Bilingual English & Spanish guest and volunteer screens built for zero-friction event-day onboarding.',
      'Verified under simulated 100-user live crowd load testing with real-time booth redemption and prize reconciliation.',
    ],
    stat: 'Zero cash boxes. Instant QR ticket redemption. Real-time treasurer settlement.',
    stack: ['TypeScript', 'PWA', 'Microservices', 'Neon Postgres', 'Stripe Connect', 'Bilingual EN/ES'],
    links: [
      { label: 'Visit getboothpass.com', href: 'https://getboothpass.com', primary: true },
      { label: 'Connect on LinkedIn', href: 'https://www.linkedin.com/in/khanmlee/' },
    ],
  },
  'car-garage': {
    tag: 'Web, Native Swift iOS, Multimodal Bot',
    title: 'Out-the-Door Car Calculator & Garage Bot',
    hero: 'images/friendly-car-garage-1280.jpg',
    lead: 'Started as a personal Texas Google Sheet to cut through dealership monthly-payment fog—shipped as a 50-state web app with Sale Price/OTD toggle, a native Swift iOS app, and a Gemini Telegram garage bot.',
    points: [
      'Out-the-Door Calculator: toggle between Sale Price and true Out-the-Door total across all 50 states with tax, title, and doc fee breakdowns.',
      'Native Swift iOS app: built for quick negotiation right inside the dealership.',
      'Garage Maintenance Bot: text, voice-note, or snap a receipt or odometer photo in Telegram—Gemini extracts Date, Asset, Cost, and Mileage into Google Sheets for Tableau.',
    ],
    stat: '50-state live web tool, native iOS app, and hands-free vehicle telemetry.',
    stack: ['JavaScript', 'Swift (iOS)', 'Python', 'Gemini API', 'Telegram Bot', 'Tableau'],
    links: [
      { label: 'Open Live Calculator', href: 'https://khanimation.github.io/car_buying_calculator/', primary: true },
      { label: 'Web Repo', href: 'https://github.com/khanimation/car_buying_calculator' },
      { label: 'Swift iOS Repo', href: 'https://github.com/khanimation/iOS_car_buying_calculator' },
      { label: 'Garage Bot Repo', href: 'https://github.com/khanimation/maintenance_tracker_bot' },
    ],
  },
  'family-mcp': {
    tag: 'Open Source, Claude Agent SDK',
    title: 'family-mcp',
    hero: 'images/friendly-family-mcp-1280.jpg',
    lead: 'Write a shared family AI skill once in Markdown and run it across three protocols: Claude Desktop (MCP), code editors (ACP v1), and HTTP agent-to-agent (A2A v1.0).',
    points: [
      'Includes gcal-coordinator: schedules Google Calendar events, checks conflicts, and auto-invites family on keywords like soccer, school, or recital.',
      'Installs for family members in two minutes via npx inside Claude Desktop.',
      'Shares one runtime and permission boundary across MCP, ACP, and A2A clients.',
    ],
    stat: 'One family skill repository powering 3 agent interoperability protocols.',
    stack: ['Node.js', 'MCP', 'ACP v1', 'A2A v1.0', 'Claude Agent SDK', 'Google Calendar'],
    links: [
      { label: 'View on GitHub', href: 'https://github.com/khanimation/family-mcp', primary: true },
    ],
  },
  'school-grade-agent': {
    tag: 'Claude Skill, Parenting with AI',
    title: 'School Grade Agent',
    hero: 'images/friendly-school-agent-1280.jpg',
    lead: 'Triggered by school grade emails, Claude checks the portal, logs trends to Google Sheets, prints a weekly homework checklist, and emails one focused family digest.',
    points: [
      'Progress over perfection: anchors family conversations around checklists, tutoring hours, and steady habits.',
      'Built-in safety rules: never types passwords, ignores ungraded labels, and notifies only when posted scores move.',
      'Closes every digest with one encouragement line backed by an actual number.',
    ],
    stat: 'Helped lift 9th-grade Computer Science from 71.6 to 87.5.',
    stack: ['Claude Skills', 'Claude in Chrome', 'Gmail', 'Google Sheets'],
    links: [
      { label: 'View on GitHub', href: 'https://github.com/khanimation/school-grade-agent', primary: true },
    ],
  },
  'bodyweight-viz': {
    tag: '2010–2025, Tableau Public',
    title: '15-Year YoYo Bodyweight Timeline',
    chartBanner: true,
    lead: '15 years of data. 1 year of execution. 33 lb gone. Treated daily intake like a P&L statement to break a decade-long yo-yo cycle in 2025.',
    points: [
      'Published an interactive 15-year longitudinal timeline on Tableau Public covering 2010 through 2025.',
      'Operating principles: Consistency over Intensity, Data over Emotion, and Adaptability.',
    ],
    stat: 'Down 33 lb in 2025 — interactive dashboard published on Tableau Public.',
    stack: ['Tableau Public', 'Data Storytelling', 'Personal Analytics'],
    links: [
      {
        label: 'Open Tableau Public',
        href: 'https://public.tableau.com/app/profile/khanlee/viz/KhansYoYoBodyweightTimeline/KhansBodyweightTimeline',
        primary: true,
      },
    ],
  },
  'dad-life': {
    tag: 'Gemini Apps & Off the Clock',
    title: 'Kids AI Apps, Youth Coach & Tree Haus',
    hero: 'images/friendly-drama-coach-1280.jpg',
    lead: 'Home-cooked Gemini learning apps for the kids, youth soccer & volleyball coaching, lemonade stand KPIs, and backyard carpentry.',
    points: [
      "Madison's Drama Coach & 5 Words a Day: voice-activated kindergarten play rehearsal app and daily bilingual English/Vietnamese ESOL worksheets in Gemini AI Studio.",
      'Sweeties Lemonade Stand: $152.80 revenue, 62 cups lemonade, 22 cookies, 20 brownies, 14 popsicles, 13 yard signs, 5 payment rails, 11 kids, 6 moms, and 6 "Volun-told" dads.',
      'Plano Sports Authority Coach (PreK-3 Wildcats indoor soccer & Paris Lions 12–13 Girls Volleyball) and built a cedar Backyard Tree Haus for the kids.',
    ],
    stat: 'Progress over perfection. Consistency over intensity. Data over emotion.',
    gallery: [
      { src: 'images/friendly-lemonade-600.jpg', alt: 'Sunlit glasses of lemonade' },
      { src: 'images/tree-haus-600.jpg', alt: 'Cedar backyard treehouse' },
      { src: 'images/khan-casual.jpg', alt: 'Khan Lee outdoors by the water in a Texas Rangers cap' },
    ],
    stack: ['Gemini AI Studio', 'TypeScript', 'React', 'Plano Sports Authority', 'DIY Carpentry'],
    links: [
      { label: 'Drama Coach Repo', href: 'https://github.com/khanimation/Madison-s-Kindergarten-Drama-Coach', primary: true },
      { label: '5 Words Repo', href: 'https://github.com/khanimation/thythy-english-5-words-a-day' },
      { label: 'Posts on LinkedIn', href: 'https://www.linkedin.com/in/khanmlee/' },
    ],
  },
};

const init = () => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const hasGsap = typeof window.gsap !== 'undefined';

  // 1. GSAP Kinetic Impact Counters + Bulletproof Tile Choreography
  // Hero entrance runs via GPU CSS keyframes (zero JS-wait flash); GSAP drives counters, springs & scroll polish.
  if (hasGsap && !reduced) {
    const { gsap } = window;

    // Smooth tabular number count-up on hero metrics
    document.querySelectorAll('[data-count-to]').forEach((el) => {
      const target = parseFloat(el.dataset.countTo);
      const prefix = el.dataset.prefix || '';
      const suffix = el.dataset.suffix || '';
      const obj = { val: 0 };
      gsap.to(obj, {
        val: target,
        duration: 0.85,
        delay: 0.12,
        ease: 'power2.out',
        onUpdate: () => {
          el.textContent = `${prefix}${Math.round(obj.val)}${suffix}`;
        },
        onComplete: () => {
          el.textContent = `${prefix}${target}${suffix}`;
        },
      });
    });

    // Subtle lift-in on build cards when entering viewport (always visible by default, never hidden!)
    const tiles = [...document.querySelectorAll('[data-motion-card]')];
    const animated = new WeakSet();
    const revealTile = (tile, idx = 0) => {
      if (animated.has(tile)) return;
      animated.add(tile);
      gsap.fromTo(
        tile,
        { y: 12, scale: 0.985 },
        {
          y: 0,
          scale: 1,
          duration: 0.42,
          delay: Math.min(idx * 0.05, 0.2),
          ease: 'power3.out',
          clearProps: 'transform',
        }
      );
    };
    const tileIO = new IntersectionObserver(
      (entries) => {
        let batchIdx = 0;
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          revealTile(entry.target, batchIdx++);
          tileIO.unobserve(entry.target);
        }
      },
      { threshold: 0.08 }
    );
    tiles.forEach((tile) => tileIO.observe(tile));
  }

  // 2. Spring-Smoothed 2-Layer 3D Portrait Parallax (gsap.quickTo for physical inertia)
  const avatarCard = document.getElementById('avatar-card');
  const avatarStage = document.getElementById('avatar-stage');
  const avatarBust = document.getElementById('avatar-bust');
  if (avatarCard && avatarStage && finePointer && !reduced) {
    if (hasGsap) {
      const rxTo = window.gsap.quickTo(avatarStage, 'rotationX', { duration: 0.42, ease: 'power3.out' });
      const ryTo = window.gsap.quickTo(avatarStage, 'rotationY', { duration: 0.42, ease: 'power3.out' });
      const bxTo = avatarBust ? window.gsap.quickTo(avatarBust, 'x', { duration: 0.38, ease: 'power3.out' }) : null;
      const byTo = avatarBust ? window.gsap.quickTo(avatarBust, 'y', { duration: 0.38, ease: 'power3.out' }) : null;

      avatarCard.addEventListener('pointermove', (e) => {
        const r = avatarCard.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        rxTo(-py * 15);
        ryTo(px * 15);
        bxTo?.(px * 11);
        byTo?.(py * 9 - 2);
      });
      avatarCard.addEventListener('pointerleave', () => {
        rxTo(0);
        ryTo(0);
        bxTo?.(0);
        byTo?.(0);
      });
    }
  }

  // 3. Scroll Progress Bar + Viewport-Aware Motion Gating (Pause offscreen animations)
  const progressBar = document.querySelector('.scroll-progress');
  let scrollTick = false;
  const updateScroll = () => {
    scrollTick = false;
    const y = window.scrollY || 0;
    const max = Math.max(1, document.documentElement.scrollHeight - (window.innerHeight || 900));
    if (progressBar) progressBar.style.transform = `scaleX(${Math.min(1, Math.max(0, y / max)).toFixed(4)})`;
  };
  window.addEventListener('scroll', () => {
    if (!scrollTick) {
      scrollTick = true;
      requestAnimationFrame(updateScroll);
    }
  }, { passive: true });
  updateScroll();

  const motionCards = [...document.querySelectorAll('[data-motion-card]')];
  const bpTile = document.querySelector('.tile--boothpass');
  let bpTimer = null;
  let bpStep = 0;
  const bpTicketsEl = document.getElementById('bp-tickets');
  const bpEvents = [
    document.getElementById('bp-event-1'),
    document.getElementById('bp-event-2'),
    document.getElementById('bp-event-3'),
  ];
  const bpStates = [
    { tickets: '24 tickets', active: 0 },
    { tickets: '21 tickets', active: 1 },
    { tickets: '19 tickets', active: 2 },
  ];

  const startBoothPassLoop = () => {
    if (reduced || bpTimer) return;
    bpTimer = setInterval(() => {
      bpStep = (bpStep + 1) % bpStates.length;
      const st = bpStates[bpStep];
      if (bpTicketsEl) bpTicketsEl.textContent = st.tickets;
      bpEvents.forEach((el, idx) => el?.classList.toggle('bp-event--active', idx === st.active));
    }, 2400);
  };
  const stopBoothPassLoop = () => {
    if (bpTimer) {
      clearInterval(bpTimer);
      bpTimer = null;
    }
  };

  if (reduced) {
    motionCards.forEach((el) => el.classList.add('is-visible', 'is-drawn'));
  } else {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          entry.target.classList.toggle('is-visible', entry.isIntersecting);
          if (entry.isIntersecting) {
            entry.target.classList.add('is-drawn');
          }
          if (entry.target === bpTile) {
            entry.isIntersecting ? startBoothPassLoop() : stopBoothPassLoop();
          }
        }
      },
      { threshold: 0.15 }
    );
    motionCards.forEach((el) => io.observe(el));
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stopBoothPassLoop();
      else if (bpTile?.classList.contains('is-visible')) startBoothPassLoop();
    });
  }

  // 4. Interactive Out-the-Door Car Calculator Mini-Widget (Live Toggle Inside Card)
  const otdTabs = [...document.querySelectorAll('[data-otd-mode]')];
  const otdLabel = document.getElementById('otd-label');
  const otdTotal = document.getElementById('otd-total');
  const otdBar = document.getElementById('otd-bar-base');
  const otdSubA = document.getElementById('otd-sub-a');
  const otdSubB = document.getElementById('otd-sub-b');
  const otdModes = {
    otd: {
      label: 'True Out-the-Door',
      total: '$36,842',
      scale: 'scaleX(0.928)',
      color: 'var(--ink)',
      subA: 'Vehicle $34,200',
      subB: 'Tax & fees $2,642',
    },
    sale: {
      label: 'Target Sale Price',
      total: '$34,200',
      scale: 'scaleX(0.84)',
      color: 'var(--green)',
      subA: 'Budget $36,842 OTD',
      subB: 'TX 6.25% + $495 doc',
    },
  };
  otdTabs.forEach((tab) => {
    tab.addEventListener('click', (e) => {
      e.stopPropagation();
      const mode = otdModes[tab.dataset.otdMode];
      if (!mode) return;
      otdTabs.forEach((t) => t.classList.toggle('is-active', t === tab));
      if (otdTotal) {
        otdTotal.classList.add('is-swapping');
        setTimeout(() => {
          otdTotal.textContent = mode.total;
          if (otdLabel) otdLabel.textContent = mode.label;
          if (otdBar) {
            otdBar.style.transform = mode.scale;
            otdBar.style.backgroundColor = mode.color;
          }
          if (otdSubA) otdSubA.textContent = mode.subA;
          if (otdSubB) otdSubB.textContent = mode.subB;
          otdTotal.classList.remove('is-swapping');
        }, 90);
      }
    });
  });

  // 5. Stack Dock: Skip tooltip delay on subsequent adjacent hovers (emil-design-eng)
  const dock = document.getElementById('stack-dock');
  if (dock && finePointer) {
    let warmTimer = null;
    dock.addEventListener('pointerenter', () => {
      warmTimer = setTimeout(() => dock.classList.add('is-warm'), 160);
    });
    dock.addEventListener('pointerleave', () => {
      clearTimeout(warmTimer);
      dock.classList.remove('is-warm');
    });
  }

  // 6. Expandable Track Record Accordion
  document.querySelectorAll('.role__btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const role = btn.closest('.role');
      const isOpen = role.dataset.open === 'true';
      role.dataset.open = String(!isOpen);
      btn.setAttribute('aria-expanded', String(!isOpen));
    });
  });

  // 7. Swipe-to-Dismiss Apple Detail Sheet (1:1 Track Phase + Velocity Release Phase)
  const backdrop = document.getElementById('sheet-backdrop');
  const sheet = document.getElementById('sheet-panel');
  const dragZone = document.getElementById('sheet-drag-zone');
  const closeBtn = document.getElementById('sheet-close');
  const heroWrap = document.getElementById('sheet-hero-wrap');
  const tagEl = document.getElementById('sheet-tag');
  const titleEl = document.getElementById('sheet-title');
  const leadEl = document.getElementById('sheet-lead');
  const listEl = document.getElementById('sheet-list');
  const statEl = document.getElementById('sheet-stat');
  const galleryEl = document.getElementById('sheet-gallery');
  const chipsEl = document.getElementById('sheet-chips');
  const linksEl = document.getElementById('sheet-links');
  let lastTrigger = null;

  const openSheet = (id, trigger) => {
    const d = DETAILS[id];
    if (!d || !backdrop) return;
    lastTrigger = trigger;
    if (d.chartBanner) {
      heroWrap.innerHTML = `
        <div class="sheet__banner">
          <span class="sheet__banner-num">−33 lb</span>
          <svg viewBox="0 0 460 100" style="width:100%;height:100px;overflow:visible" aria-hidden="true">
            <line x1="6" y1="20" x2="454" y2="20" stroke="#1d1d1f" stroke-opacity="0.07" stroke-dasharray="4 4"/>
            <line x1="6" y1="54" x2="454" y2="54" stroke="#1d1d1f" stroke-opacity="0.07" stroke-dasharray="4 4"/>
            <line x1="6" y1="88" x2="454" y2="88" stroke="#1d1d1f" stroke-opacity="0.09"/>
            <path d="M12 40 C48 20, 74 56, 112 30 C150 12, 178 52, 214 28 C252 10, 286 46, 326 22 C348 10, 368 22, 384 16" stroke="#a1a1aa" stroke-width="2.5" stroke-linecap="round" fill="none"/>
            <path d="M384 16 C406 36, 426 68, 446 88" stroke="#146c3a" stroke-width="3.5" stroke-linecap="round" fill="none"/>
            <circle cx="446" cy="88" r="6" fill="#146c3a"/>
          </svg>
        </div>`;
    } else if (d.bannerTitle) {
      heroWrap.innerHTML = `
        <div class="sheet__banner">
          <span class="sheet__banner-num">${d.bannerTitle}</span>
          <span class="sheet__banner-sub">${d.bannerSub}</span>
        </div>`;
    } else {
      heroWrap.innerHTML = `<img src="${d.hero}" alt="${d.title}">`;
    }
    tagEl.textContent = d.tag;
    titleEl.textContent = d.title;
    leadEl.textContent = d.lead;
    listEl.innerHTML = d.points.map((p) => `<li>${p}</li>`).join('');
    statEl.textContent = d.stat;
    if (d.gallery) {
      galleryEl.hidden = false;
      galleryEl.innerHTML = d.gallery.map((g) => `<img src="${g.src}" alt="${g.alt}" loading="lazy">`).join('');
    } else {
      galleryEl.hidden = true;
      galleryEl.innerHTML = '';
    }
    chipsEl.innerHTML = d.stack.map((s) => `<span class="sheet__chip">${s}</span>`).join('');
    linksEl.innerHTML = d.links
      .map(
        (l) =>
          `<a class="btn ${l.primary ? 'btn--primary' : 'btn--secondary'}" href="${l.href}" target="_blank" rel="noreferrer">${l.label}</a>`
      )
      .join('');
    if (sheet) sheet.style.transform = '';
    backdrop.style.opacity = '';
    backdrop.classList.add('is-open');
    backdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    closeBtn?.focus();
  };

  const closeSheet = () => {
    if (!backdrop?.classList.contains('is-open')) return;
    if (sheet) sheet.style.transform = '';
    backdrop.style.opacity = '';
    backdrop.classList.remove('is-open');
    backdrop.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    lastTrigger?.focus();
  };

  // Support both click and keyboard Enter/Space on interactive tile cards
  document.querySelectorAll('[data-detail]').forEach((el) => {
    el.addEventListener('click', (e) => {
      if (e.target.closest('[data-stop-card]')) return;
      openSheet(el.dataset.detail, el);
    });
    el.addEventListener('keydown', (e) => {
      if (e.target.closest('[data-stop-card]')) return;
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openSheet(el.dataset.detail, el);
      }
    });
  });

  // Mobile 1:1 swipe-to-dismiss gesture (gestures skill: track phase = direct transform, release = velocity check)
  if (dragZone && sheet && backdrop) {
    let dragging = false;
    let startY = 0;
    let startTime = 0;
    let lastDy = 0;

    dragZone.addEventListener('pointerdown', (e) => {
      if (dragging) return;
      dragging = true;
      startY = e.clientY;
      startTime = performance.now();
      lastDy = 0;
      dragZone.setPointerCapture(e.pointerId);
      sheet.classList.add('is-dragging');
    });
    dragZone.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const raw = e.clientY - startY;
      // Rubber-band damping upward, 1:1 downward
      lastDy = raw < 0 ? raw * 0.2 : raw;
      sheet.style.transform = `translateY(${lastDy.toFixed(1)}px)`;
    });
    const endDrag = () => {
      if (!dragging) return;
      dragging = false;
      sheet.classList.remove('is-dragging');
      const dt = Math.max(1, performance.now() - startTime);
      const velocity = lastDy / dt; // px/ms
      if (lastDy > 110 || velocity > 0.35) {
        closeSheet();
      } else {
        sheet.style.transform = '';
      }
    };
    dragZone.addEventListener('pointerup', endDrag);
    dragZone.addEventListener('pointercancel', endDrag);
  }

  closeBtn?.addEventListener('click', closeSheet);
  backdrop?.addEventListener('click', (e) => {
    if (e.target === backdrop) closeSheet();
  });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeSheet();
  });

  // 8. Copy email with blur-masked crossfade (emil-design-eng)
  const copyBtn = document.getElementById('copy-email');
  const copyLabel = document.getElementById('copy-email-label');
  const swapLabel = (text) => {
    if (!copyLabel) return;
    copyLabel.classList.add('is-swapping');
    setTimeout(() => {
      copyLabel.textContent = text;
      copyLabel.classList.remove('is-swapping');
    }, 100);
  };
  copyBtn?.addEventListener('click', async () => {
    const email = copyBtn.dataset.email;
    try {
      await navigator.clipboard.writeText(email);
      swapLabel(`Copied: ${email}`);
      setTimeout(() => swapLabel('Email'), 2600);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  });
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init, { once: true });
} else {
  init();
}
