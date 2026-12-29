import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, Star, Expand } from 'lucide-react';
import { businessConfig } from '../data/business';
import { reviewExcerpts } from '../data/testimonials';
import { TransformationItem, transformations } from '../data/transformations';
import { SEO } from '../components/SEO';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { StudioPhotoFrame } from '../components/StudioPhotoFrame';
import { ProgramListGrid } from '../components/ProgramListGrid';
import { VideoShowcase } from '../components/VideoShowcase';
import { EnquiryForm } from '../components/EnquiryForm';
import { LightboxModal } from '../components/LightboxModal';
import './HomePage.css';

const studioBenefits = [
  {
    num: '01',
    title: 'Women-Only Workout Environment',
    detail:
      'A dedicated ladies-only floor in Washermanpet where women can exercise comfortably and with complete privacy.',
  },
  {
    num: '02',
    title: 'Individual Attention',
    detail:
      'Guidance that notices your posture, pace, and comfort rather than leaving you to figure out equipment alone.',
  },
  {
    num: '03',
    title: 'Personalized Workout Guidance',
    detail:
      'Training adjusted around your goals, daily routine, and current fitness level.',
  },
  {
    num: '04',
    title: 'Suitable for Different Fitness Levels',
    detail:
      'Whether you are stepping into a gym for the first time or rebuilding strength, sessions meet you where you are.',
  },
  {
    num: '05',
    title: 'Supportive & Motivating Atmosphere',
    detail:
      'A calm, clean, and encouraging community of women working toward their own progress.',
  },
  {
    num: '06',
    title: 'Focus on Sustainable Fitness Habits',
    detail:
      'Building steady weekly consistency you can maintain alongside work, study, and family life.',
  },
];

