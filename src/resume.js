import resumeData from '../content/resume.json';
import { calculateExperienceSummary, formatRoleTenure, resolveExperienceCopy } from './experience-calc.js';

const data = resumeData;

export function getResumeData() {
  return data;
}

export function getExperienceStats(now = new Date()) {
  return calculateExperienceSummary(data.experience, now);
}

export function getDynamicSummary(now = new Date()) {
  return resolveExperienceCopy(data.summary, getExperienceStats(now));
}

export function generateMarkdownResume() {
  const { profile, skills, experience, education, certifications, honors } = data;
  const summary = getDynamicSummary();
  const phoneDigits = profile.phone.replace(/\D/g, '').replace(/^91/, '');

  let md = `${profile.name.toUpperCase()}\n`;
  if (data.site?.url) {
    md += `INTERACTIVE PORTFOLIO: ${data.site.url}\n`;
  }
  md += `${profile.location} | ${phoneDigits} | ${profile.email}\n`;
  if (data.site?.url) {
    const portfolioShort = data.site.urlShort || data.site.url.replace(/^https?:\/\//, '').replace(/\/$/, '');
    md += `Portfolio: ${portfolioShort}\n`;
  }
  md += `LinkedIn: ${profile.linkedin.replace('https://www.linkedin.com/in/', 'www.linkedin.com/in/')}\n\n`;

  md += `SUMMARY\n${summary}\n\n`;

  md += `SKILLS\n`;
  md += `* DevOps & SRE: ${skills.devops}\n`;
  md += `* Cloud & Platforms: ${skills.cloud}\n`;
  md += `* AI & Automation: ${skills.ai}\n`;
  md += `* Collaboration: ${skills.collaboration}\n\n`;

  md += `EXPERIENCE\n\n`;
  experience.forEach((job) => {
    md += `${job.company} - ${job.location}\n`;
    md += `${job.title} | ${job.dates}\n`;
    job.bullets.forEach((b) => {
      md += `* ${b}\n`;
    });
    md += '\n';
  });

  md += `EDUCATION\n\n`;
  education.forEach((edu) => {
    md += `${edu.school} - ${edu.location}\n`;
    md += `${edu.degree} | ${edu.dates}\n\n`;
  });

  md += `CERTIFICATIONS\n`;
  certifications.forEach((c) => {
    md += `* ${c}\n`;
  });

  md += `\nACTIVITIES & HONORS\n`;
  honors.forEach((h) => {
    const line = h.url ? `${h.title}: ${h.org} (${h.description}). ${h.url}` : `${h.title}: ${h.org} (${h.description}).`;
    md += `* ${line}\n`;
  });

  return md.trim();
}

export function renderAtsSheet(container) {
  if (!container) return;

  const { profile, skills, experience, education, certifications, honors, site } = data;
  const summary = getDynamicSummary();
  const phoneDigits = profile.phone.replace(/\D/g, '').replace(/^91/, '');

  const skillLabels = {
    devops: 'DevOps & SRE',
    cloud: 'Cloud & Platforms',
    ai: 'AI & Automation',
    collaboration: 'Collaboration',
  };

  let html = `
    <header class="ats-header">
      <h1 class="ats-name">${profile.name.toUpperCase()}</h1>
      <p class="ats-target-roles">Platform Engineer | DevOps Engineer | SRE | Systems Architect</p>
      <p class="ats-contact">
        ${profile.location} | ${phoneDigits} | <a href="mailto:${profile.email}">${profile.email}</a>
      </p>
      <p class="ats-links">
        ${site?.url ? `Portfolio: <a href="${site.url}">${site.urlShort}</a><br>` : ''}
        LinkedIn: <a href="${profile.linkedin}">${profile.linkedinShort}</a>
      </p>
    </header>
    <hr class="ats-divider">
    <section class="ats-section">
      <h2 class="ats-section-title">SUMMARY</h2>
      <p>${summary}</p>
    </section>
    <section class="ats-section">
      <h2 class="ats-section-title">SKILLS</h2>
      <p>
        <strong>${skillLabels.devops}:</strong> ${skills.devops}<br>
        <strong>${skillLabels.cloud}:</strong> ${skills.cloud}<br>
        <strong>${skillLabels.ai}:</strong> ${skills.ai}<br>
        <strong>${skillLabels.collaboration}:</strong> ${skills.collaboration}
      </p>
    </section>
    <section class="ats-section">
      <h2 class="ats-section-title">EXPERIENCE</h2>
  `;

  experience.forEach((job) => {
    html += `
      <div class="ats-job">
        <div class="ats-job-header">
          <strong>${job.company}</strong> - ${job.location}
          <span class="ats-job-date">${job.dates}</span>
        </div>
        <div class="ats-job-title"><em>${job.title}</em></div>
        <ul class="ats-bullets">
          ${job.bullets.map((b) => `<li>${b}</li>`).join('')}
        </ul>
      </div>
    `;
  });

  html += `</section><section class="ats-section"><h2 class="ats-section-title">EDUCATION</h2>`;

  education.forEach((edu, i) => {
    const margin = i > 0 ? ' style="margin-top: 6px;"' : '';
    html += `
      <div class="ats-edu-item"${margin}>
        <div class="ats-job-header">
          <strong>${edu.school}</strong> - ${edu.location}
          <span class="ats-job-date">${edu.dates}</span>
        </div>
        <div><em>${edu.degree}</em></div>
      </div>
    `;
  });

  html += `</section><section class="ats-section"><h2 class="ats-section-title">CERTIFICATIONS</h2><p>${certifications.join(' | ')}</p></section>`;

  html += `<section class="ats-section"><h2 class="ats-section-title">ACTIVITIES & HONORS</h2><p>`;
  honors.forEach((h) => {
    const link = h.url ? ` <a href="${h.url}">${h.url}</a>` : '';
    html += `<strong>${h.title}:</strong> ${h.org} (${h.description}).${link}<br>`;
  });
  html += `</p></section>`;

  container.innerHTML = html;
}

export function applySiteMeta() {
  const { site, experience } = data;
  const exp = getExperienceStats();

  const kickerEl = document.getElementById('hero-kicker-text');
  if (kickerEl) {
    kickerEl.textContent = `SRIRAM MANIKANTH · BANGALORE, IN · ${exp.yearsUpper}`;
  }

  const expTitleEl = document.getElementById('experience-title');
  if (expTitleEl) {
    expTitleEl.textContent = `${exp.yearsText} building reliable production systems`;
  }

  const summaryEl = document.getElementById('summary-paragraph-text');
  if (summaryEl) {
    summaryEl.textContent = getDynamicSummary();
  }

  const roleMappings = [
    { id: 'role-sf-smts', idx: 0, label: 'SMTS' },
    { id: 'role-sf-sr', idx: 1, label: 'Sr. DevOps' },
    { id: 'role-sf-l2', idx: 2, label: 'DevOps' },
    { id: 'role-tw', idx: 3, label: 'Thoughtworks' },
    { id: 'role-tcs', idx: 4, label: 'TCS' },
  ];
  roleMappings.forEach(({ id, idx, label }) => {
    const job = experience?.[idx];
    const seg = document.querySelector(`.career-arc-seg[data-role-target="${id}"]`);
    if (!job || !seg) return;
    const { months, label: dur } = formatRoleTenure(job.dates);
    seg.style.setProperty('--seg-weight', String(Math.max(1, Number((months / 10).toFixed(2)))));
    const titleEl = seg.querySelector('.arc-title');
    if (titleEl) titleEl.textContent = `${label} · ${dur}`;
  });

  document.querySelectorAll('[data-exp-plus]').forEach((el) => {
    el.textContent = exp.yearsPlus;
  });

  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc && site?.description) {
    metaDesc.content = resolveExperienceCopy(site.description, exp);
  }
  const ogDesc = document.querySelector('meta[property="og:description"]');
  if (ogDesc) {
    ogDesc.content = resolveExperienceCopy(ogDesc.content, exp);
  }

  if (!site?.url) return;

  const canonical = document.querySelector('link[rel="canonical"]');
  if (canonical) canonical.href = site.url;

  const ogUrl = document.querySelector('meta[property="og:url"]');
  if (ogUrl) ogUrl.content = site.url;

  const baseUrl = site.url.replace(/\/$/, '');
  const ogImagePath = site.ogImage || '/assets/og-card.png';
  const ogImageUrl = ogImagePath.startsWith('http') ? ogImagePath : `${baseUrl}${ogImagePath}`;

  document.querySelectorAll('meta[property="og:image"], meta[name="twitter:image"]').forEach((el) => {
    el.content = ogImageUrl;
  });
}
