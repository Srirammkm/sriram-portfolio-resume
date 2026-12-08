import { soundFX } from './sound.js';

/**
 * Scroll reveals, spotlight card hover tracking, live IST HUD telemetry,
 * avatar hologram/photo toggle, and bottom dock scroll-spy.
 */
export function initMotionAndHud() {
  initScrollReveals();
  initCardSpotlights();
  initLiveTelemetry();
  initAvatarRealityToggle();
  initBottomDock();
  initSoundToggle();
  initExperienceExpanders();
}

function initScrollReveals() {
  const targets = document.querySelectorAll('[data-reveal]');
  if (!targets.length) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion || !('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('is-revealed'));
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -32px 0px' },
  );

  targets.forEach((el) => io.observe(el));
}

function initCardSpotlights() {
  const cards = document.querySelectorAll('.spotlight-card');
  cards.forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      card.style.setProperty('--my', `${e.clientY - rect.top}px`);
    });
  });
}

function initLiveTelemetry() {
  const clockEl = document.getElementById('hud-blr-clock');
  const coordEl = document.getElementById('hud-pointer-coords');

  if (clockEl) {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }).format(new Date());
        clockEl.textContent = `BLR · ${formatted} IST`;
      } catch {
        clockEl.textContent = 'BLR · IST';
      }
    };
    updateClock();
    setInterval(updateClock, 1000);
  }

  if (coordEl) {
    window.addEventListener(
      'pointermove',
      (e) => {
        const nx = (e.clientX / Math.max(1, window.innerWidth)).toFixed(2);
        const ny = (e.clientY / Math.max(1, window.innerHeight)).toFixed(2);
        coordEl.textContent = `X ${nx} · Y ${ny}`;
      },
      { passive: true },
    );
  }
}

function initAvatarRealityToggle() {
  const frame = document.getElementById('hero-avatar-frame');
  const modal = document.getElementById('avatar-enlarge-modal');
  const enlargedCard = document.getElementById('avatar-enlarge-card');
  const captionEl = document.getElementById('avatar-enlarge-caption');
  const closeBtn = document.getElementById('avatar-enlarge-close');
  if (!frame) return;

  let isCartoon = frame.classList.contains('is-cartoon-mode');
  let holdTimer = null;
  let longPressTriggered = false;
  let suppressClickUntil = 0;
  let startX = 0;
  let startY = 0;

  const syncMode = (nextCartoon) => {
    isCartoon = nextCartoon;
    frame.classList.toggle('is-cartoon-mode', isCartoon);
    if (enlargedCard) enlargedCard.classList.toggle('is-cartoon-mode', isCartoon);
    if (captionEl) {
      captionEl.textContent = isCartoon
        ? 'Sriram Manikanth · Cartoon'
        : 'Sriram Manikanth · Portrait';
    }
  };

  const flipAvatar = () => {
    syncMode(!isCartoon);
    soundFX.playTick(isCartoon ? 740 : 540, 0.035, 0.03);
  };

  const openEnlargedModal = () => {
    if (!modal) return;
    syncMode(isCartoon);
    modal.classList.remove('hidden');
    modal.setAttribute('aria-hidden', 'false');
    soundFX.playSuccess();
    closeBtn?.focus({ preventScroll: true });
  };

  const closeEnlargedModal = () => {
    if (!modal || modal.classList.contains('hidden')) return;
    modal.classList.add('hidden');
    modal.setAttribute('aria-hidden', 'true');
    soundFX.playTick(480, 0.025, 0.02);
    frame.focus({ preventScroll: true });
  };

  const cancelHold = () => {
    clearTimeout(holdTimer);
    holdTimer = null;
    frame.classList.remove('is-pressing');
  };

  syncMode(isCartoon);

  frame.addEventListener('pointerdown', (e) => {
    if (e.button !== undefined && e.button !== 0) return;
    longPressTriggered = false;
    startX = e.clientX;
    startY = e.clientY;
    frame.classList.add('is-pressing');
    clearTimeout(holdTimer);
    holdTimer = setTimeout(() => {
      longPressTriggered = true;
      suppressClickUntil = Date.now() + 450;
      frame.classList.remove('is-pressing');
      openEnlargedModal();
    }, 420);
  });

  frame.addEventListener('pointermove', (e) => {
    if (!holdTimer) return;
    if (Math.hypot(e.clientX - startX, e.clientY - startY) > 10) {
      cancelHold();
    }
  });

  frame.addEventListener('pointerup', () => {
    cancelHold();
  });

  frame.addEventListener('pointerleave', cancelHold);
  frame.addEventListener('pointercancel', cancelHold);

  // Prevent mobile browser native Save-Image menu while holding for enlarge modal
  frame.addEventListener('contextmenu', (e) => {
    e.preventDefault();
  });

  frame.addEventListener('click', (e) => {
    if (longPressTriggered || Date.now() < suppressClickUntil) {
      e.preventDefault();
      e.stopPropagation();
      longPressTriggered = false;
      return;
    }
    flipAvatar();
  });

  frame.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (e.shiftKey) {
        openEnlargedModal();
      } else {
        flipAvatar();
      }
    }
  });

  frame.addEventListener('avatar:enlarge', openEnlargedModal);

  if (enlargedCard) {
    enlargedCard.addEventListener('click', flipAvatar);
    enlargedCard.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        flipAvatar();
      }
    });
  }

  modal?.querySelectorAll('[data-close-avatar-modal]').forEach((el) => {
    el.addEventListener('click', closeEnlargedModal);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && !modal.classList.contains('hidden')) {
      closeEnlargedModal();
    }
  });
}