export function HomePage() {
  const [selectedTransformation, setSelectedTransformation] =
    useState<TransformationItem | null>(null);

  return (
    <>
      <SEO
        title="Fitness First Studio – Ladies Gym | Washermanpet, Chennai"
        description="Fitness First Studio – Ladies Gym in Washermanpet, Chennai. A women-only fitness centre offering personalized workouts, strength training, weight loss, and supportive coaching."
        includeLocalBusinessSchema
      />

      {/* 1. Hero Section */}
      <section className="hero">
        <div className="container hero__grid">
          <div className="hero__content">
            <span className="eyebrow">
              Women-Only Fitness Studio • Washermanpet, Chennai
            </span>
            <h1 className="display-xl hero__title">
              Your Fitness. Your Strength. Your Journey.
            </h1>
            <p className="lead hero__lead">
              A dedicated fitness space for women, with personalized training
              designed around your body, your goals, and your lifestyle.
            </p>
            <div className="hero__actions">
              <Link to="/programs" className="btn btn--primary">
                <span>Explore Our Programs</span>
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <WhatsAppButton
                label="Enquire on WhatsApp"
                variant="outline"
              />
            </div>
            <p className="hero__positioning">
              “{businessConfig.coreMessage}”
            </p>
          </div>

          <div className="hero__media">
            <StudioPhotoFrame
              alt="Indian women exercising in a modern ladies-only gym environment at Fitness First Studio"
              placeholderTitle="Hero Studio Photograph — Indian Women Training"
              placeholderNote="Replace with a verified photograph of Indian women exercising in the Fitness First Studio ladies-only floor."
              aspectRatio="4/5"
              variant="plum"
            />
          </div>
        </div>
      </section>

      {/* 2. Trust & Recognition */}
      <section className="trust-strip" aria-label="Studio recognition">
        <div className="container trust-strip__inner">
          <div className="trust-strip__items">
            <div className="trust-item">
              <span className="trust-item__value">
                <Star size={18} fill="currentColor" aria-hidden="true" />{' '}
                {businessConfig.rating}
              </span>
              <span className="trust-item__label">Google Rating</span>
            </div>
            <div className="trust-item">
              <span className="trust-item__value">
                {businessConfig.reviewCount}
              </span>
              <span className="trust-item__label">Google Reviews</span>
            </div>
            <div className="trust-item">
              <span className="trust-item__value">Women-Only</span>
              <span className="trust-item__label">Fitness Studio</span>
            </div>
            <div className="trust-item">
              <span className="trust-item__value">Personalized</span>
              <span className="trust-item__label">Training Approach</span>
            </div>
          </div>

          <a
            href={businessConfig.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="trust-strip__link"
          >
            <span>View Google Business Listing &amp; Reviews</span>
            <ExternalLink size={15} aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* 3. Our Fitness Philosophy */}
      <section className="section philosophy">
        <div className="container philosophy__grid">
          <div className="philosophy__media">
            <StudioPhotoFrame
              alt="Personalized women's fitness coaching session"
              placeholderTitle="Philosophy Photograph — Guided Training"
              placeholderNote="Replace with a verified studio photo showing personalized coaching or women training together."
              aspectRatio="4/3"
              variant="lavender"
            />
          </div>
          <div className="philosophy__content">
            <span className="eyebrow">Our Fitness Philosophy</span>
            <h2 className="display-lg">
              Fitness That Understands Every Woman.
            </h2>
            <p className="lead">
              Every woman walks into the studio with a different starting point,
              daily schedule, body type, and goal.
            </p>
            <p>
              {businessConfig.positioning} Instead of pushing everyone through
              the exact same routine, we focus on thoughtful, adaptable training
              that helps you build strength, stamina, and confidence at your own
              pace.
            </p>
            <Link to="/about" className="text-link">
              <span>Read About Our Studio</span>
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Our Programs (Most Important Section) */}
      <section className="section section--grey" id="programs">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="eyebrow">Our Programs</span>
              <h2 className="display-lg">
                Find the Training That Moves You.
              </h2>
            </div>
            <p className="lead">
              Explore fitness programs designed to support different goals,
              fitness levels, and lifestyles.
            </p>
          </div>

          <ProgramListGrid />
        </div>
      </section>

      {/* 5. Why Fitness First Studio */}
      <section className="section">
        <div className="container why-grid">
          <div className="why-grid__intro">
            <span className="eyebrow">Why Fitness First Studio?</span>
            <h2 className="display-lg">More Than Just a Workout.</h2>
            <p className="lead">
              A supportive training space built around comfort, personal
              attention, and steady, realistic progress.
            </p>
          </div>

          <ol className="why-list">
            {studioBenefits.map((benefit) => (
              <li key={benefit.num} className="why-list__item">
                <span className="why-list__num">{benefit.num}</span>
                <div>
                  <h3>{benefit.title}</h3>
                  <p>{benefit.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 6. Founder Introduction */}
      <section className="section section--lavender">
        <div className="container founder-grid">
          <div className="founder-grid__media">
            <StudioPhotoFrame
              alt="Founder and Head Trainer at Fitness First Studio"
              placeholderTitle={businessConfig.founder.photoPlaceholderLabel}
              placeholderNote="Single unified profile: founder and head trainer are the same person."
              aspectRatio="4/5"
              variant="grey"
            />
          </div>
          <div className="founder-grid__content">
            <span className="eyebrow">Founder &amp; Head Trainer</span>
            <h2 className="display-lg">
              Meet the Woman Behind Your Fitness Journey.
            </h2>
            <p className="founder-name">
              {businessConfig.founder.namePlaceholder} —{' '}
              <span>{businessConfig.founder.role}</span>
            </p>
            <p>{businessConfig.founder.shortIntro}</p>
            <div className="founder-details">
              <div>
                <h3>Her Fitness Philosophy</h3>
                <p>{businessConfig.founder.philosophy}</p>
              </div>
              <div>
                <h3>Why She Started the Studio</h3>
                <p>{businessConfig.founder.reasonForStarting}</p>
              </div>
              <div>
                <h3>Experience &amp; Qualifications</h3>
                <p className="founder-placeholder-note">
                  {businessConfig.founder.qualificationsPlaceholder}
                </p>
              </div>
            </div>
            <Link to="/about#founder" className="btn btn--plum">
              <span>Know Her Story</span>
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 7. Client Transformations */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="eyebrow">Client Transformations</span>
              <h2 className="display-lg">
                Real Women. Real Effort. Real Progress.
              </h2>
            </div>
            <p className="lead">
              Every fitness journey is different. Celebrate the dedication,
              consistency, and progress of our members.
            </p>
          </div>

          <div className="transformations-grid">
            {transformations.slice(0, 3).map((item, idx) => (
              <article
                key={item.id}
                className={`transformation-card ${
                  idx === 0 ? 'transformation-card--wide' : ''
                }`}
              >
                <button
                  type="button"
                  className="transformation-card__trigger"
                  onClick={() => setSelectedTransformation(item)}
                  aria-label={`View transformation details for ${item.memberLabel}`}
                >
                  <div className="transformation-card__images">
                    <div className="transformation-card__slot">
                      <span className="placeholder-tag">Before</span>
                      <p>{item.beforePhotoLabel}</p>
                    </div>
                    <div className="transformation-card__slot">
                      <span className="placeholder-tag">After</span>
                      <p>{item.afterPhotoLabel}</p>
                    </div>
                    <span className="transformation-card__zoom" aria-hidden="true">
                      <Expand size={16} />
                    </span>
                  </div>
                  <div className="transformation-card__body">
                    <span className="transformation-card__cat">
                      {item.programCategory}
                    </span>
                    <h3>{item.memberLabel}</h3>
                    <p>{item.storyPlaceholder}</p>
                  </div>
                </button>
              </article>
            ))}
          </div>

          <div className="section-footer-actions">
            <Link to="/transformations" className="btn btn--outline">
              <span>View Transformations Gallery</span>
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <Link to="/enquiry" className="btn btn--primary">
              <span>Start Your Fitness Journey</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 8. Client Reviews */}
      <section className="section section--grey">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="eyebrow">
                {businessConfig.rating} Google Rating •{' '}
                {businessConfig.reviewCount} Reviews
              </span>
              <h2 className="display-lg">What Our Members Say.</h2>
            </div>
            <a
              href={businessConfig.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--outline"
            >
              <span>Read More Google Reviews</span>
              <ExternalLink size={16} aria-hidden="true" />
            </a>
          </div>

          <div className="reviews-strip">
            {reviewExcerpts.map((review) => (
              <article key={review.id} className="review-card">
                <span className="review-card__theme">{review.theme}</span>
                <blockquote className="review-card__quote">
                  “{review.quote}”
                </blockquote>
                <p className="review-card__source">{review.memberLabel}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 9. YouTube Video Showcase */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="eyebrow">YouTube Showcase</span>
              <h2 className="display-lg">Watch. Learn. Get Inspired.</h2>
            </div>
            <p className="lead">
              Explore fitness sessions, workout guidance, and fitness-related
              videos from Fitness First Studio.
            </p>
          </div>

          <VideoShowcase />

          <div className="section-footer-actions">
            <a
              href={businessConfig.youtubeChannelUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--outline"
            >
              <span>Explore Our YouTube Channel</span>
              <ExternalLink size={16} aria-hidden="true" />
            </a>
            <Link to="/videos-blog" className="text-link">
              <span>Visit Videos &amp; Blog</span>
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 10. Enquiry Section */}
      <section className="section section--grey" id="enquiry">
        <div className="container enquiry-home-grid">
          <div className="enquiry-home-grid__info">
            <span className="eyebrow">Get In Touch</span>
            <h2 className="display-lg">Your Next Chapter Starts Here.</h2>
            <p className="lead">
              Have questions about our programs? Get in touch and take the first
              step towards your fitness journey.
            </p>
            <div className="enquiry-home-details">
              <div>
                <h3>Studio Address</h3>
                <p>{businessConfig.address.full}</p>
              </div>
              <div>
                <h3>Call Directly</h3>
                <p>
                  <a href={businessConfig.phoneHref}>
                    {businessConfig.phoneDisplay}
                  </a>
                </p>
              </div>
            </div>
          </div>

          <div className="enquiry-home-grid__form">
            <EnquiryForm />
          </div>
        </div>
      </section>

      {/* 11. Final CTA */}
      <section className="section section--plum final-cta">
        <div className="container final-cta__inner">
          <span className="eyebrow">Fitness First Studio – Ladies Gym</span>
          <h2 className="display-lg">
            Ready to Make Fitness a Part of Your Life?
          </h2>
          <div className="final-cta__actions">
            <Link to="/programs" className="btn btn--primary">
              <span>Explore Programs</span>
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <WhatsAppButton
              label="Chat on WhatsApp"
              variant="whatsapp-light"
            />
          </div>
        </div>
      </section>

      <LightboxModal
        item={selectedTransformation}
        onClose={() => setSelectedTransformation(null)}
      />
    </>
  );
}
