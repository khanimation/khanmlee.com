/* khanmlee.com — Spatial 3D Emoji Avatar, Scroll Progress, Detail Sheets & Experience Accordion */
const DETAILS = {
  'family-mcp': {
    tag: 'Nov 2026, Open Source',
    title: 'family-mcp',
    hero: 'images/friendly-family-mcp-1280.jpg',
    lead: 'Write a shared family AI skill once in Markdown and run it across three protocols: Claude Desktop (MCP), code editors (ACP v1), and HTTP agent-to-agent (A2A v1.0).',
    points: [
      'Includes gcal-coordinator: schedules Google Calendar events, checks conflicts, and auto-invites family on keywords like soccer, school, or recital.',
      'Installs for family members in two minutes via npx inside Claude Desktop.',
      'Shares one runtime and permission boundary across MCP, ACP, and A2A clients.',
    ],
    stat: 'One family skill repository powering 3 agent protocols.',
    stack: ['Node.js', 'MCP', 'ACP v1', 'A2A v1.0', 'Claude Agent SDK', 'Google Calendar'],
    links: [
      { label: 'View on GitHub', href: 'https://github.com/khanimation/family-mcp', primary: true },
    ],
  },
  'school-grade-agent': {
    tag: 'Oct 2026, Claude Skill',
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
  'kids-gemini-apps': {
    tag: 'May 2026, Gemini AI Studio',
    title: "Madison's Drama Coach & 5 Words a Day",
    hero: 'images/friendly-drama-coach-1280.jpg',
    lead: 'Two focused Gemini AI Studio apps built for home learning—turning play rehearsal and daily ESOL vocabulary into simple daily habits.',
    points: [
      "Madison's Drama Coach: microphone-enabled rehearsal app for my 6-year-old's Storyland Idol play—cues lines, listens, records, and gives playful feedback.",
      '5 Words a Day: daily AI-generated ESOL worksheet for my 13-year-old niece with definitions, Vietnamese translations, writing prompts, and handwriting lines.',
    ],
    stat: 'Two single-purpose AI apps tailored to one learner each.',
    stack: ['TypeScript', 'React', 'Gemini AI Studio', 'Web Audio API', 'Vite'],
    links: [
      { label: 'Drama Coach repo', href: 'https://github.com/khanimation/Madison-s-Kindergarten-Drama-Coach', primary: true },
      { label: '5 Words repo', href: 'https://github.com/khanimation/thythy-english-5-words-a-day' },
      { label: 'Drama AI Studio', href: 'https://ai.studio/apps/6d5c85b5-04a2-46f7-bd3b-89cbf3eafc11' },
      { label: '5 Words AI Studio', href: 'https://ai.studio/apps/04772a03-9405-431e-bb80-a4d7c8f363fd' },
    ],
  },
  'car-garage': {
    tag: 'Aug 2025 – Apr 2026, Web, Swift iOS & Bot',
    title: 'Car Price Calculator & Garage Bot',
    hero: 'images/friendly-car-garage-1280.jpg',
    lead: 'A 50-state Out-the-Door car buying calculator (Google Sheet to live Web App to native Swift iOS) paired with a multimodal Gemini Telegram bot for household vehicle logs.',
    points: [
      'Car Calculator: starts from the true Out-the-Door total across all 50 states to cut through monthly-payment fog.',
      'Garage Maintenance Bot: text, voice-note, or snap a receipt or odometer photo in Telegram—Gemini extracts Date, Asset, Cost, and Mileage into Google Sheets for Tableau.',
    ],
    stat: '50-state live web tool, native iOS app, and hands-free vehicle logging.',
    stack: ['HTML/JS', 'Swift (iOS)', 'Python', 'Gemini API', 'Telegram Bot', 'Tableau'],
    links: [
      { label: 'Open Calculator', href: 'https://khanimation.github.io/car_buying_calculator/', primary: true },
      { label: 'Swift iOS repo', href: 'https://github.com/khanimation/iOS_car_buying_calculator' },
      { label: 'Garage Bot repo', href: 'https://github.com/khanimation/maintenance_tracker_bot' },
    ],
  },
  'bodyweight-viz': {
    tag: '2010 – 2025, Tableau Public',
    title: '15-Year YoYo Bodyweight Timeline',
    chartBanner: true,
    lead: '15 years of data. 1 year of execution. 33 lb gone. Treated daily intake like a P&L statement to break a decade-long yo-yo cycle in 2025.',
    points: [
      'Published an interactive 15-year longitudinal timeline on Tableau Public covering 2010 through 2025.',
      'Operating principles: Consistency over Intensity, Data over Emotion, and Adaptability.',
    ],
    stat: 'Down 33 lb in 2025—interactive dashboard published on Tableau Public.',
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
    tag: 'Off the Clock, Dad',
    title: 'Lemonade KPIs, Youth Coach & Tree Haus',
    hero: 'images/friendly-lemonade-820.jpg',
    lead: 'Analytics leader during the week—youth coach, backyard builder, and Chief Lemonade Officer on weekends.',
    points: [
      'Sweeties Lemonade Stand: $152.80 revenue, 62 cups lemonade, 22 cookies, 20 brownies, 14 popsicles, 13 yard signs, 5 payment rails, 11 kids, 6 moms, and 6 "Volun-told" dads.',
      'Plano Sports Authority Coach: PreK-3 Wildcats indoor soccer (1.25 stickers and 3 high fives/child, 7 min/game) and Paris Lions 12–13 Girls Volleyball (6–2 formation).',
      'Backyard Tree Haus: built a cedar treehouse for the kids ("2 dreams fulfilled: mine in building it and the kids to enjoy").',
    ],
    stat: 'Progress over perfection. Consistency over intensity. Data over emotion.',
    gallery: [
      { src: 'images/friendly-lemonade-600.jpg', alt: 'Sunlit glasses of lemonade' },
      { src: 'images/tree-haus-600.jpg', alt: 'Cedar backyard treehouse' },
      { src: 'images/khan-casual.jpg', alt: 'Khan Lee outdoors by the water in a Texas Rangers cap' },
    ],
    stack: ['Plano Sports Authority', 'AI Branding', 'KPI One-Pager', 'DIY Carpentry'],
    links: [
      { label: 'See Posts on LinkedIn', href: 'https://www.linkedin.com/in/khanmlee/', primary: true },
    ],
  },
};

(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const root = document.documentElement;
  const progressBar = document.querySelector('.scroll-progress');
  const avatarCard = document.getElementById('avatar-card');
  const avatarStage = document.getElementById('avatar-stage');
  const avatarBust = document.getElementById('avatar-bust');
  const revealEls = [...document.querySelectorAll('[data-reveal]')];
  const parallaxEls = [...document.querySelectorAll('[data-parallax]')];
  const healthTile = document.querySelector('[data-draw-chart]');

  // 1. Signature 2-layer 3D spatial tilt on the realistic emoji portrait
  if (avatarCard && avatarStage && !reduced) {
    avatarCard.addEventListener('pointermove', (e) => {
      const r = avatarCard.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      const rx = (0.5 - py) * 14;
      const ry = (px - 0.5) * 14;
      avatarStage.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
      if (avatarBust) {
        const bx = (px - 0.5) * 10;
        const by = (py - 0.5) * 8 - 3;
        avatarBust.style.transform = `translate3d(${bx.toFixed(1)}px, ${by.toFixed(1)}px, 28px)`;
      }
    });
    avatarCard.addEventListener('pointerleave', () => {
      avatarStage.style.transform = '';
      if (avatarBust) avatarBust.style.transform = '';
    });
  }

  // 2. Restrained stagger reveal on builds + scroll-drawn Apple Health curve
  if (reduced) {
    revealEls.forEach((el) => el.classList.add('is-shown'));
    healthTile?.classList.add('is-drawn');
  } else {
    root.classList.add('sfx-ready');
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add('is-shown');
          if (entry.target === healthTile) entry.target.classList.add('is-drawn');
          io.unobserve(entry.target);
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -3% 0px' }
    );
    revealEls.forEach((el) => io.observe(el));
    if (healthTile && !healthTile.hasAttribute('data-reveal')) io.observe(healthTile);

    requestAnimationFrame(() => {
      const vh = window.innerHeight;
      for (const el of revealEls) {
        if (el.getBoundingClientRect().top < vh * 0.96) el.classList.add('is-shown');
      }
      if (healthTile && healthTile.getBoundingClientRect().top < vh * 0.96) {
        healthTile.classList.add('is-drawn');
      }
    });
  }

  // 3. Scroll progress bar + subtle parallax
  let ticking = false;
  const updateScroll = () => {
    ticking = false;
    const y = window.scrollY || 0;
    const vh = window.innerHeight || 900;
    const max = Math.max(1, document.documentElement.scrollHeight - vh);
    if (progressBar) progressBar.style.transform = `scaleX(${Math.min(1, Math.max(0, y / max)).toFixed(4)})`;

    if (reduced) return;

    if (avatarStage && window.innerWidth >= 900 && !avatarCard?.matches(':hover')) {
      const p = Math.min(1, y / 420);
      avatarStage.style.transform = `translate3d(0, ${(-p * 10).toFixed(1)}px, 0) scale(${(1 - p * 0.03).toFixed(3)})`;
    }

    if (window.innerWidth >= 768) {
      for (const img of parallaxEls) {
        const box = img.parentElement?.getBoundingClientRect();
        if (!box || box.bottom < -40 || box.top > vh + 40) continue;
        const norm = (box.top + box.height / 2 - vh / 2) / (vh / 2 + box.height / 2);
        img.style.setProperty('--px-y', `${Math.max(-8, Math.min(8, norm * 8)).toFixed(2)}px`);
      }
    }
  };
  const onScroll = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(updateScroll);
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  updateScroll();

  // 4. Expandable Experience Accordion
  document.querySelectorAll('.role__btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const role = btn.closest('.role');
      const isOpen = role.dataset.open === 'true';
      role.dataset.open = String(!isOpen);
      btn.setAttribute('aria-expanded', String(!isOpen));
    });
  });

  // 5. Progressive-Disclosure Detail Sheet
  const backdrop = document.getElementById('sheet-backdrop');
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
        <div class="sheet__chart-banner">
          <span class="sheet__chart-num">−33 lb</span>
          <svg viewBox="0 0 460 106" style="width:100%;height:106px;overflow:visible" aria-hidden="true">
            <line x1="6" y1="22" x2="454" y2="22" stroke="#1d1d1f" stroke-opacity="0.07" stroke-dasharray="4 4"/>
            <line x1="6" y1="58" x2="454" y2="58" stroke="#1d1d1f" stroke-opacity="0.07" stroke-dasharray="4 4"/>
            <line x1="6" y1="94" x2="454" y2="94" stroke="#1d1d1f" stroke-opacity="0.09"/>
            <path d="M12 44 C48 24, 74 60, 112 34 C150 16, 178 56, 214 32 C252 14, 286 50, 326 26 C348 14, 368 26, 384 20" stroke="#a1a1aa" stroke-width="2.5" stroke-linecap="round" fill="none"/>
            <path d="M384 20 C406 40, 426 72, 446 92" stroke="#146c3a" stroke-width="3.5" stroke-linecap="round" fill="none"/>
            <circle cx="446" cy="92" r="6" fill="#146c3a"/>
          </svg>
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
    backdrop.classList.add('is-open');
    backdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    closeBtn?.focus();
  };

  const closeSheet = () => {
    if (!backdrop?.classList.contains('is-open')) return;
    backdrop.classList.remove('is-open');
    backdrop.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    lastTrigger?.focus();
  };

  document.querySelectorAll('[data-detail]').forEach((el) => {
    el.addEventListener('click', () => openSheet(el.dataset.detail, el));
  });
  closeBtn?.addEventListener('click', closeSheet);
  backdrop?.addEventListener('click', (e) => {
    if (e.target === backdrop) closeSheet();
  });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeSheet();
  });

  // 6. Copy email with exact action-matched confirmation
  const copyBtn = document.getElementById('copy-email');
  copyBtn?.addEventListener('click', async () => {
    const email = copyBtn.dataset.email;
    try {
      await navigator.clipboard.writeText(email);
      const orig = copyBtn.textContent;
      copyBtn.textContent = `Copied: ${email}`;
      setTimeout(() => (copyBtn.textContent = orig), 2600);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  });
})();
