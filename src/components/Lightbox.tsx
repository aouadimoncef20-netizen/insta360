import React, { useEffect, useCallback, useState } from 'react';
import '../Style/Lightbox.css';

interface LightboxImage {
  src: string;
  title?: string;
}

interface LightboxProps {
  images: LightboxImage[];
  initialIndex?: number;
  isOpen: boolean;
  onClose: () => void;
}

export default function Lightbox({ images, initialIndex = 0, isOpen, onClose }: LightboxProps) {
  const [index, setIndex] = useState(initialIndex);

  useEffect(() => { setIndex(initialIndex); }, [initialIndex]);

  const prev = useCallback(() => setIndex(i => (i > 0 ? i - 1 : images.length - 1)), [images.length]);
  const next = useCallback(() => setIndex(i => (i < images.length - 1 ? i + 1 : 0)), [images.length]);

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = 'hidden';
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose, prev, next]);

  if (!isOpen || !images.length) return null;

  const current = images[index];

  return (
    <div className="lightbox-overlay" onClick={onClose} role="dialog" aria-label="Image viewer">
      <button className="lightbox-close" onClick={onClose} aria-label="Close" type="button">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
          <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </button>

      {images.length > 1 && (
        <>
          <button className="lightbox-nav lightbox-nav--prev" onClick={e => { e.stopPropagation(); prev(); }} aria-label="Previous" type="button">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><polyline points="15 18 9 12 15 6" /></svg>
          </button>
          <button className="lightbox-nav lightbox-nav--next" onClick={e => { e.stopPropagation(); next(); }} aria-label="Next" type="button">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><polyline points="9 18 15 12 9 6" /></svg>
          </button>
        </>
      )}

      <div className="lightbox-content" onClick={e => e.stopPropagation()}>
        <img className="lightbox-image" src={current.src} alt={current.title || ''} />
      </div>

      <div className="lightbox-meta">
        {current.title && <div className="lightbox-title">{current.title}</div>}
        <div className="lightbox-counter">{index + 1} / {images.length}</div>
      </div>
    </div>
  );
}
