import { useEffect } from 'react';
import { X } from 'lucide-react';
import { TransformationItem } from '../data/transformations';
import './LightboxModal.css';

interface LightboxModalProps {
  item: TransformationItem | null;
  onClose: () => void;
}

export function LightboxModal({ item, onClose }: LightboxModalProps) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    if (item) {
      window.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={item.memberLabel}
      onClick={onClose}
    >
      <div className="lightbox__dialog" onClick={(e) => e.stopPropagation()}>
        <div className="lightbox__header">
          <div>
            <span className="lightbox__category">{item.programCategory}</span>
            <h3>{item.memberLabel}</h3>
          </div>
          <button
            type="button"
            className="lightbox__close"
            onClick={onClose}
            aria-label="Close transformation lightbox"
          >
            <X size={22} />
          </button>
        </div>

        <div className="lightbox__pair">
          <div className="lightbox__photo">
            {item.beforeImageUrl ? (
              <img src={item.beforeImageUrl} alt={`${item.memberLabel} before`} />
            ) : (
              <div className="lightbox__placeholder">
                <span className="placeholder-tag">Before Photo</span>
                <p>{item.beforePhotoLabel}</p>
              </div>
            )}
          </div>
          <div className="lightbox__photo">
            {item.afterImageUrl ? (
              <img src={item.afterImageUrl} alt={`${item.memberLabel} after`} />
            ) : (
              <div className="lightbox__placeholder">
                <span className="placeholder-tag">After Photo</span>
                <p>{item.afterPhotoLabel}</p>
              </div>
            )}
          </div>
        </div>

        <p className="lightbox__story">{item.storyPlaceholder}</p>
      </div>
    </div>
  );
}
