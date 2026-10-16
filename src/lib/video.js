// لینک ویدیو: فایل آپلودشده (MP4/WebM/MOV) یا لینک یوتیوب و آپارات
export function videoSource(url) {
  const value = String(url || '').trim();
  if (!value) return null;
  let parsed;
  try {
    parsed = new URL(value, typeof window !== 'undefined' ? window.location.origin : 'https://arshamai.com');
  } catch (e) {
    return null;
  }
  if (!/^https?:$/.test(parsed.protocol)) return null;
  const host = parsed.hostname.replace(/^(www|m)\./, '');

  if (host === 'youtu.be' || host.endsWith('youtube.com') || host.endsWith('youtube-nocookie.com')) {
    const id =
      (host === 'youtu.be' ? parsed.pathname.slice(1) : parsed.searchParams.get('v')) ||
      (parsed.pathname.match(/\/(?:embed|shorts|live|v)\/([\w-]{11})/) || [])[1];
    const clean = (String(id || '').match(/^[\w-]{11}/) || [])[0];
    return clean ? { kind: 'embed', provider: 'youtube', src: `https://www.youtube-nocookie.com/embed/${clean}?autoplay=1&rel=0` } : null;
  }

  if (host.endsWith('aparat.com')) {
    const hash = (parsed.pathname.match(/\/v\/([\w-]+)/) || parsed.pathname.match(/videohash\/([\w-]+)/) || [])[1];
    return hash ? { kind: 'embed', provider: 'aparat', src: `https://www.aparat.com/video/video/embed/videohash/${hash}/vt/frame` } : null;
  }

  return { kind: 'file', src: parsed.href };
}
