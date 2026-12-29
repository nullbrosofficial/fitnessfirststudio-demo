import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, Play, X } from 'lucide-react';
import { businessConfig } from '../data/business';
import { StudioVideo, studioVideos } from '../data/videos';
import { blogArticles, blogCategories } from '../data/blogs';
import { SEO } from '../components/SEO';
import './VideosBlogPage.css';

export function VideosBlogPage() {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [activeVideo, setActiveVideo] = useState<StudioVideo | null>(null);

  const [featuredVideo, ...moreVideos] = studioVideos;

  const filteredArticles =
    activeCategory === 'All'
      ? blogArticles
      : blogArticles.filter((a) => a.category === activeCategory);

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

  const getThumbnailUrl = (video: StudioVideo) =>
    video.youtubeId.trim()
      ? `https://img.youtube.com/vi/${video.youtubeId}/hqdefault.jpg`
      : null;

  return (
    <>
      <SEO
        title="Videos & Blog | Fitness First Studio – Ladies Gym, Chennai"
        description="Watch workout videos from Fitness First Studio’s YouTube channel and read fitness articles for women in Washermanpet, Chennai."
      />

      {/* Section A – Page Introduction */}
      <section className="vb-intro">
        <div className="container vb-intro__grid">
          <div className="vb-intro__copy">
            <span className="eyebrow">Our YouTube Channel</span>
            <h1 className="display-xl vb-intro__title">
              Studio Video Gallery
            </h1>
            <p className="lead vb-intro__lead">
              Explore fitness guidance, workout sessions, and helpful insights
              from Fitness First Studio.
            </p>
          </div>
          <div className="vb-intro__action">
            <a
              href={businessConfig.youtubeChannelUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--outline"
            >
              <span>Visit YouTube Channel</span>
              <ExternalLink size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* Section B – Featured Video */}
      {featuredVideo && (
        <section className="section--sm vb-featured-section">
          <div className="container">
            <article className="vb-featured">
              <button
                type="button"
                className="vb-featured__media"
                onClick={() => setActiveVideo(featuredVideo)}
                aria-label={`Play featured video: ${featuredVideo.title}`}
              >
                {getThumbnailUrl(featuredVideo) ? (
                  <img
                    src={getThumbnailUrl(featuredVideo)!}
                    alt={featuredVideo.title}
                  />
                ) : (
                  <div className="vb-thumb-placeholder">
                    <span className="placeholder-tag">YouTube Placeholder</span>
                    <p>Add verified YouTube video ID in src/data/videos.ts</p>
                  </div>
                )}
                <span className="vb-play-btn vb-play-btn--lg" aria-hidden="true">
                  <Play size={26} fill="currentColor" />
                </span>
              </button>

              <div className="vb-featured__body">
                <span className="vb-featured__badge">
                  {featuredVideo.category}
                </span>
                <h2 className="display-md vb-featured__title">
                  {featuredVideo.title}
                </h2>
                <p className="vb-featured__desc">
                  {featuredVideo.description}
                </p>
                <div className="vb-featured__actions">
                  <button
                    type="button"
                    className="btn btn--primary"
                    onClick={() => setActiveVideo(featuredVideo)}
                  >
                    <Play size={16} fill="currentColor" aria-hidden="true" />
                    <span>Watch Video</span>
                  </button>
                </div>
              </div>
            </article>
          </div>
        </section>
      )}

      {/* Section C – More Videos */}
      {moreVideos.length > 0 && (
        <section className="section--sm vb-more-section">
          <div className="container">
            <div className="vb-section-head">
              <h2 className="display-md">More From Our Studio</h2>
            </div>

            <div className="vb-video-grid">
              {moreVideos.map((video) => {
                const thumbUrl = getThumbnailUrl(video);
                return (
                  <article key={video.id} className="vb-video-card">
                    <button
                      type="button"
                      className="vb-video-card__trigger"
                      onClick={() => setActiveVideo(video)}
                      aria-label={`Play video: ${video.title}`}
                    >
                      <div className="vb-video-card__thumb">
                        {thumbUrl ? (
                          <img src={thumbUrl} alt={video.title} loading="lazy" />
                        ) : (
                          <div className="vb-thumb-placeholder">
                            <span className="placeholder-tag">
                              YouTube Placeholder
                            </span>
                            <p>Add YouTube ID in src/data/videos.ts</p>
                          </div>
                        )}
                        <span className="vb-play-btn" aria-hidden="true">
                          <Play size={19} fill="currentColor" />
                        </span>
                      </div>

                      <div className="vb-video-card__body">
                        <span className="vb-video-card__cat">
                          {video.category}
                        </span>
                        <h3 className="vb-video-card__title">{video.title}</h3>
                        <p className="vb-video-card__desc">
                          {video.description}
                        </p>
                      </div>
                    </button>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Section D – Fitness Articles */}
      <section className="section section--grey vb-articles-section">
        <div className="container">
          <div className="vb-header">
            <div>
              <span className="eyebrow">Guidance &amp; Reading</span>
              <h2 className="display-lg">Fitness Articles</h2>
            </div>
            <span className="placeholder-tag">
              Demo Content — Pending Studio Approval
            </span>
          </div>

          <div
            className="vb-filters"
            role="group"
            aria-label="Filter articles by category"
          >
            <button
              type="button"
              className={`vb-filter-btn ${activeCategory === 'All' ? 'is-active' : ''}`}
              onClick={() => setActiveCategory('All')}
            >
              All
            </button>
            {blogCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`vb-filter-btn ${activeCategory === cat ? 'is-active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          {filteredArticles.length === 0 ? (
            <div className="vb-empty">
              <p>
                No demo articles in the <strong>{activeCategory}</strong>{' '}
                category yet. Add articles for this category in{' '}
                <code>src/data/blogs.ts</code>.
              </p>
            </div>
          ) : (
            <div className="blog-grid">
              {filteredArticles.map((article) => (
                <article key={article.slug} className="blog-card">
                  <div className="blog-card__top">
                    <div className="blog-card__meta">
                      <span className="blog-card__cat">{article.category}</span>
                      <span className="blog-card__time">{article.readTime}</span>
                    </div>
                    <h3>{article.title}</h3>
                    <p>{article.summary}</p>
                  </div>
                  <Link
                    to={`/videos-blog/${article.slug}`}
                    className="blog-card__link"
                  >
                    <span>Read Article</span>
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Responsive Video Player Modal */}
      {activeVideo && (
        <div
          className="vb-modal"
          role="dialog"
          aria-modal="true"
          aria-label={activeVideo.title}
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="vb-modal__dialog"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="vb-modal__header">
              <div>
                <span className="vb-video-card__cat">
                  {activeVideo.category}
                </span>
                <h3>{activeVideo.title}</h3>
              </div>
              <button
                type="button"
                className="vb-modal__close"
                onClick={() => setActiveVideo(null)}
                aria-label="Close video modal"
              >
                <X size={22} />
              </button>
            </div>
            <div className="vb-modal__frame">
              {activeVideo.youtubeId.trim() ? (
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${activeVideo.youtubeId}?autoplay=1`}
                  title={activeVideo.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <div className="vb-modal__empty">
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
