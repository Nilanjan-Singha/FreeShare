import type { SharedItem } from '../../data/homeContent';

interface HomeItemCardProps {
  item: SharedItem;
  saved: boolean;
  requested: boolean;
  onToggleSave: (id: string) => void;
  onRequest: (id: string) => void;
  onOpenItem?: (item: SharedItem) => void;
}

export function HomeItemCard({
  item,
  saved,
  requested,
  onToggleSave,
  onRequest,
  onOpenItem,
}: HomeItemCardProps) {
  return (
    <article
      className="item-card item-card--clickable"
      onClick={() => onOpenItem?.(item)}
    >
      <div className="item-card__media">
        <img src={item.image} alt={item.imageAlt} loading="lazy" />
        <span className="item-card__badge">{item.condition}</span>
        <button
          type="button"
          className={`item-card__save ${saved ? 'item-card__save--saved' : ''}`}
          onClick={(e) => {
            e.stopPropagation();
            onToggleSave(item.id);
          }}
          aria-label={saved ? 'Remove from saved' : 'Save item'}
          aria-pressed={saved}
        >
          <svg
            width="16"
            height="16"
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
      </div>

      <div className="item-card__body">
        <h3 className="item-card__title">{item.title}</h3>
        <div className="item-card__meta">
          {item.community} · {item.distance} · {item.postedAgo}
        </div>
        <div className="item-card__foot">
          <span className="item-card__giver">by {item.giver}</span>
          <button
            type="button"
            className={`item-card__action ${requested ? 'item-card__action--requested' : ''}`}
            onClick={(e) => {
              e.stopPropagation();
              onRequest(item.id);
            }}
          >
            {requested ? 'Requested' : 'Request'}
          </button>
        </div>
      </div>
    </article>
  );
}
