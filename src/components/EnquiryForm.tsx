import { FormEvent, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { programs } from '../data/programs';
import { WhatsAppButton } from './WhatsAppButton';
import './EnquiryForm.css';

interface EnquiryFormProps {
  defaultProgram?: string;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  message?: string;
}

export function EnquiryForm({ defaultProgram = 'General Enquiry' }: EnquiryFormProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [program, setProgram] = useState(defaultProgram);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const digitsOnly = phone.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      nextErrors.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address or leave it blank.';
    }
    if (message.trim().length < 5) {
      nextErrors.message = 'Please share a brief question or goal.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="enquiry-success" role="status" aria-live="polite">
        <div className="enquiry-success__icon" aria-hidden="true">
          <CheckCircle2 size={28} />
        </div>
        <h3>Enquiry Form Validated</h3>
        <p>
          Thank you, <strong>{fullName}</strong>. Your enquiry for{' '}
          <strong>{program}</strong> has been validated in this frontend preview.
        </p>
        <p className="enquiry-success__note">
          Note: This website is currently frontend-only and does not save or
          transmit form submissions to a backend server yet. For an immediate
          response from Fitness First Studio, please connect directly on
          WhatsApp or call us.
        </p>
        <div className="enquiry-success__actions">
          <WhatsAppButton
            label="Continue on WhatsApp"
            message={`Hi Fitness First Studio, I would like to enquire about ${program}.`}
          />
          <button
            type="button"
            className="btn btn--outline"
            onClick={() => {
              setSubmitted(false);
              setFullName('');
              setPhone('');
              setEmail('');
              setMessage('');
            }}
          >
            Send Another Enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form className="enquiry-form" onSubmit={handleSubmit} noValidate>
      <div className="enquiry-form__row">
        <div className="enquiry-field">
          <label htmlFor="enquiry-name">
            Full Name <span aria-hidden="true">*</span>
          </label>
          <input
            id="enquiry-name"
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Your full name"
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? 'err-name' : undefined}
            required
          />
          {errors.fullName && (
            <span id="err-name" className="enquiry-error" role="alert">
              {errors.fullName}
            </span>
          )}
        </div>

        <div className="enquiry-field">
          <label htmlFor="enquiry-phone">
            Phone Number <span aria-hidden="true">*</span>
          </label>
          <input
            id="enquiry-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98XXX XXXXX"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'err-phone' : undefined}
            required
          />
          {errors.phone && (
            <span id="err-phone" className="enquiry-error" role="alert">
              {errors.phone}
            </span>
          )}
        </div>
      </div>

      <div className="enquiry-form__row">
        <div className="enquiry-field">
          <label htmlFor="enquiry-email">Email (Optional)</label>
          <input
            id="enquiry-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'err-email' : undefined}
          />
          {errors.email && (
            <span id="err-email" className="enquiry-error" role="alert">
              {errors.email}
            </span>
          )}
        </div>

        <div className="enquiry-field">
          <label htmlFor="enquiry-program">Program of Interest</label>
          <select
            id="enquiry-program"
            value={program}
            onChange={(e) => setProgram(e.target.value)}
          >
            <option value="General Enquiry">General Enquiry</option>
            {programs.map((item) => (
              <option key={item.slug} value={item.title}>
                {item.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="enquiry-field">
        <label htmlFor="enquiry-message">
          Message <span aria-hidden="true">*</span>
        </label>
        <textarea
          id="enquiry-message"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us what you are looking for or any questions you have..."
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'err-message' : undefined}
          required
        />
        {errors.message && (
          <span id="err-message" className="enquiry-error" role="alert">
            {errors.message}
          </span>
        )}
      </div>

      <div className="enquiry-form__actions">
        <button type="submit" className="btn btn--primary">
          Submit Enquiry
        </button>
        <WhatsAppButton
          label="WhatsApp Enquiry"
          variant="outline"
          message={
            program === 'General Enquiry'
              ? undefined
              : `Hi Fitness First Studio, I would like to enquire about ${program}.`
          }
        />
      </div>
    </form>
  );
}
