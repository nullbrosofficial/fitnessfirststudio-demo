import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { getBlogBySlug } from '../data/blogs';
import { SEO } from '../components/SEO';
import { WhatsAppButton } from '../components/WhatsAppButton';

export function BlogDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const article = getBlogBySlug(slug);

  if (!article) {
    return (
      <section className="section">
        <div className="container">
          <span className="eyebrow">Article Not Found</span>
          <h1 className="display-lg" style={{ marginBottom: '1rem' }}>
            We could not find that article.
          </h1>
          <Link to="/videos-blog" className="btn btn--primary">
            <ArrowLeft size={18} aria-hidden="true" />
            <span>Back to Videos &amp; Blog</span>
          </Link>
        </div>
      </section>
    );
  }

  return (
    <>
      <SEO
        title={`${article.title} | Fitness First Studio – Ladies Gym`}
        description={article.summary}
      />

      <section className="page-hero">
        <div className="container">
          <Link to="/videos-blog" className="back-nav-link">
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Back to Videos &amp; Blog</span>
          </Link>
          <span className="eyebrow">
            {article.category} • {article.readTime}
          </span>
          <h1 className="display-lg page-hero__title">{article.title}</h1>
          <p className="lead page-hero__lead">{article.summary}</p>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: '780px' }}>
          {article.isDemoContent && (
            <div
              style={{
                padding: '1rem 1.25rem',
                backgroundColor: 'var(--color-lavender)',
                marginBottom: '2rem',
                borderLeft: '4px solid var(--color-coral)',
                fontSize: '0.9375rem',
              }}
            >
              <strong>Demo Content Notice:</strong> This sample article is
              provided for layout demonstration and awaits final review and
              approval from Fitness First Studio.
            </div>
          )}

          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {article.sections.map((section) => (
              <div key={section.heading}>
                <h2
                  className="display-md"
                  style={{ fontSize: '1.5rem', marginBottom: '0.65rem' }}
                >
                  {section.heading}
                </h2>
                <p style={{ color: 'var(--color-plum-muted)' }}>
                  {section.body}
                </p>
              </div>
            ))}
          </div>

          <div
            style={{
              marginTop: '3rem',
              paddingTop: '2rem',
              borderTop: '1px solid var(--color-border)',
              display: 'flex',
              flexWrap: 'wrap',
              gap: '1rem',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <Link to="/programs" className="btn btn--outline">
              Explore Our Programs
            </Link>
            <WhatsAppButton label="Enquire on WhatsApp" />
          </div>
        </div>
      </section>
    </>
  );
}
