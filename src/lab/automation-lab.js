import { refreshIcons } from '../icons.js';
import { hydrateSkillIcons } from '../effects/brand-icons.js';
import { soundFX } from '../effects/sound.js';
import { initGuidedTour } from './guided-tour.js';
import { hideTourEndCta } from '../hiring-ux.js';
import { LAB_WORKBENCH_HTML } from './lab-workbench-html.js';

export function initAutomationLab() {
  const labContainer = document.getElementById('interactive-lab');
  const mount = document.getElementById('lab-studio-mount');
  if (!labContainer) return;

  if (mount && !mount.dataset.mounted) {
    mount.innerHTML = LAB_WORKBENCH_HTML;
    mount.dataset.mounted = 'true';
    hydrateSkillIcons();
    refreshIcons();
  }

  const fullscreenBtn = document.getElementById('lab-fullscreen-btn');
  const launchPlaygroundBtn = document.getElementById('launch-playground-btn');
  const runsCountEl = document.getElementById('lab-runs-count');
  const auditStreamEl = document.getElementById('lab-global-audit-stream');

  let guidedTourController = null;
  let totalRuns = 0;

  function appendAuditEntry(system, title, detail, kind = 'ok') {
    totalRuns += 1;
    if (runsCountEl) runsCountEl.textContent = String(totalRuns);
    if (!auditStreamEl) return;

    const entry = document.createElement('div');
    entry.className = 'lab-audit-entry';
    entry.setAttribute('data-kind', kind);
    const ts = new Date().toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    });
    entry.innerHTML = `
      <div class="lab-audit-entry-top">
        <span class="lab-audit-sys">${system}</span>
        <span class="lab-audit-time font-mono">${ts}</span>
      </div>
      <div class="lab-audit-msg">${title}</div>
      ${detail ? `<div class="lab-audit-ref font-mono">${detail}</div>` : ''}
    `;
    auditStreamEl.prepend(entry);
    while (auditStreamEl.children.length > 24) {
      auditStreamEl.lastElementChild.remove();
    }
  }

  document.getElementById('lab-audit-clear-btn')?.addEventListener('click', () => {
    if (!auditStreamEl) return;
    auditStreamEl.innerHTML = `
      <div class="lab-audit-entry">
        <div class="lab-audit-entry-top">
          <span class="lab-audit-sys">SYSTEM</span>
          <span class="lab-audit-time font-mono">now</span>
        </div>
        <div class="lab-audit-msg">Audit stream cleared. Ready for new events.</div>
      </div>
    `;
  });

  function toggleFullscreen(forceOpen) {
    const isCurrentlyFullscreen = labContainer.classList.contains('fullscreen-active');
    const shouldOpen = typeof forceOpen === 'boolean' ? forceOpen : !isCurrentlyFullscreen;

    if (!shouldOpen) {
      labContainer.classList.remove('fullscreen-active');
      document.body.classList.remove('lab-fullscreen-open');
      document.getElementById('lab-guided-tour')?.classList.add('hidden');
      document.querySelectorAll('#interactive-lab .slack-modal-overlay').forEach((m) => m.classList.add('hidden'));
      hideTourEndCta();
    } else {
      document.getElementById('sec-projects')?.classList.add('is-revealed');
      labContainer.classList.add('fullscreen-active');
      document.body.classList.add('lab-fullscreen-open');
    }
    soundFX.playTick(shouldOpen ? 680 : 520, 0.025, 0.025);
    refreshIcons();
    window.dispatchEvent(new Event('resize'));
  }

  fullscreenBtn?.addEventListener('click', () => toggleFullscreen(false));

  launchPlaygroundBtn?.addEventListener('click', () => {
    toggleFullscreen(true);
    setTimeout(() => guidedTourController?.startIfNeeded(), 350);
  });

  document.getElementById('lab-replay-tour-btn')?.addEventListener('click', () => {
    guidedTourController?.replay();
  });

  const labThemeBtn = document.getElementById('lab-theme-toggle');
  const syncLabThemeBtn = () => {
    if (!labThemeBtn) return;
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    labThemeBtn.innerHTML = isLight
      ? '<i data-lucide="moon"></i><span>Dark</span>'
      : '<i data-lucide="sun"></i><span>Light</span>';
    labThemeBtn.setAttribute('title', isLight ? 'Switch to Dark theme' : 'Switch to Light theme');
    refreshIcons();
  };
  syncLabThemeBtn();
  window.addEventListener('themechange', syncLabThemeBtn);

  labThemeBtn?.addEventListener('click', (e) => {
    if (typeof window.__toggleSiteTheme === 'function') {
      window.__toggleSiteTheme(e.currentTarget);
    } else {
      document.getElementById('theme-toggle')?.click();
    }
  });

  function openLabProduct(product) {
    if (!labContainer.classList.contains('fullscreen-active')) {
      toggleFullscreen(true);
    }
    if (product) switchTab(product);
  }

  document.querySelectorAll('[data-launch-lab-product]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openLabProduct(btn.getAttribute('data-launch-lab-product'));
    });
  });

  window.__openProductionLab = openLabProduct;

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || !labContainer.classList.contains('fullscreen-active')) return;
    const openModalEl = labContainer.querySelector('.slack-modal-overlay:not(.hidden)');
    if (openModalEl) {
      openModalEl.classList.add('hidden');
      return;
    }
    toggleFullscreen(false);
  });

  // === Navigation Engine ===
  const labNavItems = labContainer.querySelectorAll('.lab-nav-item');
  const labPanes = labContainer.querySelectorAll('.lab-pane');

  function switchTab(product) {
    labNavItems.forEach((item) => {
      const active = item.getAttribute('data-product') === product;
      item.classList.toggle('active', active);
      item.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    labPanes.forEach((pane) => {
      pane.classList.toggle('active', pane.getAttribute('id') === `pane-${product}`);
    });
    soundFX.playTick(600, 0.015, 0.015);
  }

  function activateProductSubpane(product, subpaneId) {
    const pane = document.getElementById(`pane-${product}`);
    if (!pane) return;
    pane.querySelectorAll('.product-tab-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-subtab') === subpaneId);
    });
    pane.querySelectorAll('.product-subpane').forEach((sp) => {
      sp.classList.toggle('active', sp.getAttribute('data-subpane-id') === subpaneId);
    });
  }

  function switchSlackConsoleTab(tabId) {
    const btn = document.querySelector(`#pane-slackops [data-slack-tab="${tabId}"]`);
    btn?.click();
  }

  guidedTourController = initGuidedTour({
    switchTab,
    activateProductSubpane,
    switchSlackConsoleTab,
  });

  labNavItems.forEach((item) => {
    item.addEventListener('click', () => switchTab(item.getAttribute('data-product')));
  });

  labContainer.querySelectorAll('[data-card-product]').forEach((card) => {
    card.addEventListener('click', () => {
      const targetProduct = card.getAttribute('data-card-product');
      if (targetProduct) switchTab(targetProduct);
    });
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const targetProduct = card.getAttribute('data-card-product');
        if (targetProduct) switchTab(targetProduct);
      }
    });
  });

  labContainer.querySelectorAll('.product-tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const pane = btn.closest('.lab-pane');
      const subtab = btn.getAttribute('data-subtab');
      pane.querySelectorAll('.product-tab-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      pane.querySelectorAll('.product-subpane').forEach((sp) => {
        sp.classList.toggle('active', sp.getAttribute('data-subpane-id') === subtab);
      });
    });
  });

  // === Modal Helpers ===
  function openModal(id) {
    document.getElementById(`modal-${id}`)?.classList.remove('hidden');
    refreshIcons();
  }

  function closeModal(id) {
    document.getElementById(`modal-${id}`)?.classList.add('hidden');
  }

  labContainer.querySelectorAll('.slack-modal-overlay').forEach((overlay) => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) overlay.classList.add('hidden');
    });
  });

  labContainer.querySelectorAll('[data-close-modal]').forEach((closeBtn) => {
    closeBtn.addEventListener('click', () => closeModal(closeBtn.getAttribute('data-close-modal')));
  });

  labContainer.querySelectorAll('.slack-btn-modal-cancel').forEach((cancelBtn) => {
    cancelBtn.addEventListener('click', () => {
      cancelBtn.closest('.slack-modal-overlay')?.classList.add('hidden');
    });
  });

  // ========================================================================
  // SYSTEM 01: RELAYOPS CHATOPS
  // ========================================================================
  const slackOpsFeed = document.getElementById('slackops-live-feed');
  const slackOpsHistory = document.getElementById('slackops-workflow-history-rows');

  labContainer.querySelectorAll('[data-slack-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const shell = btn.closest('.console-playground-container');
      if (!shell) return;
      const targetTab = btn.getAttribute('data-slack-tab');
      shell.querySelectorAll('[data-slack-tab]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      shell.querySelectorAll('.slack-content-pane').forEach((cp) => {
        cp.classList.toggle('active', cp.getAttribute('id') === `slack-tab-${targetTab}`);
      });
    });
  });

  labContainer.querySelectorAll('[data-action-trigger]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const action = trigger.getAttribute('data-action-trigger');
      if (action === 'feature-toggle-btn') {
        switchTab('govportal');
        const sel = document.getElementById('govportal-form-item');
        const disp = document.getElementById('govportal-form-item-display');
        if (sel && disp) {
          sel.value = 'toggle';
          disp.value = 'Feature Toggle (Add/Remove Config)';
          sel.dispatchEvent(new Event('change'));
        }
      } else {
        openModal(action);
      }
    });
  });

  document.getElementById('slackops-ops-req-btn')?.addEventListener('click', () => openModal('ops-request'));

  const nextopsDateEl = document.getElementById('nextops-demo-date');
  if (nextopsDateEl) {
    nextopsDateEl.textContent = new Date().toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  }

  function addWorkflowToHistory(type, duration) {
    const wfId = `wf-${Math.floor(1000 + Math.random() * 9000)}`;
    if (slackOpsHistory) {
      const row = document.createElement('tr');
      row.innerHTML = `
        <td class="font-mono">${wfId}</td>
        <td>${type}</td>
        <td><span class="status-pill status-completed">Complete</span></td>
        <td class="font-mono">${duration}</td>
        <td>Alex Rivera</td>
        <td>Just now</td>
      `;
      slackOpsHistory.insertBefore(row, slackOpsHistory.firstChild);
    }
    return wfId;
  }

  function simulateSlackWorkflowCard(title, fields, logSteps) {
    switchSlackConsoleTab('slackops-dash');
    const placeholder = slackOpsFeed?.querySelector('.console-feed-placeholder');
    if (placeholder) placeholder.remove();

    const wfId = `wf-${Math.floor(1000 + Math.random() * 9000)}`;
    const card = document.createElement('div');
    card.className = 'slack-card nextops-exec-card';

    const fieldsHtml = fields
      .map(
        (f) => `
          <div class="slack-card-field">
            <span class="slack-card-field-label">${f.label}</span>
            <span class="slack-card-field-val font-mono">${f.val}</span>
          </div>`,
      )
      .join('');

    const checklistItems = logSteps
      .map(
        (step, i) =>
          `<li class="nextops-step-item" data-step="${i}"><span class="nextops-step-icon"></span><span>${step.log}</span></li>`,
      )
      .join('');

    card.innerHTML = `
      <div class="slack-card-header">
        <i data-lucide="zap" style="color: var(--lab-accent);"></i>
        <span class="slack-card-title-text">${title}</span>
        <span class="font-mono" style="font-size:0.68rem;color:var(--lab-dim);">${wfId}</span>
        <span class="status-pill status-pending">Pending</span>
      </div>
      <div class="slack-card-grid">${fieldsHtml}</div>
      <ul class="nextops-step-list">${checklistItems}</ul>
      <div class="slack-progress-section">
        <span class="slack-progress-label">Progress: 0%</span>
        <div class="progress-bar-track"><div class="progress-bar-fill" style="width: 0%;"></div></div>
      </div>
      <div class="slack-card-logs font-mono">[00:00:00] Temporal worker initialized (${wfId}).</div>
      <div class="nextops-audit-note hidden">
        <i data-lucide="clipboard-check"></i>
        <span>Committed to MongoDB audit trail · operator Alex Rivera</span>
      </div>
    `;

    slackOpsFeed.prepend(card);
    slackOpsFeed.scrollTop = 0;
    refreshIcons();

    const progressLabel = card.querySelector('.slack-progress-label');
    const progressFill = card.querySelector('.progress-bar-fill');
    const logsContainer = card.querySelector('.slack-card-logs');
    const statusPill = card.querySelector('.status-pill');
    const stepItems = card.querySelectorAll('.nextops-step-item');
    const auditNote = card.querySelector('.nextops-audit-note');

    appendAuditEntry('RELAYOPS', `Started ${title}`, wfId, 'warn');

    let currentStep = 0;
    const interval = setInterval(() => {
      if (currentStep < logSteps.length) {
        statusPill.textContent = 'Running';
        statusPill.className = 'status-pill status-executing';
        const step = logSteps[currentStep];
        progressLabel.textContent = `Progress: ${step.progress}%`;
        progressFill.style.width = `${step.progress}%`;
        stepItems[currentStep]?.classList.add('done');
        logsContainer.textContent += `\n[00:00:0${currentStep + 1}] ${step.log}`;
        logsContainer.scrollTop = logsContainer.scrollHeight;
        currentStep++;
      } else {
        statusPill.textContent = 'Complete';
        statusPill.className = 'status-pill status-completed';
        progressLabel.textContent = 'Progress: 100%';
        progressFill.style.width = '100%';
        logsContainer.textContent += `\n[00:00:0${logSteps.length + 1}] ${wfId} committed successfully.`;
        auditNote?.classList.remove('hidden');
        refreshIcons();
        clearInterval(interval);
        addWorkflowToHistory(title, `${(logSteps.length * 0.9).toFixed(1)}s`);
        appendAuditEntry('RELAYOPS', `Completed ${title}`, `${wfId} · audited`, 'ok');
      }
    }, 850);
  }

  document.getElementById('submit-create-mongo-user')?.addEventListener('click', () => {
    const pod = document.getElementById('form-mongo-pod').value;
    const jira = document.getElementById('form-mongo-jira').value;
    const org = document.getElementById('form-mongo-org').value;
    const hours = document.getElementById('form-mongo-hours').value;
    const type = document.getElementById('form-mongo-type').value;
    closeModal('create-mongo-user');
    simulateSlackWorkflowCard(
      'Create Mongo User',
      [
        { label: 'Target Pod', val: pod },
        { label: 'JIRA Ticket', val: jira },
        { label: 'Org ID', val: org },
        { label: 'Lease', val: `${hours}h · ${type}` },
      ],
      [
        { progress: 25, log: 'Validating RBAC clearance & ticket binding...' },
        { progress: 60, log: 'Verifying Slack identity token against policy...' },
        { progress: 85, log: `Provisioning ${type} credentials on ${pod}...` },
        { progress: 100, log: `Credentials issued with ${hours}h TTL auto-expiry.` },
      ],
    );
  });

  document.getElementById('submit-terminate-job')?.addEventListener('click', () => {
    const pod = document.getElementById('form-term-pod').value;
    const org = document.getElementById('form-term-org').value;
    const jobid = document.getElementById('form-term-jobid').value;
    const caseRef = document.getElementById('form-term-case').value;
    closeModal('terminate-job');
    simulateSlackWorkflowCard(
      'Terminate Job',
      [
        { label: 'Target Pod', val: pod },
        { label: 'Org ID', val: org },
        { label: 'Job ID', val: jobid },
        { label: 'Case', val: caseRef },
      ],
      [
        { progress: 35, log: `Locating hung coordinator process ${jobid}...` },
        { progress: 75, log: 'Sending graceful SIGTERM & releasing locks...' },
        { progress: 100, log: 'Job terminated cleanly. Locks cleared.' },
      ],
    );
  });

  document.getElementById('submit-ops-request')?.addEventListener('click', () => {
    const link = document.getElementById('form-ops-jiralink').value;
    const sev = document.getElementById('form-ops-severity').value;
    const comp = document.getElementById('form-ops-component').value;
    closeModal('ops-request');
    simulateSlackWorkflowCard(
      'Route Ops Request',
      [
        { label: 'JIRA', val: link.substring(link.lastIndexOf('/') + 1) },
        { label: 'Severity', val: sev },
        { label: 'Component', val: comp },
      ],
      [
        { progress: 35, log: 'Collecting recent error logs & trace metadata...' },
        { progress: 70, log: 'Routing to active primary SRE (APAC-IN)...' },
        { progress: 100, log: 'Incident routed & acknowledged in #coremesh-prod-ops.' },
      ],
    );
  });

  const jobsLogs = [
    '[00:00:01] Querying Kubernetes workloads in coremesh-prod-use2...',
    '  - wf-governance-toggle-3829 (RUNNING · 45s)',
    '  - wf-sre-pod-monitor-2201   (RUNNING · 12h 4m)',
    '  - wf-rca-sentinel-engine    (ACTIVE  · 3d 8h)',
    '[00:00:02] Snapshot verified cleanly.',
  ];
  const ebfLogs = [
    '[00:00:01] Starting Emergency Bug Fix rollover: auth-service',
    '[00:00:02] Deploying green canary image v2.4-patch12...',
    '[00:00:03] Readiness probes passing (4/4 healthy).',
    '[00:00:04] Shifting 100% ingress traffic & draining old pods.',
    '[00:00:05] EBF rollout complete with zero dropped connections.',
  ];
  const dumpLogs = [
    '[00:00:01] Capturing JVM thread dump on auth-service-2b81fa...',
    '[00:00:02] 142 threads inspected (118 RUNNABLE · 10 BLOCKED).',
    '[00:00:03] Detected HikariPool wait contention (getConnection:182).',
    '[00:00:04] Artifact uploaded & linked in #coremesh-prod-ops.',
  ];
  const lockLogs = [
    '[00:00:01] Scanning coremesh-prod-mongo-use2 lock table...',
    '[00:00:02] Blocking PID 14820 holding 3 waiting sessions.',
    '[00:00:03] Executing governed pg_terminate_backend(14820)...',
    '[00:00:04] Transaction lock cleared cleanly.',
  ];

  function simulateSlackCatalogTask(name, logLines) {
    switchSlackConsoleTab('slackops-dash');
    const placeholder = slackOpsFeed?.querySelector('.console-feed-placeholder');
    if (placeholder) placeholder.remove();

    const card = document.createElement('div');
    card.className = 'slack-card';
    card.innerHTML = `
      <div class="slack-card-header">
        <i data-lucide="terminal" style="color: var(--lab-accent);"></i>
        <span class="slack-card-title-text">${name}</span>
        <span class="status-pill status-executing">RUNNING</span>
      </div>
      <div class="slack-card-logs font-mono"></div>
    `;
    slackOpsFeed.prepend(card);
    slackOpsFeed.scrollTop = 0;
    refreshIcons();

    const logConsole = card.querySelector('.slack-card-logs');
    const statusPill = card.querySelector('.status-pill');
    appendAuditEntry('RELAYOPS', `Executed ${name}`, 'Instant runbook stream', 'ok');

    let idx = 0;
    function nextLine() {
      if (idx < logLines.length) {
        logConsole.textContent += (idx ? '\n' : '') + logLines[idx];
        idx++;
        setTimeout(nextLine, 260);
      } else {
        statusPill.textContent = 'COMPLETE';
        statusPill.className = 'status-pill status-completed';
        addWorkflowToHistory(name, `${(logLines.length * 0.26).toFixed(1)}s`);
      }
    }
    setTimeout(nextLine, 120);
  }

  document.getElementById('slackops-running-trigger')?.addEventListener('click', () =>
    simulateSlackCatalogTask('Get Running Jobs', jobsLogs),
  );
  document.getElementById('slackops-ebf-trigger')?.addEventListener('click', () =>
    simulateSlackCatalogTask('Auto EBF Deploy', ebfLogs),
  );
  document.getElementById('slackops-threaddump-trigger')?.addEventListener('click', () =>
    simulateSlackCatalogTask('Take Thread Dump', dumpLogs),
  );
  document.getElementById('slackops-dblock-trigger')?.addEventListener('click', () =>
    simulateSlackCatalogTask('Release DB Lock', lockLogs),
  );
  document.getElementById('slackops-rca-trigger')?.addEventListener('click', () => {
    switchTab('rcagen');
    const heapBtn = document.querySelector('.opssage-process-btn[data-opssage-id="heap"]');
    if (heapBtn && !heapBtn.disabled) heapBtn.click();
  });
  document.getElementById('slackops-infra-trigger')?.addEventListener('click', () => {
    switchTab('sreagent');
    triggerSREAgentChip('a');
  });

  // Working /ops slash-command runner
  const slashInput = document.getElementById('relay-slash-input');
  function runSlashCommand() {
    const raw = (slashInput?.value || '').trim().toLowerCase();
    if (!raw) return;
    if (raw.includes('mongo') || raw.includes('user')) return openModal('create-mongo-user');
    if (raw.includes('kill') || raw.includes('term')) return openModal('terminate-job');
    if (raw.includes('toggle')) return document.querySelector('[data-action-trigger="feature-toggle-btn"]')?.click();
    if (raw.includes('oncall') || raw.includes('route')) return openModal('ops-request');
    if (raw.includes('ebf') || raw.includes('deploy')) return simulateSlackCatalogTask('Auto EBF Deploy', ebfLogs);
    if (raw.includes('dump') || raw.includes('thread')) return simulateSlackCatalogTask('Take Thread Dump', dumpLogs);
    if (raw.includes('lock')) return simulateSlackCatalogTask('Release DB Lock', lockLogs);
    if (raw.includes('sentinel') || raw.includes('alert')) {
      switchTab('rcagen');
      return;
    }
    if (raw.includes('slow') || raw.includes('ssl') || raw.includes('ai')) {
      switchTab('sreagent');
      triggerSREAgentChip('a');
      return;
    }
    simulateSlackCatalogTask(`Slash: ${raw}`, jobsLogs);
  }
  document.getElementById('relay-slash-run')?.addEventListener('click', runSlashCommand);
  slashInput?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') runSlashCommand();
  });

  // ========================================================================
  // SYSTEM 02: AETHER AI COPILOT & SPAN INSPECTOR
  // ========================================================================
  const sreagentChatFeed = document.getElementById('sreagent-chat-feed');
  const sreagentChatInput = document.getElementById('sreagent-chat-input');
  const sreagentChatSend = document.getElementById('sreagent-chat-send');
  const sreStatusLabel = document.getElementById('sreagent-agent-status');
  const sreNodeNameEl = document.getElementById('sre-log-node-name');
  const sreLogContentEl = document.getElementById('sre-log-content');

  const sreNodeLogs = {
    pod2: `[pod2-status] Environment: coremesh-prod-use2 (42d uptime)
[pod2-status] CPU: 42% · JVM Heap RSS: 96.6% (G1 GC thrashing)
[pod2-status] Error Rate: 4.8% (SLA: <0.1%)
[pod2-status] Connection Pool: STARVING (49/50 active · 12 waiting)`,
    'cpu-mem': `[check_cpu_memory] Host RAM: 14.8GB / 16.0GB
[check_cpu_memory] JVM Max Heap: 2048MB · RSS: 1980MB (96.6%)
[check_cpu_memory] WARNING: Heap approaching ceiling`,
    'jvm-gc': `[check_jvm_gc] Collector: G1GC
[check_jvm_gc] Major GC sweeps (1h): 28 · Pause time: 12s/min
[check_jvm_gc] CRITICAL: Heap allocation exhaustion causing stalls`,
    'db-pool': `[check_db_pool] Target: coremesh-prod-mongo-use2
[check_db_pool] Max connections: 50 · Active: 49 · Avg wait: 1480ms
[check_db_pool] WARNING: Pool starvation impacting profiling endpoints`,
    'pool-starvation': `[db_pool_starvation] Grouped active sockets:
  - 10.240.4.12: 18 active
  - 10.240.4.13: 20 active
  - 10.240.4.14: 11 active
[db_pool_starvation] CRITICAL: 12 blocked threads awaiting connection`,
    'query-latency': `[slow_query_index_scan] Scanning coremesh-prod-mongo-use2
[slow_query_index_scan] orgId IXSCAN: 14ms (OK)
[slow_query_index_scan] status index valid · No missing indexes`,
  };

  function selectInspectorSpan(nodeId) {
    const nodes = document.querySelectorAll('#lab-sre-span-list .tree-node');
    nodes.forEach((n) => n.classList.toggle('active', n.getAttribute('data-node') === nodeId));
    const log = sreNodeLogs[nodeId];
    if (sreNodeNameEl) sreNodeNameEl.textContent = nodeId;
    if (sreLogContentEl && log) sreLogContentEl.textContent = log;
  }

  document.querySelectorAll('#lab-sre-span-list .tree-node').forEach((node) => {
    node.addEventListener('click', () => {
      const id = node.getAttribute('data-node');
      if (id) {
        soundFX.playTick(620, 0.015, 0.015);
        selectInspectorSpan(id);
      }
    });
  });

  function appendChatBubble(sender, text, isUser = false, customHtml = '') {
    const row = document.createElement('div');
    row.className = `slack-msg-row ${isUser ? 'user' : 'system'}`;
    const avatarIcon = isUser ? 'user' : 'sparkles';
    row.innerHTML = `
      <div class="slack-msg-avatar"><i data-lucide="${avatarIcon}"></i></div>
      <div class="slack-msg-body">
        <span class="slack-msg-sender">${sender}</span>
        <span class="slack-msg-time">Just now</span>
        <p class="chat-p-text">${text}</p>
        ${customHtml}
      </div>
    `;
    sreagentChatFeed.appendChild(row);
    sreagentChatFeed.scrollTop = sreagentChatFeed.scrollHeight;
    refreshIcons();
    return row;
  }

  const sreagentPrompts = {
    a: {
      text: 'pod2 is slow',
      response: 'Ran 5 parallel diagnostic probes on coremesh-prod-use2 / pod2. Span trace loaded in the Inspector on the right.',
      followup:
        'Root Cause:\nGC thrashing (28 major sweeps/hr) compounded by Mongo connection pool starvation (49/50 active).\n\nAction:\nClick any span on the right to inspect logs, or scale JVM Heap + Pool via AegisFlow.',
      run: () => selectInspectorSpan('jvm-gc'),
    },
    b: {
      text: 'delete mongo user testuser on pod2',
      response: 'Destructive write detected (`delete_mongo_user`). Enforcing mandatory CAB approval gate before mutation.',
      followup: 'Execution paused cleanly pending operator decision below.',
      html: `
        <div class="slack-card" style="margin-top: 8px;" id="sreagent-cab-gate-card">
          <div class="slack-card-header">
            <i data-lucide="shield-check" style="color: var(--lab-emerald);"></i>
            <span class="slack-card-title-text">CAB Approval Gate Required</span>
            <span class="status-pill status-pending" id="sreagent-cab-card-status">PENDING</span>
          </div>
          <div class="slack-card-grid">
            <div class="slack-card-field"><span class="slack-card-field-label">Operation</span><span class="slack-card-field-val">Delete Mongo User</span></div>
            <div class="slack-card-field"><span class="slack-card-field-label">Resource</span><span class="slack-card-field-val font-mono">testuser</span></div>
          </div>
          <div class="slack-card-actions" id="sreagent-cab-actions">
            <button type="button" class="slack-card-btn success-btn" id="sreagent-cab-approve-btn"><i data-lucide="check"></i> Approve</button>
            <button type="button" class="slack-card-btn danger-btn" id="sreagent-cab-reject-btn"><i data-lucide="x"></i> Reject</button>
          </div>
        </div>`,
    },
    c: {
      text: 'what did we discuss about pod2?',
      response: 'Recalled historical context from vector incident store for coremesh-prod-use2:',
      followup:
        'Memory Matches:\n- Previous JVM heap spike remediated via 1.5x heap scale (CHG-372104).\n- Recommended permanent tuning: expand Hikari/Mongo maxPoolSize and rotate slow profiling endpoints.',
      run: () => selectInspectorSpan('pool-starvation'),
    },
    d: {
      text: 'check SSL for acme.com and search JIRA',
      response: 'Completed parallel TLS handshake inspection and JIRA Advisory lookup:',
      followup:
        'TLS: acme.com cert VALID (TLS 1.3 · expires in 45 days).\nJIRA: Found CHG-372104 (Cloud Profiling timeouts · Resolved).',
      run: () => selectInspectorSpan('query-latency'),
    },
  };

  function triggerSREAgentChip(promptId) {
    const data = sreagentPrompts[promptId];
    if (!data) return;

    appendChatBubble('Alex Rivera', data.text, true);
    if (sreStatusLabel) sreStatusLabel.textContent = 'Running Parallel Probes...';
    appendAuditEntry('AETHER AI', `Query: ${data.text}`, 'Temporal diagnostic graph', 'ai');

    setTimeout(() => {
      if (data.run) data.run();
      const row = appendChatBubble('Aether AI', data.response, false, data.html || '');
      if (data.followup) {
        setTimeout(() => {
          appendChatBubble('Aether AI', data.followup);
          if (sreStatusLabel) sreStatusLabel.textContent = 'Idle · Ready';
        }, 550);
      } else if (sreStatusLabel) {
        sreStatusLabel.textContent = 'Idle · Ready';
      }

      if (promptId === 'b') {
        const approveBtn = row.querySelector('#sreagent-cab-approve-btn');
        const rejectBtn = row.querySelector('#sreagent-cab-reject-btn');
        const statusPill = row.querySelector('#sreagent-cab-card-status');
        const actions = row.querySelector('#sreagent-cab-actions');
        approveBtn?.addEventListener('click', () => {
          statusPill.textContent = 'APPROVED';
          statusPill.className = 'status-pill status-completed';
          actions?.remove();
          appendChatBubble('Aether AI', 'CAB approval recorded. Safely removed testuser from coremesh-prod-use2.');
          appendAuditEntry('AETHER AI', 'CAB Approved: delete testuser', 'coremesh-prod-use2', 'ok');
        });
        rejectBtn?.addEventListener('click', () => {
          statusPill.textContent = 'DENIED';
          statusPill.className = 'status-pill status-denied';
          actions?.remove();
          appendChatBubble('Aether AI', 'Operation denied cleanly. Zero cluster mutations executed.');
          appendAuditEntry('AETHER AI', 'CAB Denied: delete testuser', 'Aborted safely', 'danger');
        });
      }
    }, 380);
  }

  document.querySelectorAll('.slack-chip').forEach((chip) => {
    chip.addEventListener('click', () => triggerSREAgentChip(chip.getAttribute('data-prompt-id')));
  });

  document.getElementById('lab-sre-quick-probe')?.addEventListener('click', () => triggerSREAgentChip('a'));

  function sendCustomSREAgentText() {
    const text = sreagentChatInput?.value.trim();
    if (!text) return;
    sreagentChatInput.value = '';
    appendChatBubble('Alex Rivera', text, true);
    if (sreStatusLabel) sreStatusLabel.textContent = 'Analyzing...';
    appendAuditEntry('AETHER AI', `Custom prompt`, text.slice(0, 42), 'ai');
    setTimeout(() => {
      if (text.toLowerCase().includes('pod') || text.toLowerCase().includes('slow')) {
        selectInspectorSpan('jvm-gc');
        appendChatBubble('Aether AI', 'Probed coremesh-prod-use2: JVM GC thrashing and pool contention surfaced in Span Inspector.');
      } else {
        appendChatBubble('Aether AI', `Parsed "${text}". Try the quick probes above or click any trace span on the right to inspect live node diagnostics.`);
      }
      if (sreStatusLabel) sreStatusLabel.textContent = 'Idle · Ready';
    }, 450);
  }

  sreagentChatSend?.addEventListener('click', sendCustomSREAgentText);
  sreagentChatInput?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') sendCustomSREAgentText();
  });

  // ========================================================================
  // SYSTEM 03: AEGISFLOW GOVERNANCE ENGINE (COMPLETELY REDESIGNED)
  // ========================================================================
  const govportalFormSubmit = document.getElementById('govportal-form-submit');
  const govportalFormItem = document.getElementById('govportal-form-item');
  const govportalFormItemDisplay = document.getElementById('govportal-form-item-display');
  const govportalToggleFields = document.getElementById('govportal-toggle-fields');
  const govportalPmStandalone = document.getElementById('govportal-pm-standalone');
  const preflightPreviewEl = document.getElementById('govportal-preflight-preview');

  const govportalViewForm = document.getElementById('govportal-view-form');
  const govportalViewJira = document.getElementById('govportal-view-jira');
  const govportalViewSlack = document.getElementById('govportal-view-slack');
  const govportalViewEmail = document.getElementById('govportal-view-email');

  function getActivePmTicket() {
    if (govportalFormItem?.value === 'toggle') {
      return document.getElementById('govportal-form-pmticket')?.value || 'CHG-50122';
    }
    return document.getElementById('govportal-form-pmticket-alt')?.value || 'CHG-50122';
  }

  function updatePreflightPreview() {
    if (!preflightPreviewEl) return;
    const item = govportalFormItem?.value || 'toggle';
    const label = govportalFormItemDisplay?.value || 'Feature Toggle';
    const pod = document.getElementById('govportal-form-pod')?.value || 'coremesh-prod-use2';
    const org = document.getElementById('govportal-form-org')?.value || 'org-acme-8842';
    const payload = {
      workflow: item,
      displayName: label,
      targetPod: pod,
      organizationId: org,
      pmApprovalTicket: getActivePmTicket(),
      governanceGate: 'JIRA + CAB_REQUIRED',
      gitopsTarget: `clusters/${pod}/tenants/${org}.yaml`,
    };
    if (item === 'toggle') {
      payload.toggleConfig = {
        id: document.getElementById('govportal-form-toggleid')?.value || 'CLDN-4821',
        action: document.getElementById('govportal-form-action')?.value || 'Add',
        value: document.getElementById('govportal-form-value')?.value || 'True',
      };
    }
    preflightPreviewEl.textContent = JSON.stringify(payload, null, 2);
  }

  ['govportal-form-pod', 'govportal-form-org', 'govportal-form-toggleid', 'govportal-form-action', 'govportal-form-value', 'govportal-form-pmticket', 'govportal-form-pmticket-alt']
    .forEach((id) => {
      document.getElementById(id)?.addEventListener('input', updatePreflightPreview);
      document.getElementById(id)?.addEventListener('change', updatePreflightPreview);
    });

  function applyWorkflowSelection(val, name) {
    if (govportalFormItem) govportalFormItem.value = val;
    if (govportalFormItemDisplay) govportalFormItemDisplay.value = name;
    const isToggle = val === 'toggle';
    if (govportalToggleFields) govportalToggleFields.style.display = isToggle ? 'block' : 'none';
    if (govportalPmStandalone) govportalPmStandalone.classList.toggle('hidden', isToggle);
    document.querySelectorAll('.lab-gov-preset-btn').forEach((b) => {
      b.classList.toggle('is-active', b.getAttribute('data-gov-preset') === val);
    });
    updatePreflightPreview();
  }

  document.querySelectorAll('.lab-gov-preset-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      applyWorkflowSelection(btn.getAttribute('data-gov-preset'), btn.getAttribute('data-gov-label'));
      resetSSPStepper();
    });
  });

  document.getElementById('govportal-open-catalog-btn')?.addEventListener('click', () => openModal('govportal-catalog'));

  const catalogSearchInput = document.getElementById('catalog-search-input');
  const catalogCatBtns = document.querySelectorAll('.catalog-cat-btn');
  const catalogCards = document.querySelectorAll('.catalog-item-card');

  function filterCatalog() {
    const query = (catalogSearchInput?.value || '').toLowerCase();
    const cat = document.querySelector('.catalog-cat-btn.active')?.getAttribute('data-catalog-cat') || 'all';
    catalogCards.forEach((card) => {
      const text = `${card.querySelector('.catalog-item-name')?.textContent || ''} ${card.querySelector('.catalog-item-desc')?.textContent || ''}`.toLowerCase();
      const itemCat = card.getAttribute('data-cat');
      card.classList.toggle('hidden', !((cat === 'all' || itemCat === cat) && text.includes(query)));
    });
  }

  catalogSearchInput?.addEventListener('input', filterCatalog);
  catalogCatBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      catalogCatBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      filterCatalog();
    });
  });

  catalogCards.forEach((card) => {
    card.addEventListener('click', () => {
      catalogCards.forEach((c) => c.classList.remove('active'));
      card.classList.add('active');
    });
    card.addEventListener('dblclick', () => {
      document.getElementById('govportal-select-catalog-btn')?.click();
    });
  });

  document.getElementById('govportal-select-catalog-btn')?.addEventListener('click', () => {
    const active = document.querySelector('.catalog-item-card.active');
    if (!active) return;
    applyWorkflowSelection(
      active.getAttribute('data-workflow-value'),
      active.querySelector('.catalog-item-name')?.textContent || '',
    );
    closeModal('govportal-catalog');
    resetSSPStepper();
  });

  const govportalSteps = {
    1: document.getElementById('govportal-step-1'),
    2: document.getElementById('govportal-step-2'),
    3: document.getElementById('govportal-step-3'),
    4: document.getElementById('govportal-step-4'),
    5: document.getElementById('govportal-step-5'),
  };

  function setSSPStepState(stepNum, state, message = '') {
    const stepEl = govportalSteps[stepNum];
    if (!stepEl) return;
    stepEl.className = `govportal-step ${state}`;
    const statusText = stepEl.querySelector('.govportal-step-status');
    if (statusText && message) statusText.textContent = message;
    const iconEl = stepEl.querySelector('.govportal-step-icon');
    if (!iconEl) return;
    if (state === 'completed') {
      iconEl.innerHTML = '<i data-lucide="check"></i>';
    } else if (state === 'failed') {
      iconEl.innerHTML = '<i data-lucide="x"></i>';
    } else {
      iconEl.textContent = String(stepNum);
    }
    refreshIcons();
  }

  let govStageTimer = null;
  let govApproveTimer = null;

  function showGovStageView(activeView) {
    [govportalViewForm, govportalViewJira, govportalViewSlack, govportalViewEmail].forEach((v) => {
      v?.classList.toggle('active', v === activeView);
    });
  }

  function resetSSPStepper() {
    if (govStageTimer) {
      clearTimeout(govStageTimer);
      govStageTimer = null;
    }
    if (govApproveTimer) {
      clearTimeout(govApproveTimer);
      govApproveTimer = null;
    }
    setSSPStepState(1, 'current', 'Ready for parameters');
    setSSPStepState(2, '', 'Awaiting submit');
    setSSPStepState(3, '', 'Pending review');
    setSSPStepState(4, '', 'Queued');
    setSSPStepState(5, '', 'Pending completion');
    showGovStageView(govportalViewForm);
    const actionsRow = document.getElementById('govportal-slack-actions-row');
    if (actionsRow) actionsRow.style.display = 'flex';
    govportalViewSlack?.querySelectorAll('.govportal-rollback-log, .govportal-restart-wrap').forEach((n) => n.remove());
    updatePreflightPreview();
  }

  document.getElementById('govportal-reset-stage-btn')?.addEventListener('click', resetSSPStepper);

  govportalFormSubmit?.addEventListener('click', () => {
    const selectedItem = govportalFormItem?.value || 'toggle';
    const displayValue = govportalFormItemDisplay?.value || 'Feature Toggle';
    const pod = document.getElementById('govportal-form-pod').value;
    const org = document.getElementById('govportal-form-org').value;
    const pmTicket = getActivePmTicket();

    setSSPStepState(1, 'completed', 'Schema & RBAC validated');
    setSSPStepState(2, 'current', 'Minting JIRA ticket...');
    showGovStageView(govportalViewJira);

    const jiraKeyEl = document.getElementById('govportal-jira-key');
    const jiraSumEl = document.getElementById('govportal-jira-summary');
    const jiraDescEl = document.getElementById('govportal-jira-desc');
    const jiraStatEl = document.getElementById('govportal-jira-status');

    const chgId = selectedItem === 'toggle' ? 'CHG-50284' : selectedItem === 'executor' ? 'CHG-50285' : `CHG-${Math.floor(50300 + Math.random() * 600)}`;
    if (jiraKeyEl) jiraKeyEl.textContent = chgId;
    if (jiraSumEl) jiraSumEl.textContent = `[AegisFlow] ${displayValue} | ${pod} | ${org}`;
    if (jiraDescEl) jiraDescEl.textContent = `Governed change request "${displayValue}" targeting ${pod} (${org}). Linked PM authorization: ${pmTicket}.`;
    if (jiraStatEl) {
      jiraStatEl.textContent = 'READY FOR CAB APPROVAL';
      jiraStatEl.className = 'jira-status-badge';
    }

    if (govStageTimer) clearTimeout(govStageTimer);
    if (govApproveTimer) clearTimeout(govApproveTimer);
    govportalViewSlack?.querySelectorAll('.govportal-rollback-log, .govportal-restart-wrap').forEach((n) => n.remove());

    appendAuditEntry('AEGISFLOW', `Created ${chgId}`, `${displayValue} · ${pod}`, 'warn');

    govStageTimer = setTimeout(() => {
      govStageTimer = null;
      setSSPStepState(2, 'completed', `${chgId} created`);
      setSSPStepState(3, 'current', 'Awaiting CAB decision');
      showGovStageView(govportalViewSlack);

      const titleEl = document.getElementById('govportal-slack-card-title');
      const gridEl = document.getElementById('govportal-slack-card-grid');
      const actionsRow = document.getElementById('govportal-slack-actions-row');
      const statusEl = document.getElementById('govportal-slack-card-status');

      if (titleEl) titleEl.textContent = displayValue;
      if (statusEl) {
        statusEl.textContent = 'AWAITING CAB';
        statusEl.className = 'status-pill status-pending';
      }
      if (actionsRow) actionsRow.style.display = 'flex';
      if (gridEl) {
        gridEl.innerHTML = `
          <div class="slack-card-field"><span class="slack-card-field-label">Workflow</span><span class="slack-card-field-val">${displayValue}</span></div>
          <div class="slack-card-field"><span class="slack-card-field-label">JIRA Advisory</span><span class="slack-card-field-val font-mono">${chgId}</span></div>
          <div class="slack-card-field"><span class="slack-card-field-label">Target Pod</span><span class="slack-card-field-val font-mono">${pod}</span></div>
          <div class="slack-card-field"><span class="slack-card-field-label">Tenant / PM Ref</span><span class="slack-card-field-val font-mono">${org} · ${pmTicket}</span></div>
        `;
      }
    }, 950);
  });

  document.getElementById('govportal-slack-open-jira')?.addEventListener('click', () => {
    showGovStageView(govportalViewJira);
  });

  document.getElementById('govportal-slack-approve-btn')?.addEventListener('click', () => {
    const statusEl = document.getElementById('govportal-slack-card-status');
    const actionsRow = document.getElementById('govportal-slack-actions-row');
    const displayValue = govportalFormItemDisplay?.value || 'Workflow';
    const pod = document.getElementById('govportal-form-pod').value;

    if (statusEl) {
      statusEl.textContent = 'APPROVED';
      statusEl.className = 'status-pill status-completed';
    }
    if (actionsRow) actionsRow.style.display = 'none';

    setSSPStepState(3, 'completed', 'CAB authorized change');
    setSSPStepState(4, 'current', 'Applying via GitOps...');
    appendAuditEntry('AEGISFLOW', `CAB Approved: ${displayValue}`, `Syncing ${pod}`, 'ok');

    if (govApproveTimer) clearTimeout(govApproveTimer);
    govApproveTimer = setTimeout(() => {
      govApproveTimer = null;
      setSSPStepState(4, 'completed', 'GitOps cluster sync complete');
      setSSPStepState(5, 'completed', 'Audit receipt dispatched');
      showGovStageView(govportalViewEmail);

      const emailSub = document.getElementById('govportal-email-subject');
      const emailBody = govportalViewEmail?.querySelector('.email-body');
      const wfRef = `wf-${Math.floor(1000 + Math.random() * 9000)}`;
      if (emailSub) emailSub.textContent = `Completed: ${displayValue} (${wfRef})`;

      if (emailBody) {
        const isExecutor = govportalFormItem?.value === 'executor';
        emailBody.innerHTML = isExecutor
          ? `
            <p>Encrypted MongoDB logs are compiled using Fernet symmetric encryption (lease TTL: 6 hours).</p>
            <div class="email-metrics-box">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
                <span class="email-metric-label">FERNET KEY:</span>
                <code class="email-key-box font-mono" id="govportal-fernet-key-display">gAAAAABmX_k9R...</code>
                <button type="button" class="email-copy-btn" id="govportal-key-reveal-btn">Reveal Key</button>
              </div>
              <div style="display:flex;justify-content:space-between;font-size:0.75rem;">
                <span class="email-metric-label">ARCHIVE SIZE:</span>
                <span class="font-mono">14.2 MB</span>
              </div>
            </div>
            <button type="button" class="lab-gov-submit-btn" id="govportal-btn-restart-demo" style="margin-top:12px;">Start New Change Request</button>`
          : `
            <p>Governed change <strong>${displayValue}</strong> verified, merged via GitOps, and reconciled across target pods.</p>
            <div class="email-metrics-box">
              <div style="display:flex;justify-content:space-between;font-size:0.75rem;margin-bottom:6px;"><span class="email-metric-label">TARGET POD</span><span class="font-mono">${pod}</span></div>
              <div style="display:flex;justify-content:space-between;font-size:0.75rem;"><span class="email-metric-label">AUDIT RECEIPT</span><span class="font-mono" style="color:var(--lab-emerald);">${wfRef}</span></div>
            </div>
            <button type="button" class="lab-gov-submit-btn" id="govportal-btn-restart-demo" style="margin-top:12px;">Start New Change Request</button>`;

        document.getElementById('govportal-key-reveal-btn')?.addEventListener('click', (e) => {
          const disp = document.getElementById('govportal-fernet-key-display');
          if (disp) disp.textContent = 'gAAAAABmX_k9RzH3p7F4L2K9w5E1N3R9f8g0h2j4k6==';
          e.currentTarget.textContent = 'Copied';
          e.currentTarget.disabled = true;
        });

        document.getElementById('govportal-btn-restart-demo')?.addEventListener('click', resetSSPStepper);
      }

      appendAuditEntry('AEGISFLOW', `Synced & Audited ${displayValue}`, wfRef, 'ok');
    }, 950);
  });

  document.getElementById('govportal-slack-reject-btn')?.addEventListener('click', () => {
    const statusEl = document.getElementById('govportal-slack-card-status');
    const actionsRow = document.getElementById('govportal-slack-actions-row');
    const jiraStatEl = document.getElementById('govportal-jira-status');

    if (statusEl) {
      statusEl.textContent = 'REJECTED';
      statusEl.className = 'status-pill status-denied';
    }
    if (actionsRow) actionsRow.style.display = 'none';
    if (jiraStatEl) {
      jiraStatEl.textContent = 'CANCELLED / REJECTED';
      jiraStatEl.className = 'jira-status-badge red';
    }
    setSSPStepState(3, 'failed', 'CAB Denied · Rolling back');
    appendAuditEntry('AEGISFLOW', 'CAB Denied Change Request', 'Automated GitOps rollback triggered', 'danger');

    const rollbackBox = document.createElement('div');
    rollbackBox.className = 'slack-card-logs govportal-rollback-log font-mono';
    rollbackBox.style.marginTop = '12px';
    rollbackBox.textContent = '[cab] Change denied -> aborting pipeline...\n[gitops] Restoring previous SHA commit...\n[k8s] Cluster verified clean. Zero configs altered.';
    govportalViewSlack?.appendChild(rollbackBox);

    const restartWrap = document.createElement('div');
    restartWrap.className = 'govportal-restart-wrap';
    restartWrap.innerHTML = `<button type="button" class="slack-btn-modal-cancel" style="margin-top:10px;" id="govportal-btn-restart-demo">Reset Change Request</button>`;
    govportalViewSlack?.appendChild(restartWrap);
    restartWrap.querySelector('#govportal-btn-restart-demo')?.addEventListener('click', resetSSPStepper);
  });

  updatePreflightPreview();

  // ========================================================================
  // SYSTEM 04: SENTINEL AUTO-REMEDIATION
  // ========================================================================
  const opssageTabBtns = labContainer.querySelectorAll('[data-rcagen-tab]');
  const opssagePanes = labContainer.querySelectorAll('.rcagen-content-pane');

  opssageTabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetTab = btn.getAttribute('data-rcagen-tab');
      opssageTabBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      opssagePanes.forEach((pane) => {
        pane.classList.toggle('active', pane.getAttribute('id') === `rcagen-tab-${targetTab}`);
      });
    });
  });

  const opssageScenarios = {
    heap: {
      title: 'heap-scale-v2 · JVM heap > 90%',
      steps: [
        'Matched alert -> runbook heap-scale-v2',
        'Validated single-pod spike on coremesh-prod-use2',
        'Verified no conflicting deploy in progress',
        'Executed AegisFlow wf-heap-scale (1.5x multiplier)',
        'Heap normalized to 45% · 0 humans paged',
      ],
      result: 'Complete: heap stabilized at 45%. On-call undisturbed.',
      actionLog: { alert: 'JVM heap > 90%', action: 'heap-scale-v2', pod: 'coremesh-prod-use2' },
    },
    latency: {
      title: 'conn-pool-scale · API latency p99 high',
      steps: [
        'Matched alert -> runbook conn-pool-scale',
        'Confirmed DB pool saturated (100/100)',
        'Verified zero open Sev-1 freezes',
        'Scaled ConfigMap pool 100 -> 200 & rolled pods',
        'p99 latency dropped under 120ms · 0 humans paged',
      ],
      result: 'Complete: pool expanded. On-call undisturbed.',
      actionLog: { alert: 'API latency p99 > 2500ms', action: 'conn-pool-scale', pod: 'coremesh-prod-use2' },
    },
    disk: {
      title: 'log-rotate-sweep · disk usage > 85%',
      steps: [
        'Matched alert -> runbook log-rotate-sweep',
        'Confirmed ephemeral log partition growth only',
        'Triggered compressed log sweep on apse1 nodes',
        'Worker pool disk reclaimed to 62% · 0 humans paged',
      ],
      result: 'Complete: disk usage reduced to 62%. On-call undisturbed.',
      actionLog: { alert: 'Disk > 85% worker pool', action: 'log-rotate-sweep', pod: 'coremesh-prod-apse1' },
    },
  };

  let queuedCount = 3;
  let healedCount = 2;
  const kpiQueued = document.getElementById('sentinel-kpi-queued');
  const kpiHealed = document.getElementById('sentinel-kpi-healed');
  const progressTitle = document.getElementById('opssage-progress-title');
  const progressStatus = document.getElementById('opssage-progress-status');
  const checklistEl = document.getElementById('opssage-checklist');
  const progressBarEl = document.getElementById('opssage-progress-bar');
  const progressLogEl = document.getElementById('opssage-progress-log');
  const actionLogBody = document.getElementById('opssage-action-log-body');

  document.querySelectorAll('.opssage-process-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-opssage-id');
      const scenario = opssageScenarios[id];
      if (!scenario || btn.disabled) return;

      btn.disabled = true;
      btn.textContent = 'Running...';
      const statusEl = document.getElementById(`opssage-status-${id}`);
      if (statusEl) {
        statusEl.textContent = 'Validating';
        statusEl.className = 'status-pill status-executing';
      }

      if (progressTitle) progressTitle.textContent = scenario.title;
      if (progressStatus) {
        progressStatus.textContent = 'VALIDATING';
        progressStatus.className = 'status-pill status-pending';
      }
      if (checklistEl) checklistEl.innerHTML = '';
      if (progressBarEl) progressBarEl.style.width = '10%';
      if (progressLogEl) progressLogEl.textContent = 'Evaluating pre-remediation guardrails...';

      appendAuditEntry('SENTINEL', `Validating ${scenario.actionLog.action}`, scenario.actionLog.pod, 'warn');

      let step = 0;
      const total = scenario.steps.length;

      const tick = () => {
        if (step >= total) {
          queuedCount = Math.max(0, queuedCount - 1);
          healedCount += 1;
          if (kpiQueued) kpiQueued.textContent = `${queuedCount} Waiting`;
          if (kpiHealed) kpiHealed.textContent = `${healedCount} Auto-Healed`;
          if (progressStatus) {
            progressStatus.textContent = 'RESOLVED';
            progressStatus.className = 'status-pill status-completed';
          }
          if (progressBarEl) progressBarEl.style.width = '100%';
          if (progressLogEl) progressLogEl.textContent = scenario.result;
          if (statusEl) {
            statusEl.textContent = 'Resolved';
            statusEl.className = 'status-pill status-completed';
          }
          btn.textContent = 'Resolved';
          if (actionLogBody && scenario.actionLog) {
            const row = document.createElement('tr');
            row.innerHTML = `
              <td class="font-mono">${new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', timeZone: 'UTC', hour12: false })} UTC</td>
              <td>${scenario.actionLog.alert}</td>
              <td class="font-mono">${scenario.actionLog.action}</td>
              <td class="font-mono">${scenario.actionLog.pod}</td>
              <td><span class="status-pill status-completed">Complete</span></td>
              <td>No</td>
            `;
            actionLogBody.prepend(row);
          }
          appendAuditEntry('SENTINEL', `Auto-Healed ${scenario.actionLog.action}`, '0 humans paged', 'ok');
          return;
        }

        const item = document.createElement('div');
        item.className = 'opssage-check-item';
        item.innerHTML = `<span class="opssage-check-icon"></span><span>${scenario.steps[step]}</span>`;
        checklistEl?.appendChild(item);
        setTimeout(() => item.querySelector('.opssage-check-icon')?.classList.add('done'), 220);

        const pct = Math.round(((step + 1) / total) * 100);
        if (progressBarEl) progressBarEl.style.width = `${pct}%`;
        if (progressLogEl) progressLogEl.textContent = scenario.steps[step];
        if (step >= 2 && progressStatus) progressStatus.textContent = 'REMEDIATING';

        step++;
        setTimeout(tick, 700);
      };

      setTimeout(tick, 220);
    });
  });
}
