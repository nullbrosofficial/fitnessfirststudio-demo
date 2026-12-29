import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { businessConfig } from '../data/business';
import { WhatsAppButton } from './WhatsAppButton';
import './Header.css';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/programs', label: 'Programs' },
  { to: '/transformations', label: 'Transformations' },
  { to: '/videos-blog', label: 'Videos & Blog' },
  { to: '/faq', label: 'FAQ' },
  { to: '/enquiry', label: 'Enquiry' },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  return (
    <>
      <header className={`site-header ${menuOpen ? 'is-menu-open' : ''}`}>
        <div className="container site-header__inner">
          <Link to="/" className="brand-mark" aria-label={businessConfig.name}>
            <span className="brand-mark__monogram" aria-hidden="true">
              FF
            </span>
            <span className="brand-mark__text">
              <span className="brand-mark__name">Fitness First Studio</span>
              <span className="brand-mark__sub">Ladies Gym • Washermanpet</span>
            </span>
          </Link>

          <nav className="desktop-nav" aria-label="Main navigation">
            {navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `desktop-nav__link ${isActive ? 'is-active' : ''}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="site-header__actions">
            <WhatsAppButton
              label="WhatsApp Enquiry"
              size="compact"
              className="header-wa-btn"
            />
            <button
              type="button"
              className="menu-toggle"
              aria-expanded={menuOpen}
              aria-controls="mobile-drawer"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div id="mobile-drawer" className="mobile-drawer" role="dialog" aria-modal="true" aria-label="Mobile navigation">
          <nav className="mobile-drawer__nav" aria-label="Mobile navigation links">
            {navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `mobile-drawer__link ${isActive ? 'is-active' : ''}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="mobile-drawer__footer">
            <WhatsAppButton label="Enquire on WhatsApp" />
            <a
              href={businessConfig.phoneHref}
              className="btn btn--outline"
              onClick={() => setMenuOpen(false)}
            >
              Call {businessConfig.phoneDisplay}
            </a>
          </div>
        </div>
      )}
    </>
  );
}
