/* =====================================================================
   MEGHA'S WATERCOLOR DREAMSCAPE · NEW YEAR 2027
   Interactive watercolor canvas · Wishes · Polaroids · Color Mixer · Doodles
====================================================================== */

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
    tTimer = setTimeout(() => el.classList.remove('show'), 3000);
  }

  // ===== WATERCOLOR CANVAS BACKGROUND =====
  const wcCanvas = $('#watercolorCanvas');
  const wcCtx = wcCanvas.getContext('2d');
  let wcBlobs = [];
  let wcRaf = null;
  const palette = ['#F7C6C7', '#A8D5E2', '#C5E1A5', '#FFE082', '#E1BEE7', '#FFCCBC'];

  function wcResize() {
    wcCanvas.width = window.innerWidth;
    wcCanvas.height = window.innerHeight;
  }
  wcResize();
  window.addEventListener('resize', wcResize);

  function spawnBlob(x, y, isMouse = false) {
    const color = palette[Math.floor(Math.random() * palette.length)];
    const size = isMouse ? 60 + Math.random() * 80 : 120 + Math.random() * 200;
    wcBlobs.push({
      x: x ?? Math.random() * wcCanvas.width,
      y: y ?? Math.random() * wcCanvas.height,
      vx: (Math.random() - 0.5) * 0.15,
      vy: (Math.random() - 0.5) * 0.15,
      size,
      maxSize: size * 1.5,
      color,
      opacity: isMouse ? 0.6 : 0.15 + Math.random() * 0.15,
      life: 1,
      decay: isMouse ? 0.008 : 0.0015,
      edges: 5 + Math.floor(Math.random() * 4)
    });
    if (wcBlobs.length > (isMouse ? 30 : 12)) wcBlobs.shift();
  }

  function drawBlob(ctx, blob) {
    ctx.save();
    ctx.globalAlpha = blob.opacity * blob.life;
    ctx.fillStyle = blob.color;
    ctx.beginPath();
    const cx = blob.x, cy = blob.y, r = blob.size;
    const edges = blob.edges;
    for (let i = 0; i < edges; i++) {
      const angle = (i / edges) * Math.PI * 2;
      const variance = 0.6 + Math.random() * 0.4;
      const x = cx + Math.cos(angle) * r * variance;
      const y = cy + Math.sin(angle) * r * variance;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawWatercolor() {
    wcCtx.clearRect(0, 0, wcCanvas.width, wcCanvas.height);
    wcBlobs = wcBlobs.filter(b => b.life > 0.02);
    for (const b of wcBlobs) {
      b.x += b.vx; b.y += b.vy;
      b.vx *= 0.995; b.vy *= 0.995;
      b.size = Math.min(b.size + 0.3, b.maxSize);
      b.life -= b.decay;
      drawBlob(wcCtx, b);
    }
    if (wcBlobs.length) wcRaf = requestAnimationFrame(drawWatercolor); else wcRaf = null;
  }

  function startWatercolor() {
    for (let i = 0; i < 8; i++) spawnBlob();
    if (!wcRaf) drawWatercolor();
    setInterval(() => { if (wcBlobs.length < 8) spawnBlob(); }, 5000);
  }

  // Mouse interaction
  let mouseX = 0, mouseY = 0;
  window.addEventListener('mousemove', (e) => { mouseX = e.clientX; mouseY = e.clientY; });
  setInterval(() => { if (Math.random() < 0.3) spawnBlob(mouseX, mouseY, true); }, 120);

  // ===== SPLASH EFFECT =====
  function createSplash(x, y) {
    const layer = $('#splashLayer');
    const colors = ['#F7C6C7', '#A8D5E2', '#C5E1A5', '#FFE082', '#E1BEE7'];
    for (let i = 0; i < 12; i++) {
      const el = document.createElement('div');
      el.className = 'splash-drop';
      const size = 40 + Math.random() * 60;
      el.style.width = `${size}px`; el.style.height = `${size}px`;
      el.style.left = `${x}px`; el.style.top = `${y}px`;
      el.style.background = colors[Math.floor(Math.random() * colors.length)];
      el.style.animationDuration = `${0.6 + Math.random() * 0.4}s`;
      el.style.animationDelay = `${Math.random() * 0.15}s`;
      layer.appendChild(el);
      setTimeout(() => el.remove(), 1200);
    }
  }

  $('#splashBtn')?.addEventListener('click', () => {
    createSplash(window.innerWidth / 2, window.innerHeight / 2);
    toast('🎨 Splash! Happy accidents welcome.');
  });

  // ===== NAV & DRAWER =====
  const secs = $$('.sec[data-title]');
  const ml = $('#menuLinks');
  secs.forEach((s) => {
    const a = document.createElement('a');
    a.href = `#${s.id}`; a.className = 'm-link';
    a.innerHTML = `<span>🎨</span><span>${s.dataset.title}</span>`;
    a.addEventListener('click', closeM);
    ml.appendChild(a);
  });
  function openM() { $('#sideMenu').hidden = false; $('#menuShade').hidden = false; $('#openMenuBtn').setAttribute('aria-expanded', 'true'); }
  function closeM() { $('#sideMenu').hidden = true; $('#menuShade').hidden = true; $('#openMenuBtn').setAttribute('aria-expanded', 'false'); }
  $('#openMenuBtn')?.addEventListener('click', openM);
  $('#closeMenuBtn')?.addEventListener('click', closeM);
  $('#menuShade')?.addEventListener('click', closeM);

  const vis = new Set();
  const revObs = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) e.target.classList.add('visible'); }), { threshold: 0.05 });
  $$('.reveal').forEach((el) => revObs.observe(el));
  const trkObs = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { vis.add(e.target.id); $('#navFill').style.width = `${Math.round((vis.size / secs.length) * 100)}%`; }
  }), { threshold: 0.2 });
  secs.forEach((s) => trkObs.observe(s));

  // ===== PALETTE SWATCHES - PAINT ON CANVAS =====
  $$('.palette-swatch').forEach((sw) => {
    sw.addEventListener('click', () => {
      const color = sw.style.getPropertyValue('--c').trim();
      for (let i = 0; i < 6; i++) setTimeout(() => spawnBlob(mouseX, mouseY, true), i * 50);
      toast(`Painting with ${color} 🎨`);
    });
  });

  // ===== PAINT A WISH =====
  const wishForm = $('#wishForm');
  const wishPond = $('#wishPond');
  let wishes = store.get('megha_wishes_2027', []);
  function renderWishes() {
    wishPond.innerHTML = '';
    wishes.forEach((w, i) => {
      const el = document.createElement('div');
      el.className = 'wish-bloom';
      el.style.background = w.color;
      el.style.left = `${10 + (i % 4) * 22}%`;
      el.style.top = `${10 + Math.floor(i / 4) * 25}%`;
      el.style.animationDelay = `${i * 0.15}s`;
      el.innerHTML = `"${w.text}"<br><small style="font-family:var(--mono);font-size:0.65rem;opacity:0.8;">${w.date}</small>`;
      wishPond.appendChild(el);
    });
  }
  renderWishes();
  wishForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = $('#wishInput').value.trim();
    const color = $('input[name="wishColor"]:checked', wishForm).value;
    if (!text) return;
    wishes.unshift({ text, color, date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) });
    if (wishes.length > 16) wishes.pop();
    store.set('megha_wishes_2027', wishes);
    $('#wishInput').value = '';
    renderWishes();
    for (let i = 0; i < 8; i++) setTimeout(() => spawnBlob(mouseX, mouseY, true), i * 40);
    toast('🌊 Wish released into the watercolor');
  });

  // ===== MEMORY POLAROIDS =====
  const defaultPolaroids = [
    { img: 'linear-gradient(135deg, #F7C6C7 0%, #E1BEE7 100%)', caption: 'First coffee of the year ☕', date: 'JAN 2027', back: 'The steam curled like a promise. This year tastes like possibility.' },
    { img: 'linear-gradient(135deg, #A8D5E2 0%, #C5E1A5 100%)', caption: 'Sky after rain 🌈', date: 'FEB 2027', back: 'Colors don\'t ask permission to exist. They just bloom.' },
    { img: 'linear-gradient(135deg, #FFE082 0%, #FFCCBC 100%)', caption: 'Golden hour walk ✨', date: 'MAR 2027', back: 'Light hits different when you\'re looking for it.' },
    { img: 'linear-gradient(135deg, #E1BEE7 0%, #F7C6C7 100%)', caption: 'Late night sketches 🎨', date: 'APR 2027', back: 'The best art happens when nobody\'s watching.' },
    { img: 'linear-gradient(135deg, #C5E1A5 0%, #A8D5E2 100%)', caption: 'New plant friend 🌱', date: 'MAY 2027', back: 'Growth is quiet. Then suddenly—there it is.' },
    { img: 'linear-gradient(135deg, #FFCCBC 0%, #FFE082 100%)', caption: 'Perfect imperfect moment 📸', date: 'JUN 2027', back: 'Blur. Grain. Wrong exposure. Perfect anyway.' }
  ];
  let polaroids = store.get('megha_polaroids_2027', defaultPolaroids);
  const polaroidGrid = $('#polaroidGrid');
  function renderPolaroids() {
    polaroidGrid.innerHTML = '';
    polaroids.forEach((p, i) => {
      const el = document.createElement('div');
      el.className = 'polaroid';
      el.innerHTML = `
        <div class="polaroid-inner">
          <div class="polaroid-face polaroid-front">
            <div class="polaroid-img" style="background:${p.img}"></div>
            <div class="polaroid-caption">${p.caption}</div>
          </div>
          <div class="polaroid-face polaroid-back">
            <p class="handwritten">"${p.back}"</p>
            <span class="polaroid-date">${p.date}</span>
          </div>
        </div>`;
      el.addEventListener('click', () => { el.classList.toggle('flipped'); toast('📸 Memory developed'); });
      polaroidGrid.appendChild(el);
    });
  }
  renderPolaroids();

  $('#addPolaroidBtn')?.addEventListener('click', () => {
    const colors = ['linear-gradient(135deg, #F7C6C7 0%, #E1BEE7 100%)', 'linear-gradient(135deg, #A8D5E2 0%, #C5E1A5 100%)', 'linear-gradient(135deg, #FFE082 0%, #FFCCBC 100%)', 'linear-gradient(135deg, #E1BEE7 0%, #A8D5E2 100%)'];
    const img = colors[Math.floor(Math.random() * colors.length)];
    const caption = prompt('Caption for this memory:') || 'A new memory';
    const back = prompt('What\'s the story?') || 'Beautiful in its own way.';
    const date = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: '2-digit' }).toUpperCase();
    polaroids.unshift({ img, caption, date, back });
    if (polaroids.length > 12) polaroids.pop();
    store.set('megha_polaroids_2027', polaroids);
    renderPolaroids();
    toast('📸 New polaroid added to the wall');
  });

  // ===== COLOR MIXER =====
  const mixerTubes = $('#mixerTubes');
  const resultSwatch = $('#resultSwatch');
  const resultName = $('#resultName');
  const resultHex = $('#resultHex');
  const saveMixBtn = $('#saveMixBtn');
  const savedMixes = $('#savedMixes');

  let selectedTubes = [];
  let savedColors = store.get('megha_saved_mixes_2027', []);

  function renderSavedMixes() {
    savedMixes.innerHTML = '';
    savedColors.forEach((c, i) => {
      const el = document.createElement('div');
      el.className = 'saved-swatch';
      el.style.background = c.hex;
      el.dataset.name = c.name;
      el.title = `${c.name} — ${c.hex}`;
      el.addEventListener('click', () => {
        resultSwatch.style.background = c.hex;
        resultName.textContent = c.name;
        resultHex.textContent = c.hex;
        saveMixBtn.hidden = true;
      });
      savedMixes.appendChild(el);
    });
  }
  renderSavedMixes();

  $$('.tube', mixerTubes).forEach((tube) => {
    tube.addEventListener('mousedown', startDrag);
    tube.addEventListener('touchstart', startDrag, { passive: true });
  });

  function startDrag(e) {
    const tube = e.currentTarget;
    tube.classList.add('dragging');
    selectedTubes = [tube];
    document.addEventListener('mousemove', onDrag);
    document.addEventListener('mouseup', endDrag);
    document.addEventListener('touchmove', onDrag, { passive: true });
    document.addEventListener('touchend', endDrag);
    e.preventDefault();
  }

  function onDrag(e) {
    const clientX = e.clientX ?? e.touches?.[0]?.clientX;
    const clientY = e.clientY ?? e.touches?.[0]?.clientY;
    if (!clientX) return;
    const tube = selectedTubes[0];
    const rect = mixerTubes.getBoundingClientRect();
    // Check collision with other tubes
    $$('.tube', mixerTubes).forEach((t) => {
      if (t === tube) return;
      const tr = t.getBoundingClientRect();
      if (clientX > tr.left && clientX < tr.right && clientY > tr.top && clientY < tr.bottom) {
        if (!selectedTubes.includes(t)) {
          selectedTubes.push(t);
          mixColors(selectedTubes[0], t);
        }
      }
    });
  }

  function endDrag() {
    selectedTubes.forEach(t => t.classList.remove('dragging'));
    document.removeEventListener('mousemove', onDrag);
    document.removeEventListener('mouseup', endDrag);
    document.removeEventListener('touchmove', onDrag);
    document.removeEventListener('touchend', endDrag);
    selectedTubes = [];
  }

  function mixColors(t1, t2) {
    const c1 = hexToRgb(t1.dataset.color);
    const c2 = hexToRgb(t2.dataset.color);
    const mixed = {
      r: Math.round((c1.r + c2.r) / 2),
      g: Math.round((c1.g + c2.g) / 2),
      b: Math.round((c1.b + c2.b) / 2)
    };
    const hex = rgbToHex(mixed.r, mixed.g, mixed.b);
    const name = `${t1.dataset.name} + ${t2.dataset.name}`;
    resultSwatch.style.background = hex;
    resultName.textContent = name;
    resultHex.textContent = hex;
    saveMixBtn.hidden = false;
    saveMixBtn.onclick = () => saveMix(hex, name);
    toast(`🎨 Mixed: ${name}`);
  }

  function saveMix(hex, name) {
    if (savedColors.some(c => c.hex === hex)) { toast('Already saved!'); return; }
    savedColors.unshift({ hex, name });
    if (savedColors.length > 10) savedColors.pop();
    store.set('megha_saved_mixes_2027', savedColors);
    renderSavedMixes();
    saveMixBtn.hidden = true;
    toast(`💾 Saved "${name}"`);
  }

  function hexToRgb(hex) {
    const h = hex.replace('#', '');
    return { r: parseInt(h.slice(0,2), 16), g: parseInt(h.slice(2,4), 16), b: parseInt(h.slice(4,6), 16) };
  }
  function rgbToHex(r, g, b) { return '#' + [r,g,b].map(x => x.toString(16).padStart(2,'0')).join(''); }

  // ===== SEALED NOTES / ENVELOPES =====
  const notes = store.get('megha_sealed_2027', {});
  const months = ['january', 'march', 'june', 'september', 'december'];
  months.forEach(m => {
    const el = $(`#note${m.charAt(0).toUpperCase() + m.slice(1).substring(0,3)}`);
    if (el && notes[m]) el.textContent = notes[m];
  });

  $$('.envelope').forEach((env) => {
    env.addEventListener('click', (e) => {
      if (e.target.tagName === 'BUTTON') return;
      env.classList.toggle('flipped');
    });
  });

  $$('.envelope button').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const key = btn.dataset.target;
      const current = notes[key] || '';
      const text = prompt(`Write a note for ${key.charAt(0).toUpperCase() + key.slice(1)}:`, current);
      if (text !== null) {
        notes[key] = text;
        store.set('megha_sealed_2027', notes);
        $(`#note${key.charAt(0).toUpperCase() + key.slice(1).substring(0,3)}`).textContent = text;
        btn.closest('.envelope').classList.add('flipped');
        toast(`✉️ Sealed for ${key.charAt(0).toUpperCase() + key.slice(1)}`);
      }
    });
  });

  // ===== DOODLE GARDEN =====
  const doodleCanvas = $('#doodleCanvas');
  const doodleCtx = doodleCanvas.getContext('2d');
  let blooms = [];
  let doodleRaf = null;

  function doodleResize() {
    const rect = doodleCanvas.getBoundingClientRect();
    doodleCanvas.width = rect.width * devicePixelRatio;
    doodleCanvas.height = rect.height * devicePixelRatio;
    doodleCtx.scale(devicePixelRatio, devicePixelRatio);
    doodleCanvas.style.width = rect.width + 'px';
    doodleCanvas.style.height = rect.height + 'px';
  }
  doodleResize();
  window.addEventListener('resize', doodleResize);

  const bloomColors = ['#F7C6C7', '#A8D5E2', '#C5E1A5', '#FFE082', '#E1BEE7', '#FFCCBC'];
  const bloomTypes = ['circle', 'petal', 'star', 'blob'];

  function drawBloom(ctx, b) {
    ctx.save();
    ctx.translate(b.x, b.y);
    ctx.rotate(b.rotation);
    ctx.globalAlpha = b.opacity;
    ctx.fillStyle = b.color;
    ctx.beginPath();
    if (b.type === 'circle') {
      ctx.arc(0, 0, b.size, 0, Math.PI * 2);
    } else if (b.type === 'petal') {
      for (let i = 0; i < 5; i++) {
        ctx.ellipse(0, -b.size * 0.4, b.size * 0.3, b.size * 0.6, i * Math.PI * 2 / 5, 0, Math.PI * 2);
      }
    } else if (b.type === 'star') {
      const spikes = 5;
      const outer = b.size;
      const inner = b.size * 0.4;
      for (let i = 0; i < spikes * 2; i++) {
        const r = i % 2 === 0 ? outer : inner;
        const angle = (i * Math.PI) / spikes - Math.PI / 2;
        ctx.lineTo(Math.cos(angle) * r, Math.sin(angle) * r);
      }
      ctx.closePath();
    } else {
      ctx.ellipse(0, 0, b.size, b.size * 1.3, -Math.PI / 6, 0, Math.PI * 2);
    }
    ctx.fill();
    ctx.restore();
  }

  function drawDoodle() {
    doodleCtx.clearRect(0, 0, doodleCanvas.width / devicePixelRatio, doodleCanvas.height / devicePixelRatio);
    blooms.forEach(b => {
      b.life -= 0.0003;
      b.size += 0.02;
      b.opacity = Math.max(0, b.life);
      b.rotation += b.spin;
      drawBloom(doodleCtx, b);
    });
    blooms = blooms.filter(b => b.life > 0.05);
    $('#bloomCount').textContent = blooms.length;
    if (blooms.length) doodleRaf = requestAnimationFrame(drawDoodle); else doodleRaf = null;
  }

  function plantBloom(x, y) {
    const rect = doodleCanvas.getBoundingClientRect();
    const cx = x - rect.left;
    const cy = y - rect.top;
    blooms.push({
      x: cx, y: cy,
      size: 8 + Math.random() * 12,
      color: bloomColors[Math.floor(Math.random() * bloomColors.length)],
      type: bloomTypes[Math.floor(Math.random() * bloomTypes.length)],
      rotation: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.01,
      opacity: 1,
      life: 1
    });
    if (!doodleRaf) drawDoodle();
  }

  doodleCanvas.addEventListener('click', (e) => { plantBloom(e.clientX, e.clientY); });
  doodleCanvas.addEventListener('touchstart', (e) => {
    const t = e.touches[0];
    plantBloom(t.clientX, t.clientY);
  }, { passive: true });

  $('#clearDoodle')?.addEventListener('click', () => {
    blooms = [];
    $('#bloomCount').textContent = '0';
    toast('🌿 Garden cleared. Fresh soil ready.');
  });

  // ===== MOOD PLAYLIST =====
  const tracks = [
    { title: 'Weightless', artist: 'Marconi Union', color: '#F7C6C7' },
    { title: 'Bloom', artist: 'ODESZA', color: '#A8D5E2' },
    { title: 'First Day', artist: 'HONNE', color: '#C5E1A5' },
    { title: 'Sundrenched', artist: 'Rufus Du Sol', color: '#FFE082' },
    { title: 'Lavender', artist: 'Maribou State', color: '#E1BEE7' },
    { title: 'Peach', artist: 'Brokenthread', color: '#FFCCBC' },
    { title: 'Watercolor', artist: 'Nujabes', color: '#A8D5E2' },
    { title: 'Softly', artist: 'Tom Misch', color: '#F7C6C7' }
  ];
  let playingTrack = null;
  const trackList = $('#trackList');
  tracks.forEach((t, i) => {
    const el = document.createElement('div');
    el.className = 'track-item';
    el.innerHTML = `<span class="track-num">${String(i+1).padStart(2,'0')}</span><div class="track-info"><span class="track-title">${t.title}</span><span class="track-artist">${t.artist}</span></div><button class="track-play" data-i="${i}" aria-label="Play ${t.title}">▶</button>`;
    trackList.appendChild(el);
  });

  $$('.track-play', trackList).forEach((btn) => {
    btn.addEventListener('click', () => {
      const i = Number(btn.dataset.i);
      const wasPlaying = playingTrack === i;
      $$('.track-play', trackList).forEach(b => { b.textContent = '▶'; b.classList.remove('playing'); });
      if (!wasPlaying) {
        btn.textContent = '❚❚'; btn.classList.add('playing'); playingTrack = i;
        toast(`🎵 Playing: ${tracks[i].title}`);
      } else {
        btn.textContent = '▶'; playingTrack = null;
        toast('⏸️ Paused');
      }
    });
  });

  // ===== MODAL & INIT =====
  $('#modalX')?.addEventListener('click', () => { $('#modalBg').hidden = true; });
  $('#modalBg')?.addEventListener('click', (e) => { if (e.target === $('#modalBg')) $('#modalBg').hidden = true; });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { $('#modalBg').hidden = true; closeM(); } });

  // Start everything
  startWatercolor();
  toast('🎨 Welcome to your Watercolor Dreamscape, Megha');

})();