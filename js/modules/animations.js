import { bindCursorTargets } from '../utils/cursor.js';

export function initializeAnimations() {
  // =========================================================================
  // 1. GLOBAL POINTER, VELOCITY & SVG LIQUID DISTORTION ENGINE
  // =========================================================================
  const cursorDot = document.getElementById('custom-cursor-dot');
  const cursorRing = document.getElementById('custom-cursor-ring');
  const cursorLabel = document.getElementById('cursor-label');
  const turbNode = document.getElementById('turb-node');
  const dispNode = document.getElementById('disp-node');
  const coordsEl = document.getElementById('telemetry-coords');
  const velEl = document.getElementById('telemetry-vel');

  let mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
  let lastMouse = { x: mouse.x, y: mouse.y };
  let ringPos = { x: mouse.x, y: mouse.y };
  let velocity = 0;
  let smoothVel = 0;
  let scrollVel = 0;
  let lastScrollY = window.scrollY;
  let ripples = [];

  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
    cursorDot.style.left = `${mouse.x}px`;
    cursorDot.style.top = `${mouse.y}px`;
    coordsEl.textContent = `XY: ${String(Math.round(mouse.x)).padStart(4, '0')}, ${String(Math.round(mouse.y)).padStart(4, '0')}`;

    // Tilt Hero ML Core Unit toward cursor
    const device = document.getElementById('ml-core-unit');
    if (device) {
      const rx = ((mouse.y / window.innerHeight) - 0.5) * -22;
      const ry = ((mouse.x / window.innerWidth) - 0.5) * 24;
      device.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
    }
  });

  window.addEventListener('click', (e) => {
    ripples.push({ x: e.clientX, y: e.clientY, r: 8, alpha: 0.75 });
  });

  // Contextual cursor morphing
  bindCursorTargets();

  // Magnetic Pull on Buttons
  document.querySelectorAll('.magnetic').forEach((el) => {
    el.addEventListener('mousemove', (e) => {
      const r = el.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) * 0.28;
      const dy = (e.clientY - (r.top + r.height / 2)) * 0.28;
      el.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
    });
    el.addEventListener('mouseleave', () => {
      el.style.transform = 'translate(0px, 0px)';
    });
  });

  // =========================================================================
  // 2. LIQUID METABALL TRAIL + WATER RIPPLE CANVAS
  // =========================================================================
  const liqCanvas = document.getElementById('liquid-canvas');
  const liqCtx = liqCanvas.getContext('2d');
  const trail = Array.from({ length: 18 }, () => ({ x: mouse.x, y: mouse.y }));

  function resizeLiquidCanvas() {
    liqCanvas.width = window.innerWidth;
    liqCanvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resizeLiquidCanvas);
  resizeLiquidCanvas();

  // =========================================================================
  // 3. HERO INTERACTIVE PARTICLE / FLUID WAVE FIELD CANVAS
  // =========================================================================
  const waveCanvas = document.getElementById('wave-field-canvas');
  const waveCtx = waveCanvas.getContext('2d');
  let waveParticles = [];
  let waveTime = 0;

  function resizeWaveCanvas() {
    const rect = waveCanvas.parentElement.getBoundingClientRect();
    waveCanvas.width = rect.width;
    waveCanvas.height = rect.height;
    waveParticles = [];
    const cols = Math.max(18, Math.floor(rect.width / 46));
    const rows = Math.max(10, Math.floor(rect.height / 46));
    for (let i = 0; i <= cols; i++) {
      for (let j = 0; j <= rows; j++) {
        waveParticles.push({
          bx: (i / cols) * rect.width,
          by: (j / rows) * rect.height,
          x: (i / cols) * rect.width,
          y: (j / rows) * rect.height,
        });
      }
    }
  }
  window.addEventListener('resize', resizeWaveCanvas);
  resizeWaveCanvas();

  // =========================================================================
  // 4. SCROLL-REACTIVE KINETIC MARQUEE
  // =========================================================================
  const track1 = document.getElementById('marquee-track-1');
  const track2 = document.getElementById('marquee-track-2');
  let mPos1 = 0;
  let mPos2 = 0;
  let mDir = 1;

  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    scrollVel = y - lastScrollY;
    lastScrollY = y;
    if (Math.abs(scrollVel) > 1) {
      mDir = scrollVel > 0 ? 1 : -1;
    }

    // Hero horizontal typography drift & nav spinner
    const wTop = document.getElementById('hero-word-top');
    const wBot = document.getElementById('hero-word-bottom');
    const spin = document.getElementById('nav-spin-mark');
    if (wTop) wTop.style.transform = `translateX(${y * -0.18}px)`;
    if (wBot) wBot.style.transform = `translateX(${y * 0.16}px)`;
    if (spin) spin.style.transform = `rotate(${y * 0.35}deg)`;
  }, { passive: true });

  // =========================================================================
  // 5. UNIFIED 60FPS ANIMATION LOOP
  // =========================================================================
  function tick() {
    // Compute mouse velocity
    const dx = mouse.x - lastMouse.x;
    const dy = mouse.y - lastMouse.y;
    velocity = Math.min(240, Math.hypot(dx, dy)*3);
    lastMouse.x = mouse.x;
    lastMouse.y = mouse.y;
    smoothVel += (velocity - smoothVel) * 0.14;
    velEl.textContent = `VEL: ${String(Math.round(smoothVel * 18)).padStart(3, '0')} px/s`;

    // Smooth outer ring follow
    ringPos.x += (mouse.x - ringPos.x) * 0.16;
    ringPos.y += (mouse.y - ringPos.y) * 0.16;
    cursorRing.style.left = `${ringPos.x}px`;
    cursorRing.style.top = `${ringPos.y}px`;

    // Update SVG liquid distortion filter based on velocity + scroll
    const distortPower = Math.min(28, smoothVel * 0.55 + Math.abs(scrollVel) * 0.25);
    dispNode.setAttribute('scale', distortPower.toFixed(2));
    const freq = 0.008 + Math.min(0.015, smoothVel * 0.0002);
    turbNode.setAttribute('baseFrequency', `${freq.toFixed(4)} ${(freq * 1.4).toFixed(4)}`);
    scrollVel *= 0.9;

    // Render Liquid Metaball Trail & Ripples
    liqCtx.clearRect(0, 0, liqCanvas.width, liqCanvas.height);
    trail[0].x += (mouse.x - trail[0].x) * 0.35;
    trail[0].y += (mouse.y - trail[0].y) * 0.35;
    for (let i = 1; i < trail.length; i++) {
      trail[i].x += (trail[i - 1].x - trail[i].x) * 0.4;
      trail[i].y += (trail[i - 1].y - trail[i].y) * 0.4;
    }

    if (smoothVel > 0.6) {
      for (let i = 0; i < trail.length - 1; i++) {
        const t = 1 - i / trail.length;
        const r = t * Math.min(18, 4 + smoothVel * 0.22);
        liqCtx.beginPath();
        liqCtx.fillStyle = `rgba(204, 204, 204, ${(t * 0.18).toFixed(3)})`;
        liqCtx.arc(trail[i].x, trail[i].y, r, 0, Math.PI * 2);
        liqCtx.fill();
      }
    }

    // Click ripples
    for (let i = ripples.length - 1; i >= 0; i--) {
      const rp = ripples[i];
      rp.r += 3.8;
      rp.alpha -= 0.018;
      if (rp.alpha <= 0) {
        ripples.splice(i, 1);
        continue;
      }
      liqCtx.beginPath();
      liqCtx.strokeStyle = `rgba(204, 204, 204, ${rp.alpha.toFixed(3)})`;
      liqCtx.lineWidth = 1.5;
      liqCtx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
      liqCtx.stroke();
    }

    // Render Hero Particle Wave Field
    waveTime += 0.025;
    waveCtx.clearRect(0, 0, waveCanvas.width, waveCanvas.height);
    const waveRect = waveCanvas.getBoundingClientRect();
    const localMx = mouse.x - waveRect.left;
    const localMy = mouse.y - waveRect.top;

    for (const p of waveParticles) {
      const waveY = Math.sin(p.bx * 0.012 + waveTime) * 14 + Math.cos(p.by * 0.014 + waveTime * 0.8) * 10;
      let tx = p.bx;
      let ty = p.by + waveY;

      const dmx = tx - localMx;
      const dmy = ty - localMy;
      const dist = Math.hypot(dmx, dmy);
      if (dist < 150 && dist > 1) {
        const push = (1 - dist / 150) * 34;
        tx += (dmx / dist) * push;
        ty += (dmy / dist) * push;
      }

      p.x += (tx - p.x) * 0.14;
      p.y += (ty - p.y) * 0.14;

      const alpha = dist < 160 ? 0.85 : 0.28;
      waveCtx.fillStyle = `rgba(204, 204, 204, ${alpha})`;
      waveCtx.fillRect(p.x, p.y, 2, 2);
    }

    // Update Double-Track Marquee (scroll-velocity accelerated & direction-flipping)
    const boost = Math.min(8, Math.abs(scrollVel) * 0.18);
    mPos1 -= (0.9 + boost) * mDir;
    mPos2 += (0.7 + boost * 0.8) * mDir;

    const half1 = track1.scrollWidth / 2;
    const half2 = track2.scrollWidth / 2;
    if (mPos1 <= -half1) mPos1 += half1;
    if (mPos1 > 0) mPos1 -= half1;
    if (mPos2 >= 0) mPos2 -= half2;
    if (mPos2 < -half2) mPos2 += half2;

    track1.style.transform = `translateX(${mPos1.toFixed(1)}px)`;
    track2.style.transform = `translateX(${mPos2.toFixed(1)}px)`;

    requestAnimationFrame(tick);
  }
  tick();

  // =========================================================================
}
