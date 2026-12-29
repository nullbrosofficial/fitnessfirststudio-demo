import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/business';

interface WhatsAppButtonProps {
  message?: string;
  label?: string;
  variant?: 'whatsapp' | 'whatsapp-light' | 'outline' | 'outline-light';
  className?: string;
  size?: 'default' | 'compact';
}

export function WhatsAppButton({
  message,
  label = 'Enquire on WhatsApp',
  variant = 'whatsapp',
  className = '',
  size = 'default',
}: WhatsAppButtonProps) {
  const href = buildWhatsAppUrl(message);
  const variantClass = `btn--${variant}`;
  const sizeStyle =
    size === 'compact'
      ? { minHeight: '40px', padding: '0.55rem 1.15rem', fontSize: '0.875rem' }
      : undefined;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`btn ${variantClass} ${className}`.trim()}
      style={sizeStyle}
    >
      <MessageCircle size={18} aria-hidden="true" />
      <span>{label}</span>
    </a>
  );
}
