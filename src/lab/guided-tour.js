import { refreshIcons } from '../icons.js';
import { showTourEndCta, hideTourEndCta } from '../hiring-ux.js';

const TOUR_STORAGE_KEY = 'lab-guided-tour-complete';

export function initGuidedTour(labApi) {
  const overlay = document.getElementById('lab-guided-tour');
  const stepLabel = document.getElementById('lab-tour-step-label');
  const titleEl = document.getElementById('lab-tour-title');
  const textEl = document.getElementById('lab-tour-text');
  const skipBtn = document.getElementById('lab-tour-skip');
  const nextBtn = document.getElementById('lab-tour-next');
  const segs = document.querySelectorAll('.lab-tour-seg');

  if (!overlay || !stepLabel || !titleEl || !textEl || !nextBtn) return;

  const steps = [
    {
      title: 'Unified CoreMesh Control Plane',
      text: 'Four connected systems I architected: RelayOps, Aether AI, AegisFlow, and Sentinel — zero live cloud attached, 100% interactive.',
      run: () => {
        labApi.switchTab('overview');
        hideTourEndCta();
      },
    },
    {
      title: 'RelayOps: ChatOps Self-Service',
      text: 'Trigger /ops slash commands or quick runbooks on the left; watch RBAC checks, Temporal progress, and the live audit stream on the right.',
      run: () => {
        labApi.switchTab('slackops');
        labApi.activateProductSubpane('slackops', 'try-live');
        labApi.switchSlackConsoleTab('slackops-dash');
      },
    },
    {
      title: 'Live Execution in Action',
      text: 'Running a real cluster job query across Temporal workers — notice the audit rail updating simultaneously across the suite.',
      run: () => {
        labApi.switchTab('slackops');
        labApi.activateProductSubpane('slackops', 'try-live');
        labApi.switchSlackConsoleTab('slackops-dash');
        setTimeout(() => {
          document.getElementById('slackops-running-trigger')?.click();
        }, 350);
      },
    },
    {
      title: 'Explore Aether AI, AegisFlow & Sentinel',
      text: 'Switch tabs across the top bar anytime to inspect span trace diagnostics, CAB-gated GitOps changes, or automated alert healing.',
      run: () => {
        showTourEndCta();
      },
    },
  ];

  let stepIndex = 0;

  function renderStep() {
    const step = steps[stepIndex];
    stepLabel.textContent = `Step ${stepIndex + 1} of ${steps.length}`;
    titleEl.textContent = step.title;
    textEl.textContent = step.text;
    nextBtn.textContent = stepIndex === steps.length - 1 ? 'Done' : 'Next';
    segs.forEach((seg, i) => seg.classList.toggle('is-done', i <= stepIndex));
    step.run();
    refreshIcons();
  }

  function endTour(markComplete = true) {
    overlay.classList.add('hidden');
    if (markComplete) sessionStorage.setItem(TOUR_STORAGE_KEY, '1');
  }

  skipBtn?.addEventListener('click', () => {
    hideTourEndCta();
    endTour(true);
  });

  nextBtn.addEventListener('click', () => {
    if (stepIndex >= steps.length - 1) {
      endTour(true);
      return;
    }
    stepIndex += 1;
    renderStep();
  });

  return {
    startIfNeeded() {
      if (sessionStorage.getItem(TOUR_STORAGE_KEY)) return;
      stepIndex = 0;
      overlay.classList.remove('hidden');
      renderStep();
    },
    replay() {
      sessionStorage.removeItem(TOUR_STORAGE_KEY);
      stepIndex = 0;
      overlay.classList.remove('hidden');
      renderStep();
    },
  };
}
