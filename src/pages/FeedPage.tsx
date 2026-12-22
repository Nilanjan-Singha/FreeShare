import { useState, type FormEvent } from 'react';
import communityDrivesImg from '../assets/landing/more-ways-community-drives.jpg';
import communityNeighbourhoodsImg from '../assets/landing/community-neighbourhoods.jpg';
import communityCollegesImg from '../assets/landing/community-colleges.jpg';
import howPassItOnImg from '../assets/landing/how-pass-it-on.jpg';

export type FeedCategory = 'All' | 'Drive' | 'Event' | 'Handover' | 'Eco win';

export interface FeedPost {
  id: string;
  author: string;
  community: string;
  time: string;
  tag: Exclude<FeedCategory, 'All'>;
  text: string;
  image?: string;
  imageAlt?: string;
  likes: number;
  comments: number;
}

export const INITIAL_FEED_POSTS: FeedPost[] = [
  {
    id: 'fp1',
    author: 'Greenwood Society Team',
    community: 'Greenwood Society',
    time: '2h ago',
    tag: 'Drive',
    text: 'Over 45 neighbours joined our Saturday clean-out & collection drive! We gathered 18 boxes of books, clothes, and kitchenware and passed them straight to local families and hostel students.',
    image: communityDrivesImg,
    imageAlt: 'Volunteers collecting items during a community drive',
    likes: 48,
    comments: 9,
  },
  {
    id: 'fp2',
    author: 'Ananya R.',
    community: 'Indiranagar',
    time: '5h ago',
    tag: 'Handover',
    text: 'Passed on my entire semester paperback stack to a junior across the street today. Feels way better than leaving them gathering dust in a cupboard.',
    image: howPassItOnImg,
    imageAlt: 'Two smiling neighbours handing over a box',
    likes: 31,
    comments: 4,
  },
  {
    id: 'fp3',
    author: 'North Campus Circle',
    community: 'Colleges & hostels',
    time: '1d ago',
    tag: 'Event',
    text: 'Afternoon sketching & swap meetup on the main lawn! Students traded notebooks, study lamps, and bike locks before exams.',
    image: communityCollegesImg,
    imageAlt: 'Students gathered on a campus lawn',
    likes: 62,
    comments: 12,
  },
  {
    id: 'fp4',
    author: 'Meera K.',
    community: 'Palm Meadows',
    time: '2d ago',
    tag: 'Eco win',
    text: 'Our courtyard sharing bench just crossed 50 reused items this month! Small habits with familiar faces really add up.',
    image: communityNeighbourhoodsImg,
    imageAlt: 'Residents spending time together in a sunlit courtyard',
    likes: 74,
    comments: 15,
  },
];

const FEED_FILTERS: FeedCategory[] = ['All', 'Drive', 'Event', 'Handover', 'Eco win'];

