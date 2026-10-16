// اندازه‌ی فونت هر بخش سایت؛ از «ویرایشگر زنده‌ی سایت» در پنل ادمین تنظیم می‌شه.
// typography: { all: { site: 110, header: 120 }, fa: { header: 130 }, en: {...} }  (به درصد)
export const FONT_SECTIONS = [
  'site',
  'topbar',
  'header',
  'home',
  'services',
  'projects',
  'shop',
  'blog',
  'article',
  'about',
  'contact',
  'cta',
  'footer',
  'chat',
];

const MIN = 50;
const MAX = 200;

// تا وقتی ادمین چیزی تنظیم نکرده: متن صفحه‌ها کمی درشت‌تر از طراحی اصلی (هدر و چت همان اندازه)
export const FONT_DEFAULTS = {
  home: 110,
  services: 110,
  projects: 110,
  shop: 110,
  blog: 110,
  article: 110,
  about: 110,
  contact: 110,
  cta: 110,
  footer: 110,
};

const CACHE_KEY = 'arshamai_typography';

function percent(value) {
  if (value === null || value === undefined || value === '') return null;
  const n = Number(value);
  return Number.isFinite(n) && n >= MIN && n <= MAX ? n : null;
}

function group(typography, key) {
  const value = typography && typeof typography === 'object' ? typography[key] : null;
  return value && typeof value === 'object' ? value : {};
}

// ضریب هر بخش برای یک زبان: تنظیم همان زبان، وگرنه تنظیم «همه‌ی زبان‌ها»، وگرنه پیش‌فرض
export function fontScales(typography, lang) {
  const all = group(typography, 'all');
  const own = group(typography, lang);
  const out = {};
  FONT_SECTIONS.forEach((key) => {
    out[key] = (percent(own[key]) ?? percent(all[key]) ?? FONT_DEFAULTS[key] ?? 100) / 100;
  });
  return out;
}

// آخرین اندازه‌های ذخیره‌شده در مرورگر، تا موقع باز شدن سایت اندازه‌ی متن‌ها نپره
export function readCachedTypography() {
  try {
    const raw = window.localStorage.getItem(CACHE_KEY);
    const value = raw ? JSON.parse(raw) : null;
    return value && typeof value === 'object' && !Array.isArray(value) ? value : null;
  } catch (e) {
    return null;
  }
}

export function cacheTypography(typography) {
  try {
    if (typography && typeof typography === 'object' && Object.keys(typography).length) {
      window.localStorage.setItem(CACHE_KEY, JSON.stringify(typography));
    } else {
      window.localStorage.removeItem(CACHE_KEY);
    }
  } catch (e) {
    // بدون localStorage هم کار می‌کنه
  }
}

export function applyFontScales(scales, root = typeof document !== 'undefined' ? document.documentElement : null) {
  if (!root) return;
  FONT_SECTIONS.forEach((key) => {
    const name = `--fs-${key}`;
    const value = Number(scales && scales[key]);
    if (!Number.isFinite(value) || value === 1) root.style.removeProperty(name);
    else root.style.setProperty(name, String(Math.round(value * 1000) / 1000));
  });
}

// بخشِ محتوای هر صفحه، بر اساس آدرس
export function sectionForPath(pathname) {
  const path = String(pathname || '/');
  if (path === '/') return 'home';
  if (path.startsWith('/services')) return 'services';
  if (path.startsWith('/portfolio') || path.startsWith('/android')) return 'projects';
  if (path.startsWith('/shop')) return 'shop';
  if (/^\/blog\/[^/]+/.test(path)) return 'article';
  if (path.startsWith('/blog')) return 'blog';
  if (path.startsWith('/about')) return 'about';
  if (/^\/(contact|support|login|register|account|payment)/.test(path)) return 'contact';
  return 'page';
}
