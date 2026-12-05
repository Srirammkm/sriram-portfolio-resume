import { soundFX } from './sound.js';

/**
 * Skeuomorphic hanging pull-cord theme switcher + radial viewport wipe.
 * Supports clicking, keyboard activation, and downward drag-pull gesture.
 */
export function initThemeCord() {
  const cordRoot = document.getElementById('theme-cord');
  const handle = document.getElementById('theme-cord-handle');
  const label = document.getElementById('theme-cord-label');
  const navToggle = document.getElementById('theme-toggle');

  const getCurrentTheme = () => {
    const explicit = document.documentElement.getAttribute('data-theme');
    if (explicit === 'dark' || explicit === 'light') return explicit;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  };

  const syncLabels = (theme) => {
    if (label) {
      label.textContent = theme === 'dark' ? 'LIGHT ↓' : 'DARK ↓';
    }
    if (handle) {
      handle.setAttribute(
        'aria-label',
        `Pull cord to switch to ${theme === 'dark' ? 'light' : 'dark'} theme`,
      );
    }
  };

  const applyThemeImmediate = (target) => {
    document.documentElement.setAttribute('data-theme', target);
    const metaColor = document.querySelector('meta[name="color-scheme"]');
    if (metaColor) metaColor.content = target;
    localStorage.setItem('color-scheme', target);
    syncLabels(target);
    window.dispatchEvent(new CustomEvent('themechange', { detail: { theme: target } }));
  };

  const switchThemeWithWipe = (originEl) => {
    const current = getCurrentTheme();
    const target = current === 'dark' ? 'light' : 'dark';
    soundFX.playPullSwitch(target === 'light');

    // Animate pull-cord bounce
    if (cordRoot) {
      cordRoot.classList.remove('is-pulled');
      void cordRoot.offsetWidth;
      cordRoot.classList.add('is-pulled');
      setTimeout(() => cordRoot.classList.remove('is-pulled'), 520);
    }

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const anchor = originEl || handle || navToggle;

    if (!reduceMotion && typeof document.startViewTransition === 'function' && anchor) {
      const rect = anchor.getBoundingClientRect();
      const x = rect.left + rect.width / 2;
      const y = rect.top + rect.height / 2;
      const maxRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y),
      );

      document.documentElement.style.setProperty('--wipe-x', `${x}px`);
      document.documentElement.style.setProperty('--wipe-y', `${y}px`);
      document.documentElement.style.setProperty('--wipe-r', `${maxRadius}px`);

      const transition = document.startViewTransition(() => {
        applyThemeImmediate(target);
      });

      transition.ready.then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${maxRadius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 540,
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            pseudoElement: '::view-transition-new(root)',
          },
        );
      }).catch(() => {});
    } else {
      applyThemeImmediate(target);
    }
  };

  syncLabels(getCurrentTheme());

  // Support both direct click and downward drag-pull on the cord handle
  if (handle && cordRoot) {
    let startY = 0;
    let dragging = false;
    let pulled = false;

    handle.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;
      dragging = true;
      pulled = false;
      startY = e.clientY;
      handle.setPointerCapture(e.pointerId);
      cordRoot.classList.add('is-dragging');
    });

    handle.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const dy = Math.max(0, Math.min(34, e.clientY - startY));
      cordRoot.style.setProperty('--cord-pull', `${dy}px`);
      if (dy > 18 && !pulled) {
        pulled = true;
        soundFX.playTick(540, 0.02, 0.025);
      }
    });

    const release = (e, triggerIfClick) => {
      if (!dragging) return;
      dragging = false;
      cordRoot.classList.remove('is-dragging');
      cordRoot.style.setProperty('--cord-pull', '0px');
      const dy = e ? e.clientY - startY : 0;
      if (pulled || (triggerIfClick && dy < 6)) {
        switchThemeWithWipe(handle);
      }
    };

    handle.addEventListener('pointerup', (e) => release(e, true));
    handle.addEventListener('pointercancel', () => release(null, false));
    handle.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        switchThemeWithWipe(handle);
      }
    });
  }

  navToggle?.addEventListener('click', () => switchThemeWithWipe(navToggle));

  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    if (!localStorage.getItem('color-scheme')) {
      const target = e.matches ? 'dark' : 'light';
      document.documentElement.removeAttribute('data-theme');
      const metaColor = document.querySelector('meta[name="color-scheme"]');
      if (metaColor) metaColor.content = target;
      syncLabels(target);
      window.dispatchEvent(new CustomEvent('themechange', { detail: { theme: target } }));
    }
  });

  return { toggle: () => switchThemeWithWipe(handle || navToggle) };
}