export function CreatePostModal({
  open,
  onClose,
  onPublish,
}: {
  open: boolean;
  onClose: () => void;
  onPublish: (payload: {
    text: string;
    tag: Exclude<FeedCategory, 'All'>;
    image?: string;
  }) => void;
}) {
  const [text, setText] = useState('');
  const [tag, setTag] = useState<Exclude<FeedCategory, 'All'>>('Eco win');
  const [image, setImage] = useState<string | undefined>(undefined);

  if (!open) return null;

  const handleFile = (file?: File | null) => {
    if (!file) return;
    setImage(URL.createObjectURL(file));
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const cleaned = text.trim();
    if (!cleaned) return;
    onPublish({ text: cleaned, tag, image });
    setText('');
    setTag('Eco win');
    setImage(undefined);
    onClose();
  };

  return (
    <div
      className="share-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="create-post-title"
      onClick={onClose}
    >
      <div className="share-modal share-modal--wide" onClick={(e) => e.stopPropagation()}>
        <div className="share-modal__header">
          <div>
            <h3 id="create-post-title">Create a community post</h3>
            <p>Share a drive, event, handover, or sustainability win.</p>
          </div>
          <button
            type="button"
            className="share-modal__close"
            onClick={onClose}
            aria-label="Close modal"
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="share-modal__form">
          <div className="share-modal__field">
            <label htmlFor="post-text">What did you or your community do?</label>
            <textarea
              id="post-text"
              rows={4}
              placeholder="Tell neighbours about a clean-up drive, meetup, or item handover…"
              value={text}
              onChange={(e) => setText(e.target.value)}
              required
            />
          </div>

          <div className="share-modal__field">
            <label>Category tag</label>
            <div className="feed-composer__tags">
              {(['Drive', 'Event', 'Handover', 'Eco win'] as const).map((item) => (
                <button
                  key={item}
                  type="button"
                  className={`feed-tag-btn ${tag === item ? 'feed-tag-btn--active' : ''}`}
                  onClick={() => setTag(item)}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="share-modal__field">
            <label>Add photo (optional)</label>
            {image ? (
              <div className="share-upload__preview" style={{ height: 180 }}>
                <img src={image} alt="Post preview" />
                <button
                  type="button"
                  onClick={() => setImage(undefined)}
                  aria-label="Remove photo"
                >
                  Remove
                </button>
              </div>
            ) : (
              <label className="share-upload__btn" style={{ minHeight: 74, flexDirection: 'row' }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="2" />
                  <circle cx="8.5" cy="8.5" r="1.5" />
                  <path d="m21 15-5-5L5 21" />
                </svg>
                <span>Upload photo from gallery</span>
                <input
                  type="file"
                  accept="image/*"
                  hidden
                  onChange={(e) => handleFile(e.target.files?.[0])}
                />
              </label>
            )}
          </div>

          <div className="share-modal__actions">
            <button
              type="button"
              className="fs-btn fs-btn--outline"
              style={{ minHeight: 42, padding: '0 20px', fontSize: 14 }}
              onClick={onClose}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="fs-btn"
              style={{ minHeight: 42, padding: '0 22px', fontSize: 14 }}
            >
              Publish post
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export function FeedView({ posts }: { posts: FeedPost[] }) {
  const [filter, setFilter] = useState<FeedCategory>('All');
  const [likedIds, setLikedIds] = useState<string[]>([]);

  const toggleLike = (id: string) =>
    setLikedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );

  const visiblePosts =
    filter === 'All' ? posts : posts.filter((post) => post.tag === filter);

  return (
    <div className="app-container app-view feed-page">
      <h1 className="app-view__title">Community feed</h1>
      <p className="app-view__subtitle">
        Stories of drives, handovers, events, and everyday sustainability wins nearby.
      </p>

      {/* Filter Pills */}
      <div className="home-tabs feed-filters" role="tablist" aria-label="Filter feed posts">
        {FEED_FILTERS.map((item) => (
          <button
            key={item}
            type="button"
            role="tab"
            aria-selected={filter === item}
            className={`home-tab ${filter === item ? 'home-tab--active' : ''}`}
            onClick={() => setFilter(item)}
          >
            {item === 'All' ? 'All posts' : item}
          </button>
        ))}
      </div>

      {/* Feed Cards */}
      <div className="feed-list">
        {visiblePosts.map((post) => {
          const isLiked = likedIds.includes(post.id);
          return (
            <article key={post.id} className="feed-card">
              <div className="feed-card__head">
                <div className="chat-row__avatar">{post.author.slice(0, 1)}</div>
                <div className="feed-card__author">
                  <strong>{post.author}</strong>
                  <span>
                    {post.community} · {post.time}
                  </span>
                </div>
                <span className="feed-card__tag">{post.tag}</span>
              </div>

              <p className="feed-card__text">{post.text}</p>

              {post.image ? (
                <div className="feed-card__media">
                  <img src={post.image} alt={post.imageAlt || post.author} loading="lazy" />
                </div>
              ) : null}

              <div className="feed-card__actions">
                <button
                  type="button"
                  className={`feed-action-btn ${isLiked ? 'feed-action-btn--liked' : ''}`}
                  onClick={() => toggleLike(post.id)}
                >
                  <svg
                    width="17"
                    height="17"
                    viewBox="0 0 24 24"
                    fill={isLiked ? 'currentColor' : 'none'}
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                  </svg>
                  <span>{post.likes + (isLiked ? 1 : 0)}</span>
                </button>
                <button type="button" className="feed-action-btn">
                  <svg
                    width="17"
                    height="17"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                  </svg>
                  <span>{post.comments}</span>
                </button>
                <button type="button" className="feed-action-btn">
                  <svg
                    width="17"
                    height="17"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
                    <polyline points="16 6 12 2 8 6" />
                    <line x1="12" x2="12" y1="2" y2="15" />
                  </svg>
                  <span>Share</span>
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
