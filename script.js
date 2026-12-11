/* =========================================================
   Kazım Nihat Tekiner — Portfolio scripts
   Turkish text lives in index.html; English below.
   ========================================================= */

const EN = {
  'nav.home': 'Home',
  'nav.about': 'About',
  'nav.repos': 'Automation Projects',
  'nav.experience': 'Experience',
  'nav.skills': 'Skills',
  'nav.education': 'Education',
  'nav.projects': 'Projects',
  'nav.contact': 'Contact',

  'hero.eyebrow': 'Istanbul, Türkiye',
  'hero.role': 'Software Quality Assurance Engineer',
  'hero.summary': 'Results-oriented QA Engineer with 4+ years of experience architecting end-to-end hybrid automation frameworks with Java, Selenium, Cucumber and RestAssured. I run full-cycle manual, API and mobile testing in Agile teams and keep CI/CD pipelines reliable.',
  'hero.cv': 'Download CV',
  'hero.contact': 'Get in touch',
  'hero.repos': 'My Automation Projects',

  'term.running': 'Running 6 tests using 1 worker',
  'term.t1': '4+ years of enterprise QA experience',
  'term.t2': 'Web · Mobile (iOS, Android, Huawei) · API',
  'term.t3': 'Java · Selenium · Cucumber · RestAssured',
  'term.t4': 'CI/CD: Azure DevOps · Jenkins',
  'term.t5': 'Next-gen automation with Playwright',
  'term.t6': 'AI-assisted test generation',

  'stats.years': 'Years of experience',
  'stats.brands': 'Enterprise brands',
  'stats.platforms': 'Platforms: Web · Mobile · API',
  'stats.tools': 'Tools & technologies',

  'clients.label': "Brands I've worked with on testing",

  'about.title': 'About me',
  'about.p1': 'I believe quality is built in from the start, not bolted on at the end. My career began at aMVG and continued under GroupM (WPP) after the acquisition, where I ran end-to-end QA for the web and mobile products of brands like P&amp;G, Digiturk, Vodafone, Turkcell, Türk Telekom, Shell and Opet.',
  'about.p2': 'Most recently at FMSS Bilişim I tested a complex EdTech platform with role-based access control across web, mobile and API. I traced root causes through Kubernetes pod logs, ran the regression and sanity strategy across Staging → Pre-Prod → Prod, and built a web automation framework from scratch with Playwright.',
  'focus.f1.title': 'Test Automation',
  'focus.f1.text': 'Scalable hybrid frameworks built on POM and BDD principles.',
  'focus.f2.title': 'API &amp; Backend',
  'focus.f2.text': 'RestAssured suites, Postman, Swagger and SQL validation.',
  'focus.f3.title': 'Mobile Testing',
  'focus.f3.text': 'Appium, iOS, Android and Huawei (non-GMS) compatibility testing.',
  'focus.f4.title': 'CI/CD &amp; AI',
  'focus.f4.text': 'Azure DevOps pipelines and LLM-assisted test generation.',

  'exp.title': 'Experience',
  'exp.present': 'Present',
  'exp.current': 'Current role',
  'exp.fmss.r1': 'Executing <strong>Web, Mobile (iOS, Android, Huawei) and API</strong> testing for a complex <strong>EdTech platform</strong> with <strong>Role-Based Access Control (RBAC)</strong> across multiple user roles.',
  'exp.fmss.r2': 'Inspecting backend/pod logs with <strong>Kubernetes</strong> to find <strong>root causes</strong> and filing detailed defect tickets in <strong>Jira</strong>.',
  'exp.fmss.r3': 'Managing a multi-environment strategy across <strong>STB (Staging), PRP (Pre-Production) and PROD</strong>: pre-release <strong>regression</strong> on PRP, post-release <strong>sanity</strong> on PROD.',
  'exp.fmss.r4': 'Authoring step-by-step <strong>test cases</strong> in <strong>Jira Xray</strong> for every user story and validating UI against <strong>Figma</strong> specs.',
  'exp.fmss.r5': 'Network interception and <strong>API validation</strong> with <strong>Chrome DevTools</strong>, <strong>Swagger</strong> and <strong>Chucker/Flex</strong>.',
  'exp.fmss.r6': 'Compatibility and manual <strong>APK sideloading</strong> tests on <strong>Huawei</strong> devices to catch <strong>non-GMS</strong> issues.',
  'exp.fmss.r7': 'Setting up a <strong>web automation framework from scratch</strong> with <strong>Playwright</strong> for the future regression suite.',
  'exp.groupm.formerly': '(formerly aMVG)',
  'exp.groupm.r1': 'Managed <strong>end-to-end QA</strong> for high-profile clients including <strong>P&amp;G (BanaBak), Digiturk, Borusan, Vodafone, Turkcell, Türk Telekom, İspark, Shell and Opet</strong> across web and mobile.',
  'exp.groupm.r2': 'Architected and maintained scalable <strong>hybrid automation frameworks</strong> with <strong>Java, Cucumber and Selenium WebDriver</strong> following <strong>POM and BDD</strong> principles.',
  'exp.groupm.r3': 'Designed and executed <strong>API automation suites</strong> with <strong>RestAssured</strong>; exploratory API testing with <strong>Postman</strong>.',
  'exp.groupm.r4': 'Developed UI automation scripts for <strong>Android</strong> applications with <strong>Appium</strong>.',
  'exp.groupm.r5': 'Configured <strong>Azure DevOps CI/CD pipelines</strong> that run smoke and regression suites continuously.',
  'exp.groupm.r6': '<strong>Load and performance testing</strong> with <strong>JMeter</strong>; backend data integrity checks with <strong>SQL</strong>.',
  'exp.groupm.r7': 'Defect and test management in <strong>Jira and Xray</strong>; test reports and technical docs in <strong>Confluence</strong>.',

  'skills.title': 'Tools &amp; Skills',
  'skills.g1': 'Languages &amp; Test Frameworks',
  'skills.g2': 'API &amp; Debugging',
  'skills.g3': 'DevOps &amp; Infrastructure',
  'skills.g4': 'Test Management &amp; Platforms',
  'skills.g5': 'AI-Assisted Testing',
  'skills.prompt': 'Prompt Engineering',
  'skills.llm': 'LLM-assisted test case generation',

  'edu.title': 'Education &amp; Certifications',
  'edu.degree': 'Geomatics Engineering (B.Sc.)',
  'edu.school': 'Konya Technical University (Selçuk University)',
  'edu.bootcamp': 'TechPro Education · Online (USA-based)',
  'edu.btk': 'BTK Academy',
  'edu.tr': 'Turkish',
  'edu.native': 'Native',
  'edu.en': 'English',
  'edu.prof': 'Professional working proficiency',

  'proj.title': 'Projects &amp; R&amp;D',
  'apps.game': 'Mobile game',
  'apps.app': 'Mobile app',
  'apps.word': 'Word Game',
  'apps.pay': 'Monthly Payments Tracker',
  'apps.soon': 'Coming soon',
  'apps.note': "Projects I'm actively building. They'll be available soon.",
  'proj.status': '3 open-source repos · Public on GitHub',
  'proj.heading': 'My test automation projects',
  'proj.text': 'AI-assisted test case generation, end-to-end automation with Playwright + TypeScript, and a BDD hybrid framework with Java + Cucumber. Each one has CI, reporting, documented test cases and the real defects it found.',
  'proj.more': 'Explore the projects',
  'proj.github': 'My GitHub profile',

  'contact.title': "Let's work together",
  'contact.text': 'Reach out about new projects, collaborations, or just to talk QA.',
  'contact.mail': 'Send an email',

  'footer.top': 'Back to top',
  'fix.btn': 'Fix a bug',

  'toast.copied': 'Email copied!',
};
const TOAST_TR = 'E-posta kopyalandı!';
const EMAIL = 'nihattekiner@gmail.com';

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let lang = 'tr';
const TR = {};

