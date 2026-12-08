import { soundFX } from './sound.js';

/**
 * Motion & UI polish:
 * 1. Top scroll progress rail + active section HUD badge
 * 2. Minimalist floating "hi" pill following the cursor inside Hero canvas whitespace (desktop)
 * 3. Hero telemetry decode reveal
 * 4. Smooth 3D card tilt + Bento live telemetry tickers
 */
export function initCoolerFX() {
  initScrollProgressRail();
  initHeroHiPill();
  initTelemetryDecode();
  initCardTilt();
  initBentoLiveTicker();
}

function initScrollProgressRail() {
  const bar = document.getElementById('scroll-progress-bar');
  const secReadout = document.getElementById('hud-active-sec');
  const sections = Array.from(document.querySelectorAll('.bp-section[data-sec-label]'));
  if (!bar && !secReadout) return;

  const update = () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const pct = Math.min(100, Math.max(0, (scrollTop / docHeight) * 100));
    if (bar) bar.style.width = `${pct.toFixed(1)}%`;

    if (secReadout && sections.length) {
      let current = sections[0];
      const probeY = scrollTop + window.innerHeight * 0.3;
      for (const s of sections) {
        if (s.offsetTop <= probeY) current = s;
      }
      const label = current?.getAttribute('data-sec-label');
      if (label) secReadout.textContent = label;
    }
  };

  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update, { passive: true });
  update();
}

function initHeroHiPill() {
  const pill = document.getElementById('hero-hi-cursor');
  const stage = pill?.closest('.hero-stage');
  if (!pill || !stage) return;

  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!finePointer || reduceMotion) {
    pill.classList.add('hidden');
    return;
  }

  let tx = 0;
  let ty = 0;
  let rx = 0;
  let ry = 0;
  let active = false;

  stage.addEventListener(
    'pointermove',
    (e) => {
      const rect = stage.getBoundingClientRect();
      const rawX = e.clientX - rect.left + 14;
      const rawY = e.clientY - rect.top + 14;
      tx = Math.min(Math.max(12, rawX), Math.max(12, rect.width - 48));
      ty = Math.min(Math.max(12, rawY), Math.max(12, rect.height - 32));
      const inBusyRegion = Boolean(
        e.target.closest(
          'a, button, #hero-avatar-frame, .hero-hud-row, .hero-headline-group, .hero-action-bar'
        )
      );
      active = !inBusyRegion;
      if (active && rx === 0 && ry === 0) {
        rx = tx;
        ry = ty;
      }
      pill.classList.toggle('is-visible', active);
    },
    { passive: true },
  );

  stage.addEventListener('pointerleave', () => {
    active = false;
    pill.classList.remove('is-visible');
  });

  const tick = () => {
    rx += (tx - rx) * 0.22;
    ry += (ty - ry) * 0.22;
    pill.style.transform = `translate3d(${rx.toFixed(1)}px, ${ry.toFixed(1)}px, 0)`;
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

function initTelemetryDecode() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/_';

  document.querySelectorAll('[data-decode]').forEach((el, idx) => {
    const finalText = el.textContent;
    const delay = idx * 90;

    setTimeout(() => {
      let frame = 0;
      const total = 14;
      const timer = setInterval(() => {
        frame++;
        const progress = frame / total;
        const settledCount = Math.floor(progress * finalText.length);
        let out = '';
        for (let i = 0; i < finalText.length; i++) {
          const ch = finalText[i];
          if (i < settledCount || ch === ' ' || ch === '·' || ch === '[' || ch === ']') {
            out += ch;
          } else {
            out += chars[Math.floor(Math.random() * chars.length)];
          }
        }
        el.textContent = out;
        if (frame >= total) {
          el.textContent = finalText;
          clearInterval(timer);
        }
      }, 28);
    }, delay);
  });
}

function initCardTilt() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  const tiltTargets = document.querySelectorAll('.bento-card, #hero-avatar-frame');
  tiltTargets.forEach((el) => {
    const maxDeg = el.id === 'hero-avatar-frame' ? 9 : 2.6;

    el.addEventListener('pointermove', (e) => {
      const rect = el.getBoundingClientRect();
      const px = (e.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
      const py = (e.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
      el.style.transform = `perspective(900px) rotateX(${(-py * maxDeg).toFixed(2)}deg) rotateY(${(px * maxDeg).toFixed(2)}deg) translateY(-2px)`;
    });

    el.addEventListener('pointerleave', () => {
      el.style.transform = '';
    });
  });
}

function initBentoLiveTicker() {
  const streams = [
    {
      id: 'ticker-relayops',
      lines: [
        '/ops rotate-creds · RBAC ✓ · 1.4s',
        '/ops kill-stuck-job · wf-8412 complete',
        '/ops db-grant · audited in #ops-ledger',
      ],
    },
    {
      id: 'ticker-aether',
      lines: [
        'spec.yaml → 3 Temporal workers active',
        'LLM guardrails · read-only AST verified',
        'Multi-tenant query · 0 policy violations',
      ],
    },
    {
      id: 'ticker-aegisflow',
      lines: [
        'JIRA CHG-402 · CAB approved → synced',
        'GitOps rollout · prod-use2 canary 100%',
        'Audit trail immutable · SHA256 signed',
      ],
    },
    {
      id: 'ticker-sentinel',
      lines: [
        'JVM heap > 90% · validated · auto-healed',
        'DB pool saturated · scaled · 0 paged',
        'Disk > 85% · rotated logs · reclaimed 18G',
      ],
    },
  ];

  let step = 0;
  setInterval(() => {
    step++;
    streams.forEach((s) => {
      const el = document.getElementById(s.id);
      if (!el) return;
      el.classList.add('is-swapping');
      setTimeout(() => {
        el.textContent = s.lines[step % s.lines.length];
        el.classList.remove('is-swapping');
      }, 180);
    });
  }, 3200);

  document.querySelectorAll('.skill-tag, .tech-tag').forEach((tag) => {
    tag.addEventListener('mouseenter', () => {
      soundFX.playTick(760, 0.012, 0.012);
    });
  });
}
