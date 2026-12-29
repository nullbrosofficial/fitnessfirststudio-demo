import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Expand, ArrowRight } from 'lucide-react';
import { TransformationItem, transformations } from '../data/transformations';
import { reviewExcerpts } from '../data/testimonials';
import { SEO } from '../components/SEO';
import { LightboxModal } from '../components/LightboxModal';
import { WhatsAppButton } from '../components/WhatsAppButton';
import './TransformationsPage.css';

export function TransformationsPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [lightboxItem, setLightboxItem] =
    useState<TransformationItem | null>(null);

  const categories = [
    'All',
    ...Array.from(new Set(transformations.map((t) => t.programCategory))),
  ];

  const filteredItems =
    selectedCategory === 'All'
      ? transformations
      : transformations.filter((t) => t.programCategory === selectedCategory);

  return (
    <>
      <SEO
        title="Client Transformations | Fitness First Studio – Ladies Gym, Chennai"
        description="Explore member journeys and experiences at Fitness First Studio – Ladies Gym in Washermanpet, Chennai."
      />

      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Member Journeys</span>
          <h1 className="display-xl page-hero__title">
            Real Women. Real Effort. Real Progress.
          </h1>
          <p className="lead page-hero__lead">
            Every fitness journey is personal. This gallery is structured to
            celebrate genuine member dedication and consistency, using only
            approved photographs and stories.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="trans-notice" role="note">
            <span className="placeholder-tag">Photo Permission Notice</span>
            <p>
              Transformation slots below are clearly labelled editable
              placeholders. Replace them only with genuine client photographs
              and approved stories supplied by Fitness First Studio with
              explicit member consent.
            </p>
          </div>

          <div
            className="trans-filters"
            role="group"
            aria-label="Filter transformations by program"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`trans-filter-btn ${
                  selectedCategory === cat ? 'is-active' : ''
                }`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="trans-gallery">
            {filteredItems.map((item) => (
              <article key={item.id} className="trans-item">
                <button
                  type="button"
                  className="trans-item__trigger"
                  onClick={() => setLightboxItem(item)}
                  aria-label={`Open lightbox for ${item.memberLabel}`}
                >
                  <div className="trans-item__pair">
                    <div className="trans-item__slot">
                      <span className="placeholder-tag">Before</span>
                      <p>{item.beforePhotoLabel}</p>
                    </div>
                    <div className="trans-item__slot">
                      <span className="placeholder-tag">After</span>
                      <p>{item.afterPhotoLabel}</p>
                    </div>
                    <span className="trans-item__zoom" aria-hidden="true">
                      <Expand size={16} />
                    </span>
                  </div>
                  <div className="trans-item__body">
                    <span className="trans-item__cat">
                      {item.programCategory}
                    </span>
                    <h2>{item.memberLabel}</h2>
                    <p>{item.storyPlaceholder}</p>
                  </div>
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Member Testimonials */}
      <section className="section section--grey">
        <div className="container">
          <span className="eyebrow">Member Feedback</span>
          <h2 className="display-lg" style={{ marginBottom: '2rem' }}>
            What Our Members Value Most.
          </h2>
          <div className="trans-reviews">
            {reviewExcerpts.map((review) => (
              <article key={review.id} className="trans-review-card">
                <span className="trans-item__cat">{review.theme}</span>
                <blockquote>“{review.quote}”</blockquote>
                <p>{review.memberLabel}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section section--lavender">
        <div className="container trans-cta">
          <div>
            <span className="eyebrow">Begin Your Journey</span>
            <h2 className="display-md">
              Ready to Start With a Program Built Around You?
            </h2>
          </div>
          <div className="trans-cta__actions">
            <Link to="/enquiry" className="btn btn--primary">
              <span>Enquire Now</span>
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <WhatsAppButton label="Enquire on WhatsApp" />
          </div>
        </div>
      </section>

      <LightboxModal
        item={lightboxItem}
        onClose={() => setLightboxItem(null)}
      />
    </>
  );
}
