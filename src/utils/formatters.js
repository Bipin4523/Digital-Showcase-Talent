/**
 * Formatting, avatar generation, and local file utilities for Digital Showcase.
 */

export function slugify(text = '') {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

export function getInitials(name = 'DS') {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'DS';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

const AVATAR_PALETTES = [
  ['#2563EB', '#1D4ED8'],
  ['#7C3AED', '#5B21B6'],
  ['#0EA5E9', '#0369A1'],
  ['#10B981', '#047857'],
  ['#4F46E5', '#3730A3'],
  ['#EC4899', '#BE185D'],
  ['#F59E0B', '#B45309'],
  ['#0D9488', '#115E59'],
];

export function generateAvatarDataUri(name = 'Student', seedIndex = 0) {
  const initials = getInitials(name);
  let hash = seedIndex;
  for (let i = 0; i < name.length; i += 1) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  const palette = AVATAR_PALETTES[Math.abs(hash) % AVATAR_PALETTES.length];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120">
    <defs>
      <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${palette[0]}"/>
        <stop offset="100%" stop-color="${palette[1]}"/>
      </linearGradient>
    </defs>
    <rect width="120" height="120" rx="28" fill="url(#g)"/>
    <circle cx="96" cy="24" r="22" fill="#FFFFFF" fill-opacity="0.08"/>
    <text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle" fill="#FFFFFF" font-family="Inter,system-ui,sans-serif" font-size="42" font-weight="700" letter-spacing="-1">${initials}</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

const COVER_THEMES = [
  { bg: '#0F172A', accent: '#2563EB', secondary: '#7C3AED' },
  { bg: '#1E1B4B', accent: '#6366F1', secondary: '#38BDF8' },
  { bg: '#09252E', accent: '#0EA5E9', secondary: '#10B981' },
  { bg: '#171717', accent: '#7C3AED', secondary: '#EC4899' },
  { bg: '#0C1A38', accent: '#3B82F6', secondary: '#22D3EE' },
];

export function generateProjectThumbnail(title = 'Project', subtitle = 'Full Stack', index = 0) {
  const theme = COVER_THEMES[Math.abs(index) % COVER_THEMES.length];
  const safeTitle = title.replace(/[<>&"']/g, '').slice(0, 28);
  const safeSub = subtitle.replace(/[<>&"']/g, '').slice(0, 24);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360" width="640" height="360">
    <rect width="640" height="360" fill="${theme.bg}"/>
    <g opacity="0.16" stroke="#94A3B8" stroke-width="1">
      <path d="M0 60 H640 M0 120 H640 M0 180 H640 M0 240 H640 M0 300 H640"/>
      <path d="M80 0 V360 M160 0 V360 M240 0 V360 M320 0 V360 M400 0 V360 M480 0 V360 M560 0 V360"/>
    </g>
    <circle cx="520" cy="80" r="110" fill="${theme.accent}" fill-opacity="0.22"/>
    <circle cx="140" cy="300" r="95" fill="${theme.secondary}" fill-opacity="0.18"/>
    <rect x="44" y="48" width="128" height="28" rx="14" fill="${theme.accent}" fill-opacity="0.28" stroke="${theme.accent}" stroke-opacity="0.6"/>
    <text x="108" y="66" text-anchor="middle" fill="#E2E8F0" font-family="Inter,system-ui,sans-serif" font-size="12" font-weight="600">${safeSub}</text>
    <rect x="44" y="106" width="552" height="196" rx="14" fill="#FFFFFF" fill-opacity="0.06" stroke="#FFFFFF" stroke-opacity="0.14"/>
    <circle cx="72" cy="132" r="5" fill="#EF4444"/>
    <circle cx="90" cy="132" r="5" fill="#F59E0B"/>
    <circle cx="108" cy="132" r="5" fill="#10B981"/>
    <rect x="72" y="160" width="240" height="14" rx="7" fill="${theme.accent}" fill-opacity="0.75"/>
    <rect x="72" y="188" width="380" height="10" rx="5" fill="#CBD5E1" fill-opacity="0.35"/>
    <rect x="72" y="210" width="310" height="10" rx="5" fill="#CBD5E1" fill-opacity="0.25"/>
    <text x="72" y="266" fill="#F8FAFC" font-family="Inter,system-ui,sans-serif" font-size="24" font-weight="700">${safeTitle}</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export function formatDate(dateString) {
  if (!dateString) return 'Present';
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return dateString;
  return date.toLocaleDateString('en-US', {
    month: 'short',
    year: 'numeric',
  });
}

export function formatFullDate(dateString) {
  if (!dateString) return '—';
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return dateString;
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function formatRelativeTime(isoString) {
  if (!isoString) return 'Just now';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return isoString;
  const diffMs = Date.now() - date.getTime();
  const mins = Math.floor(diffMs / 60000);
  if (mins < 1) return 'Just now';
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  if (days < 30) return `${days}d ago`;
  return formatDate(isoString);
}

export function readFileAsDataUrl(file, maxSizeMB = 1.5) {
  return new Promise((resolve, reject) => {
    if (!file) {
      reject(new Error('No file selected.'));
      return;
    }
    const maxBytes = maxSizeMB * 1024 * 1024;
    if (file.size > maxBytes) {
      reject(
        new Error(
          `File size (${(file.size / (1024 * 1024)).toFixed(2)} MB) exceeds ${maxSizeMB} MB prototype storage limit.`
        )
      );
      return;
    }
    const reader = new FileReader();
    reader.onload = () => resolve({ dataUrl: reader.result, name: file.name, type: file.type, size: file.size });
    reader.onerror = () => reject(new Error('Failed to read selected file.'));
    reader.readAsDataURL(file);
  });
}
