const MONTH_MAP = {
  jan: 0, january: 0,
  feb: 1, february: 1,
  mar: 2, march: 2,
  apr: 3, april: 3,
  may: 4,
  jun: 5, june: 5,
  jul: 6, july: 6,
  aug: 7, august: 7,
  sep: 8, sept: 8, september: 8,
  oct: 9, october: 9,
  nov: 10, november: 10,
  dec: 11, december: 11,
};

function parseMonthYear(token, now) {
  const clean = String(token || '').trim().toLowerCase();
  if (!clean) return null;
  if (clean === 'present' || clean === 'now' || clean === 'current') {
    return now.getFullYear() * 12 + now.getMonth();
  }
  const match = clean.match(/^([a-z]+)\s+(\d{4})$/);
  if (!match) return null;
  const monthIdx = MONTH_MAP[match[1]];
  const year = Number(match[2]);
  if (monthIdx === undefined || !Number.isFinite(year)) return null;
  return year * 12 + monthIdx;
}

/**
 * Parses a resume date range like "August 2020 – November 2021" or "March 2026 – Present".
 */
export function parseExperienceRange(rangeStr, now = new Date()) {
  const parts = String(rangeStr || '').split(/\s*[–—-]\s*/);
  if (parts.length < 2) return null;
  const start = parseMonthYear(parts[0], now);
  const end = parseMonthYear(parts[1], now);
  if (start === null || end === null || end < start) return null;
  return {
    start,
    end,
    isCurrent: /\b(present|now|current)\b/i.test(parts[1]),
  };
}

/**
 * Formats a role duration string (e.g. "9m", "1.9y", "2y") from its start/end months.
 */
export function formatRoleTenure(datesStr, now = new Date()) {
  const range = parseExperienceRange(datesStr, now);
  if (!range) return { months: 12, label: '1y' };

  // Non-overlapping completed boundary dates ("Dec 2021 - Aug 2022") include the final month;
  // same-month promotion handoffs ("Apr 2024 - Mar 2026" -> "Mar 2026 - Present") measure exact delta.
  const months = Math.max(1, range.end - range.start + (range.isCurrent ? 0 : 0));
  const adjustedMonths = Math.max(1, range.end - range.start);
  if (adjustedMonths < 12) {
    return { months: adjustedMonths, label: `${adjustedMonths}m` };
  }
  const tenths = Math.floor((adjustedMonths / 12) * 10) / 10;
  const label = Number.isInteger(tenths) ? `${tenths}y` : `${tenths.toFixed(1)}y`;
  return { months: adjustedMonths || months, label };
}

/**
 * Automatically calculates total unique career experience by merging all role date ranges.
 */
export function calculateExperienceSummary(experience = [], now = new Date()) {
  const intervals = experience
    .map((job) => parseExperienceRange(job?.dates, now))
    .filter(Boolean)
    .sort((a, b) => a.start - b.start);

  if (!intervals.length) {
    return {
      totalMonths: 0,
      yearsExact: '0',
      yearsPlus: '0+',
      yearsText: '0+ years',
      yearsUpper: '0+ YEARS',
    };
  }

  const merged = [{ start: intervals[0].start, end: intervals[0].end }];
  for (let i = 1; i < intervals.length; i++) {
    const prev = merged[merged.length - 1];
    const cur = intervals[i];
    if (cur.start <= prev.end + 1) {
      prev.end = Math.max(prev.end, cur.end);
    } else {
      merged.push({ start: cur.start, end: cur.end });
    }
  }

  const totalMonths = merged.reduce((sum, iv) => sum + Math.max(0, iv.end - iv.start), 0);
  const rawYears = totalMonths / 12;
  const flooredTenth = Math.floor(rawYears * 10) / 10;
  const yearsExact = Number.isInteger(flooredTenth) ? `${flooredTenth}` : flooredTenth.toFixed(1);
  const yearsPlus = `${yearsExact}+`;

  return {
    totalMonths,
    yearsExact,
    yearsPlus,
    yearsText: `${yearsPlus} years`,
    yearsUpper: `${yearsPlus} YEARS`,
  };
}

/**
 * Replaces dynamic experience placeholders or static summary phrasing with live calculated years.
 */
export function resolveExperienceCopy(text, summary) {
  if (!text || !summary) return text || '';
  return text
    .replace(/\{\{EXP_YEARS\}\}/g, summary.yearsPlus)
    .replace(/\bOver\s+\d+(?:\.\d+)?\+?\s+years\b/gi, `Over ${summary.yearsExact} years`)
    .replace(/\b5\.5\+\s+years\b/gi, summary.yearsText)
    .replace(/\b5\.5\+\s+YEARS\b/g, summary.yearsUpper);
}
