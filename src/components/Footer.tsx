import { Link } from 'react-router-dom';
import { MapPin, Phone, ExternalLink } from 'lucide-react';
import { businessConfig } from '../data/business';
import { programs } from '../data/programs';
import { WhatsAppButton } from './WhatsAppButton';
import './Footer.css';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__grid">
          <div className="site-footer__brand">
            <Link to="/" className="site-footer__logo">
              {businessConfig.name}
            </Link>
            <p className="site-footer__desc">
              {businessConfig.positioning}
            </p>
            <p className="site-footer__tagline">
              “{businessConfig.coreMessage}”
            </p>
            <div className="site-footer__wa">
              <WhatsAppButton variant="whatsapp-light" size="compact" />
            </div>
          </div>

          <div>
            <h3 className="site-footer__heading">Navigation</h3>
            <ul className="site-footer__links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/programs">Our Programs</Link></li>
              <li><Link to="/transformations">Transformations</Link></li>
              <li><Link to="/videos-blog">Videos &amp; Blog</Link></li>
              <li><Link to="/faq">FAQ</Link></li>
              <li><Link to="/enquiry">Enquiry</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="site-footer__heading">Programs</h3>
            <ul className="site-footer__links">
              {programs.map((program) => (
                <li key={program.slug}>
                  <Link to={`/programs/${program.slug}`}>{program.title}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="site-footer__heading">Visit &amp; Contact</h3>
            <div className="site-footer__contact">
              <p className="site-footer__contact-row">
                <MapPin size={16} aria-hidden="true" />
                <span>{businessConfig.address.full}</span>
              </p>
              <p className="site-footer__contact-row">
                <Phone size={16} aria-hidden="true" />
                <a href={businessConfig.phoneHref}>{businessConfig.phoneDisplay}</a>
              </p>
              <p>
                <a
                  href={businessConfig.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="site-footer__ext-link"
                >
                  Open in Google Maps <ExternalLink size={14} aria-hidden="true" />
                </a>
              </p>
              <div className="site-footer__socials">
                <span className="site-footer__socials-label">
                  Social &amp; Video (Configurable Links):
                </span>
                <div className="site-footer__social-row">
                  <a
                    href={businessConfig.youtubeChannelUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    YouTube
                  </a>
                  <a
                    href={businessConfig.socialLinks.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Instagram (Placeholder)
                  </a>
                  <a
                    href={businessConfig.socialLinks.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Facebook (Placeholder)
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p>
            © {currentYear} {businessConfig.name}. Washermanpet, Chennai. All rights reserved.
          </p>
          <p>
            Google Rating: {businessConfig.rating} ({businessConfig.reviewCount} Google Reviews)
          </p>
        </div>
      </div>
    </footer>
  );
}
