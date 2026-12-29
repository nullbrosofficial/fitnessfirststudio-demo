import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/business';
import './FloatingWhatsApp.css';

export function FloatingWhatsApp() {
  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      className="floating-wa"
      aria-label="Enquire on WhatsApp"
    >
      <MessageCircle size={22} aria-hidden="true" />
      <span className="floating-wa__text">WhatsApp</span>
    </a>
  );
}
