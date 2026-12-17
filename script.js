(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
  const root = document.documentElement;

  /* theme */
  $('#theme').addEventListener('click', () => {
    const n = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = n;
    try { localStorage.setItem('theme', n); } catch (e) {}
  });

  /* mobile menu */
  const links = $('#links');
  $('#burger').addEventListener('click', () => links.classList.toggle('open'));
  $$('a', links).forEach(a => a.addEventListener('click', () => links.classList.remove('open')));

  /* reveal on scroll */
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: .1 });
  $$('.reveal').forEach((n, i) => { n.style.setProperty('--d', (i % 4) * 0.07 + 's'); io.observe(n); });

  /* counters */
  const co = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const b = e.target, to = parseFloat(b.dataset.count), dec = +(b.dataset.dec || 0), t0 = performance.now();
    (function step(t) {
      const p = Math.min((t - t0) / 1400, 1);
      b.textContent = (to * (1 - Math.pow(1 - p, 3))).toFixed(dec);
      if (p < 1) requestAnimationFrame(step);
    })(t0);
    co.unobserve(b);
  }), { threshold: .6 });
  $$('[data-count]').forEach(b => co.observe(b));

  /* scroll: progress, active link, to-top */
  const prog = $('#progress'), top = $('#toTop'), secs = $$('main section'), navLinks = $$('a', links);
  let ticking = false;
  const onScroll = () => {
    const h = document.documentElement;
    prog.style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight) * 100) + '%';
    top.classList.toggle('show', h.scrollTop > 600);
    let cur = '';
    secs.forEach(s => { if (s.getBoundingClientRect().top < 140) cur = s.id; });
    navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + cur));
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(() => { onScroll(); ticking = false; }); } }, { passive: true });
  onScroll();
  top.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));

  /* project details (durations are assigned estimates, edit freely) */
  const GH = 'https://github.com/Abdulrehman-9236';
  const PROJECTS = [
    { kind: 'Networking · DCN Course Project', title: 'Secure Healthcare Network System',
      desc: 'A secure, organised hospital network designed in Cisco Packet Tracer, connecting multiple departments through separate networks with controlled communication.',
      dur: '12 days', type: 'Academic · Data Communication & Networking', git: GH + '/Secure-Healthcare-Network-System',
      feat: ['Seven segmented networks: Admin / Manager, Private Ward, X-Ray / Medical Tests, General Ward, Reception, Pharmacy and Guest / Waiting Room', 'IP addressing and subnetting for every department', 'Router and switch configuration with RIP Version 2 for dynamic routing', 'Guest wireless network isolated from internal systems', 'Tested with intra- and inter-department pings, routing-table checks and guest-isolation verification'],
      tech: ['Cisco Packet Tracer', 'RIP v2', 'IP Addressing & Subnetting', 'Cisco 2960 Switches', 'Routers', 'Wireless Routers'],
      note: 'Planned next: VLANs, firewalls, OSPF, centralised hospital servers and network redundancy.' },
    { kind: 'Full-Stack Web App', title: 'Campus Lost & Found',
      desc: 'A responsive campus community application for reporting lost belongings, posting found items, searching and filtering reports, and tracking item status.',
      dur: '20 days', type: 'Full-stack web application', git: GH,
      feat: ['Account registration and login with bcrypt-hashed passwords', 'JWT authentication for creating, editing and deleting reports', 'Public item board with keyword, type and status filters', 'MongoDB storage with Mongoose models and a REST API', 'Owners can mark a report as claimed or delete their own'],
      tech: ['JavaScript', 'Node.js', 'Express', 'MongoDB / Mongoose', 'JWT', 'bcrypt', 'REST API', 'HTML5', 'CSS3'], note: '' },
    { kind: 'Machine Learning', title: 'AI-Based Emotion Recognition',
      desc: 'A real-time facial emotion recognition system built on a CNN-based deep-learning model.',
      dur: '18 days', type: 'Machine learning · Computer vision', git: GH,
      feat: ['Classifies 4+ expressions: happiness, sadness, anger and surprise', 'Dataset collected, cleaned and augmented to improve generalisation and reduce overfitting', 'OpenCV inference pipeline optimised for real-time prediction on live webcam input'],
      tech: ['Python', 'TensorFlow / Keras', 'OpenCV', 'CNN', 'Deep Learning'], note: '' },
    { kind: 'Algorithms & Bioinformatics', title: 'DNA Sequence Similarity Analyzer',
      desc: 'A web-based bioinformatics tool that computes DNA sequence similarity using the Longest Common Subsequence algorithm.',
      dur: '7 days', type: 'Algorithms · Web tool', git: GH,
      feat: ['LCS implemented with dynamic programming, reducing complexity from exponential to O(n×m)', 'Interactive Flask interface with input validation', 'Time and space complexity trade-offs documented'],
      tech: ['Python', 'Flask', 'HTML', 'CSS', 'Dynamic Programming', 'LCS'], note: '' },
    { kind: 'Digital Logic Design', title: 'Digital Clock System',
      desc: 'A 24-hour digital clock designed and simulated using 7490 decade counter ICs and 7447 BCD-to-7-segment decoder ICs.',
      dur: '5 days', type: 'Academic · Digital Logic Design', git: '',
      feat: ['Displays hours, minutes and seconds in HH:MM:SS format', 'Sequential digital counting driven by a 1 Hz clock signal', 'Six seven-segment displays for real-time output', 'Automatically resets after 23:59:59'],
      tech: ['7490 Decade Counters', '7447 BCD Decoders', 'Seven-Segment Displays', 'Digital Electronics', 'Circuit Simulation'], note: 'Circuit design and simulation project; no code repository.' }
  ];
  const modal = $('#modal'), mCard = $('#mCard');
  let lastFocus = null;
  const openModal = i => {
    const p = PROJECTS[i]; if (!p) return;
    lastFocus = document.activeElement;
    $('#mKind').textContent = p.kind; $('#mTitle').textContent = p.title; $('#mDesc').textContent = p.desc;
    $('#mDur').textContent = p.dur; $('#mType').textContent = p.type;
    $('#mFeat').innerHTML = p.feat.map((f, k) => `<li class="m-stag" style="--i:${k}"></li>`).join('');
    $$('#mFeat li').forEach((li, k) => li.textContent = p.feat[k]);
    $('#mTech').innerHTML = p.tech.map((t, k) => `<span class="m-stag" style="--i:${k}"></span>`).join('');
    $$('#mTech span').forEach((s, k) => s.textContent = p.tech[k]);
    $('#mNote').textContent = p.note;
    const g = $('#mGit'); g.hidden = !p.git; if (p.git) g.href = p.git;
    modal.hidden = false; document.body.classList.add('lock');
    requestAnimationFrame(() => requestAnimationFrame(() => { modal.classList.add('open'); $('.m-x').focus(); }));
  };
  const closeModal = () => {
    modal.classList.remove('open'); document.body.classList.remove('lock');
    setTimeout(() => { modal.hidden = true; if (lastFocus) lastFocus.focus(); }, 350);
  };
  $$('.prow').forEach(r => {
    r.addEventListener('click', () => openModal(+r.dataset.project));
    r.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openModal(+r.dataset.project); } });
  });
  $$('[data-close]').forEach(b => b.addEventListener('click', closeModal));
  addEventListener('keydown', e => { if (e.key === 'Escape' && !modal.hidden) closeModal(); });

  /* mouse effects */
  if (!reduce && fine) {
    const cursor = $('#cursor'), label = $('#cursorLabel'), grid = $('#gridHl'), photo = $('#photo');
    let mx = -100, my = -100, cx = -100, cy = -100, visible = false;
    document.body.classList.add('has-cursor');

    /* labels: explicit data-cursor first, then by element type */
    const labelFor = el => {
      const d = el.closest('[data-cursor]');
      if (d) return d.dataset.cursor;
      const a = el.closest('a');
      if (!a) return '';
      if (a.matches('.btn,.nav a,.links a,.logo,.textlink')) return '';
      const href = a.getAttribute('href') || '';
      if (href.startsWith('mailto:')) return 'Email';
      if (a.target === '_blank') return 'Open';
      return '';
    };

    addEventListener('mousemove', e => {
      mx = e.clientX; my = e.clientY;
      if (!visible) { cx = mx; cy = my; visible = true; }
    }, { passive: true });

    (function loop() {
      cx += (mx - cx) * .22; cy += (my - cy) * .22;
      const rot = cursor.classList.contains('label') || cursor.classList.contains('big') ? 0 : 45 + Math.min(Math.hypot(mx - cx, my - cy), 40) * 2;
      cursor.style.transform = `translate3d(${cx}px,${cy}px,0) rotate(${rot}deg)`;
      grid.style.setProperty('--mx', mx + 'px'); grid.style.setProperty('--my', my + 'px');
      if (photo) { const vx = mx / innerWidth - .5, vy = my / innerHeight - .5; photo.style.transform = `translate(${vx * -8}px,${vy * -8}px)`; }
      requestAnimationFrame(loop);
    })();

    document.addEventListener('mouseover', e => {
      const l = labelFor(e.target);
      const interactive = e.target.closest('a,button,.stat,.cert,.skill,.prow,.exp');
      if (l) {
        label.textContent = l;
        cursor.style.width = (label.scrollWidth + 30) + 'px';
        cursor.style.marginLeft = -((label.scrollWidth + 30) / 2) + 'px';
        cursor.classList.add('label'); cursor.classList.remove('big');
      } else {
        label.textContent = '';
        cursor.style.width = cursor.style.marginLeft = '';
        cursor.classList.remove('label');
        cursor.classList.toggle('big', !!interactive);
      }
    });
    addEventListener('mousedown', () => cursor.style.scale = '.75');
    addEventListener('mouseup', () => cursor.style.scale = '');
    document.addEventListener('mouseleave', () => cursor.style.opacity = 0);
    document.addEventListener('mouseenter', () => cursor.style.opacity = '');

    /* magnetic buttons */
    $$('.btn').forEach(b => {
      b.addEventListener('mousemove', e => {
        const r = b.getBoundingClientRect();
        b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .2}px,${(e.clientY - r.top - r.height / 2) * .3}px)`;
      });
      b.addEventListener('mouseleave', () => b.style.transform = '');
    });
  }

  $('#yr').textContent = new Date().getFullYear();
})();
