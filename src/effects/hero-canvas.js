import { soundFX } from './sound.js';

/**
 * Minimalist elastic dot-repulsion field (prathm.me style) inside Hero stage.
 * Renders a crisp uniform lattice of micro-dots with ZERO connecting wires.
 * Moving the pointer parts nearby dots radially into a smooth elastic pocket
 * that snaps back into alignment via damped Hooke's Law spring physics.
 */
export function initHeroCanvas() {
  const canvas = document.getElementById('hero-dot-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const pointer = { x: -9999, y: -9999, active: false };
  const ripples = [];

  let width = 0;
  let height = 0;
  let dpr = 1;
  let dots = [];
  let rafId = null;

  const readDotColor = () =>
    document.documentElement.getAttribute('data-theme') === 'light'
      ? 'rgba(15, 23, 42, 0.24)'
      : 'rgba(255, 255, 255, 0.22)';

  let dotColor = readDotColor();
  window.addEventListener('themechange', () => {
    dotColor = readDotColor();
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

    const gap = width < 640 ? 18 : 16;
    const cols = Math.floor(width / gap) + 1;
    const rows = Math.floor(height / gap) + 1;
    const offsetX = (width - (cols - 1) * gap) * 0.5;
    const offsetY = (height - (rows - 1) * gap) * 0.5;

    dots = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const ox = offsetX + c * gap;
        const oy = offsetY + r * gap;
        dots.push({ ox, oy, x: ox, y: oy, vx: 0, vy: 0 });
      }
    }
  }

  function stepPhysics(now) {
    const radius = width < 640 ? 74 : 94;
    const pushStrength = 34;
    const stiffness = 0.14;
    const damping = 0.74;

    for (let i = ripples.length - 1; i >= 0; i--) {
      if (now - ripples[i].start > 900) ripples.splice(i, 1);
    }

    for (let i = 0; i < dots.length; i++) {
      const d = dots[i];
      let targetX = d.ox;
      let targetY = d.oy;

      if (pointer.active) {
        const dx = d.ox - pointer.x;
        const dy = d.oy - pointer.y;
        const dist = Math.hypot(dx, dy);
        if (dist > 0.001 && dist < radius) {
          const factor = 1 - dist / radius;
          const ease = factor * factor * (3 - 2 * factor);
          const push = ease * pushStrength;
          targetX += (dx / dist) * push;
          targetY += (dy / dist) * push;
        }
      }

      for (let r = 0; r < ripples.length; r++) {
        const rp = ripples[r];
        const age = (now - rp.start) / 1000;
        const front = age * 360;
        const dx = d.ox - rp.x;
        const dy = d.oy - rp.y;
        const dist = Math.hypot(dx, dy);
        const band = dist - front;
        if (dist > 0.001 && Math.abs(band) < 42) {
          const strength = (1 - Math.abs(band) / 42) * Math.max(0, 1 - age * 1.1) * 18;
          targetX += (dx / dist) * strength;
          targetY += (dy / dist) * strength;
        }
      }

      d.vx = (d.vx + (targetX - d.x) * stiffness) * damping;
      d.vy = (d.vy + (targetY - d.y) * stiffness) * damping;
      d.x += d.vx;
      d.y += d.vy;
    }
  }

  function draw(now) {
    ctx.clearRect(0, 0, width, height);
    if (!reduceMotion && dots.length) {
      stepPhysics(now);
    }

    ctx.fillStyle = dotColor;
    const size = 2.4;
    const half = size * 0.5;
    for (let i = 0; i < dots.length; i++) {
      const d = dots[i];
      ctx.fillRect(d.x - half, d.y - half, size, size);
    }

    if (!reduceMotion) {
      rafId = requestAnimationFrame(draw);
    }
  }

  const host = canvas.parentElement;

  host.addEventListener('pointermove', (e) => {
    const rect = canvas.getBoundingClientRect();
    pointer.x = e.clientX - rect.left;
    pointer.y = e.clientY - rect.top;
    pointer.active = true;
  });

  host.addEventListener('pointerleave', () => {
    pointer.active = false;
  });

  host.addEventListener('click', (e) => {
    if (e.target.closest('a, button, #hero-avatar-frame')) return;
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
    rafId = requestAnimationFrame(draw);
  }

  return () => {
    if (rafId) cancelAnimationFrame(rafId);
  };
}
