import './styles/redesign.css';
import './styles/lab-redesign.css';
import { refreshIcons } from './icons.js';
import { generateMarkdownResume, renderAtsSheet, applySiteMeta, getResumeData } from './resume.js';
import { initHiringUx } from './hiring-ux.js';
import { initResumePdfDownloads } from './download-pdf.js';
import { wireMailtoLink, wireRawMailtoAnchor } from './mailto.js';
import { initThemeCord } from './effects/theme-cord.js';
import { initHeroCanvas } from './effects/hero-canvas.js';
import { initCommandPalette } from './effects/command-palette.js';
import { initMotionAndHud, initDepthToggle } from './effects/motion.js';
import { hydrateSkillIcons } from './effects/brand-icons.js';
import { initCoolerFX } from './effects/cooler-fx.js';
import { initLiveMetrics } from './effects/live-metrics.js';
import { soundFX } from './effects/sound.js';

// ==========================================================================
// CORE APP ENGINE: ARCHITECTURAL PORTFOLIO, TELEMETRY & PRODUCTION LAB
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
  applySiteMeta();
  renderAtsSheet(document.getElementById('ats-resume-sheet'));
  initAnalytics();

  refreshIcons();
  hydrateSkillIcons();

  const themeCtrl = initThemeCord();
  const depthCtrl = initDepthToggle();
  const skillCtrl = initSkillFilters();

  initViewSwitcher();
  initClipboardUtility();
  initResumePdfDownloads();
  initContactButton();
  initHiringUx();
  initLogoInteraction();

  initHeroCanvas();
  initMotionAndHud();
  initCoolerFX();
  initLiveMetrics();

  initCommandPalette({
    onToggleTheme: () => themeCtrl?.toggle(),
    onToggleSkim: () => depthCtrl?.toggle(),
    onLaunchDemo: (product) => launchLabProduct(product),
    onApplySkill: (skill) => skillCtrl?.applyFilter(skill),
  });

  initLabLazy();
});

let labInitPromise = null;

function initLabLazy() {
  const lab = document.getElementById('interactive-lab');
  if (!lab) return Promise.resolve();
  if (!labInitPromise) {
    labInitPromise = import('./lab/automation-lab.js').then(({ initAutomationLab }) => {
      initAutomationLab();
      refreshIcons();
    });
  }
  return labInitPromise;
}

async function launchLabProduct(product) {
  await initLabLazy();
  if (typeof window.__openProductionLab === 'function') {
    window.__openProductionLab(product);
  }
}

function initAnalytics() {
  const token = getResumeData().site?.analyticsToken;
  if (!token) return;
  const s = document.createElement('script');
  s.defer = true;
  s.src = 'https://static.cloudflareinsights.com/beacon.min.js';
  s.setAttribute('data-cf-beacon', JSON.stringify({ token }));
  document.head.appendChild(s);
}

