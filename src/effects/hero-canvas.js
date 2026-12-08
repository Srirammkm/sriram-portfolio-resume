import { soundFX } from './sound.js';

/**
 * Kinetic Architectural Telemetry Matrix (Dark & Light calibrated).
 * Renders a sharp lattice of micro-pins with major crosshair intersections (`+`),
 * an always-alive harmonic carrier wave, an elastic magnetic repulsion wake trail,
 * spectral displacement coloring, and diamond shockwaves on click.
 */
export function initHeroCanvas() {
  const canvas = document.getElementById('hero-dot-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const pointer = { x: -9999, y: -9999, px: -9999, py: -9999, speed: 0, active: false };
  const trail = [];
  const ripples = [];

  let width = 0;
  let height = 0;
  let dpr = 1;
  let dots = [];
  let rafId = null;
  let isLight = document.documentElement.getAttribute('data-theme') === 'light';

  window.addEventListener('themechange', (e) => {
    isLight = (e.detail?.theme || document.documentElement.getAttribute('data-theme')) === 'light';
    if (reduceMotion) draw(0);
  });

  function buildGrid() {
    const host = canvas.parentElement;
    const rect = host.getBoundingClientRect();
    width = Math.max(280, Math.floor(rect.width));
    height = Math.max(220, Math.floor(rect.height));
    dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const gap = width < 640 ? 20 : 18;
    const cols = Math.floor(width / gap) + 1;
    const rows = Math.floor(height / gap) + 1;
    const offsetX = (width - (cols - 1) * gap) * 0.5;
    const offsetY = (height - (rows - 1) * gap) * 0.5;

    dots = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const ox = offsetX + c * gap;
        const oy = offsetY + r * gap;
        dots.push({
          ox,
          oy,
          x: ox,
          y: oy,
          vx: 0,
          vy: 0,
          energy: 0,
          major: c % 5 === 0 && r % 5 === 0,
        });
      }
    }
  }

  function stepPhysics(now) {
    const t = now * 0.001;
    const radius = width < 640 ? 115 : 176;
    const speedBoost = Math.min(18, pointer.speed * 0.35);
    const pushStrength = (width < 640 ? 28 : 42) + speedBoost;
    const stiffness = 0.115;
    const damping = 0.77;

    pointer.speed *= 0.85;

    for (let i = trail.length - 1; i >= 0; i--) {
      if (now - trail[i].t > 360) trail.splice(i, 1);
    }

    for (let i = ripples.length - 1; i >= 0; i--) {
      if (now - ripples[i].start > 1350) ripples.splice(i, 1);
    }

    for (let i = 0; i < dots.length; i++) {
      const d = dots[i];
      let targetX = d.ox;
      let targetY = d.oy;
      let excite = 0;

      // Subtle living harmonic drift across the field
      const wave = Math.sin(d.ox * 0.013 + d.oy * 0.009 - t * 1.45);
      const wavePos = Math.max(0, wave);
      if (wavePos > 0.72) {
        excite = Math.max(excite, ((wavePos - 0.72) / 0.28) * 0.18);
      }

      if (pointer.active) {
        const dx = d.ox - pointer.x;
        const dy = d.oy - pointer.y;
        const dist = Math.hypot(dx, dy);
        if (dist > 0.001 && dist < radius) {
          const norm = 1 - dist / radius;
          const ease = norm * norm * (2.6 - 1.6 * norm);
          const push = ease * pushStrength;
          targetX += (dx / dist) * push;
          targetY += (dy / dist) * push;
          excite = Math.max(excite, Math.min(1, ease * 1.15));
        }
      }

      for (let w = 0; w < trail.length; w++) {
        const pt = trail[w];
        const life = 1 - (now - pt.t) / 360;
        const wr = radius * 0.52 * life;
        const dx = d.ox - pt.x;
        const dy = d.oy - pt.y;
        const dist = Math.hypot(dx, dy);
        if (dist > 0.001 && dist < wr) {
          const k = (1 - dist / wr) * life * 0.55;
          targetX += (dx / dist) * k * 24;
          targetY += (dy / dist) * k * 24;
          excite = Math.max(excite, k * 0.85);
        }
      }

      for (let r = 0; r < ripples.length; r++) {
        const rp = ripples[r];
        const age = (now - rp.start) / 1000;
        const front = age * 460;
        const dx = d.ox - rp.x;
        const dy = d.oy - rp.y;
        // Sharp architectural diamond/Chebyshev ring blend
        const dist = Math.hypot(dx, dy) * 0.55 + (Math.abs(dx) + Math.abs(dy)) * 0.35;
        const band = dist - front;
        if (dist > 0.001 && Math.abs(band) < 56) {
          const envelope = (1 - Math.abs(band) / 56) * Math.max(0, 1 - age * 0.78);
          const strength = envelope * 26;
          const inv = 1 / Math.hypot(dx, dy);
          targetX += dx * inv * strength;
          targetY += dy * inv * strength;
          excite = Math.max(excite, Math.min(1, envelope * 1.15));
        }
      }

      d.vx = (d.vx + (targetX - d.x) * stiffness) * damping;
      d.vy = (d.vy + (targetY - d.y) * stiffness) * damping;
      d.x += d.vx;
      d.y += d.vy;

      const disp = Math.hypot(d.x - d.ox, d.y - d.oy);
      const dispEnergy = Math.min(1, disp / 20);
      d.energy += (Math.max(excite, dispEnergy) - d.energy) * 0.28;
    }
  }

  function draw(now) {
    ctx.clearRect(0, 0, width, height);
    if (!reduceMotion && dots.length) {
      stepPhysics(now);
    }

    const baseFill = isLight ? 'rgba(15, 23, 42, 0.16)' : 'rgba(226, 232, 240, 0.22)';
    ctx.fillStyle = baseFill;

    // Pass 1: Resting pins (minimal state changes)
    const restSize = 1.9;
    const restHalf = restSize * 0.5;
    for (let i = 0; i < dots.length; i++) {
      const d = dots[i];
      if (d.energy > 0.05) continue;
      if (d.major) {
        ctx.fillRect(d.x - 3.5, d.y - 0.5, 7, 1);
        ctx.fillRect(d.x - 0.5, d.y - 3.5, 1, 7);
      } else {
        ctx.fillRect(d.x - restHalf, d.y - restHalf, restSize, restSize);
      }
    }

    // Pass 2: Energized / displaced chromatic pins + crosshairs
    for (let i = 0; i < dots.length; i++) {
      const d = dots[i];
      if (d.energy <= 0.05) continue;

      const e = Math.min(1, d.energy);
      const size = restSize + e * 3.1;
      const half = size * 0.5;

      if (isLight) {
        // Architectural Slate -> Emerald (#059669) -> Royal Cobalt (#2563eb)
        const r = Math.round(5 + e * 32);
        const g = Math.round(150 - e * 51);
        const b = Math.round(105 + e * 130);
        const alpha = 0.22 + e * 0.56;
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(2)})`;
      } else {
        // Obsidian Matrix -> Emerald (#34d399) -> Electric Volt (#d9f99d)
        const r = Math.round(52 + e * 165);
        const g = Math.round(211 + e * 38);
        const b = Math.round(153 + e * 4);
        const alpha = 0.34 + e * 0.64;
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(2)})`;
      }

      if (d.major) {
        const arm = 4 + e * 3.5;
        ctx.fillRect(d.x - arm, d.y - 0.75, arm * 2, 1.5);
        ctx.fillRect(d.x - 0.75, d.y - arm, 1.5, arm * 2);
      } else {
        ctx.fillRect(d.x - half, d.y - half, size, size);
      }
    }

    if (!reduceMotion) {
      rafId = requestAnimationFrame(draw);
    }
  }

  const host = canvas.parentElement;

  host.addEventListener('pointermove', (e) => {
    const rect = canvas.getBoundingClientRect();
    const nx = e.clientX - rect.left;
    const ny = e.clientY - rect.top;
    if (pointer.active) {
      pointer.speed = Math.min(60, Math.hypot(nx - pointer.x, ny - pointer.y));
    }
    pointer.px = pointer.x;
    pointer.py = pointer.y;
    pointer.x = nx;
    pointer.y = ny;
    pointer.active = true;

    if (!reduceMotion && (trail.length === 0 || Math.hypot(nx - trail[trail.length - 1].x, ny - trail[trail.length - 1].y) > 16)) {
      trail.push({ x: nx, y: ny, t: performance.now() });
      if (trail.length > 8) trail.shift();
    }
  });

  host.addEventListener('pointerleave', () => {
    pointer.active = false;
  });

  host.addEventListener('click', (e) => {
    if (e.target.closest('a, button, #hero-avatar-frame, .inline-chip')) return;
    const rect = canvas.getBoundingClientRect();
    ripples.push({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      start: performance.now(),
    });
    soundFX.playTick(660, 0.025, 0.025);
  });

  buildGrid();
  if (typeof ResizeObserver !== 'undefined') {
    const ro = new ResizeObserver(buildGrid);
    ro.observe(host);
  } else {
    window.addEventListener('resize', buildGrid);
  }

  if (reduceMotion) {
    draw(0);
  } else {
    // Immediate subtle intro shockwave so the field feels alive on arrival
    setTimeout(() => {
      if (width && height) {
        ripples.push({ x: width * 0.78, y: height * 0.36, start: performance.now() });
      }
    }, 360);
    rafId = requestAnimationFrame(draw);
  }

  return () => {
    if (rafId) cancelAnimationFrame(rafId);
  };
}