/* ---------- i18n ---------- */
function captureTurkish() {
  document.querySelectorAll('[data-i18n]').forEach(el => { TR[el.dataset.i18n] = el.innerHTML; });
}

function applyLanguage(next, animate = true) {
  const swap = () => {
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.dataset.i18n;
      const val = next === 'en' ? EN[key] : TR[key];
      if (val !== undefined) el.innerHTML = val;
    });
    document.documentElement.lang = next;
    document.querySelectorAll('.lang-btn').forEach(b => b.classList.toggle('active', b.dataset.lang === next));
    lang = next;
    try { localStorage.setItem('preferred-language', next); } catch (e) { /* storage unavailable */ }
  };
  if (!animate || reduceMotion) return swap();
  document.body.classList.add('lang-switching');
  setTimeout(() => { swap(); document.body.classList.remove('lang-switching'); }, 220);
}

/* ---------- Hero + terminal ---------- */
function startHero() {
  requestAnimationFrame(() => document.body.classList.add('loaded'));
  const lines = document.querySelectorAll('#terminal .t-line');
  lines.forEach((line, i) => {
    setTimeout(() => line.classList.add('show'), reduceMotion ? 0 : 700 + i * 260);
  });
}

/* ---------- Scroll reveal ---------- */
function setupReveal() {
  const items = document.querySelectorAll('[data-reveal]');
  if (!('IntersectionObserver' in window)) { items.forEach(el => el.classList.add('in')); return; }
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const t = entry.target;
        (t._revealTargets || [t]).forEach(el => el.classList.add('in'));
        io.unobserve(t);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
  items.forEach(el => {
    // clipped titles never "intersect", so watch their wrapper instead
    const head = el.classList.contains('section-title') ? el.closest('.section-head') : null;
    if (head) { head._revealTargets = [el]; io.observe(head); }
    else io.observe(el);
  });
}

