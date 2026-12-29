import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { businessConfig } from '../data/business';
import { SEO } from '../components/SEO';
import { StudioPhotoFrame } from '../components/StudioPhotoFrame';
import { WhatsAppButton } from '../components/WhatsAppButton';
import './AboutPage.css';

export function AboutPage() {
  return (
    <>
      <SEO
        title="About Us | Fitness First Studio – Ladies Gym, Washermanpet, Chennai"
        description="Learn about Fitness First Studio – Ladies Gym in Washermanpet, Chennai. A women-only fitness studio built around personalized workouts and supportive coaching."
      />

      {/* 1. About Fitness First Studio */}
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">About Us</span>
          <h1 className="display-xl page-hero__title">
            A Dedicated Space for Women’s Strength &amp; Well-Being.
          </h1>
          <p className="lead page-hero__lead">
            {businessConfig.positioning}
          </p>
        </div>
      </section>

      {/* 2. Our Purpose & 3. Story Behind the Studio */}
      <section className="section">
        <div className="container about-split">
          <div className="about-split__block">
            <span className="eyebrow">Our Purpose</span>
            <h2 className="display-md">
              “{businessConfig.coreMessage}”
            </h2>
            <p>
              Fitness First Studio exists to make regular exercise approachable,
              respectful, and sustainable for women in Washermanpet and
              surrounding Chennai neighbourhoods. Many women hesitate to begin a
              fitness routine because standard gyms can feel crowded,
              unwelcoming, or impersonal.
            </p>
          </div>

          <div className="about-split__block">
            <span className="eyebrow">The Story Behind the Studio</span>
            <h2 className="display-md">Built for Real Women, Not Templates.</h2>
            <p>
              {businessConfig.founder.reasonForStarting}
            </p>
            <p className="about-placeholder-note">
              [Editable Placeholder: Add additional milestone details or studio
              origin story notes once confirmed by Fitness First Studio.]
            </p>
          </div>
        </div>
      </section>

      {/* 4. Founder & Trainer Introduction (Unified Profile) */}
      <section className="section section--lavender" id="founder">
        <div className="container about-founder-grid">
          <div>
            <StudioPhotoFrame
              alt="Founder and Head Trainer at Fitness First Studio"
              placeholderTitle={businessConfig.founder.photoPlaceholderLabel}
              placeholderNote="Unified profile: founder and head trainer are the same person."
              aspectRatio="4/5"
              variant="grey"
            />
          </div>

          <div className="about-founder-content">
            <span className="eyebrow">Founder &amp; Head Trainer</span>
            <h2 className="display-lg">
              {businessConfig.founder.namePlaceholder}
            </h2>
            <p className="about-founder-role">{businessConfig.founder.role}</p>
            <p>{businessConfig.founder.shortIntro}</p>

            <div className="about-founder-cards">
              <div>
                <h3>Fitness Philosophy</h3>
                <p>{businessConfig.founder.philosophy}</p>
              </div>
              <div>
                <h3>Experience &amp; Qualifications</h3>
                <p className="about-placeholder-note">
                  {businessConfig.founder.qualificationsPlaceholder}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Fitness Philosophy & 6. Training Approach */}
      <section className="section">
        <div className="container about-approach">
          <div className="about-approach__col">
            <span className="eyebrow">Fitness Philosophy</span>
            <h2 className="display-md">Respecting Your Pace and Body.</h2>
            <p>
              Whether your goal is weight management, building muscle,
              supporting joint mobility, or staying active through PCOS/PCOD, we
              believe fitness works best when it adapts to your life — not the
              other way around.
            </p>
          </div>

          <div className="about-approach__col">
            <span className="eyebrow">Our Training Approach</span>
            <h2 className="display-md">Guided, Personal, and Consistent.</h2>
            <ul className="about-approach__list">
              <li>
                <strong>Start with Listening:</strong> Understanding your
                routine, comfort level, and goals before structuring workouts.
              </li>
              <li>
                <strong>Form &amp; Technique First:</strong> Clear, patient
                coaching so every movement feels safe and purposeful.
              </li>
              <li>
                <strong>Steady Progression:</strong> Building strength and
                stamina gradually without unnecessary pressure.
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* 7. CTA – Explore Programs */}
      <section className="section section--plum">
        <div className="container about-cta">
          <div>
            <span className="eyebrow">Take the Next Step</span>
            <h2 className="display-lg">
              Explore Programs Tailored to Your Goals.
            </h2>
          </div>
          <div className="about-cta__actions">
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
    </>
  );
}
