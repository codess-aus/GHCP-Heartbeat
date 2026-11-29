/* =========================================================
   HEARTBEAT · interactive layer
   1. Audio engine (WebAudio, synthesised, no files)
   2. Intro cold open: beep ×3 → flatline → line bends into orbit
   3. Living sky: debris ring that heals as R falls
   4. Scroll story: reveals, R gauge, doomsday clock, nav dots
   5. Widgets: count-ups, decay chart, triage chart, heartbeat button
   6. Pitch mode: fullscreen slideshow with timings + narration
   ========================================================= */
(() => {
  "use strict";

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const BEAT = 60 / 72; // 72 BPM, the motif tempo from the art direction

  /* ---------------------------------------------------------
     1. AUDIO ENGINE: everything is generated live, so the site
        ships zero audio files and works offline.
     --------------------------------------------------------- */
  const Sound = {
    ctx: null, master: null, on: false, loop: null, drone: null,

    init() {
      if (this.ctx) return;
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.55;
      this.master.connect(this.ctx.destination);
    },

    // Simple enveloped oscillator: the building block for every sound
    tone(freq, dur, { type = "sine", vol = 0.3, attack = 0.005, at = 0, glideTo = null } = {}) {
      if (!this.on) return;
      const t = this.ctx.currentTime + at;
      const o = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      o.type = type;
      o.frequency.setValueAtTime(freq, t);
      if (glideTo) o.frequency.exponentialRampToValueAtTime(glideTo, t + dur);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(vol, t + attack);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g).connect(this.master);
      o.start(t); o.stop(t + dur + 0.05);
    },

    beep(at = 0) { this.tone(1000, 0.13, { vol: 0.22, at }); },          // hospital monitor beep
    flatline(dur = 2.2) { this.tone(1000, dur, { vol: 0.16, attack: 0.02 }); },
    ping() { this.tone(1600, 0.5, { vol: 0.05, at: 0 }); },               // soft sonar ping between acts

    // "lub-dub": two low thumps with a pitch drop, felt more than heard
    thump(vol = 0.5) {
      this.tone(70, 0.16, { vol, glideTo: 38 });
      this.tone(60, 0.14, { vol: vol * 0.7, glideTo: 34, at: 0.2 });
    },

    // Warm rising chord for the finale (A major add9, notes staggered upward)
    chord() {
      [220, 277.18, 329.63, 440, 493.88, 659.25].forEach((f, i) =>
        this.tone(f, 5.5, { type: i % 2 ? "triangle" : "sine", vol: 0.07, attack: 1.2, at: i * 0.18 }));
    },

    // Ambient bed: a quiet space drone plus a soft heartbeat at 72 BPM
    startAmbient() {
      if (!this.on || this.drone) return;
      const ctx = this.ctx, g = ctx.createGain(), lp = ctx.createBiquadFilter();
      lp.type = "lowpass"; lp.frequency.value = 260;
      g.gain.value = 0.0001;
      g.gain.exponentialRampToValueAtTime(0.05, ctx.currentTime + 3);
      const oscs = [55, 55.4, 82.5].map(f => {
        const o = ctx.createOscillator(); o.type = "sawtooth"; o.frequency.value = f;
        o.connect(lp); o.start(); return o;
      });
      lp.connect(g).connect(this.master);
      this.drone = { g, oscs };
      this.loop = setInterval(() => !document.hidden && this.thump(0.18), BEAT * 1000);
    },

    stopAmbient() {
      clearInterval(this.loop); this.loop = null;
      if (this.drone) { this.drone.oscs.forEach(o => o.stop()); this.drone = null; }
    },

    set(on) {
      this.init();
      this.on = on;
      if (on) { this.ctx.resume(); this.startAmbient(); } else { this.stopAmbient(); }
      const btn = $("#sound-toggle");
      btn.setAttribute("aria-pressed", String(on));
      btn.setAttribute("aria-label", on ? "Sound on. Turn sound off" : "Sound off. Turn sound on");
      $("#sound-icon").textContent = on ? "🔊" : "🔇";
    }
  };
  $("#sound-toggle").addEventListener("click", () => Sound.set(!Sound.on));

  /* ---------------------------------------------------------
     2. INTRO COLD OPEN: mirrors slide 1 of the pitch
     --------------------------------------------------------- */
  const intro = $("#intro");
  const ecg = $("#ecg"), ex = ecg.getContext("2d");
  let introDone = false;
  document.body.classList.add("locked");

  // Sum of gaussians gives a convincing P-QRS-T complex
  const gauss = (x, mu, s, a) => a * Math.exp(-((x - mu) ** 2) / (2 * s * s));
  const ecgShape = d => gauss(d, -0.16, 0.025, 0.12) + gauss(d, -0.025, 0.008, -0.18) +
    gauss(d, 0, 0.011, 1) + gauss(d, 0.028, 0.01, -0.32) + gauss(d, 0.2, 0.04, 0.22);
  const beats = [0.7, 0.7 + BEAT, 0.7 + 2 * BEAT];
  const TRACE = 4.4; // seconds for the trace to cross the screen

  function sizeCanvas(c, ctx) {
    const dpr = Math.min(devicePixelRatio || 1, 1.5);
    c.width = innerWidth * dpr; c.height = innerHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function runIntro(withSound) {
    $("#intro-actions").hidden = true;
    $("#intro-skip").hidden = false;
    $("#intro-skip").focus();
    Sound.set(withSound);
    if (reduced) return endIntro();

    sizeCanvas(ecg, ex);
    const W = innerWidth, H = innerHeight, N = 700;
    const baseY = H * 0.34, amp = Math.min(H * 0.16, 120);
    const pts = Array.from({ length: N }, (_, i) => {
      const t = (i / (N - 1)) * TRACE;
      return { x: (i / (N - 1)) * W, y: baseY - amp * beats.reduce((s, b) => s + ecgShape(t - b), 0) };
    });
    const cx = W / 2, cy = baseY, R = Math.min(W, H) * 0.24;
    const line = $("#intro-line");
    const lines = [[0.2, "That is the sound of a healthy orbit."], [3.0, "And this is the sound of ours."], [5.2, "Every living system has an immune system. Orbit has none."]];
    let li = 0, beeped = 0, flat = false;
    const t0 = performance.now();

    (function frame(now) {
      if (introDone) return;
      const t = Math.max(0, (now - t0) / 1000); // rAF timestamps can precede t0
      ex.clearRect(0, 0, W, H);
      while (li < lines.length && t >= lines[li][0]) line.textContent = lines[li++][1];
      while (beeped < 3 && t >= beats[beeped]) { Sound.beep(); beeped++; }
      if (!flat && t >= 2.9) { Sound.flatline(); flat = true; }

      const head = clamp(Math.floor((t / TRACE) * N), 0, N - 1);
      const morph = clamp((t - 4.6) / 1.6, 0, 1), e = morph * morph * (3 - 2 * morph); // smoothstep
      // Healthy beats stay teal; everything after the last beat (the flatline) is drawn red
      const split = Math.floor((2.6 / TRACE) * N);
      ex.lineWidth = 2.5; ex.lineJoin = "round"; ex.shadowBlur = 14;
      for (const [from, to, col] of [[0, Math.min(head, split), "#19F0B4"], [split, head, "#FF3B5C"]]) {
        if (to <= from) continue;
        ex.shadowColor = ex.strokeStyle = col;
        ex.beginPath();
        for (let i = from; i <= to; i++) {
          // Each point slides from its ECG position onto a circle: the flatline becomes an orbit
          const a = Math.PI + (i / (N - 1)) * Math.PI * 2;
          const x = lerp(pts[i].x, cx + Math.cos(a) * R, e), y = lerp(pts[i].y, cy + Math.sin(a) * R * 0.92, e);
          i === from ? ex.moveTo(x, y) : ex.lineTo(x, y);
        }
        ex.stroke();
      }
      if (morph < 1 && head < N - 1) { // glowing pen head
        ex.fillStyle = "#fff"; ex.beginPath(); ex.arc(pts[head].x, pts[head].y, 3.5, 0, 7); ex.fill();
      }
      if (morph > 0.6) { // debris pinpricks appear around the new ring, some flashing red
        ex.shadowBlur = 0;
        for (let k = 0; k < 260; k++) {
          const a = k * 2.399, r = R + Math.sin(k * 12.9) * 30;
          ex.fillStyle = k % 9 === 0 && Math.sin(t * 8 + k) > 0 ? "#FF3B5C" : "rgba(244,247,255,.7)";
          ex.globalAlpha = (morph - 0.6) / 0.4;
          ex.fillRect(cx + Math.cos(a + t * 0.2) * r, cy + Math.sin(a + t * 0.2) * r * 0.92, 1.6, 1.6);
        }
        ex.globalAlpha = 1;
      }
      if (t > 8) return endIntro();
      requestAnimationFrame(frame);
    })(t0);
  }

  function endIntro() {
    if (introDone) return;
    introDone = true;
    intro.classList.add("is-gone");
    document.body.classList.remove("locked");
    setTimeout(() => { intro.hidden = true; }, 1200);
  }

  $("#enter-sound").addEventListener("click", () => runIntro(true));
  $("#enter-silent").addEventListener("click", () => runIntro(false));
  $("#intro-skip").addEventListener("click", endIntro);
  addEventListener("keydown", e => { if (e.key === "Escape" && !introDone && $("#intro-actions").hidden) endIntro(); });
  $("#enter-sound").focus();

  /* ---------------------------------------------------------
     3. LIVING SKY: a tilted debris ring orbiting a glowing Earth.
        Red "infected" particles fade away as R drops below 1.
     --------------------------------------------------------- */
  const sky = $("#sky"), sx = sky.getContext("2d");
  const small = innerWidth < 700;
  const debris = Array.from({ length: small ? 650 : 1500 }, () => ({
    a: Math.random() * Math.PI * 2,
    r: 0.55 + Math.random() * 0.5 + (Math.random() < 0.3 ? Math.random() * 0.4 : 0), // shells
    s: (0.0006 + Math.random() * 0.0012) * (Math.random() < 0.5 ? 1 : 1.3),
    u: Math.random(), size: Math.random() < 0.1 ? 2 : 1.2
  }));
  const stars = Array.from({ length: small ? 120 : 260 }, () => ({ x: Math.random(), y: Math.random(), p: Math.random() * 6 }));
  let liveR = 1.6, sparks = [];

  function drawSky(t) {
    const W = innerWidth, H = innerHeight;
    sx.clearRect(0, 0, W, H);
    for (const s of stars) { // twinkling starfield
      sx.globalAlpha = 0.25 + 0.25 * Math.sin(t * 0.001 + s.p);
      sx.fillStyle = "#cfd8ff"; sx.fillRect(s.x * W, s.y * H, 1.2, 1.2);
    }
    const cx = W * (small ? 0.5 : 0.62), cy = H * 0.55, base = Math.min(W, H) * (small ? 0.42 : 0.48);
    const tilt = -0.28, ct = Math.cos(tilt), st = Math.sin(tilt);
    const infected = clamp((liveR - 0.85) / 0.75, 0, 1) * 0.16; // share of red super-spreaders
    const healthy = liveR < 1;

    // Earth glow
    const g = sx.createRadialGradient(cx, cy, 0, cx, cy, base * 0.5);
    g.addColorStop(0, healthy ? "rgba(25,240,180,.16)" : "rgba(61,123,255,.16)");
    g.addColorStop(1, "rgba(5,8,22,0)");
    sx.globalAlpha = 1; sx.fillStyle = g; sx.beginPath(); sx.arc(cx, cy, base * 0.5, 0, 7); sx.fill();

    for (const d of debris) {
      if (!reduced) d.a += d.s;
      const ex_ = Math.cos(d.a) * base * d.r, ey = Math.sin(d.a) * base * d.r * 0.3;
      const x = cx + ex_ * ct - ey * st, y = cy + ex_ * st + ey * ct;
      const front = Math.sin(d.a) > 0;
      const red = d.u < infected;
      sx.globalAlpha = red ? 0.55 + 0.45 * Math.sin(t * 0.008 + d.u * 99) : front ? 0.75 : 0.3;
      sx.fillStyle = red ? "#FF3B5C" : healthy ? "#19F0B4" : "#F4F7FF";
      sx.fillRect(x, y, d.size, d.size);
      // While R > 1, red carriers occasionally "collide" and spawn fragments
      if (red && !reduced && Math.random() < 0.0009 * liveR) sparks.push({ x, y, life: 1 });
    }
    sx.fillStyle = "#FFB020";
    sparks = sparks.filter(p => (p.life -= 0.02) > 0);
    for (const p of sparks) {
      sx.globalAlpha = p.life;
      for (let k = 0; k < 6; k++) {
        const a = k * 1.047, d = (1 - p.life) * 26;
        sx.fillRect(p.x + Math.cos(a) * d, p.y + Math.sin(a) * d, 1.5, 1.5);
      }
    }
    sx.globalAlpha = 1;
  }

  function skyLoop(t) {
    if (!document.hidden) drawSky(t);
    if (!reduced) requestAnimationFrame(skyLoop);
  }
  sizeCanvas(sky, sx);
  addEventListener("resize", () => { sizeCanvas(sky, sx); if (reduced) drawSky(0); });
  requestAnimationFrame(skyLoop);

  /* ---------------------------------------------------------
     4. SCROLL STORY: reveal acts, drive the R gauge and clock
     --------------------------------------------------------- */
  const acts = $$(".act");
  const dots = $("#dots");
  acts.forEach((a, i) => {
    const li = document.createElement("li");
    li.innerHTML = `<a href="#${a.id}" aria-label="${i + 1}. ${a.dataset.title}"></a>`;
    dots.appendChild(li);
  });
  const dotLinks = $$("a", dots);

  // Reveal each act once it enters the viewport
  const io = new IntersectionObserver(entries => entries.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add("is-in"); startCounts(en.target); }
  }), { threshold: 0.18 });
  acts.forEach(a => io.observe(a));

  let activeIdx = -1;
  const gauge = $("#gauge"), needle = $("#needle"), rVal = $("#r-val");
  function onScroll() {
    const mid = innerHeight * 0.5;
    let idx = 0;
    acts.forEach((a, i) => { if (a.getBoundingClientRect().top <= mid) idx = i; });
    // Interpolate R smoothly between this act's value and the next act's value
    const a = acts[idx], rect = a.getBoundingClientRect();
    const p = clamp((mid - rect.top) / rect.height, 0, 1);
    const r0 = +a.dataset.r, r1 = acts[idx + 1] ? +acts[idx + 1].dataset.r : r0;
    liveR = lerp(r0, r1, p);
    needle.style.transform = `rotate(${(liveR / 2) * 180 - 90}deg)`; // R 0..2 → −90°..90°
    rVal.textContent = liveR.toFixed(2);
    rVal.style.color = liveR < 1 ? "#19F0B4" : liveR < 1.2 ? "#FFB020" : "#FF3B5C";
    gauge.classList.toggle("is-on", idx >= 2);        // gauge appears from slide 3, as in the deck
    gauge.classList.toggle("is-green", liveR < 1);

    if (idx !== activeIdx) {
      activeIdx = idx;
      dotLinks.forEach((d, i) => d.setAttribute("aria-current", String(i === idx)));
      if (introDone) idx === acts.length - 1 ? (Sound.beep(), Sound.chord(), stepClockBack()) : Sound.ping();
    }
  }
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Doomsday clock: every heartbeat added is a second taken back
  let secs = 7, finaleStepped = false;
  function setClock() {
    $("#clock-secs").textContent = secs;
    $("#clock-hand").style.transform = `rotate(${-Math.min(secs, 59) * 6}deg)`;
    $(".hud__clock").classList.toggle("is-safe", secs > 7);
  }
  // Auto step (on reaching the finale) happens once; manual heartbeats always count
  function stepClockBack(manual = false) {
    if (!manual && finaleStepped) return;
    finaleStepped = true;
    secs += 1; setClock();
  }
  setClock();

  /* ---------------------------------------------------------
     5. WIDGETS
     --------------------------------------------------------- */
  // Count-up numbers (respecting reduced motion)
  function startCounts(scope) {
    $$(".count:not(.done)", scope).forEach(el => {
      el.classList.add("done");
      const to = +el.dataset.to, dec = +(el.dataset.dec || 0);
      const fmt = v => v.toLocaleString("en-AU", { minimumFractionDigits: dec, maximumFractionDigits: dec });
      if (reduced) return (el.textContent = fmt(to));
      const t0 = performance.now(), dur = 1600;
      (function step(now) {
        const k = clamp((now - t0) / dur, 0, 1), e = 1 - (1 - k) ** 3;
        el.textContent = fmt(to * e);
        if (k < 1) requestAnimationFrame(step);
      })(t0);
    });
  }

  // Decay chart: the plan's own NRLMSIS back-of-envelope table (§4.3)
  const DECAY = {
    alts: [500, 600, 700, 800, 900, 1000],
    bare: [2.8, 13, 55, 189, 500, 500],
    s5: [0.8, 3.8, 16, 54, 149, 335],
    s20: [0.3, 1.2, 5, 17, 47, 107]
  };
  const chart = $("#decay-chart");
  function renderDecay(set) {
    chart.innerHTML = DECAY.alts.map((alt, i) => {
      const v = DECAY[set][i];
      const h = (Math.log10(v + 1) / Math.log10(501)) * 100; // log scale so 0.3 y and 500 y both read
      const label = v >= 500 ? ">500 y" : `${v} y`;
      return `<div class="dbar${alt >= 700 ? " is-hot" : ""}"><b>${label}</b><i style="--h:${h.toFixed(1)}%"></i><span>${alt.toLocaleString("en-AU")} km</span></div>`;
    }).join("");
    chart.setAttribute("aria-label", "Years to decay: " + DECAY.alts.map((a, i) => `${a} km ${DECAY[set][i] >= 500 ? "over 500" : DECAY[set][i]} years`).join(", "));
  }
  $$(".seg button").forEach(b => b.addEventListener("click", () => {
    $$(".seg button").forEach(x => x.setAttribute("aria-checked", String(x === b)));
    renderDecay(b.dataset.set);
  }));
  renderDecay("s5");

  // Triage chart: R vs objects removed, three treatment orders (illustrative)
  const tc = $("#triage"), tx = tc.getContext("2d"), slider = $("#triage-n");
  const R0 = 1.25;
  const strategies = [
    { c: "#FFB020", out: "#tr-a", f: k => R0 * (1 - 0.1 * k) },                                    // largest first
    { c: "#FF3B5C", out: "#tr-b", f: k => R0 * (1 - 0.0002 * k) },                                 // collision-prone first
    { c: "#19F0B4", out: "#tr-c", f: k => R0 * (1 - 0.6 * (1 - Math.exp(-3 * k)) / (1 - Math.exp(-3))) } // reproductive value
  ];
  function drawTriage() {
    const dpr = Math.min(devicePixelRatio || 1, 2), w = tc.clientWidth || 640, h = w / 2;
    tc.width = w * dpr; tc.height = h * dpr; tx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = +slider.value, k = n / 2000, pad = 34;
    const X = v => pad + v * (w - pad - 10), Y = r => h - pad - ((r - 0.4) / 1.0) * (h - pad - 10);
    tx.clearRect(0, 0, w, h);
    tx.font = "11px JetBrains Mono, monospace"; tx.fillStyle = "#A9B3D6";
    [0.5, 1, 1.25].forEach(r => tx.fillText(r.toFixed(2), 0, Y(r) + 4));
    tx.fillText("0", X(0), h - 12); tx.fillText("2,000", X(1) - 36, h - 12);
    // R = 1 threshold line: below it the cascade dies out
    tx.setLineDash([6, 6]); tx.strokeStyle = "#F4F7FF66"; tx.beginPath(); tx.moveTo(X(0), Y(1)); tx.lineTo(X(1), Y(1)); tx.stroke(); tx.setLineDash([]);
    tx.fillStyle = "#F4F7FF99"; tx.fillText("R = 1", X(1) - 40, Y(1) - 6);
    for (const s of strategies) {
      for (const [upto, alpha, lw] of [[1, 0.18, 2], [k, 1, 3]]) { // faint full curve, bright progress curve
        tx.globalAlpha = alpha; tx.strokeStyle = s.c; tx.lineWidth = lw; tx.beginPath();
        for (let i = 0; i <= 100 * upto; i++) { const v = i / 100; i ? tx.lineTo(X(v), Y(s.f(v))) : tx.moveTo(X(v), Y(s.f(v))); }
        tx.stroke();
      }
      tx.globalAlpha = 1;
      const drop = ((s.f(k) - R0) / R0) * 100;
      $(s.out).textContent = `R ${s.f(k).toFixed(3)} (${drop === 0 ? "0" : drop.toFixed(Math.abs(drop) < 1 ? 2 : 0)}%)`;
    }
    $("#triage-out").textContent = n.toLocaleString("en-AU");
  }
  slider.addEventListener("input", () => { drawTriage(); if (+slider.value % 200 === 0) Sound.tone(400 + +slider.value / 4, 0.06, { vol: 0.05 }); });
  addEventListener("resize", drawTriage);
  drawTriage();
  // Auto-play the slider once when the act is first seen, so the plunge through R = 1 is visible
  new IntersectionObserver((en, obs) => {
    if (!en[0].isIntersecting || reduced) return;
    obs.disconnect();
    let n = 0;
    const id = setInterval(() => { n += 20; slider.value = n; drawTriage(); if (n >= 2000) clearInterval(id); }, 16);
    slider.addEventListener("pointerdown", () => clearInterval(id), { once: true });
  }, { threshold: 0.5 }).observe(tc);

  // Finale: every heartbeat you add is a second taken back
  let beatsAdded = 0;
  $("#beat-btn").addEventListener("click", () => {
    beatsAdded++;
    Sound.thump(0.6); Sound.beep(0.05);
    stepClockBack(true);
    $("#beat-n").textContent = beatsAdded;
    $("#beat-s").textContent = beatsAdded;
  });

  // Marquee: duplicate content for a seamless loop (hidden from screen readers)
  const track = $(".marquee__track");
  track.insertAdjacentHTML("beforeend", track.innerHTML.replace(/<span>/g, '<span aria-hidden="true">'));

  // Subtle 3D tilt on slide cards (fine pointers only)
  if (!reduced && matchMedia("(pointer: fine)").matches) {
    $$(".slide-btn").forEach(btn => {
      btn.addEventListener("pointermove", e => {
        const r = btn.getBoundingClientRect();
        btn.style.setProperty("--ry", `${((e.clientX - r.left) / r.width - 0.5) * 8}deg`);
        btn.style.setProperty("--rx", `${-((e.clientY - r.top) / r.height - 0.5) * 8}deg`);
      });
      btn.addEventListener("pointerleave", () => { btn.style.setProperty("--rx", "0deg"); btn.style.setProperty("--ry", "0deg"); });
    });
  }

  /* ---------------------------------------------------------
     6. PITCH MODE: present the 7-minute pitch straight from the site
     --------------------------------------------------------- */
  const DUR = [35, 36, 40, 34, 21, 29, 43, 41, 34, 27, 55, 25]; // seconds per slide from the timing guide
  const slides = acts.map((a, i) => ({
    img: `img/slide-${String(i + 1).padStart(2, "0")}.webp`,
    title: a.dataset.title,
    meta: $(".kicker", a).textContent,
    script: $(".script p", a).textContent.trim(),
    alt: `Slide ${i + 1}: ${$("h2", a).textContent.trim()}`
  }));
  const dlg = $("#pitch"), pImg = $("#pitch-img"), bar = $("#pitch-progress");
  let cur = 0, playing = false, tStart = 0, raf = 0, speaking = false;
  const base = document.querySelector('link[href*="heartbeat.css"]').getAttribute("href").replace(/css\/heartbeat\.css.*$/, "");
  const voiceSelect = $("#p-voice"), voiceStatus = $("#p-voice-status");
  let narratorVoices = [], narrationVersion = 0, narrationAdvance = 0;

  function loadVoices() {
    if (!("speechSynthesis" in window)) {
      $("#p-narrate").disabled = true;
      voiceSelect.disabled = true;
      voiceStatus.textContent = "Narration is not supported by this browser. The speaker script is still available.";
      return;
    }
    const previous = voiceSelect.value;
    // SpeechSynthesis has no gender field; recognise established female voice names instead.
    const female = /\b(sonia|libby|natasha|catherine|karen|serena|hazel|susan|moira|fiona|tessa|female)\b/i;
    const score = v => (female.test(v.name) ? 100 : 0)
      + (/natural|premium|enhanced/i.test(v.name) ? 10 : 0)
      + (/^en-(GB|AU)$/i.test(v.lang) ? 5 : 0);
    narratorVoices = speechSynthesis.getVoices()
      .filter(v => /^en-(GB|AU|NZ|IE|ZA)$/i.test(v.lang))
      .sort((a, b) => score(b) - score(a) || a.name.localeCompare(b.name));
    voiceSelect.replaceChildren(new Option("Choose a non-American voice", ""));
    for (const v of narratorVoices) {
      voiceSelect.add(new Option(`${v.name} (${v.lang})`, v.voiceURI));
    }
    const preferred = narratorVoices.find(v => female.test(v.name));
    voiceSelect.value = narratorVoices.some(v => v.voiceURI === previous) ? previous : preferred?.voiceURI || "";
    voiceStatus.textContent = voiceSelect.value
      ? "Relaxed delivery, natural pitch. Voice availability and tone depend on your device."
      : "No recognised female British or Australian voice is available. Choose another listed voice or leave narration off.";
  }

  function stopNarration() {
    // Invalidate callbacks when pausing, changing voice, or navigating to another slide.
    narrationVersion++;
    clearTimeout(narrationAdvance);
    speaking = false;
    if ("speechSynthesis" in window) speechSynthesis.cancel();
  }

  loadVoices();
  if ("speechSynthesis" in window) speechSynthesis.addEventListener("voiceschanged", loadVoices);

  function show(i) {
    stopNarration();
    cur = clamp(i, 0, slides.length - 1);
    const s = slides[cur];
    pImg.src = base + s.img; pImg.alt = s.alt;
    pImg.style.animation = "none"; void pImg.offsetWidth; pImg.style.animation = "";
    $("#pitch-title").textContent = s.title;
    $("#pitch-meta").textContent = s.meta;
    $("#pitch-script").textContent = s.script;
    $("#p-count").textContent = `${cur + 1} / ${slides.length}`;
    tStart = performance.now(); bar.style.width = "0";
    // Sound cues from the art direction: beeps → flatline on 1, single beep + chord on 12
    if (cur === 0) { [0, BEAT, 2 * BEAT].forEach(t => Sound.beep(t)); setTimeout(() => Sound.flatline(), 2600); }
    if (cur === slides.length - 1) { Sound.beep(); Sound.chord(); }
    if (playing && $("#p-narrate").checked) narrate(s.script);
  }

  function narrate(text) {
    stopNarration();
    if (!("speechSynthesis" in window)) return;
    const voice = narratorVoices.find(v => v.voiceURI === voiceSelect.value);
    if (!voice) {
      $("#p-narrate").checked = false;
      voiceStatus.textContent = "Narration is off: select an available non-American voice, then enable Narrate.";
      return;
    }
    const u = new SpeechSynthesisUtterance(text.replace(/\([^)]*\)/g, " ")); // drop stage directions
    // Keep the voice's natural pitch; slower pacing is gentler than pitch-shifting it.
    u.rate = 0.9; u.pitch = 1; u.volume = 0.85; u.lang = voice.lang; u.voice = voice;
    const version = narrationVersion;
    speaking = true;
    voiceStatus.textContent = `Narrating with ${voice.name} (${voice.lang}).`;
    u.onend = () => {
      if (version !== narrationVersion) return;
      speaking = false;
      if (playing) narrationAdvance = setTimeout(() => {
        if (version === narrationVersion && playing && $("#p-narrate").checked) next();
      }, 900);
    };
    u.onerror = e => {
      if (version !== narrationVersion) return;
      setPlay(false);
      voiceStatus.textContent = `Narration could not play (${e.error}). Choose another voice or use the speaker script.`;
    };
    speechSynthesis.speak(u);
  }

  function tick(now) {
    if (!playing) return;
    const k = (now - tStart) / (DUR[cur] * 1000);
    bar.style.width = `${clamp(k, 0, 1) * 100}%`;
    if (k >= 1 && !speaking) return next();
    raf = requestAnimationFrame(tick);
  }
  function next() { if (cur < slides.length - 1) { show(cur + 1); if (playing) { cancelAnimationFrame(raf); raf = requestAnimationFrame(tick); } } else setPlay(false); }
  function prev() { show(cur - 1); }
  function setPlay(on) {
    playing = on;
    $("#p-play").textContent = on ? "❚❚" : "▶";
    $("#p-play").setAttribute("aria-label", on ? "Pause" : "Play");
    cancelAnimationFrame(raf);
    if (on) { tStart = performance.now(); if ($("#p-narrate").checked) narrate(slides[cur].script); raf = requestAnimationFrame(tick); }
    else stopNarration();
  }
  function openPitch(i = 0) {
    dlg.showModal();
    show(i);
    dlg.requestFullscreen?.().catch(() => {});
  }

  $("#pitch-open").addEventListener("click", () => openPitch(0));
  $("#pitch-open-2").addEventListener("click", () => { openPitch(0); setPlay(true); });
  $$("[data-slide]").forEach(b => b.addEventListener("click", () => openPitch(+b.dataset.slide - 1)));
  $("#p-next").addEventListener("click", () => next());
  $("#p-prev").addEventListener("click", () => prev());
  $("#p-play").addEventListener("click", () => setPlay(!playing));
  $("#p-close").addEventListener("click", () => dlg.close());
  $("#p-script").addEventListener("change", e => dlg.classList.toggle("no-script", !e.target.checked));
  $("#p-narrate").addEventListener("change", e => {
    if (!e.target.checked) stopNarration();
    else if (playing) narrate(slides[cur].script);
  });
  voiceSelect.addEventListener("change", () => {
    if (playing && $("#p-narrate").checked) narrate(slides[cur].script);
  });
  dlg.addEventListener("close", () => { setPlay(false); if (document.fullscreenElement) document.exitFullscreen(); });
  dlg.addEventListener("keydown", e => {
    if (e.key === "ArrowRight" || e.key === "PageDown") { e.preventDefault(); next(); }
    if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); prev(); }
    if (e.key === " " && e.target.tagName !== "BUTTON" && e.target.tagName !== "INPUT") { e.preventDefault(); setPlay(!playing); }
  });
})();