/* ---------- Count-up stats ---------- */
function setupCounters() {
  const nums = document.querySelectorAll('[data-count]');
  const run = el => {
    const target = +el.dataset.count;
    if (reduceMotion) { el.textContent = target; return; }
    const dur = 1400; const start = performance.now();
    const tick = now => {
      const p = Math.min((now - start) / dur, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { run(e.target); io.unobserve(e.target); } });
  }, { threshold: 0.6 });
  nums.forEach(n => io.observe(n));
}

/* ---------- Scroll-driven effects ---------- */
function setupScroll() {
  const header = document.querySelector('.header');
  const bar = document.querySelector('.progress span');
  const tl = document.getElementById('timeline');
  const tlFill = tl && tl.querySelector('.timeline-line span');
  const g1 = document.querySelector('.g1');
  const g2 = document.querySelector('.g2');
  let lastY = window.scrollY;
  let ticking = false;

  const update = () => {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;

    header.classList.toggle('scrolled', y > 20);
    lastY = y;

    if (tlFill) {
      const r = tl.getBoundingClientRect();
      const p = (window.innerHeight * 0.7 - r.top) / r.height;
      tlFill.style.transform = `scaleY(${Math.max(0, Math.min(1, p))})`;
    }
    if (!reduceMotion) {
      g1.style.transform = `translate3d(0, ${y * 0.25}px, 0)`;
      g2.style.transform = `translate3d(0, ${y * -0.12}px, 0)`;
    }
    ticking = false;
  };
  window.addEventListener('scroll', () => { if (!ticking) { requestAnimationFrame(update); ticking = true; } }, { passive: true });
  window.addEventListener('resize', update);
  update();
}

