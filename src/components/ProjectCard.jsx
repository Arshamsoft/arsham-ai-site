import { useCallback, useState } from 'react';
import { FaExternalLinkAlt, FaImage, FaPlay } from 'react-icons/fa';
import { useI18n } from '../context/LanguageContext';
import Tile from './Tile';
import VideoLightbox from './VideoLightbox';

// کارت پروژه: تصویر کامل (بدون بریدگی) روی زمینه‌ی محو همان تصویر؛ اگه تصویر خراب بود، طرح جایگزین.
// اگه پروژه ویدیو داشته باشه، دکمه‌ی پخش روی تصویر میاد و ویدیو در پنجره‌ی جدا پخش می‌شه.
export default function ProjectCard({ item }) {
  const { t, pick } = useI18n();
  const [broken, setBroken] = useState(false);
  const [watching, setWatching] = useState(false);
  const closeVideo = useCallback(() => setWatching(false), []);
  const technologies = Array.isArray(item.technologies) ? item.technologies.filter(Boolean) : [];
  const title = pick(item, 'title');
  const showImage = item.image && !broken;
  const hasVideo = Boolean(String(item.video || '').trim());

  return (
    <Tile as="article" cut={22} className="h-full" faceClassName="flex h-full flex-col" data-fs="projects">
      <div className="group/media relative aspect-[4/3] overflow-hidden bg-raised">
        {showImage ? (
          <>
            <img src={item.image} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full scale-110 object-cover opacity-50 blur-2xl" />
            <img
              src={item.image}
              alt={title}
              loading="lazy"
              onError={() => setBroken(true)}
              className="relative h-full w-full object-contain p-3"
            />
          </>
        ) : (
          <div className="relative grid h-full place-items-center">
            <div aria-hidden="true" className="pattern absolute inset-0 opacity-70" />
            <FaImage aria-hidden="true" className="relative text-4xl text-muted/60" />
          </div>
        )}

        {hasVideo ? (
          <button
            type="button"
            onClick={() => setWatching(true)}
            className="play-overlay"
            aria-label={`${t('video.play')}: ${title}`}
          >
            <span className="play-button" aria-hidden="true">
              <FaPlay />
            </span>
            <span className="play-label">{t('video.badge')}</span>
          </button>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col p-6 md:p-7">
        {item.category ? <span className="text-sm text-muted">{pick(item, 'category')}</span> : null}
        <h3 className="mt-1 font-display text-xl font-bold leading-9">{title}</h3>
        {item.description ? <p className="mt-3 leading-8 text-muted">{pick(item, 'description')}</p> : null}

        {technologies.length ? (
          <ul className="mt-5 flex flex-wrap gap-2" aria-label={t('ui.technologies')}>
            {technologies.map((tech) => (
              <li key={tech} className="chip" dir="ltr">
                {tech}
              </li>
            ))}
          </ul>
        ) : null}

        {item.client || item.link || hasVideo ? (
          <div className="mt-auto flex flex-wrap items-center justify-between gap-x-4 gap-y-2 pt-6 text-sm">
            <span className="text-muted">{item.client ? t('project.client', { name: pick(item, 'client') }) : ''}</span>
            <span className="flex flex-wrap items-center gap-x-5 gap-y-2">
              {hasVideo ? (
                <button
                  type="button"
                  onClick={() => setWatching(true)}
                  className="inline-flex items-center gap-2 font-semibold text-saffron transition hover:text-fg"
                >
                  <FaPlay aria-hidden="true" className="text-xs" />
                  <span>{t('video.watch')}</span>
                </button>
              ) : null}
              {item.link ? (
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-semibold text-lapis transition hover:text-fg dark:text-turq"
                >
                  <span>{t('project.view')}</span>
                  <FaExternalLinkAlt aria-hidden="true" className="text-xs" />
                </a>
              ) : null}
            </span>
          </div>
        ) : null}
      </div>

      {watching ? <VideoLightbox url={item.video} poster={showImage ? item.image : ''} title={title} onClose={closeVideo} /> : null}
    </Tile>
  );
}
