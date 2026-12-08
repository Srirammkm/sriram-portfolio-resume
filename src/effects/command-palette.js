import { soundFX } from './sound.js';

/**
 * Keyboard-first Spotlight Command Palette (Cmd+K / Ctrl+K / '/').
 * Provides instant navigation, live demo launch, theme/sound/skim toggles, and resume export.
 */
export function initCommandPalette({
  onToggleTheme,
  onToggleSkim,
  onLaunchDemo,
  onApplySkill,
}) {
  const modal = document.getElementById('cmdk-modal');
  const input = document.getElementById('cmdk-input');
  const list = document.getElementById('cmdk-list');
  const triggerBtns = document.querySelectorAll('[data-open-cmdk]');

  if (!modal || !input || !list) return;

  const commands = [
    {
      group: 'Interactive Demos',
      title: 'Launch RelayOps Bot Live Demo',
      hint: 'Slack ChatOps · Temporal · RBAC',
      icon: 'bot',
      action: () => onLaunchDemo?.('slackops'),
    },
    {
      group: 'Interactive Demos',
      title: 'Launch Aether AI Live Demo',
      hint: 'YAML Agent Compiler · LLM Infra',
      icon: 'sparkles',
      action: () => onLaunchDemo?.('sreagent'),
    },
    {
      group: 'Interactive Demos',
      title: 'Launch AegisFlow Governance Portal',
      hint: 'JIRA + CAB + GitOps Execution',
      icon: 'shield-check',
      action: () => onLaunchDemo?.('govportal'),
    },
    {
      group: 'Interactive Demos',
      title: 'Launch Sentinel Alert Auto-Remediation',
      hint: 'Runbook Validation & Self-Heal',
      icon: 'bell-ring',
      action: () => onLaunchDemo?.('rcagen'),
    },
    {
      group: 'Navigate',
      title: 'Jump to Career Architecture',
      hint: 'Salesforce · Thoughtworks · TCS',
      icon: 'git-branch',
      action: () => scrollToSection('#sec-experience'),
    },
    {
      group: 'Navigate',
      title: 'Jump to Production Systems & Projects',
      hint: 'RelayOps, Aether AI, AegisFlow, Sentinel, JsonQ',
      icon: 'box',
      action: () => scrollToSection('#sec-projects'),
    },
    {
      group: 'Navigate',
      title: 'Jump to GitHub Activity & Core Stack',
      hint: '52-Week Contribs, Repos & Skill Filters',
      icon: 'cpu',
      action: () => scrollToSection('#sec-skills'),
    },
    {
      group: 'Preferences & Resume',
      title: 'Toggle Dark / Light Theme',
      hint: 'Pull-cord radial viewport wipe (T)',
      icon: 'sun-moon',
      action: () => onToggleTheme?.(),
    },
    {
      group: 'Preferences & Resume',
      title: 'Toggle 30-Second Skim / Full Dossier',
      hint: 'Switch recruiter summary density',
      icon: 'clock',
      action: () => onToggleSkim?.(),
    },
    {
      group: 'Preferences & Resume',
      title: 'Toggle Tactile Sound FX',
      hint: 'Mute or unmute Web Audio micro-clicks',
      icon: 'volume-2',
      action: () => document.getElementById('sound-toggle')?.click(),
    },
    {
      group: 'Preferences & Resume',
      title: 'Book a 1:1 Call (Google Calendar)',
      hint: 'Schedule an intro chat directly',
      icon: 'video',
      action: () => window.open('https://calendar.app.google/oPzuDjhD7CMZMLum8', '_blank', 'noopener,noreferrer'),
    },
    {
      group: 'Preferences & Resume',
      title: 'Switch Cartoon / Portrait Avatar',
      hint: 'Click avatar or run to flip view',
      icon: 'smile',
      action: () => document.getElementById('hero-avatar-frame')?.click(),
    },
    {
      group: 'Preferences & Resume',
      title: 'Enlarge Profile Avatar Lightbox',
      hint: 'Or press & hold on the hero avatar',
      icon: 'maximize-2',
      action: () =>
        document
          .getElementById('hero-avatar-frame')
          ?.dispatchEvent(new CustomEvent('avatar:enlarge')),
    },
    {
      group: 'Preferences & Resume',
      title: 'Switch to ATS Print View',
      hint: 'Clean single-page ATS resume sheet',
      icon: 'file-text',
      action: () => document.getElementById('view-toggle')?.click(),
    },
    {
      group: 'Preferences & Resume',
      title: 'Copy Plain-Text ATS Resume',
      hint: 'Copies Markdown resume to clipboard',
      icon: 'copy',
      action: () => document.getElementById('copy-markdown-btn')?.click(),
    },
    {
      group: 'Preferences & Resume',
      title: 'Download Resume PDF',
      hint: 'Sriram-Manikanth-Resume.pdf',
      icon: 'file-down',
      action: () => document.getElementById('download-pdf-btn')?.click(),
    },
    {
      group: 'Filter Timeline by Skill',
      title: 'Filter: Temporal Workflows',
      hint: 'Highlights Temporal work across roles',
      icon: 'filter',
      action: () => filterAndScroll('temporal'),
    },
    {
      group: 'Filter Timeline by Skill',
      title: 'Filter: Kubernetes & Containers',
      hint: 'Highlights Kubernetes work across roles',
      icon: 'filter',
      action: () => filterAndScroll('kubernetes'),
    },
    {
      group: 'Filter Timeline by Skill',
      title: 'Filter: LLMs & AI Automation',
      hint: 'Highlights AI/LLM engineering',
      icon: 'filter',
      action: () => filterAndScroll('llm'),
    },
  ];

  let filtered = commands;
  let activeIdx = 0;

  function scrollToSection(sel) {
    const el = document.querySelector(sel);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function filterAndScroll(skill) {
    onApplySkill?.(skill);
    scrollToSection('#sec-experience');
  }

  function render() {
    list.innerHTML = '';
    if (filtered.length === 0) {
      list.innerHTML = '<li class="cmdk-empty">No matching commands. Try "RelayOps", "Aether", "PDF", or "Theme".</li>';
      return;
    }

    let lastGroup = null;
    filtered.forEach((cmd, idx) => {
      if (cmd.group !== lastGroup) {
        lastGroup = cmd.group;
        const gEl = document.createElement('li');
        gEl.className = 'cmdk-group-label';
        gEl.textContent = cmd.group;
        list.appendChild(gEl);
      }

      const item = document.createElement('li');
      item.className = `cmdk-item${idx === activeIdx ? ' is-selected' : ''}`;
      item.setAttribute('role', 'option');
      item.setAttribute('aria-selected', String(idx === activeIdx));
      item.innerHTML = `
        <div class="cmdk-item-main">
          <span class="cmdk-item-title">${cmd.title}</span>
          <span class="cmdk-item-hint">${cmd.hint}</span>
        </div>
        <span class="cmdk-item-enter">↵</span>
      `;
      item.addEventListener('mouseenter', () => {
        activeIdx = idx;
        updateSelectedVisual();
      });
      item.addEventListener('click', () => execute(idx));
      list.appendChild(item);
    });
  }

  function updateSelectedVisual() {
    const items = list.querySelectorAll('.cmdk-item');
    items.forEach((el, i) => {
      const sel = i === activeIdx;
      el.classList.toggle('is-selected', sel);
      el.setAttribute('aria-selected', String(sel));
      if (sel) el.scrollIntoView({ block: 'nearest' });
    });
  }

  function execute(idx) {
    const cmd = filtered[idx];
    if (!cmd) return;
    close();
    soundFX.playTick(720, 0.035, 0.03);
    cmd.action();
  }

  function open() {
    modal.classList.remove('hidden');
    modal.setAttribute('aria-hidden', 'false');
    input.value = '';
    filtered = commands;
    activeIdx = 0;
    render();
    setTimeout(() => input.focus(), 20);
    soundFX.playTick(600, 0.025, 0.025);
  }

  function close() {
    modal.classList.add('hidden');
    modal.setAttribute('aria-hidden', 'true');
  }

  input.addEventListener('input', () => {
    const q = input.value.trim().toLowerCase();
    filtered = q
      ? commands.filter(
          (c) =>
            c.title.toLowerCase().includes(q) ||
            c.hint.toLowerCase().includes(q) ||
            c.group.toLowerCase().includes(q),
        )
      : commands;
    activeIdx = 0;
    render();
  });

  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      activeIdx = (activeIdx + 1) % Math.max(1, filtered.length);
      updateSelectedVisual();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      activeIdx = (activeIdx - 1 + filtered.length) % Math.max(1, filtered.length);
      updateSelectedVisual();
    } else if (e.key === 'Enter') {
      e.preventDefault();
      execute(activeIdx);
    } else if (e.key === 'Escape') {
      e.preventDefault();
      close();
    }
  });

  modal.addEventListener('click', (e) => {
    if (e.target === modal || e.target.hasAttribute('data-close-cmdk')) {
      close();
    }
  });

  triggerBtns.forEach((btn) => btn.addEventListener('click', open));

  document.addEventListener('keydown', (e) => {
    const tag = document.activeElement?.tagName;
    const typing = tag === 'INPUT' || tag === 'TEXTAREA' || document.activeElement?.isContentEditable;

    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (modal.classList.contains('hidden')) open();
      else close();
      return;
    }

    if (!typing && e.key === '/' && modal.classList.contains('hidden')) {
      e.preventDefault();
      open();
      return;
    }

    if (!typing && e.key.toLowerCase() === 't' && !e.metaKey && !e.ctrlKey && !e.altKey) {
      if (!document.body.classList.contains('lab-fullscreen-open')) {
        onToggleTheme?.();
      }
      return;
    }

    if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
      close();
    }
  });

  return { open, close };
}
