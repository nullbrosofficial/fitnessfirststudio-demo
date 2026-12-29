import { SEO } from '../components/SEO';
import { ProgramListGrid } from '../components/ProgramListGrid';
import { WhatsAppButton } from '../components/WhatsAppButton';

export function ProgramsPage() {
  return (
    <>
      <SEO
        title="Our Fitness Programs | Fitness First Studio – Ladies Gym, Chennai"
        description="Explore seven personalized women-only fitness programs at Fitness First Studio in Washermanpet, Chennai: Weight Loss, Muscle Building, Strength Training, General Fitness, PCOS/PCOD-Aware Fitness, Mobility, and Personalized Training."
      />

      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Our Programs</span>
          <h1 className="display-xl page-hero__title">
            Find the Training That Moves You.
          </h1>
          <p className="lead page-hero__lead">
            Explore seven focused programs designed to support different fitness
            goals, starting points, and daily routines. Select any program to
            view full details.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <ProgramListGrid />

          <div
            style={{
              marginTop: '3rem',
              padding: 'clamp(1.75rem, 3vw, 2.5rem)',
              backgroundColor: 'var(--color-lavender)',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1.5rem',
            }}
          >
            <div>
              <h2 className="display-md" style={{ marginBottom: '0.5rem' }}>
                Not sure which program fits you best?
              </h2>
              <p style={{ color: 'var(--color-plum-muted)' }}>
                Message us on WhatsApp and we will help you find the right
                starting point for your goals.
              </p>
            </div>
            <WhatsAppButton label="Enquire on WhatsApp" />
          </div>
        </div>
      </section>
    </>
  );
}
