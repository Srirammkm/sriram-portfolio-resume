const BRAND_LOGOS = {
  kubernetes: { src: '/assets/logos/kubernetes.svg', alt: 'Kubernetes' },
  docker: { src: '/assets/logos/docker.svg', alt: 'Docker' },
  terraform: { src: '/assets/logos/terraform.svg', alt: 'Terraform' },
  aws: { src: '/assets/logos/aws.svg?v=2', darkSrc: '/assets/logos/aws-dark.svg?v=2', alt: 'AWS' },
  azure: { src: '/assets/logos/azure.svg', alt: 'Azure' },
  gcp: { src: '/assets/logos/gcp.svg', alt: 'Google Cloud' },
  ansible: { src: '/assets/logos/ansible.svg', alt: 'Ansible' },
  chef: { src: '/assets/logos/chef.svg', alt: 'Chef' },
  python: { src: '/assets/logos/python.svg', alt: 'Python' },
  bash: { src: '/assets/logos/bash.svg?v=2', alt: 'Bash' },
  temporal: { src: '/assets/logos/temporal.svg', alt: 'Temporal', className: 'brand-black-light' },
  gitops: { src: '/assets/logos/gitops.svg', alt: 'GitOps' },
  'ci/cd': { src: '/assets/logos/ci-cd.svg', alt: 'CI/CD' },
  github: { src: '/assets/logos/github.svg', alt: 'GitHub', className: 'brand-invert-dark' },
  jira: { src: '/assets/logos/jira.svg', alt: 'Jira' },
  slack: { src: '/assets/logos/slack.svg', alt: 'Slack' },
  teams: { src: '/assets/logos/teams.svg', alt: 'Microsoft Teams' },
  microsoft: { src: '/assets/logos/microsoft.svg', alt: 'Microsoft' },
  ibm: { src: '/assets/logos/ibm.svg?v=2', alt: 'IBM', className: 'brand-bright-dark' },
  dassault: { src: '/assets/logos/dassault.svg', alt: 'Dassault Systèmes', className: 'brand-bright-dark' },
  tata: { src: '/assets/logos/tcs.svg?v=2', alt: 'TCS' },
  linkedin: { src: '/assets/logos/linkedin.svg', alt: 'LinkedIn' },
  llm: { src: '/assets/logos/llm.svg', alt: 'OpenAI / LLMs', className: 'brand-invert-dark' },
  'azure-openai': { src: '/assets/logos/azure-openai.svg', alt: 'Azure OpenAI' },
  'ai-automation': { src: '/assets/logos/ai-automation.svg?v=2', alt: 'AI Automation' },
  devops: { src: '/assets/logos/devops.svg?v=2', alt: 'DevOps' },
  sre: { src: '/assets/logos/sre.svg', alt: 'SRE' },
  architecture: { src: '/assets/logos/architecture.svg', alt: 'System Architecture' },
  'incident-management': { src: '/assets/logos/incident-management.svg', alt: 'Incident Management' },
  'cost-management': { src: '/assets/logos/cost-management.svg', alt: 'Cost Management' },
  chatops: { src: '/assets/logos/chatops.svg', alt: 'ChatOps' },
  collaboration: { src: '/assets/logos/collaboration.svg', alt: 'Collaboration Tools' },
  sentinel: { src: '/assets/logos/sentinel.svg', alt: 'Prometheus' },
};

function createBrandImg(src, extraClass = '') {
  const img = document.createElement('img');
  img.src = src;
  img.alt = '';
  img.setAttribute('aria-hidden', 'true');
  img.decoding = 'async';
  img.className = extraClass ? `brand-logo-img ${extraClass}` : 'brand-logo-img';
  return img;
}

function appendBrandMedia(container, entry) {
  if (entry.darkSrc) {
    container.appendChild(createBrandImg(entry.src, 'brand-light-only'));
    container.appendChild(createBrandImg(entry.darkSrc, 'brand-dark-only'));
    return;
  }
  container.appendChild(createBrandImg(entry.src, entry.className || ''));
}

export function getBrandLogoEntry(key) {
  return BRAND_LOGOS[key] || null;
}

/**
 * Hydrates real downloaded SVG logo assets across skill tags, project tech tags,
 * career skill chips, certification issuer logos, social buttons, and GitHub cards.
 */
export function hydrateSkillIcons() {
  document
    .querySelectorAll('.skill-tag[data-skill], .tech-tag[data-skill-highlight], .career-skill-chip[data-skill-highlight]')
    .forEach((el) => {
      if (el.querySelector('.brand-skill-icon')) return;
      const key = el.getAttribute('data-skill') || el.getAttribute('data-skill-highlight');
      const entry = BRAND_LOGOS[key];
      if (!entry) return;

      const iconWrap = document.createElement('span');
      iconWrap.className = 'brand-skill-icon';
      appendBrandMedia(iconWrap, entry);
      el.prepend(iconWrap);
    });

  document.querySelectorAll('[data-brand-icon]').forEach((el) => {
    const key = el.getAttribute('data-brand-icon');
    const entry = BRAND_LOGOS[key];
    if (!entry) return;
    el.innerHTML = '';
    appendBrandMedia(el, entry);
  });
}
