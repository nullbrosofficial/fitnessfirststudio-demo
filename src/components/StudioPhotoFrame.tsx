import { Camera } from 'lucide-react';
import './StudioPhotoFrame.css';

interface StudioPhotoFrameProps {
  src?: string;
  alt: string;
  placeholderTitle: string;
  placeholderNote: string;
  aspectRatio?: '4/5' | '16/10' | '4/3' | '1/1';
  variant?: 'plum' | 'lavender' | 'grey';
}

export function StudioPhotoFrame({
  src,
  alt,
  placeholderTitle,
  placeholderNote,
  aspectRatio = '4/5',
  variant = 'lavender',
}: StudioPhotoFrameProps) {
  if (src) {
    return (
      <figure className="studio-frame" style={{ aspectRatio }}>
        <img src={src} alt={alt} className="studio-frame__img" />
      </figure>
    );
  }

  return (
    <div
      className={`studio-frame studio-frame--placeholder studio-frame--${variant}`}
      style={{ aspectRatio }}
      role="img"
      aria-label={alt}
    >
      <div className="studio-frame__accent-bar" aria-hidden="true" />
      <div className="studio-frame__placeholder-body">
        <span className="studio-frame__icon" aria-hidden="true">
          <Camera size={22} />
        </span>
        <span className="studio-frame__eyebrow">Editable Photo Slot</span>
        <p className="studio-frame__title">{placeholderTitle}</p>
        <p className="studio-frame__note">{placeholderNote}</p>
      </div>
    </div>
  );
}
