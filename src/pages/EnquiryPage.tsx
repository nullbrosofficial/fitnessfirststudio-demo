import { Clock, ExternalLink, MapPin, Phone } from 'lucide-react';
import { businessConfig } from '../data/business';
import { SEO } from '../components/SEO';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { EnquiryForm } from '../components/EnquiryForm';
import './EnquiryPage.css';

export function EnquiryPage() {
  return (
    <>
      <SEO
        title="Enquiry & Location | Fitness First Studio – Ladies Gym, Washermanpet, Chennai"
        description="Contact Fitness First Studio – Ladies Gym at Door No: 110/202, 1st Floor, Gollavar Agraharam Road, Above State Bank, Washermanpet, Chennai – 600021. Call +91 95008 45121."
        includeLocalBusinessSchema
      />

      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Enquiry &amp; Visit</span>
          <h1 className="display-xl page-hero__title">
            Your Next Chapter Starts Here.
          </h1>
          <p className="lead page-hero__lead">
            Reach out by phone, WhatsApp, or the enquiry form below. Visit our
            ladies-only studio in Washermanpet, Chennai.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container enquiry-page-grid">
          <div className="enquiry-info">
            <div className="enquiry-info__block">
              <span className="eyebrow">Contact Details</span>
              <h2 className="display-md">Fitness First Studio – Ladies Gym</h2>

              <div className="enquiry-info__list">
                <div className="enquiry-info__item">
                  <MapPin size={20} aria-hidden="true" />
                  <div>
                    <h3>Studio Address</h3>
                    <p>{businessConfig.address.full}</p>
                  </div>
                </div>

                <div className="enquiry-info__item">
                  <Phone size={20} aria-hidden="true" />
                  <div>
                    <h3>Phone Number</h3>
                    <p>
                      <a href={businessConfig.phoneHref}>
                        {businessConfig.phoneDisplay}
                      </a>
                    </p>
                  </div>
                </div>

                <div className="enquiry-info__item">
                  <Clock size={20} aria-hidden="true" />
                  <div>
                    <h3>Opening Hours</h3>
                    <p className="enquiry-hours-placeholder">
                      {businessConfig.openingHoursPlaceholder}
                    </p>
                  </div>
                </div>
              </div>

              <div className="enquiry-info__buttons">
                <a href={businessConfig.phoneHref} className="btn btn--primary">
                  <Phone size={18} aria-hidden="true" />
                  <span>Call {businessConfig.phoneDisplay}</span>
                </a>
                <WhatsAppButton label="Chat on WhatsApp" variant="outline" />
              </div>
            </div>

            <div className="enquiry-map">
              <div className="enquiry-map__frame">
                <iframe
                  title="Fitness First Studio – Ladies Gym, Washermanpet, Chennai Location Map"
                  src={businessConfig.googleMapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <a
                href={businessConfig.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="enquiry-map__link"
              >
                <span>Open in Google Maps</span>
                <ExternalLink size={15} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="enquiry-form-card">
            <span className="eyebrow">Send an Enquiry</span>
            <h2 className="display-md" style={{ marginBottom: '0.5rem' }}>
              Ask About Our Programs
            </h2>
            <p className="enquiry-form-card__sub">
              Fill in your details and select the program you are interested in.
            </p>
            <EnquiryForm />
          </div>
        </div>
      </section>
    </>
  );
}