/* ---------- Active nav link ---------- */
function setupActiveNav() {
  const links = [...document.querySelectorAll('.nav a[href^="#"]')];
  const map = new Map(links.map(a => [a.getAttribute('href').slice(1), a]));
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        links.forEach(l => l.classList.remove('active'));
        const link = map.get(e.target.id);
        if (link && !link.classList.contains('nav-cta')) link.classList.add('active');
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  document.querySelectorAll('section[id]').forEach(s => io.observe(s));
}

/* ---------- Mobile menu ---------- */
function setupMenu() {
  const btn = document.getElementById('menu-btn');
  if (!btn) return;
  const close = () => { document.body.classList.remove('menu-open'); btn.setAttribute('aria-expanded', 'false'); };
  btn.addEventListener('click', () => {
    const open = document.body.classList.toggle('menu-open');
    btn.setAttribute('aria-expanded', String(open));
  });
  document.querySelectorAll('.nav a').forEach(a => a.addEventListener('click', close));
  window.addEventListener('resize', () => { if (window.innerWidth > 860) close(); });
}

/* ---------- Card spotlight + terminal tilt ---------- */
function setupPointerEffects() {
  if (window.matchMedia('(hover: none)').matches) return;
  document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('pointermove', e => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
    });
  });
  const term = document.querySelector('.terminal');
  if (term && !reduceMotion) {
    term.addEventListener('pointermove', e => {
      const r = term.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      term.style.transition = 'transform 0.15s ease-out';
      term.style.transform = `perspective(900px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg)`;
    });
    term.addEventListener('pointerleave', () => {
      term.style.transition = 'transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)';
      term.style.transform = '';
    });
  }
}

/* ---------- Copy email ---------- */
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => t.classList.remove('show'), 2200);
}

async function copyEmail() {
  try {
    await navigator.clipboard.writeText(EMAIL);
  } catch (err) {
    const ta = document.createElement('textarea');
    ta.value = EMAIL; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); } catch (e) { /* ignore */ }
    ta.remove();
  }
  showToast(lang === 'en' ? EN['toast.copied'] : TOAST_TR);
}

function setupEmail() {
  const btn = document.getElementById('copy-email');
  if (!btn) return;
  btn.addEventListener('click', async () => {
    await copyEmail();
    btn.classList.add('copied');
    const icon = btn.querySelector('i');
    icon.className = 'fas fa-check';
    setTimeout(() => { btn.classList.remove('copied'); icon.className = 'far fa-copy'; }, 2000);
  });
}

/* ---------- Brands strip: auto-scroll + manual drag/swipe ---------- */
function setupMarquee() {
  const m = document.getElementById('marquee');
  if (!m) return;
  const half = () => m.scrollWidth / 2;
  let paused = false, resumeT, dragging = false, startX = 0, startLeft = 0, moved = 0;
  let pos = 0;
  const pauseFor = ms => { paused = true; clearTimeout(resumeT); resumeT = setTimeout(() => { paused = false; pos = m.scrollLeft; }, ms); };
  const wrap = () => {
    const h = half();
    if (m.scrollLeft >= h) m.scrollLeft -= h;
    else if (m.scrollLeft <= 0) m.scrollLeft += h;
  };
  let last = performance.now();
  const step = now => {
    const dt = Math.min(now - last, 50); last = now;
    if (!paused && !dragging && !reduceMotion) {
      pos += dt * 0.045;
      if (pos >= half()) pos -= half();
      m.scrollLeft = pos;
    }
    requestAnimationFrame(step);
  };
  requestAnimationFrame(step);

  // touch / trackpad / wheel scrolling
  m.addEventListener('scroll', () => { if (paused || dragging) { wrap(); pos = m.scrollLeft; } }, { passive: true });
  m.addEventListener('touchstart', () => pauseFor(2500), { passive: true });
  m.addEventListener('wheel', e => { if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) pauseFor(2000); }, { passive: true });
  m.addEventListener('mouseenter', () => { paused = true; clearTimeout(resumeT); });
  m.addEventListener('mouseleave', () => { if (!dragging) pauseFor(400); });

  // mouse drag
  m.addEventListener('pointerdown', e => {
    if (e.pointerType !== 'mouse') return;
    dragging = true; moved = 0; startX = e.clientX; startLeft = m.scrollLeft;
    m.classList.add('dragging'); m.setPointerCapture(e.pointerId);
  });
  m.addEventListener('pointermove', e => {
    if (!dragging) return;
    moved = Math.abs(e.clientX - startX);
    m.scrollLeft = startLeft - (e.clientX - startX);
    wrap(); startLeft = m.scrollLeft + (e.clientX - startX);
  });
  const end = () => { if (!dragging) return; dragging = false; m.classList.remove('dragging'); pos = m.scrollLeft; pauseFor(1500); };
  m.addEventListener('pointerup', end);
  m.addEventListener('pointercancel', end);

  // keyboard
  m.tabIndex = 0;
  m.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault(); pauseFor(2500);
      m.scrollBy({ left: e.key === 'ArrowRight' ? 240 : -240, behavior: 'smooth' });
    }
  });
}

