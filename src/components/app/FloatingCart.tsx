import { useState } from 'react';
import type { SharedItem } from '../../data/homeContent';

type PopoverTab = 'wishlist' | 'requested';

interface FloatingCartProps {
  requestedItems: SharedItem[];
  savedItems: SharedItem[];
  onRemove: (id: string) => void;
  onRemoveSaved: (id: string) => void;
  onRequest: (id: string) => void;
  onMessageGiver: () => void;
}

export function FloatingCart({
  requestedItems,
  savedItems,
  onRemove,
  onRemoveSaved,
  onRequest,
  onMessageGiver,
}: FloatingCartProps) {
  const [open, setOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<PopoverTab>('wishlist');

  const requestedIdSet = new Set(requestedItems.map((i) => i.id));
  const uniqueTotal = new Set([
    ...savedItems.map((i) => i.id),
    ...requestedItems.map((i) => i.id),
  ]).size;
  const unrequestedSaved = savedItems.filter((i) => !requestedIdSet.has(i.id));

  return (
    <>
      {open ? (
        <aside
          className="cart-popover"
          role="dialog"
          aria-label="Wishlist and requested items"
        >
          <div className="cart-popover__head">
            <div>
              <h3>Your picks</h3>
              <p>
                {savedItems.length} wishlisted · {requestedItems.length} requested
              </p>
            </div>
            <button
              type="button"
              className="share-modal__close"
              onClick={() => setOpen(false)}
              aria-label="Close panel"
            >
              ×
            </button>
          </div>

          <div className="cart-popover__tabs" role="tablist" aria-label="Filter your picks">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'wishlist'}
              className={`cart-popover__tab ${activeTab === 'wishlist' ? 'is-active' : ''}`}
              onClick={() => setActiveTab('wishlist')}
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill={activeTab === 'wishlist' ? 'currentColor' : 'none'}
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8Z" />
              </svg>
              Wishlist ({savedItems.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'requested'}
              className={`cart-popover__tab ${activeTab === 'requested' ? 'is-active' : ''}`}
              onClick={() => setActiveTab('requested')}
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
                <path d="M3 6h18" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
              Requested ({requestedItems.length})
            </button>
          </div>

          <div className="cart-popover__body">
            {activeTab === 'wishlist' ? (
              savedItems.length > 0 ? (
                <div className="profile-list">
                  {savedItems.map((item) => {
                    const isRequested = requestedIdSet.has(item.id);
                    return (
                      <div key={item.id} className="profile-list-row cart-popover__row">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="profile-list-row__thumb"
                        />
                        <div className="profile-list-row__content">
                          <strong>{item.title}</strong>
                          <span>
                            by {item.giver} · {item.distance}
                          </span>
                        </div>
                        <button
                          type="button"
                          className={`cart-request-btn ${isRequested ? 'is-requested' : ''}`}
                          onClick={() => onRequest(item.id)}
                          aria-label={
                            isRequested
                              ? `Cancel request for ${item.title}`
                              : `Request ${item.title}`
                          }
                        >
                          {isRequested ? 'Requested' : 'Request'}
                        </button>
                        <button
                          type="button"
                          className="cart-remove-btn"
                          onClick={() => onRemoveSaved(item.id)}
                          aria-label={`Remove ${item.title} from wishlist`}
                        >
                          ×
                        </button>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="cart-popover__empty">
                  No wishlisted items yet — tap the <strong>heart</strong> on any item to save it here.
                </div>
              )
            ) : requestedItems.length > 0 ? (
              <div className="profile-list">
                {requestedItems.map((item) => (
                  <div key={item.id} className="profile-list-row cart-popover__row">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="profile-list-row__thumb"
                    />
                    <div className="profile-list-row__content">
                      <strong>{item.title}</strong>
                      <span>
                        by {item.giver} · {item.distance}
                      </span>
                    </div>
                    <button
                      type="button"
                      className="cart-remove-btn"
                      onClick={() => onRemove(item.id)}
                      aria-label={`Remove ${item.title}`}
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="cart-popover__empty">
                No items requested yet — tap <strong>Request</strong> on any item to add it here.
              </div>
            )}
          </div>

          {activeTab === 'wishlist' && unrequestedSaved.length > 0 ? (
            <div className="cart-popover__foot">
              <button
                type="button"
                className="fs-btn"
                style={{ width: '100%', justifyContent: 'center', minHeight: 40, fontSize: 14 }}
                onClick={() => {
                  unrequestedSaved.forEach((item) => onRequest(item.id));
                  setActiveTab('requested');
                }}
              >
                Request all ({unrequestedSaved.length})
              </button>
            </div>
          ) : null}

          {activeTab === 'requested' && requestedItems.length > 0 ? (
            <div className="cart-popover__foot">
              <button
                type="button"
                className="fs-btn"
                style={{ width: '100%', justifyContent: 'center', minHeight: 40, fontSize: 14 }}
                onClick={() => {
                  setOpen(false);
                  onMessageGiver();
                }}
              >
                Message givers
              </button>
            </div>
          ) : null}
        </aside>
      ) : null}

      <button
        type="button"
        className="floating-cart-btn"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={`Wishlist (${savedItems.length}) and requested items (${requestedItems.length})`}
        aria-expanded={open}
        title="Wishlist & requested items"
      >
        {open ? (
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        ) : (
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8Z" />
          </svg>
        )}
        {uniqueTotal > 0 ? (
          <span className="floating-cart-badge">{uniqueTotal}</span>
        ) : null}
      </button>
    </>
  );
}
