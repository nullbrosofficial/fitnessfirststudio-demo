import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { faqs } from '../data/faqs';
import { SEO } from '../components/SEO';
import { WhatsAppButton } from '../components/WhatsAppButton';
import './FaqPage.css';

export function FaqPage() {
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id ?? null);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <>
      <SEO
        title="Frequently Asked Questions | Fitness First Studio – Ladies Gym, Chennai"
        description="Answers to common questions about Fitness First Studio – Ladies Gym in Washermanpet, Chennai."
      />

      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">FAQ</span>
          <h1 className="display-xl page-hero__title">
            Frequently Asked Questions.
          </h1>
          <p className="lead page-hero__lead">
            Find answers to common questions about our gym, fitness programs,
            and getting started on your fitness journey.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container faq-layout">
          <div className="faq-list">
            {faqs.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div
                  key={item.id}
                  className={`faq-item ${isOpen ? 'is-open' : ''}`}
                >
                  <button
                    type="button"
                    className="faq-item__trigger"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${item.id}`}
                    onClick={() => toggleItem(item.id)}
                  >
                    <span>{item.question}</span>
                    <ChevronDown size={20} aria-hidden="true" />
                  </button>
                  <div
                    id={`faq-panel-${item.id}`}
                    className="faq-item__panel"
                    hidden={!isOpen}
                  >
                    <p>{item.answer}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <aside className="faq-aside">
            <span className="eyebrow">Still Have Questions?</span>
            <h3>Talk to Us Directly</h3>
            <p>
              If you have a specific question about programs, timings, or
              getting started, reach out on WhatsApp or send an enquiry.
            </p>
            <div className="faq-aside__actions">
              <WhatsAppButton label="Ask on WhatsApp" />
              <Link to="/enquiry" className="btn btn--outline">
                Go to Enquiry Page
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