/* ---------- Wandering bug in the hero ---------- */
function setupBug() {
  const bug = document.getElementById('bug');
  const area = document.getElementById('home');
  if (!bug || !area || reduceMotion) { if (bug) bug.style.display = 'none'; return; }

  let W = 0, H = 0;
  const measure = () => { W = area.clientWidth; H = area.clientHeight; };
  measure(); window.addEventListener('resize', measure);

  const pad = 40;
  const rand = (a, b) => a + Math.random() * (b - a);
  let x = -30, y = rand(100, H - pad), angle = 0;
  let tx = rand(pad, W * 0.4), ty = rand(100, H - pad);
  let speed = 70, waitUntil = 0, visible = false, alive = true;
  let mouse = { x: -999, y: -999 };

  const newTarget = () => { tx = rand(pad, W - pad); ty = rand(100, H - pad); speed = rand(55, 110); };
  const spawn = () => {
    const fromLeft = Math.random() < 0.5;
    x = fromLeft ? -30 : W + 30; y = rand(100, H - pad);
    tx = fromLeft ? rand(pad, W * 0.4) : rand(W * 0.6, W - pad); ty = rand(100, H - pad);
    alive = true; bug.classList.remove('squashed'); bug.classList.add('ready');
  };

  area.addEventListener('pointermove', e => {
    const r = area.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
  });
  area.addEventListener('pointerleave', () => { mouse.x = mouse.y = -999; });

  new IntersectionObserver(es => { visible = es[0].isIntersecting; }, { threshold: 0 }).observe(area);

  bug.addEventListener('click', () => {
    if (!alive) return;
    alive = false; bug.classList.remove('walking'); bug.classList.add('squashed');
    const tag = document.createElement('span');
    tag.className = 'bug-fixed';
    tag.textContent = lang === 'en' ? '✓ Bug fixed!' : '✓ Bug çözüldü!';
    tag.style.left = x + 'px'; tag.style.top = y + 'px';
    area.appendChild(tag);
    setTimeout(() => tag.remove(), 1500);
    setTimeout(spawn, 3500);
  });

  let last = performance.now();
  const loop = now => {
    const dt = Math.min((now - last) / 1000, 0.05); last = now;
    if (visible && alive && W) {
      const dm = Math.hypot(mouse.x - x, mouse.y - y);
      let fleeing = false;
      if (dm < 110) { // scurry away from the cursor
        const a = Math.atan2(y - mouse.y, x - mouse.x);
        tx = Math.max(pad, Math.min(W - pad, x + Math.cos(a) * 220));
        ty = Math.max(pad, Math.min(H - pad, y + Math.sin(a) * 220));
        speed = 240; waitUntil = 0; fleeing = true;
      }
      if (now < waitUntil) {
        bug.classList.remove('walking');
      } else {
        const dx = tx - x, dy = ty - y, d = Math.hypot(dx, dy);
        if (d < 6) {
          if (!fleeing && Math.random() < 0.55) waitUntil = now + rand(400, 1800); // stop-and-go
          newTarget();
        } else {
          const want = Math.atan2(dy, dx);
          let diff = want - angle;
          diff = Math.atan2(Math.sin(diff), Math.cos(diff));
          angle += diff * Math.min(1, dt * (fleeing ? 14 : 6));
          const v = speed * (Math.abs(diff) > 1.2 ? 0.35 : 1);
          x += Math.cos(angle) * v * dt; y += Math.sin(angle) * v * dt;
          bug.classList.add('walking');
        }
      }
      bug.style.transform = `translate(${x}px, ${y}px) rotate(${angle * 180 / Math.PI + 90}deg)`;
    }
    requestAnimationFrame(loop);
  };
  setTimeout(() => { spawn(); requestAnimationFrame(loop); }, 1800);
}

