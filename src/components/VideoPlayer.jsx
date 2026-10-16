import { useEffect, useState } from 'react';
import { FaVideoSlash } from 'react-icons/fa';
import { useI18n } from '../context/LanguageContext';
import { videoSource } from '../lib/video';

// پخش‌کننده‌ی ویدیو: فایل آپلودشده با پخش‌کننده‌ی مرورگر، یوتیوب و آپارات داخل قاب خودشون
export default function VideoPlayer({ url, poster, title = '', autoPlay = false, className = '' }) {
  const { t } = useI18n();
  const source = videoSource(url);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [url]);

  if (!source || failed) {
    return (
      <div className={`video-frame video-empty ${className}`.trim()} role="status">
        <FaVideoSlash aria-hidden="true" className="text-3xl opacity-70" />
        <p>{t('video.unavailable')}</p>
      </div>
    );
  }

  if (source.kind === 'embed') {
    return (
      <div className={`video-frame video-embed ${className}`.trim()}>
        <iframe
          src={source.src}
          title={title || t('video.title')}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </div>
    );
  }

  return (
    <video
      className={`video-frame video-file ${className}`.trim()}
      src={source.src}
      poster={poster || undefined}
      controls
      playsInline
      autoPlay={autoPlay}
      preload={autoPlay ? 'auto' : 'metadata'}
      aria-label={title || t('video.title')}
      onError={() => setFailed(true)}
    >
      {t('ui.videoUnsupported')}
    </video>
  );
}
