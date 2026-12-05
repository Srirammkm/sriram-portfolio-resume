import githubContribSnapshot from '../data/github-contrib.json';

const COUNTER_NS = 'sriram-manikanth-portfolio';
const VISIT_SESSION_KEY = 'sm_portfolio_visit_logged';

/**
 * Loads live global portfolio visits & PDF downloads (via Abacus counter API)
 * and renders Sriram's 52-week GitHub contribution heatmap + public repo cards.
 */
export function initLiveMetrics() {
  initCounterMetrics();
  renderGitHubActivity();
}

async function initCounterMetrics() {
  const visitsEl = document.getElementById('live-visits-count');
  const downloadsEl = document.getElementById('live-downloads-count');

  if (visitsEl) {
    try {
      const shouldHit =
        !document.body.classList.contains('printable-active') &&
        !sessionStorage.getItem(VISIT_SESSION_KEY);
      const endpoint = shouldHit
        ? `https://abacus.jasoncameron.dev/hit/${COUNTER_NS}/visits`
        : `https://abacus.jasoncameron.dev/get/${COUNTER_NS}/visits`;

      const res = await fetch(endpoint);
      if (res.ok) {
        const data = await res.json();
        if (typeof data?.value === 'number') {
          visitsEl.textContent = formatMetric(data.value);
          if (shouldHit) sessionStorage.setItem(VISIT_SESSION_KEY, '1');
        }
      }
    } catch {
      // Leave graceful fallback when offline
    }
  }

  if (downloadsEl) {
    try {
      const res = await fetch(`https://abacus.jasoncameron.dev/get/${COUNTER_NS}/downloads`);
      if (res.ok) {
        const data = await res.json();
        if (typeof data?.value === 'number') {
          downloadsEl.textContent = formatMetric(data.value);
        }
      } else {
        downloadsEl.textContent = '0';
      }
    } catch {
      downloadsEl.textContent = '0';
    }
  }

  window.addEventListener('resume:downloaded', async () => {
    try {
      const res = await fetch(`https://abacus.jasoncameron.dev/hit/${COUNTER_NS}/downloads`);
      if (res.ok) {
        const data = await res.json();
        if (typeof data?.value === 'number' && downloadsEl) {
          downloadsEl.textContent = formatMetric(data.value);
        }
      }
    } catch {
      // Non-blocking telemetry
    }
  });
}

function formatMetric(num) {
  return Number(num).toLocaleString('en-US');
}

function renderGitHubActivity() {
  const gridEl = document.getElementById('github-contrib-grid');
  if (!gridEl) return;

  paintHeatmap(githubContribSnapshot);

  // Silently refresh latest live GitHub data if reachable
  fetch('https://github-contributions-api.jogruber.de/v4/Srirammkm?y=last')
    .then((r) => (r.ok ? r.json() : null))
    .then((fresh) => {
      if (fresh?.contributions?.length) {
        paintHeatmap(fresh);
      }
    })
    .catch(() => {});

  fetch('https://api.github.com/users/Srirammkm')
    .then((r) => (r.ok ? r.json() : null))
    .then((user) => {
      const repoEl = document.getElementById('github-public-repos');
      if (repoEl && typeof user?.public_repos === 'number') {
        repoEl.textContent = `${user.public_repos} repos`;
      }
    })
    .catch(() => {});
}

function paintHeatmap(payload) {
  const gridEl = document.getElementById('github-contrib-grid');
  const monthsEl = document.getElementById('github-contrib-months');
  const totalEl = document.getElementById('github-total-contribs');
  const kpiTotalEl = document.getElementById('kpi-github-total');
  const hoverEl = document.getElementById('github-contrib-hover');
  const streakEl = document.getElementById('github-peak-day');

  if (!gridEl || !Array.isArray(payload?.contributions)) return;

  const days = payload.contributions;
  const totalCount =
    typeof payload?.total?.lastYear === 'number'
      ? payload.total.lastYear
      : days.reduce((acc, d) => acc + (d.count || 0), 0);

  if (totalEl) totalEl.textContent = `${formatMetric(totalCount)} contributions`;
  if (kpiTotalEl) kpiTotalEl.textContent = formatMetric(totalCount);

  let maxCount = 0;
  let activeDays = 0;
  days.forEach((d) => {
    if (d.count > 0) activeDays++;
    if (d.count > maxCount) maxCount = d.count;
  });

  if (streakEl) {
    streakEl.textContent = `Peak ${maxCount}/day · ${activeDays} active days`;
  }

  // Month labels across 53 weekly columns
  if (monthsEl) {
    monthsEl.innerHTML = '';
    let lastMonth = '';
    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    for (let i = 0; i < days.length; i += 7) {
      const dt = new Date(`${days[i].date}T00:00:00`);
      const m = monthNames[dt.getUTCMonth()];
      const span = document.createElement('span');
      span.className = 'gh-month-tick';
      span.textContent = m !== lastMonth ? m : '';
      lastMonth = m;
      monthsEl.appendChild(span);
    }
  }

  gridEl.innerHTML = '';
  const frag = document.createDocumentFragment();
  days.forEach((d) => {
    const cell = document.createElement('button');
    cell.type = 'button';
    cell.className = 'gh-day-cell';
    cell.dataset.level = String(Math.min(4, Math.max(0, d.level || 0)));
    const label = `${d.count} contribution${d.count === 1 ? '' : 's'} on ${d.date}`;
    cell.setAttribute('aria-label', label);

    const showTip = () => {
      if (hoverEl) hoverEl.textContent = label;
    };
    cell.addEventListener('mouseenter', showTip);
    cell.addEventListener('focus', showTip);
    cell.addEventListener('click', showTip);

    frag.appendChild(cell);
  });
  gridEl.appendChild(frag);
}