/* ---------- "Bug çöz": a bug appears, Nihat walks in and carries it away ---------- */
function setupFixer() {
  const btn = document.getElementById('fix-btn');
  const stage = document.getElementById('stage');
  const char = document.getElementById('hero-char');
  const bubble = document.getElementById('char-bubble');
  const badge = document.getElementById('fixed-badge');
  const bugSvg = document.querySelector('#bug svg');
  if (!btn || !stage || !char || !bugSvg) return;

  const T = {
    tr: { spot: 'Bir bug!', got: 'Yakaladım!', fixed: '✓ Bug çözüldü!' },
    en: { spot: 'A bug!', got: 'Got it!', fixed: '✓ Bug fixed!' },
  };
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const rand = (a, b) => a + Math.random() * (b - a);
  const place = (el, x, y, rot = 0) => { el.style.transform = `translate(${x}px, ${y}px) rotate(${rot}deg)`; };
  const say = async (text, ms = 900) => { bubble.textContent = text; bubble.classList.add('show'); await wait(ms); bubble.classList.remove('show'); };

  // walk the character from (x0,y) to (x1,y); onFrame lets the carried bug follow
  const walk = (x0, x1, y, speed, onFrame) => new Promise(resolve => {
    const dist = Math.abs(x1 - x0), dur = (dist / speed) * 1000;
    const start = performance.now();
    char.classList.add('walking');
    const tick = now => {
      const p = Math.min((now - start) / dur, 1);
      const x = x0 + (x1 - x0) * p;
      place(char, x, y);
      if (onFrame) onFrame(x, y, now);
      if (p < 1) requestAnimationFrame(tick);
      else { char.classList.remove('walking'); resolve(); }
    };
    requestAnimationFrame(tick);
  });

  let busy = false;
  btn.addEventListener('click', async () => {
    if (busy) return;
    busy = true; btn.disabled = true;
    const t = T[lang] || T.tr;
    const W = window.innerWidth, H = window.innerHeight;
    const s = W < 560 ? 0.8 : 1;
    char.style.scale = s;

    // 1. a bug shows up somewhere on the current screen
    const bx = rand(W * 0.2, W * 0.8), by = rand(Math.max(220, H * 0.45), H - 60);
    const bug = document.createElement('div');
    bug.className = 'loose-bug pop walking';
    bug.appendChild(bugSvg.cloneNode(true));
    stage.appendChild(bug);
    const ring = document.createElement('div');
    ring.className = 'alert-ring';
    ring.style.left = bx + 'px'; ring.style.top = by + 'px';
    stage.appendChild(ring);
    let bugX = bx, bugY = by, bugRot = rand(0, 360);
    place(bug, bugX, bugY, bugRot);

    // the bug jitters around its spot until caught
    let caught = false;
    const jitter = now => {
      if (caught) return;
      bugRot += Math.sin(now / 180) * 3;
      place(bug, bx + Math.sin(now / 260) * 10, by + Math.cos(now / 340) * 6, bugRot);
      requestAnimationFrame(jitter);
    };
    requestAnimationFrame(jitter);
    await wait(500);

    // 2. Nihat walks in from the nearer side
    const fromLeft = bx > W / 2 ? false : true;
    const startX = fromLeft ? -70 : W + 70;
    const handGap = 31 * s;                 // right hand sits to the right of his centre
    const stopX = bx - handGap;
    const footY = by + 48 * s;
    char.classList.add('on');
    place(char, startX, footY);
    say(t.spot, 1100);
    await walk(startX, stopX, footY, W < 560 ? 200 : 300);

    // 3. crouch, grab, lift it overhead
    char.classList.add('crouch');
    await wait(280);
    caught = true; bug.classList.remove('walking');
    char.classList.remove('crouch');
    char.classList.add('carrying');
    const follow = (x, y, now = performance.now()) => {
      bugX = x + handGap + 6 * s; bugY = y - 168 * s;
      place(bug, bugX, bugY, 180 + Math.sin(now / 90) * 12);
    };
    // ease the bug up into his hand
    const liftStart = performance.now();
    await new Promise(r => {
      const step = now => {
        const p = Math.min((now - liftStart) / 300, 1);
        const tx = stopX + handGap + 6 * s, ty = footY - 168 * s;
        place(bug, bx + (tx - bx) * p, by + (ty - by) * p, bugRot + (180 - bugRot) * p);
        if (p < 1) requestAnimationFrame(step); else r();
      };
      requestAnimationFrame(step);
    });
    bug.classList.add('walking');
    await say(t.got, 800);

    // 4. carry it off the other way
    const exitX = fromLeft ? W + 90 : -90;
    await walk(stopX, exitX, footY, W < 560 ? 230 : 340, follow);

    // 5. done
    bug.remove(); ring.remove();
    char.classList.remove('on', 'carrying');
    badge.textContent = t.fixed;
    badge.classList.remove('show'); void badge.offsetWidth; badge.classList.add('show');
    await wait(2000);
    badge.classList.remove('show');
    busy = false; btn.disabled = false;
  });
}

