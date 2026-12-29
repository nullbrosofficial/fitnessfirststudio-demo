import { useEffect, useState } from 'react';
import { Play, X } from 'lucide-react';
import { StudioVideo, studioVideos } from '../data/videos';
import './VideoShowcase.css';

interface VideoShowcaseProps {
  showAll?: boolean;
}

export function VideoShowcase({ showAll = false }: VideoShowcaseProps) {
  const [activeVideo, setActiveVideo] = useState<StudioVideo | null>(null);

  const videosToShow = showAll
    ? studioVideos
    : studioVideos.filter((v) => v.isFeaturedOnHome).slice(0, 3);

  const [primaryVideo, ...restVideos] = videosToShow;
  const secondaryVideos = restVideos.slice(0, 2);
  const extraVideos = restVideos.slice(2);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveVideo(null);
      }
    };
    if (activeVideo) {
      window.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [activeVideo]);

  const renderVideoCard = (video: StudioVideo, isPrimary = false) => {
    const hasYoutubeId = Boolean(video.youtubeId.trim());
    const thumbnailUrl = hasYoutubeId
      ? `https://img.youtube.com/vi/${video.youtubeId}/hqdefault.jpg`
      : null;

    return (
      <article
        key={video.id}
        className={`video-card ${isPrimary ? 'video-card--primary' : ''}`}
      >
        <button
          type="button"
          className="video-card__trigger"
          onClick={() => setActiveVideo(video)}
          aria-label={`Play video: ${video.title}`}
        >
          <div className="video-card__thumb">
            {thumbnailUrl ? (
              <img
                src={thumbnailUrl}
                alt={video.title}
                loading="lazy"
              />
            ) : (
              <div className="video-card__placeholder">
                <span className="placeholder-tag">YouTube Placeholder</span>
                <p>Add verified YouTube video ID in src/data/videos.ts</p>
              </div>
            )}
            <span className="video-card__play" aria-hidden="true">
              <Play size={isPrimary ? 26 : 20} fill="currentColor" />
            </span>
          </div>
          <div className="video-card__meta">
            <span className="video-card__category">{video.category}</span>
            <h3 className="video-card__title">{video.title}</h3>
            {isPrimary && (
              <p className="video-card__desc">{video.description}</p>
            )}
          </div>
        </button>
      </article>
    );
  };

  return (
    <>
      <div className="video-showcase">
        {primaryVideo && renderVideoCard(primaryVideo, true)}
        {secondaryVideos.length > 0 && (
          <div className="video-showcase__secondary">
            {secondaryVideos.map((video) => renderVideoCard(video, false))}
          </div>
        )}
      </div>

      {extraVideos.length > 0 && (
        <div className="video-showcase__extra">
          {extraVideos.map((video) => renderVideoCard(video, false))}
        </div>
      )}

      {activeVideo && (
        <div
          className="video-modal"
          role="dialog"
          aria-modal="true"
          aria-label={activeVideo.title}
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="video-modal__dialog"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="video-modal__header">
              <div>
                <span className="video-card__category">
                  {activeVideo.category}
                </span>
                <h3>{activeVideo.title}</h3>
              </div>
              <button
                type="button"
                className="video-modal__close"
                onClick={() => setActiveVideo(null)}
                aria-label="Close video modal"
              >
                <X size={22} />
              </button>
            </div>
            <div className="video-modal__frame">
              {activeVideo.youtubeId.trim() ? (
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${activeVideo.youtubeId}?autoplay=1`}
                  title={activeVideo.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <div className="video-modal__empty">
                  <span className="placeholder-tag">
                    Editable Video Placeholder
                  </span>
                  <p>
                    No YouTube video ID has been configured for this slot yet.
                    Once Fitness First Studio provides the verified YouTube
                    video ID, add it to <code>src/data/videos.ts</code> and the
                    responsive YouTube player will load here automatically.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