// ==========================================================================
// VIEW SWITCHER: PORTFOLIO <-> ATS PRINT SHEET
// ==========================================================================
function initViewSwitcher() {
  const viewToggle = document.getElementById('view-toggle');
  if (!viewToggle) return;

  const btnText = viewToggle.querySelector('.btn-text');
  const btnIcon = viewToggle.querySelector('i');

  viewToggle.addEventListener('click', () => {
    const isPrintable = document.body.classList.contains('printable-active');
    soundFX.playTick(isPrintable ? 520 : 680, 0.03, 0.03);

    if (isPrintable) {
      document.body.classList.remove('printable-active');
      document.body.classList.add('dashboard-active');

      if (btnText) btnText.textContent = 'ATS View';
      if (btnIcon) {
        btnIcon.setAttribute('data-lucide', 'file-text');
        refreshIcons();
      }
    } else {
      document.body.classList.remove('dashboard-active');
      document.body.classList.add('printable-active');

      if (btnText) btnText.textContent = 'Portfolio View';
      if (btnIcon) {
        btnIcon.setAttribute('data-lucide', 'layout-dashboard');
        refreshIcons();
      }
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  });
}

// ==========================================================================
// SKILL FILTERING: TIMELINE & PROJECT CROSS-HIGHLIGHTS
// ==========================================================================
function initSkillFilters() {
  const skillTags = document.querySelectorAll('.skill-tag');
  const resetBtn = document.getElementById('reset-skills-btn');
  const mainTimeline = document.querySelector('.timeline');
  const jobBullets = document.querySelectorAll('.job-bullets li');
  const techTags = document.querySelectorAll('.project-tech-stack .tech-tag, .career-skill-chip[data-skill-highlight]');

  let activeSkill = null;

  if (skillTags.length === 0) {
    return { applyFilter: () => {}, clearFilters: () => {} };
  }

  const clearFilters = () => {
    activeSkill = null;
    skillTags.forEach((btn) => btn.classList.remove('active'));
    if (mainTimeline) mainTimeline.classList.remove('skill-filtered');
    jobBullets.forEach((bullet) => bullet.classList.remove('matching-bullet'));
    techTags.forEach((tag) => tag.classList.remove('highlighted'));
    if (resetBtn) resetBtn.classList.add('hidden');
  };

  const applyFilter = (skillName) => {
    activeSkill = skillName;
    soundFX.playTick(640, 0.025, 0.025);

    skillTags.forEach((btn) => {
      const match = btn.getAttribute('data-skill') === skillName;
      btn.classList.toggle('active', match);
    });

    if (mainTimeline) mainTimeline.classList.add('skill-filtered');

    // Expand roles that have matching bullets if user is in skim mode
    document.querySelectorAll('.timeline-item').forEach((item) => {
      const hasMatch = Array.from(item.querySelectorAll('.job-bullets li')).some((bullet) => {
        const skillsList = (bullet.getAttribute('data-skills') || '').split(' ');
        return skillsList.includes(skillName);
      });
      if (hasMatch) item.classList.add('is-expanded');
    });

    jobBullets.forEach((bullet) => {
      const skillsAttr = bullet.getAttribute('data-skills') || '';
      const skillsList = skillsAttr.split(' ');
      const isMatch = skillsList.includes(skillName);
      bullet.classList.toggle('matching-bullet', isMatch);
    });

    techTags.forEach((tag) => {
      const skillRef = tag.getAttribute('data-skill-highlight') || '';
      const isMatch = skillRef === skillName;
      tag.classList.toggle('highlighted', isMatch);
    });

    if (resetBtn) resetBtn.classList.remove('hidden');
  };

  skillTags.forEach((tag) => {
    tag.addEventListener('click', () => {
      const skillName = tag.getAttribute('data-skill');
      if (activeSkill === skillName) {
        clearFilters();
      } else {
        applyFilter(skillName);
        document.getElementById('sec-experience')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  techTags.forEach((tag) => {
    tag.style.cursor = 'pointer';
    tag.addEventListener('click', () => {
      const skillName = tag.getAttribute('data-skill-highlight');
      if (!skillName) return;
      if (activeSkill === skillName) {
        clearFilters();
      } else {
        applyFilter(skillName);
        document.getElementById('sec-experience')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      soundFX.playTick(480, 0.025, 0.025);
      clearFilters();
    });
  }

  return { applyFilter, clearFilters };
}

function initContactButton() {
  wireMailtoLink(
    document.getElementById('contact-me-btn'),
    'Portfolio inquiry - Sriram Manikanth',
  );
  wireRawMailtoAnchor(
    document.querySelector('.profile-contact-list a[href^="mailto:"]'),
  );
}

// ==========================================================================
// CLIPBOARD EXPORTER: ATS PARSABLE PLAIN-TEXT COPY UTILITY
// ==========================================================================
function initClipboardUtility() {
  const copyBtn = document.getElementById('copy-markdown-btn');
  if (!copyBtn) return;

  const markdownResume = generateMarkdownResume();

  const btnText = copyBtn.querySelector('.btn-text');
  const btnIcon = copyBtn.querySelector('i');

  copyBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(markdownResume);
      soundFX.playSuccess();

      if (btnText) btnText.textContent = 'Copied';
      if (btnIcon) {
        btnIcon.setAttribute('data-lucide', 'check');
        refreshIcons();
      }
      copyBtn.classList.remove('btn-secondary');
      copyBtn.classList.add('btn-primary');

      setTimeout(() => {
        if (btnText) btnText.textContent = 'Copy ATS';
        if (btnIcon) {
          btnIcon.setAttribute('data-lucide', 'copy');
          refreshIcons();
        }
        copyBtn.classList.remove('btn-primary');
        copyBtn.classList.add('btn-secondary');
      }, 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  });
}

function initLogoInteraction() {
  const statusText = document.getElementById('logo-status-text');
  if (!statusText) return;

  const statuses = [
    { text: 'ai_systems', type: 'success' },
    { text: 'agent_orchestration', type: 'active' },
    { text: 'llms_and_agents', type: 'success' },
    { text: 'temporal_workflows', type: 'active' },
    { text: 'kubernetes', type: 'active' },
    { text: 'terraform', type: 'active' },
    { text: 'ai_automation', type: 'success' },
    { text: 'chatops', type: 'success' },
    { text: 'devops_sre', type: 'success' },
  ];

  let currentIndex = 0;

  const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  const runTypingCycle = async () => {
    await sleep(1000);

    while (true) {
      currentIndex = (currentIndex + 1) % statuses.length;
      const targetStatus = statuses[currentIndex];

      statusText.className = 'logo-status status-active';
      let currentText = statusText.textContent;
      while (currentText.length > 0) {
        currentText = currentText.slice(0, -1);
        statusText.textContent = currentText;
        await sleep(20);
      }

      await sleep(80);

      const targetText = targetStatus.text;
      for (let i = 0; i < targetText.length; i++) {
        statusText.textContent += targetText[i];
        await sleep(35);
      }

      statusText.className = 'logo-status';
      if (targetStatus.type === 'active') {
        statusText.classList.add('status-active');
      }

      await sleep(1000);
    }
  };

  runTypingCycle().catch((err) => {
    console.error('Logo status animation failed:', err);
  });
}
