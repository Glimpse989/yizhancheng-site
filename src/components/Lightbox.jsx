import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export default function Lightbox({ items, index, onClose, onIndexChange }) {
  const closeRef = useRef(null);
  const item = items[index];

  useEffect(() => {
    closeRef.current?.focus();
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && index > 0) onIndexChange(index - 1);
      if (e.key === 'ArrowRight' && index < items.length - 1) onIndexChange(index + 1);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [index, items.length, onClose, onIndexChange]);

  if (!item) return null;

  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label="图片放大查看">
      <div className="lightbox__bar">
        <span className="lightbox__title">
          {item.title} · {item.medium}
        </span>
        <button ref={closeRef} type="button" className="lightbox__close" aria-label="关闭" onClick={onClose}>
          <X size={22} strokeWidth={1.6} />
        </button>
      </div>

      <div className="lightbox__stage">
        <button
          type="button"
          className="lightbox__nav"
          aria-label="上一张"
          disabled={index === 0}
          onClick={() => onIndexChange(index - 1)}
        >
          <ChevronLeft size={22} strokeWidth={1.6} />
        </button>
        <img src={item.src} alt={item.caption || item.title} />
        <button
          type="button"
          className="lightbox__nav"
          aria-label="下一张"
          disabled={index === items.length - 1}
          onClick={() => onIndexChange(index + 1)}
        >
          <ChevronRight size={22} strokeWidth={1.6} />
        </button>
      </div>

      <p className="lightbox__caption">{item.caption}</p>

      <div className="lightbox__controls">
        <button
          type="button"
          className="lightbox__nav"
          aria-label="上一张"
          disabled={index === 0}
          onClick={() => onIndexChange(index - 1)}
        >
          <ChevronLeft size={22} strokeWidth={1.6} />
        </button>
        <span className="lightbox__title">
          {index + 1} / {items.length}
        </span>
        <button
          type="button"
          className="lightbox__nav"
          aria-label="下一张"
          disabled={index === items.length - 1}
          onClick={() => onIndexChange(index + 1)}
        >
          <ChevronRight size={22} strokeWidth={1.6} />
        </button>
      </div>
    </div>
  );
}