function initBottomDock() {
  const dock = document.getElementById('bottom-dock');
  const dockLinks = document.querySelectorAll('.dock-link[data-scroll-target]');
  const sections = [];

  dockLinks.forEach((link) => {
    const targetId = link.getAttribute('data-scroll-target');
    const sec = targetId ? document.querySelector(targetId) : null;
    if (sec) sections.push({ link, sec });

    link.addEventListener('click', (e) => {
      e.preventDefault();
      soundFX.playTick(620, 0.02, 0.02);
      if (sec) {
        sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  if (dock) {
    const ctaPanel = document.querySelector('.hire-cta-panel');
    const syncDockVisibility = () => {
      const y = window.scrollY || document.documentElement.scrollTop;
      let overCta = false;
      if (ctaPanel) {
        const r = ctaPanel.getBoundingClientRect();
        overCta = r.top < window.innerHeight - 16 && r.bottom > window.innerHeight - 96;
      }
      const nearEnd =
        window.innerHeight + y >= document.documentElement.scrollHeight - 140;
      dock.classList.toggle('is-dock-hidden', y < 140 || overCta || nearEnd);
    };
    window.addEventListener('scroll', syncDockVisibility, { passive: true });
    window.addEventListener('resize', syncDockVisibility, { passive: true });
    syncDockVisibility();
  }

  if (!sections.length || !('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        sections.forEach(({ link, sec }) => {
          link.classList.toggle('is-active', sec === entry.target);
        });
      });
    },
    { rootMargin: '-35% 0px -50% 0px', threshold: 0.01 },
  );

  sections.forEach(({ sec }) => observer.observe(sec));
}

function initSoundToggle() {
  const btn = document.getElementById('sound-toggle');
  if (!btn) return;

  const sync = (enabled) => {
    btn.setAttribute('aria-pressed', String(enabled));
    btn.classList.toggle('is-muted', !enabled);
    btn.title = enabled ? 'Mute UI sounds' : 'Enable UI sounds';
    const onIcon = btn.querySelector('.sound-on-icon');
    const offIcon = btn.querySelector('.sound-off-icon');
    if (onIcon) onIcon.classList.toggle('hidden', !enabled);
    if (offIcon) offIcon.classList.toggle('hidden', enabled);
  };

  sync(soundFX.isEnabled());
  soundFX.onChange(sync);

  btn.addEventListener('click', () => {
    soundFX.toggle();
  });
}

function initExperienceExpanders() {
  document.querySelectorAll('.job-expand-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.timeline-item');
      if (!card) return;
      const expanded = card.classList.toggle('is-expanded');
      btn.setAttribute('aria-expanded', String(expanded));
      const label = btn.querySelector('span');
      if (label) label.textContent = expanded ? 'Show less' : (btn.dataset.expandLabel || 'Inspect full role scope');
      soundFX.playTick(expanded ? 640 : 480, 0.025, 0.025);
    });
  });

  // Wire interactive Career Arc segments to smoothly jump to & pulse the target role
  const arcSegments = document.querySelectorAll('.career-arc-seg[data-role-target]');
  arcSegments.forEach((seg) => {
    seg.addEventListener('click', () => {
      const targetId = seg.getAttribute('data-role-target');
      const roleEl = targetId ? document.getElementById(targetId) : null;
      arcSegments.forEach((s) => s.classList.toggle('is-active', s === seg));
      soundFX.playTick(660, 0.025, 0.025);
      if (roleEl) {
        roleEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        roleEl.classList.add('is-arc-focused');
        setTimeout(() => roleEl.classList.remove('is-arc-focused'), 1400);
      }
    });
  });
}

/**
 * Toggle between 30-second executive skim and full engineering dossier.
 */
export function initDepthToggle() {
  const btnSkim = document.getElementById('depth-skim-btn');
  const btnFull = document.getElementById('depth-full-btn');
  const root = document.getElementById('dashboard-view');

  if (!btnSkim || !btnFull || !root) return;

  let mode = 'full';

  const setDepth = (nextMode) => {
    mode = nextMode;
    const isSkim = mode === 'skim';
    root.classList.toggle('is-skim-mode', isSkim);
    btnSkim.classList.toggle('is-active', isSkim);
    btnFull.classList.toggle('is-active', !isSkim);
    btnSkim.setAttribute('aria-pressed', String(isSkim));
    btnFull.setAttribute('aria-pressed', String(!isSkim));
    soundFX.playTick(isSkim ? 700 : 560, 0.03, 0.03);
  };

  btnSkim.addEventListener('click', () => setDepth('skim'));
  btnFull.addEventListener('click', () => setDepth('full'));

  return {
    toggle: () => setDepth(mode === 'skim' ? 'full' : 'skim'),
  };
}