/* ---------- Copy buttons on code blocks (project pages) ---------- */
function setupCodeCopy() {
  document.querySelectorAll('.code-copy').forEach(btn => {
    btn.addEventListener('click', async () => {
      const code = btn.parentElement.querySelector('code');
      const text = code ? code.innerText : '';
      try { await navigator.clipboard.writeText(text); }
      catch (e) {
        const ta = document.createElement('textarea');
        ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select();
        try { document.execCommand('copy'); } catch (err) { /* ignore */ }
        ta.remove();
      }
      const icon = btn.querySelector('i');
      icon.className = 'fas fa-check'; btn.classList.add('copied');
      showToast(lang === 'en' ? 'Copied!' : 'Kopyalandı!');
      setTimeout(() => { icon.className = 'far fa-copy'; btn.classList.remove('copied'); }, 1600);
    });
  });
}

/* ---------- Init ---------- */
document.addEventListener('DOMContentLoaded', () => {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
  captureTurkish();
  let saved = 'tr';
  try { saved = localStorage.getItem('preferred-language') || 'tr'; } catch (e) { /* storage unavailable */ }
  if (saved === 'en') applyLanguage('en', false);

  document.querySelectorAll('.lang-btn').forEach(b => b.addEventListener('click', () => {
    if (b.dataset.lang !== lang) applyLanguage(b.dataset.lang);
  }));

  startHero();
  setupReveal();
  setupCounters();
  setupScroll();
  setupActiveNav();
  setupMenu();
  setupPointerEffects();
  setupEmail();
  setupMarquee();
  setupBug();
  setupFixer();
  setupCodeCopy();
});
