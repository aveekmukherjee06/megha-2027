/* =====================================================================
   MEGHA · NEW YEAR 2027 — CELESTIAL INTERACTIVE ENGINE
   Starfield · Sparkle Bursts · Wish Balloons · Cherry Blossom Shower
===================================================================== */

(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  const store = {
    get(k, fb) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : fb; } catch { return fb; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
  };

  let tTimer = null;
  function toast(msg) {
    const el = $('#toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(tTimer);
    tTimer = setTimeout(() => el.classList.remove('show'), 2800);
  }

  // ===================================================================
  // STARFIELD, SPARKLE BURSTS & STARBURST FIREWORKS CANVAS
  // ===================================================================
  const sky = $('#skyCanvas');
  const ctx = sky.getContext('2d');
  let stars = [];
  let bursts = [];

  function initSky() {
    sky.width = window.innerWidth;
    sky.height = window.innerHeight;
    stars = Array.from({ length: 110 }, () => ({
      x: Math.random() * sky.width,
      y: Math.random() * sky.height,
      r: 0.6 + Math.random() * 1.6,
      p: Math.random() * Math.PI * 2,
      s: 0.008 + Math.random() * 0.02
    }));
  }
  initSky();
  window.addEventListener('resize', initSky);

  function spawnStarburst(x, y) {
    const palette = ['#FF6B9D', '#FFB3D1', '#D4A8F5', '#FFF0F5', '#FFE4F0', '#FFF4A3'];
    for (let i = 0; i < 48; i++) {
      const a = (Math.PI * 2 * i) / 48 + (Math.random() - 0.5) * 0.18;
      const sp = 1.8 + Math.random() * 4.5;
      bursts.push({
        x, y,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp,
        life: 1,
        r: 1.5 + Math.random() * 2.2,
        c: palette[Math.floor(Math.random() * palette.length)]
      });
    }
  }

  function triggerStarbursts(n = 4) {
    for (let i = 0; i < n; i++) {
      setTimeout(() => {
        spawnStarburst(sky.width * (0.15 + Math.random() * 0.7), sky.height * (0.14 + Math.random() * 0.42));
      }, i * 240);
    }
  }

  function renderSky() {
    ctx.clearRect(0, 0, sky.width, sky.height);
    for (const s of stars) {
      s.p += s.s;
      ctx.globalAlpha = 0.25 + 0.65 * Math.abs(Math.sin(s.p));
      ctx.fillStyle = '#FFF5F9';
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
    bursts = bursts.filter((b) => b.life > 0.02);
    for (const b of bursts) {
      b.x += b.vx;
      b.y += b.vy;
      b.vy += 0.04;
      b.vx *= 0.985;
      b.life -= 0.013;
      ctx.globalAlpha = b.life;
      ctx.fillStyle = b.c;
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(renderSky);
  }
  renderSky();

  // ===================================================================
  // CHERRY BLOSSOM SHOWER & SKY BALLOONS
  // ===================================================================
  const blossomSvg = () => `
    <svg viewBox="0 0 60 60" width="100%" height="100%">
      <g transform="translate(30 30)">
        <ellipse cx="0" cy="-14" rx="8" ry="13" fill="#FFD6E4" opacity="0.95"/>
        <ellipse cx="0" cy="-14" rx="8" ry="13" fill="#FFB3D1" transform="rotate(72)"/>
        <ellipse cx="0" cy="-14" rx="8" ry="13" fill="#E3CEFA" transform="rotate(144)"/>
        <ellipse cx="0" cy="-14" rx="8" ry="13" fill="#FFD6E4" transform="rotate(216)"/>
        <ellipse cx="0" cy="-14" rx="8" ry="13" fill="#F0D7FA" transform="rotate(288)"/>
        <circle r="4.5" fill="#FFF4A3"/>
      </g>
    </svg>`;

  function blossomShower(count = 44) {
    const layer = $('#petalLayer');
    for (let i = 0; i < count; i++) {
      const el = document.createElement('span');
      el.className = 'blossom-drop';
      const sz = 18 + Math.random() * 20;
      el.style.width = `${sz}px`;
      el.style.height = `${sz}px`;
      el.style.left = `${Math.random() * 100}vw`;
      el.style.setProperty('--sway', `${(Math.random() > 0.5 ? 1 : -1) * (20 + Math.random() * 44)}px`);
      el.style.animationDuration = `${3.5 + Math.random() * 3.0}s`;
      el.style.animationDelay = `${Math.random() * 0.85}s`;
      el.innerHTML = blossomSvg();
      layer.appendChild(el);
      setTimeout(() => el.remove(), 7800);
    }
  }

  function releaseVisualBalloons(n = 3) {
    const layer = $('#balloonSkyLayer');
    for (let i = 0; i < n; i++) {
      setTimeout(() => {
        const l = document.createElement('div');
        l.className = 'sky-balloon';
        l.style.left = `${14 + Math.random() * 72}vw`;
        l.style.setProperty('--drift', `${(Math.random() > 0.5 ? 1 : -1) * (20 + Math.random() * 60)}px`);
        layer.appendChild(l);
        setTimeout(() => l.remove(), 6800);
      }, i * 260);
    }
  }

  // Grand Entry Controls
  const entry = $('#celestialEntry');
  $('#enterBtn')?.addEventListener('click', () => {
    entry.classList.add('open');
    document.body.classList.remove('entry-locked');
    setTimeout(() => {
      triggerStarbursts(5);
      blossomShower(46);
      releaseVisualBalloons(4);
      toast('Happy New Year 2027, Megha! 🌸✨');
    }, 300);
  });
  $('#replayIntroBtn')?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => {
      entry.classList.remove('open');
      document.body.classList.add('entry-locked');
    }, 300);
  });

  $('#navBlossomBtn')?.addEventListener('click', () => { blossomShower(38); toast('Cherry blossoms for Megha! 🌸'); });
  $('#heroBlossomBtn')?.addEventListener('click', () => { blossomShower(48); toast('Blossom shower deployed! 🌸'); });
  $('#finaleBlossomBtn')?.addEventListener('click', () => { blossomShower(52); toast('Wishing you soft skies all 2027! 🌸'); });
  $('#navSparkleBtn')?.addEventListener('click', () => triggerStarbursts(3));
  $('#heroSparkleBtn')?.addEventListener('click', () => { triggerStarbursts(5); toast('Sparkle burst lit up for 2027! ✨'); });
  $('#cdSparkleBtn')?.addEventListener('click', () => triggerStarbursts(6));
  $('#cdBalloonBtn')?.addEventListener('click', () => { releaseVisualBalloons(4); toast('Wish balloons floating into 2027! 🎈'); });
  $('#finaleBurstBtn')?.addEventListener('click', () => { triggerStarbursts(7); releaseVisualBalloons(4); blossomShower(35); toast('Cheers to Megha & 2027! 🥂'); });

  // ===================================================================
  // MENU & PROGRESS
  // ===================================================================
  const secs = $$('.sec-track');
  const menuLinks = $('#menuLinks');
  secs.forEach((s) => {
    const a = document.createElement('a');
    a.href = `#${s.id}`;
    a.className = 'menu-link';
    a.innerHTML = `<span>✧</span><span>${s.dataset.title}</span>`;
    a.addEventListener('click', closeMenu);
    menuLinks.appendChild(a);
  });
  function openMenu() { $('#sideMenu').hidden = false; $('#menuShade').hidden = false; $('#openMenuBtn').setAttribute('aria-expanded', 'true'); }
  function closeMenu() { $('#sideMenu').hidden = true; $('#menuShade').hidden = true; $('#openMenuBtn').setAttribute('aria-expanded', 'false'); }
  $('#openMenuBtn')?.addEventListener('click', openMenu);
  $('#closeMenuBtn')?.addEventListener('click', closeMenu);
  $('#menuShade')?.addEventListener('click', closeMenu);

  const visited = new Set();
  const revObs = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) e.target.classList.add('visible'); }), { threshold: 0.04 });
  $$('.reveal').forEach((el) => revObs.observe(el));

  const trkObs = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) {
      visited.add(e.target.id);
      $('#navFill').style.width = `${Math.round((visited.size / secs.length) * 100)}%`;
    }
  }), { threshold: 0.22 });
  secs.forEach((s) => trkObs.observe(s));

  // Countdown
  const target = new Date('2027-01-01T00:00:00+05:30').getTime();
  function tick() {
    let diff = target - Date.now();
    if (diff <= 0) {
      $('#cdTitle').innerHTML = `Welcome to <span class="serif-it grad-text">2027</span>, Megha! ✧`;
      $('#cdSub').textContent = 'Time glowing inside the brand new year:';
      diff = Math.abs(diff);
    }
    $('#dVal').textContent = String(Math.floor(diff / 86400000)).padStart(2, '0');
    $('#hVal').textContent = String(Math.floor((diff % 86400000) / 3600000)).padStart(2, '0');
    $('#mVal').textContent = String(Math.floor((diff % 3600000) / 60000)).padStart(2, '0');
    $('#sVal').textContent = String(Math.floor((diff % 60000) / 1000)).padStart(2, '0');
  }
  tick();
  setInterval(tick, 1000);

  // Message controls
  const letter = $('#glassLetter');
  $('#foldNoteBtn')?.addEventListener('click', () => letter.classList.toggle('folded'));
  letter?.addEventListener('click', () => { if (letter.classList.contains('folded')) letter.classList.remove('folded'); });
  $('#sparkleModeBtn')?.addEventListener('click', (e) => {
    const on = letter.classList.toggle('sparkle-on');
    e.currentTarget.classList.toggle('active', on);
  });
  $('#sealOrbBtn')?.addEventListener('click', (e) => { e.stopPropagation(); blossomShower(24); toast('Sealed under the stars for Megha! 🌸'); });

  // Wish Balloon Archive
  let balloons = store.get('megha_balloons_2027', [
    'Peaceful mornings, big milestones & easy happiness for Megha 🌸',
    'Unforgettable laughs & zero stress all through 2027 ✧'
  ]);
  function renderBalloons() {
    const wrap = $('#balloonArchive');
    wrap.innerHTML = '';
    balloons.slice().reverse().forEach((w) => {
      const div = document.createElement('div');
      div.className = 'l-item';
      div.textContent = `🎈 ${w}`;
      wrap.appendChild(div);
    });
  }
  renderBalloons();
  $('#balloonForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const inp = $('#balloonInput');
    const v = inp.value.trim();
    if (!v) return;
    balloons.push(v);
    store.set('megha_balloons_2027', balloons);
    inp.value = '';
    renderBalloons();
    releaseVisualBalloons(2);
    toast('Balloon released into the midnight sky! 🎈');
  });

  // Moodboard
  const moods = ['Soft Mornings ☕', 'Midnight Drives 🌙', 'Big Career Wins 🚀', 'Loud Laughs 😂', 'Zero Drama 🕊️', 'Main Character Glow ✨', 'Comfort Food 🍜', 'Spontaneous Trips 🗺️', 'Good Music Only 🎧', 'Inner Peace 🌸'];
  let pickedMoods = store.get('megha_moods_2027', []);
  function renderMoods() {
    const wrap = $('#moodChips');
    wrap.innerHTML = '';
    moods.forEach((m) => {
      const b = document.createElement('button');
      b.className = `mood-chip ${pickedMoods.includes(m) ? 'on' : ''}`;
      b.textContent = m;
      b.addEventListener('click', () => {
        if (pickedMoods.includes(m)) pickedMoods = pickedMoods.filter((x) => x !== m);
        else pickedMoods.push(m);
        store.set('megha_moods_2027', pickedMoods);
        renderMoods();
      });
      wrap.appendChild(b);
    });
    $('#moodSummary').textContent = pickedMoods.length
      ? `MANIFESTED (${pickedMoods.length}): ${pickedMoods.slice(0, 4).join(' · ')}${pickedMoods.length > 4 ? ' +' + (pickedMoods.length - 4) : ''}`
      : 'SELECTED: 0 VIBES — TAP TO MANIFEST ✧';
  }
  renderMoods();

  // Open-When Modal
  const openWhen = {
    doubt: ['When You Doubt Yourself 🌟', 'Pause and look back at everything you already handled gracefully. You are way more capable, smart, and resilient than a tough moment makes you feel. Keep going — you\'ve got this.'],
    tired: ['When Today Felt Heavy ☕', 'You don\'t have to carry the whole week on your shoulders tonight. Rest without guilt, drink water, listen to comfort songs, and reset gently tomorrow.'],
    laugh: ['When You Need Instant Chaos 😂', 'Text immediately for emergency bad jokes, absurd commentary, or a solid 20-minute rant that somehow ends with both of us laughing.'],
    win: ['When You Achieve Something Big 🥂', 'YES MEGHA!! Never downplay your wins. Screenshot the moment, treat yourself properly, and celebrate loud — you earned every bit of it.'],
    midnight: ['When It\'s 2 AM & Thoughts Are Loud 🌙', 'Half of 2 AM thoughts are just tired brains exaggerating. Nothing needs solving tonight. Breathe slow, turn down the noise, and let morning make it lighter.'],
    miss: ['When You Want a Reminder 💌', 'You matter, your vibe lifts rooms, and you always have a genuine friend cheering loudly for your happiness in 2027 and beyond.']
  };
  const modalBg = $('#modalBg');
  function closeModal() { modalBg.hidden = true; $('#modalContent').innerHTML = ''; }
  $('#modalX')?.addEventListener('click', closeModal);
  modalBg?.addEventListener('click', (e) => { if (e.target === modalBg) closeModal(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { closeModal(); closeMenu(); } });
  $$('.env-tile').forEach((btn) => btn.addEventListener('click', () => {
    const [t, b] = openWhen[btn.dataset.key];
    $('#modalContent').innerHTML = `<span class="mono kicker">OPEN-WHEN NOTE</span><h3 style="font-size:1.9rem;margin:0.5rem 0 0.8rem;color:#FFB3D1;">${t}</h3><p style="color:#FDF0F6;font-size:1.03rem;line-height:1.75;">${b}</p><p class="script" style="font-size:1.6rem;color:#FF6B9D;margin:1rem 0 0;">— Always rooting for you ✧</p>`;
    modalBg.hidden = false;
  }));

  // Constellation Wheel
  const slices = [
    { label: 'Coffee & Talks', c: '#FF6B9D', t: '#2D0A1F', d: 'Long overdue catch-up with iced coffee or warm chai.' },
    { label: 'Food Treat', c: '#D4A8F5', t: '#2D0A1F', d: 'Whatever craving wins — treat officially claimed!' },
    { label: 'Midnight Drive', c: '#2D0A1F', t: '#FFB3D1', d: 'Windows down, good playlist, zero rush.' },
    { label: 'Movie Night', c: '#FFB3D1', t: '#2D0A1F', d: 'Comfort movie + maximum commentary.' },
    { label: 'Sunset Walk', c: '#FFE4F0', t: '#2D0A1F', d: 'Fresh air, glowing skies, and peaceful vibes.' },
    { label: 'Dessert Hunt', c: '#B89BF0', t: '#FFF5F9', d: 'Strict policy: sweetness first, calories don\'t exist.' },
    { label: 'Rant Session', c: '#E8A0BF', t: '#2D0A1F', d: 'Full uninterrupted hype-and-vent pass.' },
    { label: 'Wild Card', c: '#3D1F3A', t: '#FFF0F5', d: 'Zero plans — spontaneous good memory unlocked.' }
  ];
  const wSvg = $('#meghaWheel');
  const cx = 180, cy = 180, r = 172, step = (2 * Math.PI) / slices.length;
  slices.forEach((sl, i) => {
    const a1 = i * step - Math.PI / 2, a2 = a1 + step, mid = (a1 + a2) / 2;
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    const x2 = cx + r * Math.cos(a2), y2 = cy + r * Math.sin(a2);
    const tx = cx + r * 0.62 * Math.cos(mid), ty = cy + r * 0.62 * Math.sin(mid);
    let deg = (mid * 180) / Math.PI;
    if (Math.cos(mid) < 0) deg += 180;
    wSvg.innerHTML += `<path d="M${cx},${cy} L${x1.toFixed(1)},${y1.toFixed(1)} A${r},${r} 0 0,1 ${x2.toFixed(1)},${y2.toFixed(1)} Z" fill="${sl.c}" stroke="#1A0F1E" stroke-width="2"/><text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" fill="${sl.t}" font-family="Outfit, sans-serif" font-size="11.5" font-weight="600" text-anchor="middle" dominant-baseline="middle" transform="rotate(${deg.toFixed(1)}, ${tx.toFixed(1)}, ${ty.toFixed(1)})">${sl.label}</text>`;
  });
  let ang = 0, spin = false;
  function doSpin() {
    if (spin) return;
    spin = true;
    const pick = Math.floor(Math.random() * slices.length);
    const sd = 360 / slices.length;
    ang += 5 * 360 + ((360 - (pick * sd + sd / 2) - (ang % 360) + 360) % 360);
    wSvg.style.transform = `rotate(${ang}deg)`;
    setTimeout(() => {
      spin = false;
      $('#wheelOutTitle').textContent = slices[pick].label;
      $('#wheelOutDesc').textContent = slices[pick].d;
      triggerStarbursts(2);
    }, 4250);
  }
  $('#spinWheelBtn')?.addEventListener('click', doSpin);
  $('#spinWheelBtn2')?.addEventListener('click', doSpin);

  // Bucket List
  const bucketData = [
    'Chase at least one dream you used to be nervous about',
    'Catch an unforgettable 2027 sunset',
    'Go on a zero-plan food or dessert adventure',
    'Have a laugh-till-you-cry memory',
    'Build a cozy routine that protects your peace',
    'Celebrate every tiny win loudly',
    'Try a brand new place or café',
    'Look back next December genuinely proud'
  ];
  let bState = store.get('megha_bucket_2027', []);
  function renderBucket() {
    const g = $('#bGrid');
    g.innerHTML = '';
    bucketData.forEach((txt, i) => {
      const done = bState.includes(i);
      const b = document.createElement('button');
      b.className = `b-item ${done ? 'done' : ''}`;
      b.innerHTML = `<span class="b-check">${done ? '✓' : ''}</span><span>${txt}</span>`;
      b.addEventListener('click', () => {
        if (bState.includes(i)) bState = bState.filter((x) => x !== i);
        else { bState.push(i); toast('Added to the 2027 highlight reel ✧'); }
        store.set('megha_bucket_2027', bState);
        renderBucket();
      });
      g.appendChild(b);
    });
    $('#bDone').textContent = bState.length;
  }
  renderBucket();
  $('#resetBucket')?.addEventListener('click', () => { bState = []; store.set('megha_bucket_2027', bState); renderBucket(); toast('Checklist reset!'); });

  // Coupons (with Undo + Reset built in!)
  const couponData = [
    { id: 'm1', code: 'PASS 01', t: 'Emergency Rant Pass', d: 'Full listening ear, zero interruptions, maximum validation.' },
    { id: 'm2', code: 'PASS 02', t: 'Free Coffee / Dessert', d: 'Cash in anytime your sweet tooth or mood asks for it.' },
    { id: 'm3', code: 'PASS 03', t: 'Instant Hype Speech', d: 'Guaranteed pep talk before any exam, interview, or big day.' },
    { id: 'm4', code: 'PASS 04', t: 'Peace Treaty Card', d: 'If I ever annoy you, instant sincere apology + truce.' },
    { id: 'm5', code: 'PASS 05', t: 'Auto-Win Debate', d: 'You win the argument immediately. No court appeal.' },
    { id: 'm6', code: 'PASS 06', t: '2027 Cheerleader', d: 'Standing support through every high, low, and plot twist.' }
  ];
  let claimed = store.get('megha_coupons_2027', []);
  function renderCoupons() {
    const g = $('#cGrid');
    g.innerHTML = '';
    couponData.forEach((c) => {
      const done = claimed.includes(c.id);
      const card = document.createElement('div');
      card.className = `c-card ${done ? 'claimed' : ''}`;
      card.innerHTML = `${done ? '<span class="c-stamp">CLAIMED ✓</span>' : ''}<div><span class="mono kicker">${c.code}</span><h3>${c.t}</h3><p>${c.d}</p></div><button class="btn-${done ? 'glass' : 'main'} btn-sm">${done ? '↺ Make Available Again' : 'Claim Coupon'}</button>`;
      card.querySelector('button').addEventListener('click', () => {
        if (done) { claimed = claimed.filter((x) => x !== c.id); toast(`"${c.t}" is available again!`); }
        else { claimed.push(c.id); blossomShower(16); toast(`"${c.t}" claimed! Screenshot for proof ✧`); }
        store.set('megha_coupons_2027', claimed);
        renderCoupons();
      });
      g.appendChild(card);
    });
  }
  renderCoupons();
  $('#resetAllCoupons')?.addEventListener('click', () => { claimed = []; store.set('megha_coupons_2027', claimed); renderCoupons(); toast('All coupons reset!'); });

  // Quiz
  const qList = [
    { q: 'What energy is Megha bringing into 2027?', o: ['Boring background vibes', 'Main character glow + realness', 'Half asleep', 'No comment'], a: 1, f: 'Unstoppable glow, zero doubt!' },
    { q: 'What happens when a Wish Balloon is released here?', o: ['Nothing', 'It floats up into the midnight stars', 'It sinks', 'Error 404'], a: 1, f: 'Straight to the stars with your 2027 wish 🎈' },
    { q: 'What is the official rule for Megha\'s 2027 wins?', o: ['Stay quiet about them', 'Celebrate loud and proud', 'Forget them', 'Wait till 2028'], a: 1, f: 'Every tiny AND huge win gets applauded!' },
    { q: 'What if a coupon gets accidentally tapped?', o: ['Gone forever', 'Hit Undo / Make Available Again', 'Pay a fine', 'Cry'], a: 1, f: 'Always reversible, zero stress!' },
    { q: 'What is the promise for all of 2027?', o: ['Good luck figuring it out', 'Always cheering & in your corner', 'Only on Mondays', 'Maybe'], a: 1, f: '100% locked in 🌸' }
  ];
  let qi = 0, qs = 0;
  function renderQ() {
    const box = $('#quizBox');
    if (qi >= qList.length) {
      box.innerHTML = `<div class="center"><div style="font-size:3rem;">${qs >= 4 ? '🌟' : '🌸'}</div><h3>Score: ${qs} / ${qList.length}</h3><p class="muted" style="margin:0.6rem 0 1.2rem;">${qs === 5 ? 'Flawless victory — total icon!' : 'Sweet score — bonus dessert pass unlocked!'}</p><button class="btn-main" id="reQuiz">Play Again</button></div>`;
      $('#reQuiz').addEventListener('click', () => { qi = 0; qs = 0; renderQ(); });
      if (qs >= 4) triggerStarbursts(3);
      return;
    }
    const it = qList[qi];
    box.innerHTML = `<span class="mono kicker">Q ${qi + 1} / ${qList.length} · SCORE ${qs}</span><div class="q-title">${it.q}</div><div class="q-opts">${it.o.map((x, i) => `<button class="q-opt" data-i="${i}">${x}</button>`).join('')}</div><div class="q-fb" id="qFb" hidden></div>`;
    $$('.q-opt', box).forEach((b) => b.addEventListener('click', () => {
      const p = Number(b.dataset.i);
      const all = $$('.q-opt', box);
      all.forEach((x) => (x.disabled = true));
      if (p === it.a) { b.classList.add('ok'); qs++; } else { b.classList.add('no'); all[it.a].classList.add('ok'); }
      const fb = $('#qFb', box);
      fb.hidden = false;
      fb.innerHTML = `<strong>${p === it.a ? 'Yes!' : 'Almost!'}</strong> ${it.f}<div style="margin-top:0.75rem;"><button class="btn-main btn-sm" id="nxQ">${qi === qList.length - 1 ? 'See Score' : 'Next →'}</button></div>`;
      $('#nxQ').addEventListener('click', () => { qi++; renderQ(); });
    }));
  }
  renderQ();

  // Crystal Ball
  const props = [
    'Megha, you bring a warmth that makes good days great and rough days bearable.',
    'Your honesty is one of the rarest green flags anyone could ask for.',
    'You handle chaotic days with way more grace than you give yourself credit for.',
    'Every room genuinely gets funnier the moment you decide to speak.',
    'You deserve gentle love, loyal friends, and mornings without alarms.',
    'Never doubt how bright your future looks — you\'re building it right now.',
    'Your laugh can literally undo a bad mood in three seconds.',
    'Quiet strength looks effortlessly stunning on you.',
    'May 2027 surprise you with wins you haven\'t even dared to imagine yet.',
    'You are allowed to rest, dream huge, and pick your peace every single time.',
    'Top-tier cutie energy — irreplaceable, always.',
    'Keep being bold, soft, sharp, and unapologetically Megha!'
  ];
  let pi = 0;
  $('#crystalBtn')?.addEventListener('click', () => {
    pi = (pi + 1) % props.length;
    $('#crysCount').textContent = `PROPHECY #${String(pi + 1).padStart(2, '0')}`;
    $('#crysText').textContent = `"${props[pi]}"`;
    triggerStarbursts(1);
  });

  // Pink-Gold Scratch Foil
  const fc = $('#foilCanvas');
  const fctx = fc.getContext('2d');
  let scratching = false, revealed = false;
  function paintFoil() {
    revealed = false;
    fctx.globalCompositeOperation = 'source-over';
    const g = fctx.createLinearGradient(0, 0, fc.width, fc.height);
    g.addColorStop(0, '#E8A0BF');
    g.addColorStop(0.5, '#FFB3D1');
    g.addColorStop(1, '#D4A8F5');
    fctx.fillStyle = g;
    fctx.fillRect(0, 0, fc.width, fc.height);
    fctx.fillStyle = '#2D0A1F';
    fctx.font = '700 22px "Cormorant Garamond", serif';
    fctx.textAlign = 'center';
    fctx.fillText('✧ Scratch to Reveal, Megha ✧', fc.width / 2, 110);
    fctx.font = '400 12px "Space Mono", monospace';
    fctx.fillText('DRAG FINGER OR MOUSE', fc.width / 2, 142);
  }
  function scratch(cx, cy) {
    const r = fc.getBoundingClientRect();
    fctx.globalCompositeOperation = 'destination-out';
    fctx.beginPath();
    fctx.arc(((cx - r.left) / r.width) * fc.width, ((cy - r.top) / r.height) * fc.height, 26, 0, Math.PI * 2);
    fctx.fill();
    if (!revealed && Math.random() < 0.08) {
      const d = fctx.getImageData(0, 0, fc.width, fc.height).data;
      let clr = 0;
      for (let i = 3; i < d.length; i += 40) if (d[i] === 0) clr++;
      if (clr / (d.length / 40) > 0.45) {
        revealed = true;
        fctx.clearRect(0, 0, fc.width, fc.height);
        blossomShower(28);
        toast('Hidden 2027 wish unlocked! 🌸');
      }
    }
  }
  paintFoil();
  fc.addEventListener('pointerdown', (e) => { scratching = true; scratch(e.clientX, e.clientY); });
  window.addEventListener('pointermove', (e) => { if (scratching) scratch(e.clientX, e.clientY); });
  window.addEventListener('pointerup', () => { scratching = false; });
  $('#refoilBtn')?.addEventListener('click', paintFoil);

  // Tarot Card
  const tarotDeck = [
    ['THE STAR', 'Hope, clarity, and unexpected magic are aligning for you in 2027.'],
    ['THE SUN', 'Brighter mornings, bold confidence, and wins you won\'t even need to chase.'],
    ['THE MOON', 'Trust your intuition — your quiet instincts are right way more often than you think.'],
    ['THE EMPRESS', 'Softness, abundance, and blooming into your most peaceful era yet.'],
    ['THE SPARK', 'A sudden opportunity arrives early this year. Say yes with both hands!'],
    ['THE COMPASS', 'Zero wrong turns ahead — every detour leads somewhere even better.']
  ];
  let ti = 0;
  const tc = $('#tarotCard');
  tc?.addEventListener('click', () => {
    if (!tc.classList.contains('flipped')) {
      $('#tarotName').textContent = tarotDeck[ti][0];
      $('#tarotLine').textContent = tarotDeck[ti][1];
    }
    tc.classList.toggle('flipped');
  });
  $('#drawAgainBtn')?.addEventListener('click', () => {
    ti = (ti + 1) % tarotDeck.length;
    tc.classList.remove('flipped');
    setTimeout(() => {
      $('#tarotName').textContent = tarotDeck[ti][0];
      $('#tarotLine').textContent = tarotDeck[ti][1];
      tc.classList.add('flipped');
    }, 180);
  });

  // Notes Wall
  const initWall = [
    { t: 'New year, softer peace & zero bad energy 🌸', m: 'STAR #01' },
    { t: 'Certified funniest cutie of 2026 & 2027', m: 'STAR #02' },
    { t: 'Sky full of green lights ahead for you, Megha ✧', m: 'STAR #03' },
    { t: 'Leave your own note below whenever you want!', m: 'STAR #04' }
  ];
  let wall = store.get('megha_wall_2027', initWall);
  function renderWall() {
    const g = $('#wallGrid');
    g.innerHTML = '';
    wall.forEach((n) => {
      const d = document.createElement('div');
      d.className = 'wall-card';
      const p = document.createElement('p'); p.textContent = n.t;
      const sp = document.createElement('span'); sp.textContent = n.m;
      d.append(p, sp);
      g.appendChild(d);
    });
  }
  renderWall();
  $('#wallForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const inp = $('#wallInput');
    const v = inp.value.trim();
    if (!v) return;
    wall.push({ t: v, m: `PINNED BY MEGHA · #0${wall.length + 1}` });
    store.set('megha_wall_2027', wall);
    inp.value = '';
    renderWall();
    toast('Pinned to the sparkle wall! ✧');
  });
})();