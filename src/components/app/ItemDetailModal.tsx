import { useEffect } from 'react';
import type { SharedItem } from '../../data/homeContent';

interface ItemDetailModalProps {
  item: SharedItem | null;
  saved: boolean;
  requested: boolean;
  onClose: () => void;
  onToggleSave: (id: string) => void;
  onRequest: (id: string) => void;
  onMessageGiver: () => void;
}

export function ItemDetailModal({
  item,
  saved,
  requested,
  onClose,
  onToggleSave,
  onRequest,
  onMessageGiver,
}: ItemDetailModalProps) {
  useEffect(() => {
    if (!item) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="item-sheet-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="item-sheet-title"
      onClick={onClose}
    >
      <div className="item-sheet" onClick={(e) => e.stopPropagation()}>
        <div className="item-sheet__handle" aria-hidden="true" />
        <div className="item-sheet__topbar">
          <div className="item-sheet__giver-mini">
            <div className="chat-row__avatar">{item.giver.slice(0, 1)}</div>
            <div>
              <strong>{item.giver}</strong>
              <span>
                {item.community} · {item.distance} away
              </span>
            </div>
          </div>
          <div className="item-sheet__top-actions">
            <button
              type="button"
              className={`item-sheet__icon-btn ${saved ? 'item-sheet__icon-btn--saved' : ''}`}
              onClick={() => onToggleSave(item.id)}
              aria-label={saved ? 'Remove from saved' : 'Save item'}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill={saved ? 'currentColor' : 'none'}
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
              </svg>
            </button>
            <button
              type="button"
              className="share-modal__close"
              onClick={onClose}
              aria-label="Close item details"
            >
              ×
            </button>
          </div>
        </div>

        <div className="item-sheet__scroll">
          <div className="item-sheet__media">
            <img src={item.image} alt={item.imageAlt} />
            <span className="item-card__badge">{item.condition}</span>
          </div>

          <div className="item-sheet__content">
            <div className="item-sheet__info">
              <div className="item-sheet__eyebrow">
                {item.postedAgo} · {item.condition} · Free to claim
              </div>
              <h2 id="item-sheet-title">{item.title}</h2>
              <p className="item-sheet__desc">
                In great shape and ready for another home in {item.community}. Available for quick pickup nearby — message {item.giver} to confirm a convenient handover time.
              </p>

              <div className="item-sheet__meta-grid">
                <div className="item-sheet__meta-box">
                  <span>Location</span>
                  <strong>{item.community}</strong>
                </div>
                <div className="item-sheet__meta-box">
                  <span>Distance</span>
                  <strong>{item.distance}</strong>
                </div>
                <div className="item-sheet__meta-box">
                  <span>Condition</span>
                  <strong>{item.condition}</strong>
                </div>
                <div className="item-sheet__meta-box">
                  <span>Pickup</span>
                  <strong>Flexible</strong>
                </div>
              </div>
            </div>

            <div className="item-sheet__actions">
              <button
                type="button"
                className="fs-btn"
                onClick={() => onRequest(item.id)}
              >
                {requested ? 'Requested ✓' : 'Request this item'}
              </button>
              <button
                type="button"
                className="fs-btn fs-btn--outline"
                onClick={() => {
                  onClose();
                  onMessageGiver();
                }}
              >
                Message {item.giver.split(' ')[0]}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
