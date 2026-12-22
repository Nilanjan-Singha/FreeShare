import { useMemo, useState } from 'react';
import {
  BANNER_IMAGES,
  COMMUNITY_SPACES,
  HOME_CATEGORY_TABS,
  POPULAR_CATEGORIES,
  SHARED_ITEMS,
  type AppTab,
  type CommunitySpace,
  type HomeCategoryId,
  type SharedItem,
} from '../data/homeContent';
import {
  AppDock,
  ChatView,
  CommunityView,
  FloatingCart,
  HomeBanner,
  HomeCategoryTabs,
  HomeItemCard,
  HomeNavbar,
  ItemDetailModal,
  NotificationsView,
  ProfileView,
  SettingsView,
  ShareItemModal,
} from '../components/app';
import type { ShareItemPayload } from '../components/app/AppSecondaryViews';
import { CommunityLeaderboard } from '../components/app/CommunityLeaderboard';
import type { AppRoute } from '../hooks/useAppRoute';
import {
  CreatePostModal,
  FeedView,
  INITIAL_FEED_POSTS,
  type FeedCategory,
  type FeedPost,
} from './FeedPage';

interface HomePageProps {
  route: AppRoute;
  onNavigate: (path: string) => void;
}

export function HomePage({ route, onNavigate }: HomePageProps) {
  const [activeCategory, setActiveCategory] = useState<HomeCategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [items, setItems] = useState<SharedItem[]>(SHARED_ITEMS);
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [requestedIds, setRequestedIds] = useState<string[]>([]);
  const [shareOpen, setShareOpen] = useState(false);
  const [postModalOpen, setPostModalOpen] = useState(false);
  const [feedPosts, setFeedPosts] = useState<FeedPost[]>(INITIAL_FEED_POSTS);
  const [communities, setCommunities] = useState<CommunitySpace[]>(COMMUNITY_SPACES);
  const [selectedItem, setSelectedItem] = useState<SharedItem | null>(null);
  const [unreadNotifications, setUnreadNotifications] = useState(2);

  const ownedCommunities = useMemo(
    () => communities.filter((c) => c.isOwner),
    [communities],
  );

  const handleCreateCommunity = (created: CommunitySpace) => {
    setCommunities((prev) => [{ ...created, isOwner: true }, ...prev]);
  };

  const isFeedPage = route.page === 'feed';

  const handlePrimaryAction = () => {
    if (isFeedPage) {
      setPostModalOpen(true);
    } else {
      setShareOpen(true);
    }
  };

  const handlePublishPost = (payload: {
    text: string;
    tag: Exclude<FeedCategory, 'All'>;
    image?: string;
  }) => {
    const newPost: FeedPost = {
      id: `fp-${Date.now()}`,
      author: 'Alex Sharma',
      community: 'Greenwood Society',
      time: 'Just now',
      tag: payload.tag,
      text: payload.text,
      image: payload.image,
      imageAlt: payload.tag,
      likes: 0,
      comments: 0,
    };
    setFeedPosts((prev) => [newPost, ...prev]);
  };

  const activeDockTab: AppTab =
    route.page === 'chat'
      ? 'chat'
      : route.page === 'community' ||
          route.page === 'community-tab' ||
          route.page === 'community-detail'
        ? 'community'
        : route.page === 'profile' || route.page === 'profile-sub'
          ? 'profile'
          : route.page === 'settings'
            ? 'settings'
            : 'home';

  const categoryPageId = route.page === 'category' ? route.categoryId : null;

  const filterItem = (item: SharedItem) => {
    const matchesCategory =
      activeCategory === 'all' || item.category === activeCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.community.toLowerCase().includes(q) ||
      item.giver.toLowerCase().includes(q);
    return matchesCategory && matchesSearch;
  };

  const newArrivals = useMemo(
    () => items.filter((item) => item.section === 'new' && filterItem(item)),
    [items, activeCategory, searchQuery],
  );

  const featuredItems = useMemo(
    () => items.filter((item) => item.section === 'featured' && filterItem(item)),
    [items, activeCategory, searchQuery],
  );

  const popularBooks = useMemo(
    () => items.filter((item) => item.category === 'books'),
    [items],
  );

  const popularKitchen = useMemo(
    () => items.filter((item) => item.category === 'kitchen'),
    [items],
  );

  const nearbyItems = useMemo(
    () => items.filter((item) => item.section === 'nearby' && filterItem(item)),
    [items, activeCategory, searchQuery],
  );

  const categoryPageItems = useMemo(
    () =>
      categoryPageId
        ? items.filter((item) => item.category === categoryPageId)
        : [],
    [items, categoryPageId],
  );

  const activeCategoryMeta = categoryPageId
    ? HOME_CATEGORY_TABS.find((t) => t.id === categoryPageId)
    : null;

  const toggleSave = (id: string) =>
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );

  const toggleRequest = (id: string) =>
    setRequestedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );

  const handleDockSelect = (tab: AppTab) => {
    const map: Record<AppTab, string> = {
      home: '/home',
      chat: '/chat',
      community: '/community',
      profile: '/profile',
      settings: '/settings',
    };
    onNavigate(map[tab]);
  };

  const handleAddItem = (payload: ShareItemPayload) => {
    if (payload.status === 'draft') {
      return;
    }
    const newItem: SharedItem = {
      id: `user-${Date.now()}`,
      title: payload.title,
      category: payload.category,
      condition: payload.condition,
      distance: '0.1 km',
      community: payload.location,
      giver: 'You',
      postedAgo: 'Just now',
      image: payload.imagePreview || BANNER_IMAGES.featured,
      imageAlt: payload.title,
      section: 'new',
      isNew: true,
    };
    setItems((prev) => [newItem, ...prev]);
    setActiveCategory('all');
    onNavigate('/home');
  };

  return (
    <div className={`app-shell ${route.page === 'chat' ? 'app-shell--chat' : ''}`}>
      <HomeNavbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onNavigate={onNavigate}
        onOpenShare={handlePrimaryAction}
        showSearch={route.page === 'home'}
        feedActive={isFeedPage}
        leaderboardActive={route.page === 'leaderboard'}
        notificationsActive={route.page === 'notifications'}
        settingsActive={route.page === 'settings'}
        unreadNotifications={unreadNotifications}
      />

      {route.page === 'category' && categoryPageId ? (
        <main className="app-container app-view">
          <a
            href="/home"
            className="profile-view-all"
            style={{ marginBottom: 16 }}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/home');
            }}
          >
            <span aria-hidden="true">←</span> Back to home
          </a>

          <div className="category-page-hero">
            <div>
              <span
                className="home-banner__pill"
                style={{
                  background: '#ffffff',
                  color: 'var(--fs-green)',
                  marginBottom: 10,
                }}
              >
                Category
              </span>
              <h1 className="app-view__title">{activeCategoryMeta?.label}</h1>
              <p className="app-view__subtitle" style={{ marginBottom: 0 }}>
                {categoryPageItems.length}{' '}
                {categoryPageItems.length === 1 ? 'item' : 'items'} available in your nearby communities.
              </p>
            </div>
            <button
              type="button"
              className="fs-btn"
              onClick={() => setShareOpen(true)}
            >
              + Share in {activeCategoryMeta?.label}
            </button>
          </div>

          {categoryPageItems.length > 0 ? (
            <div className="home-grid">
              {categoryPageItems.map((item) => (
                <HomeItemCard
                  key={item.id}
                  item={item}
                  saved={savedIds.includes(item.id)}
                  requested={requestedIds.includes(item.id)}
                  onToggleSave={toggleSave}
                  onRequest={toggleRequest}
                  onOpenItem={setSelectedItem}
                />
              ))}
            </div>
          ) : (
            <div className="home-empty">
              No items shared in {activeCategoryMeta?.label} yet. Be the first to pass one on!
            </div>
          )}
        </main>
      ) : null}

      {route.page === 'home' ? (
        <main className="app-container">
          <HomeBanner
            variant="dark"
            pill="Give → Discover → Pass it on"
            title="Find something useful around the corner."
            description="Good things shared by neighbours, classmates, and clubs within walking distance."
            ctaLabel="Share an item"
            onCtaClick={() => setShareOpen(true)}
            image={BANNER_IMAGES.featured}
            imageAlt="Someone photographing a wooden stool and books at home"
          />

          <HomeCategoryTabs
            activeCategory={activeCategory}
            onSelectCategory={setActiveCategory}
          />

          <div className="home-section-head">
            <h2>Newly arrived</h2>
            <span>
              {newArrivals.length}{' '}
              {newArrivals.length === 1 ? 'item' : 'items'} posted recently
            </span>
          </div>

          {newArrivals.length > 0 ? (
            <div className="home-grid">
              {newArrivals.map((item) => (
                <HomeItemCard
                  key={item.id}
                  item={item}
                  saved={savedIds.includes(item.id)}
                  requested={requestedIds.includes(item.id)}
                  onToggleSave={toggleSave}
                  onRequest={toggleRequest}
                  onOpenItem={setSelectedItem}
                />
              ))}
            </div>
          ) : (
            <div className="home-empty">
              No newly arrived items in this category yet.
            </div>
          )}

          <div className="home-section-head" style={{ marginTop: 44 }}>
            <h2>Featured items</h2>
            <span>
              {featuredItems.length}{' '}
              {featuredItems.length === 1 ? 'pick' : 'picks'} from your neighbourhood
            </span>
          </div>

          {featuredItems.length > 0 ? (
            <div className="home-featured-grid">
              {featuredItems.map((item) => (
                <article
                  key={item.id}
                  className="featured-card item-card--clickable"
                  onClick={() => setSelectedItem(item)}
                >
                  <div className="featured-card__media">
                    <img src={item.image} alt={item.imageAlt} loading="lazy" />
                    <span className="featured-card__pill">Featured</span>
                  </div>
                  <div className="featured-card__body">
                    <div className="featured-card__meta">
                      {item.condition} · {item.distance} · {item.postedAgo}
                    </div>
                    <h3>{item.title}</h3>
                    <p>{item.community} · shared by {item.giver}</p>
                    <div className="featured-card__actions">
                      <button
                        type="button"
                        className={`item-card__action ${requestedIds.includes(item.id) ? 'item-card__action--requested' : ''}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleRequest(item.id);
                        }}
                      >
                        {requestedIds.includes(item.id) ? 'Requested' : 'Request'}
                      </button>
                      <button
                        type="button"
                        className="community-share-btn"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleSave(item.id);
                        }}
                      >
                        {savedIds.includes(item.id) ? 'Saved' : 'Save'}
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="home-empty">
              No featured items match your filter right now.
            </div>
          )}

          <div className="home-section-head" style={{ marginTop: 44 }}>
            <h2>Popular categories</h2>
            <span>Open any category page</span>
          </div>

          <div className="home-popular-grid">
            {POPULAR_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={`popular-cat-card popular-cat-card--${cat.tone}`}
                onClick={() => onNavigate(`/category/${cat.id}`)}
              >
                <div className="popular-cat-card__info">
                  <strong>{cat.label}</strong>
                  <span>{cat.count}</span>
                </div>
                <img src={cat.image} alt={cat.label} />
              </button>
            ))}
          </div>

          <div className="home-section-head" style={{ marginTop: 40 }}>
            <h2>Books &amp; learning picks</h2>
            <a
              href="/category/books"
              className="profile-view-all"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/category/books');
              }}
            >
              See all <span aria-hidden="true">→</span>
            </a>
          </div>
          <div className="home-grid">
            {popularBooks.map((item) => (
              <HomeItemCard
                key={`books-${item.id}`}
                item={item}
                saved={savedIds.includes(item.id)}
                requested={requestedIds.includes(item.id)}
                onToggleSave={toggleSave}
                onRequest={toggleRequest}
                onOpenItem={setSelectedItem}
              />
            ))}
          </div>

          <div className="home-section-head" style={{ marginTop: 40 }}>
            <h2>Kitchen &amp; dining picks</h2>
            <a
              href="/category/kitchen"
              className="profile-view-all"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/category/kitchen');
              }}
            >
              See all <span aria-hidden="true">→</span>
            </a>
          </div>
          <div className="home-grid">
            {popularKitchen.map((item) => (
              <HomeItemCard
                key={`kitchen-${item.id}`}
                item={item}
                saved={savedIds.includes(item.id)}
                requested={requestedIds.includes(item.id)}
                onToggleSave={toggleSave}
                onRequest={toggleRequest}
                onOpenItem={setSelectedItem}
              />
            ))}
          </div>

          <HomeBanner
            variant="sage"
            pill="Community spotlight"
            title="Hosting a clean-out this weekend?"
            description="Start a sharing drive inside your society, hostel, or campus so useful items find their next home fast."
            ctaLabel="Start a drive"
            onCtaClick={() => setShareOpen(true)}
            image={BANNER_IMAGES.community}
            imageAlt="Residents spending time together in a sunlit courtyard"
          />

          <div className="home-section-head">
            <h2>More from nearby communities</h2>
            <span>
              {nearbyItems.length}{' '}
              {nearbyItems.length === 1 ? 'item' : 'items'}
            </span>
          </div>

          {nearbyItems.length > 0 ? (
            <div className="home-grid">
              {nearbyItems.map((item) => (
                <HomeItemCard
                  key={item.id}
                  item={item}
                  saved={savedIds.includes(item.id)}
                  requested={requestedIds.includes(item.id)}
                  onToggleSave={toggleSave}
                  onRequest={toggleRequest}
                  onOpenItem={setSelectedItem}
                />
              ))}
            </div>
          ) : (
            <div className="home-empty">
              Nothing more in this category right now. Check back soon or share one yourself!
            </div>
          )}
        </main>
      ) : null}

      {route.page === 'chat' ? <ChatView /> : null}
      {route.page === 'feed' ? <FeedView posts={feedPosts} /> : null}
      {route.page === 'leaderboard' ? (
        <main className="app-container app-view">
          <CommunityLeaderboard
            title="Top FreeSharers"
            subtitle="December 2026 · Across all communities"
            scope="global"
            plain
          />
        </main>
      ) : null}
      {route.page === 'community' ||
      route.page === 'community-tab' ||
      route.page === 'community-detail' ? (
        <CommunityView
          selectedCommunityId={
            route.page === 'community-detail' ? route.communityId : null
          }
          communities={communities}
          onCreateCommunity={handleCreateCommunity}
          items={items}
          savedIds={savedIds}
          requestedIds={requestedIds}
          onToggleSave={toggleSave}
          onRequest={toggleRequest}
          onOpenItem={setSelectedItem}
          onOpenShare={() => setShareOpen(true)}
          onNavigate={onNavigate}
        />
      ) : null}
      {route.page === 'profile' ? (
        <ProfileView
          savedCount={savedIds.length}
          ownedCommunities={ownedCommunities}
          onNavigate={onNavigate}
        />
      ) : null}
      {route.page === 'profile-sub' ? (
        <ProfileView
          key={route.sub}
          savedCount={savedIds.length}
          ownedCommunities={ownedCommunities}
          initialSubPage={route.sub}
          onNavigate={onNavigate}
        />
      ) : null}
      {route.page === 'notifications' ? (
        <NotificationsView
          unreadCount={unreadNotifications}
          onMarkAllRead={() => setUnreadNotifications(0)}
          onClearUnread={() =>
            setUnreadNotifications((count) => Math.max(0, count - 1))
          }
        />
      ) : null}
      {route.page === 'settings' ? <SettingsView /> : null}

      <AppDock
        activeTab={activeDockTab}
        onSelectTab={handleDockSelect}
        onOpenShare={handlePrimaryAction}
        isFeedPage={isFeedPage}
      />

      <FloatingCart
        requestedItems={items.filter((item) => requestedIds.includes(item.id))}
        savedItems={items.filter((item) => savedIds.includes(item.id))}
        onRemove={toggleRequest}
        onRemoveSaved={toggleSave}
        onRequest={toggleRequest}
        onMessageGiver={() => onNavigate('/chat')}
      />

      <CreatePostModal
        open={postModalOpen}
        onClose={() => setPostModalOpen(false)}
        onPublish={handlePublishPost}
      />

      <ItemDetailModal
        item={selectedItem}
        saved={selectedItem ? savedIds.includes(selectedItem.id) : false}
        requested={selectedItem ? requestedIds.includes(selectedItem.id) : false}
        onClose={() => setSelectedItem(null)}
        onToggleSave={toggleSave}
        onRequest={toggleRequest}
        onMessageGiver={() => onNavigate('/chat')}
      />

      <ShareItemModal
        open={shareOpen}
        onClose={() => setShareOpen(false)}
        onSubmit={handleAddItem}
      />
    </div>
  );
}
