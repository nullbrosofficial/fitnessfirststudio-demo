import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { getProgramBySlug, programs } from '../data/programs';
import { SEO } from '../components/SEO';
import { WhatsAppButton } from '../components/WhatsAppButton';
import './ProgramDetailPage.css';

export function ProgramDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const program = getProgramBySlug(slug);

  if (!program) {
    return (
      <section className="section">
        <div className="container">
          <span className="eyebrow">Program Not Found</span>
          <h1 className="display-lg" style={{ marginBottom: '1rem' }}>
            We could not find that program.
          </h1>
          <p className="lead" style={{ marginBottom: '2rem' }}>
            Browse all seven programs offered at Fitness First Studio.
          </p>
          <Link to="/programs" className="btn btn--primary">
            <ArrowLeft size={18} aria-hidden="true" />
            <span>Back to Programs</span>
          </Link>
        </div>
      </section>
    );
  }

  const otherPrograms = programs.filter((p) => p.slug !== program.slug);

  return (
    <>
      <SEO
        title={`${program.title} | Fitness First Studio – Ladies Gym, Chennai`}
        description={`${program.title} at Fitness First Studio in Washermanpet, Chennai. ${program.shortDescription}`}
      />

      <section className="page-hero">
        <div className="container">
          <Link to="/programs" className="back-nav-link">
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Back to Programs</span>
          </Link>
          <span className="eyebrow">Program {program.number}</span>
          <h1 className="display-xl page-hero__title">{program.title}</h1>
          <p className="lead page-hero__lead">{program.intro}</p>
        </div>
      </section>

      <section className="section">
        <div className="container program-detail-grid">
          <div className="program-detail-main">
            <div className="program-detail-block">
              <h2>What the Program Focuses On</h2>
              <ul className="program-check-list">
                {program.focusAreas.map((item) => (
                  <li key={item}>
                    <Check size={18} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="program-detail-block">
              <h2>Who It May Be Suitable For</h2>
              <ul className="program-check-list">
                {program.suitableFor.map((item) => (
                  <li key={item}>
                    <Check size={18} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="program-detail-block">
              <h2>Training Approach</h2>
              <p className="program-detail-copy">{program.trainingApproach}</p>
            </div>

            <div className="program-detail-block">
              <h2>What to Expect</h2>
              <ul className="program-check-list">
                {program.whatToExpect.map((item) => (
                  <li key={item}>
                    <Check size={18} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {program.disclaimer && (
              <div className="program-disclaimer" role="note">
                <p>{program.disclaimer}</p>
              </div>
            )}
          </div>

          <aside className="program-detail-aside">
            <div className="program-cta-box">
              <span className="eyebrow">Start Here</span>
              <h3>Interested in {program.title}?</h3>
              <p>
                Connect with Fitness First Studio to ask questions about
                sessions, timings, or how to get started.
              </p>
              <div className="program-cta-box__actions">
                <WhatsAppButton
                  label="Enquire on WhatsApp"
                  message={program.whatsappMessage}
                />
                <Link to="/enquiry" className="btn btn--outline">
                  <span>Open Enquiry Form</span>
                </Link>
              </div>
            </div>

            <div className="program-other-box">
              <h3>Explore Other Programs</h3>
              <ul>
                {otherPrograms.map((other) => (
                  <li key={other.slug}>
                    <Link to={`/programs/${other.slug}`}>
                      <span>
                        {other.number} — {other.title}
                      </span>
                      <ArrowRight size={15} aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
