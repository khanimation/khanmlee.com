/* khanmlee.com — Scroll-Driven Money Tickers, Compute Reduction, Flight Arc & Interactive Demos */
const DETAILS = {
  'imessage-hub': {
    tag: 'Open Source · macOS MCP Server & 24/7 Local Daemon',
    title: 'iMessage Hub',
    imsgBanner: true,
    lead: 'A 24/7 local macOS iMessage MCP server, shared SQLite + Markdown memory vault, and prompt-injection-hardened approval gateway connecting Antigravity, Claude, Cursor, Codex, ChatGPT, and Gemini to iMessage.',
    points: [
      'Pennies a month or $0 local: runs 24/7 on a MacBook kept awake with Amphetamine using Gemini 3.1 Flash-Lite (~$0.05/mo, private Paid Tier) or toggles to 100% local Ollama in one click.',
      '19 MCP tools across every AI client: read/search threads with Apple Contact resolution, extract calendar events & reminders, retain shared context, and draft/send via imsg.',
      'Defense-in-depth security: local 2FA/OTP redaction, zero-tool quarantined background extraction, SHA-256 draft verification, and a session-aware send gate that forces a native macOS approval dialog whenever external texts were read.',
      'One-command install: `curl -fsSL https://raw.githubusercontent.com/khanimation/imessage-hub/main/install.sh | bash` + universal Agent Skill (`npx skills add khanimation/imessage-hub`).',
    ],
    stat: '19 MCP tools · 6 AI clients auto-configured · ~$0.05/mo on Gemini or $0 local Ollama.',
    stack: ['Python', 'MCP', 'Gemini 3.1 Flash-Lite', 'Ollama', 'Claude', 'Cursor', 'Codex', 'SQLite FTS5', 'macOS'],
    links: [
      { label: 'View on GitHub', href: 'https://github.com/khanimation/imessage-hub', primary: true },
      { label: 'Watch LinkedIn Demo', href: 'https://www.linkedin.com/feed/update/urn:li:ugcPost:7543145059781652480/' },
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

  // 1. GSAP Kinetic Counters + Bespoke Scroll-Scrubbed Money, Compute, Speed & Arc Animations
  if (hasGsap && !reduced) {
    const { gsap, ScrollTrigger } = window;
    if (ScrollTrigger) gsap.registerPlugin(ScrollTrigger);

    // Hero kinetic tabular counters
    document.querySelectorAll('[data-count-to]').forEach((el) => {
      const target = parseFloat(el.dataset.countTo);
      const prefix = el.dataset.prefix || '';
      const suffix = el.dataset.suffix || '';
      const obj = { val: 0 };
      gsap.to(obj, {
        val: target,
        duration: 0.85,
        delay: 0.1,
        ease: 'power2.out',
        onUpdate: () => { el.textContent = `${prefix}${Math.round(obj.val)}${suffix}`; },
        onComplete: () => { el.textContent = `${prefix}${target}${suffix}`; },
      });
    });

    if (ScrollTrigger) {
      // A. Hero portrait 2-layer scroll parallax
      const stage = document.getElementById('avatar-stage');
      const orb = document.getElementById('avatar-orb');
      if (stage && orb) {
        gsap.to(stage, {
          y: -26, scale: 0.94, ease: 'none',
          scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 0.55 },
        });
        gsap.to(orb, {
          y: 12, ease: 'none',
          scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 0.55 },
        });
      }

      // B. Scroll-scrubbed rolling dollar & speed tickers ($180k->$17k, 12d->2d, $1M->$4M, $0->$10M+, $0.4M->$2.4M, +$1.65M/mo, 71.6->87.5)
      document.querySelectorAll('[data-scrub-num]').forEach((el) => {
        const [fromStr, toStr, prefix = '', decimalsStr = '', suffix = ''] = el.dataset.scrubNum.split(',');
        const fromVal = parseFloat(fromStr);
        const toVal = parseFloat(toStr);
        const decimals = decimalsStr ? parseInt(decimalsStr, 10) : 0;
        const card = el.closest('.imp-card, .tile') || el;
        const state = { val: fromVal };
        gsap.to(state, {
          val: toVal,
          ease: 'none',
          scrollTrigger: {
            trigger: card,
            start: 'top 96%',
            end: card.classList.contains('imp-card') ? 'top 64%' : 'top 52%',
            scrub: 0.35,
          },
          onUpdate: () => {
            const formatted = decimals > 0 ? state.val.toFixed(decimals) : Math.round(state.val);
            el.textContent = `${prefix}${formatted}${suffix}`;
          },
        });
      });

      // D. CVE Rising 6x Vertical Money Column ($2.4M rises tall above 3 small prior years!)
      document.querySelectorAll('[data-scrub-col]').forEach((col) => {
        const card = col.closest('.imp-card') || col;
        gsap.fromTo(
          col,
          { scaleY: 0.18 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: card,
              start: 'top 96%',
              end: 'top 62%',
              scrub: 0.4,
            },
          }
        );
      });

      // E. Scroll-scrubbed SVG stroke draws (FedEx cost cliff, Snowflake Usage/Cost X, Redfin +40% curve, Delta High Throughput arc, iMessage conduits, Grade climb, Health curve)
      document.querySelectorAll('[data-scrub-stroke]').forEach((path) => {
        const len = typeof path.getTotalLength === 'function' ? path.getTotalLength() : 320;
        const card = path.closest('.imp-card, .tile') || path;
        gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(path, {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: card,
            start: 'top 94%',
            end: 'top 58%',
            scrub: 0.4,
          },
        });
      });

      // G. Uniform top-down scroll cadence across Track Record & Built cards
      document.querySelectorAll('.imp-card, [data-motion-card]').forEach((card) => {
        gsap.fromTo(
          card,
          { y: 26, scale: 0.985 },
          {
            y: 0,
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: card,
              start: 'top 95%',
              end: 'top 62%',
              scrub: 0.45,
            },
          }
        );
      });

      // H. Off the Clock 3-photo opposing vertical parallax
      document.querySelectorAll('[data-parallax-y]').forEach((img) => {
        const dy = parseFloat(img.dataset.parallaxY) || 8;
        gsap.fromTo(
          img,
          { y: dy },
          {
            y: -dy,
            ease: 'none',
            scrollTrigger: {
              trigger: img.closest('.tile') || img,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.65,
            },
          }
        );
      });

      // I. iMessage Hub scroll-driven left -> right wave (Your AI Apps -> 24/7 Local Hub MCP -> iMessage Delivered)
      const imsgFlow = document.querySelector('[data-imsg-flow]');
      if (imsgFlow) {
        const card = imsgFlow.closest('.tile') || imsgFlow;
        const steps = imsgFlow.querySelectorAll('[data-imsg-step]');
        const delivered = imsgFlow.querySelector('[data-imsg-delivered]');
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: card,
            start: 'top 92%',
            end: 'top 48%',
            scrub: 0.45,
          },
        });
        tl.fromTo(
          steps,
          { y: 18, opacity: 0.35, scale: 0.93 },
          { y: 0, opacity: 1, scale: 1, stagger: 0.22, ease: 'power2.out' },
          0
        );
        if (delivered) {
          tl.fromTo(
            delivered,
            { scale: 0.82, opacity: 0 },
            { scale: 1, opacity: 1, ease: 'back.out(1.6)' },
            0.55
          );
        }
      }
    }
  }

  // 2. Delta Hub -> Spoke -> Spoke Motion (Pilots, Flight Attendants & Plane move together dot to dot)
  const deltaFlight = document.querySelector('.delta-flight');
  const deltaUnit = deltaFlight?.querySelector('.delta-unit');
  if (deltaFlight && deltaUnit) {
    const rings = [...deltaFlight.querySelectorAll('.delta-ring')];
    const pulseRing = (idx, p) => {
      const r = rings[idx];
      if (!r) return;
      if (p <= 0 || p >= 1) {
        r.setAttribute('opacity', '0');
        return;
      }
      r.setAttribute('r', (4.5 + p * 10).toFixed(1));
      r.setAttribute('opacity', ((1 - p) * 0.72).toFixed(2));
    };

    const placeUnit = (t) => {
      // Hub (36,44) -> ctrl (113,6) -> Spoke 1 (190,44) -> ctrl (267,6) -> Spoke 2 (344,44)
      let x, y;
      let r0 = 0, r1 = 0, r2 = 0;
      if (t < 0.08) {
        // Depart Hub
        x = 36; y = 44; r0 = t / 0.08;
      } else if (t <= 0.46) {
        const u = (t - 0.08) / 0.38;
        const m = 1 - u;
        x = m * m * 36 + 2 * m * u * 113 + u * u * 190;
        y = m * m * 44 + 2 * m * u * 6 + u * u * 44;
      } else if (t <= 0.56) {
        // Turnaround at Spoke 1
        x = 190; y = 44; r1 = (t - 0.46) / 0.1;
      } else if (t <= 0.92) {
        const u = (t - 0.56) / 0.36;
        const m = 1 - u;
        x = m * m * 190 + 2 * m * u * 267 + u * u * 344;
        y = m * m * 44 + 2 * m * u * 6 + u * u * 44;
      } else {
        // Touchdown at Spoke 2
        x = 344; y = 44; r2 = (t - 0.92) / 0.08;
      }
      deltaUnit.setAttribute('transform', `translate(${x.toFixed(1)} ${(y - 14).toFixed(1)})`);
      pulseRing(0, r0);
      pulseRing(1, r1);
      pulseRing(2, r2);
    };

    if (reduced) {
      placeUnit(0.28);
    } else {
      let flightVisible = true;
      const startTs = performance.now();
      const DURATION = 4800;
      const ioFlight = new IntersectionObserver((entries) => {
        flightVisible = entries[0]?.isIntersecting ?? true;
      }, { threshold: 0.05 });
      ioFlight.observe(deltaFlight);

      const stepFlight = (now) => {
        if (flightVisible && !document.hidden) {
          placeUnit(((now - startTs) % DURATION) / DURATION);
        }
        requestAnimationFrame(stepFlight);
      };
      placeUnit(0.26);
      requestAnimationFrame(stepFlight);
    }
  }

  // 2B. Living One-Motion Track Record Loops (FedEx AI Gate, Redfin 6x Race, Redfin $4M Pipeline)
  // Viewport-gated 60fps SVG choreography — pauses automatically when scrolled off-screen.
  const fedexEl = document.querySelector('[data-fedex-anim]');
  if (fedexEl) {
    const parcels = [...fedexEl.querySelectorAll('.fx-parcel')];
    const gate = fedexEl.querySelector('.fx-gate');
    const ring = fedexEl.querySelector('.fx-gate-ring');
    const renderFedex = (t) => {
      let gateFlash = 0;
      parcels.forEach((p) => {
        const phase = parseFloat(p.dataset.phase) || 0;
        const u = (t + phase) % 1;
        const x = 18 + u * 242;
        const fixed = x >= 140;
        const alpha = u < 0.08 ? u / 0.08 : u > 0.9 ? (1 - u) / 0.1 : 1;
        p.setAttribute('transform', `translate(${x.toFixed(1)} 24)`);
        p.setAttribute('opacity', alpha.toFixed(2));
        const box = p.querySelector('.fx-box');
        const mark = p.querySelector('.fx-mark');
        if (box) box.setAttribute('fill', fixed ? '#5ee39a' : '#f87171');
        if (mark) {
          mark.textContent = fixed ? '✓' : '!';
          mark.setAttribute('fill', fixed ? '#0c2b1a' : '#2b0b0b');
        }
        const dist = Math.abs(x - 140);
        if (dist < 18) gateFlash = Math.max(gateFlash, 1 - dist / 18);
      });
      if (gate) gate.setAttribute('transform', `translate(140 24) scale(${(1 + gateFlash * 0.09).toFixed(3)}) translate(-140 -24)`);
      if (ring) {
        ring.setAttribute('r', (12 + gateFlash * 10).toFixed(1));
        ring.setAttribute('opacity', (gateFlash * 0.65).toFixed(2));
      }
    };
    if (reduced) {
      renderFedex(0.18);
    } else {
      let vis = true;
      const t0 = performance.now();
      new IntersectionObserver((e) => { vis = e[0]?.isIntersecting ?? true; }, { threshold: 0.05 }).observe(fedexEl);
      const tick = (now) => {
        if (vis && !document.hidden) renderFedex(((now - t0) % 3600) / 3600);
        requestAnimationFrame(tick);
      };
      renderFedex(0.18);
      requestAnimationFrame(tick);
    }
  }

  const raceEl = document.querySelector('[data-race-anim]');
  if (raceEl) {
    const slowFill = raceEl.querySelector('.race-slow-fill');
    const slowDot = raceEl.querySelector('.race-slow-dot');
    const fastFill = raceEl.querySelector('.race-fast-fill');
    const fastDot = raceEl.querySelector('.race-fast-dot');
    const fastRing = raceEl.querySelector('.race-fast-ring');
    const doneBadge = raceEl.querySelector('.race-done');
    const renderRace = (t) => {
      // 0..0.84 active race, 0.84..1.0 brief pause before reset
      const p = Math.min(1, t / 0.84);
      const slowW = p * 236;
      if (slowFill) slowFill.setAttribute('width', slowW.toFixed(1));
      if (slowDot) slowDot.setAttribute('cx', (30 + slowW).toFixed(1));

      // 2d finishes in 1/6th of the race (p = 0..0.167)!
      const fastP = Math.min(1, p * 6);
      const fastW = fastP * 40;
      if (fastFill) fastFill.setAttribute('width', fastW.toFixed(1));
      if (fastDot) fastDot.setAttribute('cx', (30 + fastW).toFixed(1));

      const afterFinish = Math.max(0, p - 0.167);
      const pop = Math.min(1, afterFinish / 0.08);
      if (doneBadge) {
        const sc = 0.84 + pop * 0.16;
        doneBadge.setAttribute('opacity', pop.toFixed(2));
        doneBadge.setAttribute('transform', `translate(82 26) scale(${sc.toFixed(3)})`);
      }
      if (fastRing) {
        const ripple = afterFinish > 0 && afterFinish < 0.28 ? afterFinish / 0.28 : 0;
        fastRing.setAttribute('r', (4 + ripple * 11).toFixed(1));
        fastRing.setAttribute('opacity', ripple > 0 ? ((1 - ripple) * 0.75).toFixed(2) : '0');
      }
    };
    if (reduced) {
      renderRace(0.45);
    } else {
      let vis = true;
      const t0 = performance.now();
      new IntersectionObserver((e) => { vis = e[0]?.isIntersecting ?? true; }, { threshold: 0.05 }).observe(raceEl);
      const tick = (now) => {
        if (vis && !document.hidden) renderRace(((now - t0) % 4200) / 4200);
        requestAnimationFrame(tick);
      };
      renderRace(0.42);
      requestAnimationFrame(tick);
    }
  }

  const pipeEl = document.querySelector('[data-pipe-anim]');
  if (pipeEl) {
    const coins = [...pipeEl.querySelectorAll('.pipe-coin')];
    const peakRing = pipeEl.querySelector('.pipe-peak-ring');
    // Cubic Bezier matching M12 39 C78 36, 152 27, 258 9
    const bez = (u) => {
      const m = 1 - u;
      return {
        x: m * m * m * 12 + 3 * m * m * u * 78 + 3 * m * u * u * 152 + u * u * u * 258,
        y: m * m * m * 39 + 3 * m * m * u * 36 + 3 * m * u * u * 27 + u * u * u * 9,
      };
    };
    const renderPipe = (t) => {
      let peakHit = 0;
      coins.forEach((c, idx) => {
        const u = (t + idx / coins.length) % 1;
        const pt = bez(u);
        const alpha = u < 0.08 ? u / 0.08 : u > 0.92 ? (1 - u) / 0.08 : 1;
        c.setAttribute('cx', pt.x.toFixed(1));
        c.setAttribute('cy', pt.y.toFixed(1));
        c.setAttribute('opacity', alpha.toFixed(2));
        if (u > 0.88) peakHit = Math.max(peakHit, (u - 0.88) / 0.12);
      });
      if (peakRing) {
        peakRing.setAttribute('r', (4 + peakHit * 9).toFixed(1));
        peakRing.setAttribute('opacity', ((1 - peakHit) * (peakHit > 0 ? 0.7 : 0)).toFixed(2));
      }
    };
    if (reduced) {
      renderPipe(0.22);
    } else {
      let vis = true;
      const t0 = performance.now();
      new IntersectionObserver((e) => { vis = e[0]?.isIntersecting ?? true; }, { threshold: 0.05 }).observe(pipeEl);
      const tick = (now) => {
        if (vis && !document.hidden) renderPipe(((now - t0) % 2800) / 2800);
        requestAnimationFrame(tick);
      };
      renderPipe(0.22);
      requestAnimationFrame(tick);
    }
  }

  // 3. Live Cursor-Tracking Eyes, Natural Blinking, 3D Parallax & Playful Silly Faces
  const avatarCard = document.getElementById('avatar-card');
  const avatarStage = document.getElementById('avatar-stage');
  const avatarBust = document.getElementById('avatar-bust');
  const eyeIrisL = document.getElementById('eye-iris-l');
  const eyeIrisR = document.getElementById('eye-iris-r');
  if (avatarCard && avatarStage) {
    const FACES = ['wink', 'silly', 'wow'];
    let faceIdx = 0;
    let resetTimer = null;
    let lastFaceSwitch = 0;
    let wiggleScore = 0;
    let lastPtrX = 0;
    let lastPtrT = 0;
    let lastDir = 0;

    const setFace = (name, holdMs = 1350, pop = true) => {
      if (avatarCard.dataset.face === name && name !== 'base') {
        clearTimeout(resetTimer);
        if (holdMs > 0) resetTimer = setTimeout(() => setFace('base', 0, false), holdMs);
        return;
      }
      avatarCard.dataset.face = name;
      clearTimeout(resetTimer);
      if (pop && hasGsap && !reduced) {
        const tilt = name === 'silly' ? -4.5 : name === 'wink' ? 3.5 : 0;
        window.gsap.fromTo(
          avatarStage,
          { scale: 1.06, rotationZ: tilt },
          { scale: 1, rotationZ: 0, duration: 0.42, ease: 'back.out(2.2)', overwrite: 'auto' }
        );
      }
      if (name !== 'base' && holdMs > 0) {
        resetTimer = setTimeout(() => setFace('base', 0, false), holdMs);
      }
    };

    // Click or tap portrait (works on iPhone AND desktop) to cycle cheeky silly faces
    const cycleFace = () => {
      const next = FACES[faceIdx % FACES.length];
      faceIdx += 1;
      setFace(next, 1700, true);
    };
    avatarCard.addEventListener('click', cycleFace);
    avatarCard.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        cycleFace();
      }
    });

    if (!reduced) {
      // Organic natural blink every 3.4 - 5.6s while on base face
      const scheduleBlink = () => {
        setTimeout(() => {
          if (avatarCard.dataset.face === 'base' && !document.hidden) {
            avatarCard.classList.add('is-blinking');
            setTimeout(() => avatarCard.classList.remove('is-blinking'), 145);
          }
          scheduleBlink();
        }, 3400 + Math.random() * 2200);
      };
      scheduleBlink();
    }

    if (finePointer && !reduced && hasGsap) {
      const rxTo = window.gsap.quickTo(avatarStage, 'rotationX', { duration: 0.36, ease: 'power3.out' });
      const ryTo = window.gsap.quickTo(avatarStage, 'rotationY', { duration: 0.36, ease: 'power3.out' });
      const bxTo = avatarBust ? window.gsap.quickTo(avatarBust, 'x', { duration: 0.32, ease: 'power3.out' }) : null;
      const byTo = avatarBust ? window.gsap.quickTo(avatarBust, 'y', { duration: 0.32, ease: 'power3.out' }) : null;
      const eyeLX = eyeIrisL ? window.gsap.quickTo(eyeIrisL, 'x', { duration: 0.16, ease: 'power2.out' }) : null;
      const eyeLY = eyeIrisL ? window.gsap.quickTo(eyeIrisL, 'y', { duration: 0.16, ease: 'power2.out' }) : null;
      const eyeRX = eyeIrisR ? window.gsap.quickTo(eyeIrisR, 'x', { duration: 0.16, ease: 'power2.out' }) : null;
      const eyeRY = eyeIrisR ? window.gsap.quickTo(eyeIrisR, 'y', { duration: 0.16, ease: 'power2.out' }) : null;

      window.addEventListener('pointermove', (e) => {
        const r = avatarCard.getBoundingClientRect();
        if (r.bottom < -120 || r.top > window.innerHeight + 120) return;

        const cx = r.left + r.width / 2;
        const cy = r.top + r.height * 0.48;
        const dx = e.clientX - cx;
        const dy = e.clientY - cy;
        const dist = Math.hypot(dx, dy);

        // 1. Live ocular eye tracking (follows cursor anywhere across the page!)
        const angle = Math.atan2(dy, dx);
        const pull = Math.min(1, dist / 260);
        const ex = Math.cos(angle) * 11 * pull;
        const ey = Math.sin(angle) * 4.8 * pull;
        eyeLX?.(ex);
        eyeLY?.(ey);
        eyeRX?.(ex);
        eyeRY?.(ey);

        // 2. Smooth 3D head parallax toward cursor
        const headPull = Math.min(1, dist / 420);
        const nx = Math.max(-1, Math.min(1, dx / 360));
        const ny = Math.max(-1, Math.min(1, dy / 320));
        rxTo(-ny * 14 * headPull);
        ryTo(nx * 16 * headPull);
        bxTo?.(nx * 9 * headPull);
        byTo?.(ny * 7 * headPull);

        // 3. Playful silly faces as the mouse moves around or wiggles near the portrait!
        const now = performance.now();
        const dt = Math.max(8, now - lastPtrT);
        const vx = (e.clientX - lastPtrX) / dt;
        const dir = Math.sign(vx);
        if (Math.abs(vx) > 0.7 && dir !== 0 && dir !== lastDir && dist < 340) {
          wiggleScore += 1;
        } else if (now - lastPtrT > 260) {
          wiggleScore = 0;
        }
        lastDir = dir || lastDir;
        lastPtrX = e.clientX;
        lastPtrT = now;

        // Fast wiggle anywhere near hero -> goofy tongue-out silly face!
        if (wiggleScore >= 2 && now - lastFaceSwitch > 550) {
          wiggleScore = 0;
          lastFaceSwitch = now;
          setFace('silly', 1450, true);
          return;
        }

        // Hovering close around his portrait triggers zone-based silly faces smoothly
        if (dist < 108 && now - lastFaceSwitch > 650) {
          lastFaceSwitch = now;
          if (dy < -24) {
            setFace('wow', 1200, true);
          } else if (Math.abs(dx) > 36) {
            setFace('wink', 1200, true);
          } else {
            setFace('silly', 1350, true);
          }
        }
      }, { passive: true });

      // Hovering the iOS contact icons gives a cheeky approving wink!
      document.querySelectorAll('.ios-app').forEach((app) => {
        app.addEventListener('pointerenter', () => setFace('wink', 1100, true));
      });

      document.addEventListener('pointerleave', () => {
        rxTo(0); ryTo(0); bxTo?.(0); byTo?.(0);
        eyeLX?.(0); eyeLY?.(0); eyeRX?.(0); eyeRY?.(0);
      });
    }
  }

  // 3. Scroll Progress Bar + Viewport-Aware Loop Gating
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
  if (reduced) {
    motionCards.forEach((el) => el.classList.add('is-visible'));
  } else {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          entry.target.classList.toggle('is-visible', entry.isIntersecting);
        }
      },
      { threshold: 0.1 }
    );
    motionCards.forEach((el) => io.observe(el));
  }

  // 4. Expandable Track Record Cards
  document.querySelectorAll('.imp-card__trigger').forEach((btn) => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.imp-card');
      const isOpen = card.dataset.open === 'true';
      card.dataset.open = String(!isOpen);
      btn.setAttribute('aria-expanded', String(!isOpen));
      if (window.ScrollTrigger) setTimeout(() => window.ScrollTrigger.refresh(), 300);
    });
  });

  // 5. Interactive Out-the-Door Car Price Calculator Toggle
  const otdTabs = [...document.querySelectorAll('[data-otd-mode]')];
  const otdLabel = document.getElementById('otd-label');
  const otdTotal = document.getElementById('otd-total');
  const otdSubA = document.getElementById('otd-sub-a');
  const otdSubB = document.getElementById('otd-sub-b');
  const otdModes = {
    otd: {
      label: 'True Out-the-Door',
      total: '$36,842',
      subA: 'Vehicle $34,200',
      subB: 'Tax & fees $2,642',
    },
    sale: {
      label: 'Target Sale Price',
      total: '$34,200',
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
          if (otdSubA) otdSubA.textContent = mode.subA;
          if (otdSubB) otdSubB.textContent = mode.subB;
          otdTotal.classList.remove('is-swapping');
        }, 90);
      }
    });
  });

  // 6. Stack Dock Instant Subsequent Tooltips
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

  // 7. Swipe-to-Dismiss Apple Detail Sheet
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
    if (d.imsgBanner) {
      heroWrap.innerHTML = `
        <div class="sheet__banner" style="background:linear-gradient(135deg,#f4f7ff 0%,#eef7f2 100%)">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px">
            <span class="sheet__banner-num" style="color:#007aff;font-size:28px">24/7 Local MCP</span>
            <span style="padding:5px 12px;border-radius:999px;background:#e8f5ee;color:#146c3a;font-size:12.5px;font-weight:600">~$0.05/mo or $0 local</span>
          </div>
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:12px;margin-top:8px">
            <span style="padding:8px 14px;border-radius:12px;background:#fff;box-shadow:0 2px 10px rgba(0,0,0,0.06);font-weight:600;font-size:13.5px;color:#1d1d1f">Claude · Gemini · ChatGPT · Cursor</span>
            <span style="color:#007aff;font-weight:700">→</span>
            <span style="padding:8px 14px;border-radius:12px;background:#1d1d1f;color:#fff;font-weight:600;font-size:13.5px">24/7 Hub · MCP</span>
            <span style="color:#28cd41;font-weight:700">→</span>
            <span style="padding:8px 14px;border-radius:12px;background:#28cd41;color:#fff;font-weight:600;font-size:13.5px">iMessage ✓</span>
          </div>
        </div>`;
    } else if (d.chartBanner) {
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
      lastDy = raw < 0 ? raw * 0.2 : raw;
      sheet.style.transform = `translateY(${lastDy.toFixed(1)}px)`;
    });
    const endDrag = () => {
      if (!dragging) return;
      dragging = false;
      sheet.classList.remove('is-dragging');
      const dt = Math.max(1, performance.now() - startTime);
      const velocity = lastDy / dt;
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
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init, { once: true });
} else {
  init();
}
