import { createContext, useContext, useEffect, useLayoutEffect, useState } from 'react';
import api from '../lib/api';
import { adminOrigins, isPreview } from '../lib/preview';
import { applyFontScales, cacheTypography, fontScales, readCachedTypography } from '../lib/typography';
import { useI18n } from './LanguageContext';

const ContentContext = createContext({ content: {}, loading: true });

// بخشی که ادمین در «ویرایشگر زنده» داره تنظیمش می‌کنه، چند لحظه با کادر نقطه‌چین مشخص می‌شه
function flashSection(section) {
  if (!section || section === 'site') return;
  const all = Array.from(document.querySelectorAll(`[data-fs="${section}"]`));
  // فقط بیرونی‌ترین‌ها (مثلاً کل بخش پروژه‌ها، نه تک‌تک کارت‌هاش)
  const nodes = all.filter((node) => !all.some((other) => other !== node && other.contains(node)));
  if (!nodes.length) return;
  nodes.forEach((node) => node.classList.add('fs-flash'));
  const first = nodes.find((node) => node.getClientRects().length) || nodes[0];
  if (first && typeof first.scrollIntoView === 'function') {
    const tall = first.getBoundingClientRect().height > window.innerHeight * 0.8;
    first.scrollIntoView({ behavior: 'smooth', block: tall ? 'start' : 'center' });
  }
  window.setTimeout(() => nodes.forEach((node) => node.classList.remove('fs-flash')), 2400);
}

// محتوای سایت (هدر، فوتر، صفحه اصلی و...) فقط یک بار از بک‌اند گرفته می‌شه.
// داخل ویرایشگر زنده‌ی پنل ادمین، پیش‌نویس‌ها بلافاصله روی همین صفحه نمایش داده می‌شن.
export function ContentProvider({ children }) {
  const [state, setState] = useState({ content: {}, loading: true, failed: false });
  const [draft, setDraft] = useState(null);
  const [cachedTypography] = useState(() => (isPreview() ? null : readCachedTypography()));
  const { lang, setTextOverrides } = useI18n();

  useEffect(() => {
    let alive = true;
    api
      .get('/content')
      .then((res) => {
        const data = res && res.data && typeof res.data === 'object' ? res.data : {};
        if (!alive) return;
        setState({ content: data, loading: false, failed: false });
        if (!isPreview()) cacheTypography(data.typography);
      })
      .catch(() => {
        if (alive) setState({ content: {}, loading: false, failed: true });
      });
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    if (!isPreview()) return undefined;
    const allowed = adminOrigins();
    const onMessage = (event) => {
      if (!allowed.includes(event.origin)) return;
      const data = event.data || {};
      if (data.type === 'arshamai:preview' && data.content && typeof data.content === 'object') setDraft(data.content);
      if (data.type === 'arshamai:highlight') flashSection(String(data.section || ''));
    };
    window.addEventListener('message', onMessage);
    allowed.forEach((origin) => {
      try {
        window.parent.postMessage({ type: 'arshamai:ready' }, origin);
      } catch (e) {
        // فقط برای ادمین مجاز
      }
    });
    return () => window.removeEventListener('message', onMessage);
  }, []);

  const value = draft ? { content: { ...state.content, ...draft }, loading: false } : state;
  const texts = value.content.texts;
  // تا رسیدن جواب سرور (یا اگه سرور در دسترس نبود) آخرین اندازه‌های ذخیره‌شده استفاده می‌شه
  const typography =
    value.content.typography !== undefined ? value.content.typography : state.loading || state.failed ? cachedTypography : undefined;

  useEffect(() => {
    setTextOverrides(Array.isArray(texts) ? texts : []);
  }, [texts, setTextOverrides]);

  // اندازه‌ی فونت هر بخش برای زبان فعلی، قبل از نمایش صفحه
  useLayoutEffect(() => {
    applyFontScales(fontScales(typography, lang));
  }, [typography, lang]);

  return <ContentContext.Provider value={value}>{children}</ContentContext.Provider>;
}

export function useContent() {
  return useContext(ContentContext);
}
