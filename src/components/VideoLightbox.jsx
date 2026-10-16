import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { FaTimes } from 'react-icons/fa';
import { useI18n } from '../context/LanguageContext';
import VideoPlayer from './VideoPlayer';

// پنجره‌ی تماشای ویدیو روی کل صفحه؛ با Esc یا کلیک بیرون بسته می‌شه
export default function VideoLightbox({ url, poster, title, onClose, section = 'projects' }) {
  const { t } = useI18n();
  const closeRef = useRef(null);

  useEffect(() => {
    const previous = document.activeElement;
    const root = document.documentElement;
    const onKey = (event) => {
      if (event.key === 'Escape') onClose();
    };
    root.classList.add('modal-lock');
    document.addEventListener('keydown', onKey);
    if (closeRef.current) closeRef.current.focus();
    return () => {
      root.classList.remove('modal-lock');
      document.removeEventListener('keydown', onKey);
      if (previous && typeof previous.focus === 'function') previous.focus();
    };
  }, [onClose]);

  return createPortal(
    <div
      className="modal-backdrop video-backdrop"
      role="presentation"
      data-fs={section}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div role="dialog" aria-modal="true" aria-label={title || t('video.title')} className="video-panel">
        <div className="flex items-center justify-between gap-4 pb-3 text-white">
          <p className="truncate font-display text-lg font-bold">{title || t('video.title')}</p>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label={t('video.close')}
            className="grid h-10 w-10 flex-none place-items-center rounded-full bg-white/10 transition hover:bg-white/20"
          >
            <FaTimes aria-hidden="true" />
          </button>
        </div>
        <VideoPlayer url={url} poster={poster} title={title} autoPlay />
      </div>
    </div>,
    document.body,
  );
}
