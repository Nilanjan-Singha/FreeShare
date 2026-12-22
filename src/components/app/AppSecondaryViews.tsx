import { useState, type FormEvent } from 'react';
import {
  CHAT_THREADS,
  COMMUNITY_DRIVES,
  COMMUNITY_SPACES,
  HOME_CATEGORY_TABS,
  KARMA_HISTORY,
  MY_LISTINGS,
  MY_REQUESTS,
  PROFILE_BADGES,
  PROFILE_STATS,
  type CommunitySpace,
  type HomeCategoryId,
  type SharedItem,
} from '../../data/homeContent';
import { HomeItemCard } from './HomeItemCard';
import { CommunityLeaderboard } from './CommunityLeaderboard';

interface ChatMessage {
  id: string;
  sender: 'them' | 'me';
  text?: string;
  image?: string;
  time: string;
}

type ChatFilterTab = 'inbox' | 'requests' | 'received';

const AVATAR_TONES = [
  { bg: '#E9F0E5', fg: '#1B3A2D' },
  { bg: '#E8EFF8', fg: '#234A7C' },
  { bg: '#F7EFE4', fg: '#7A4B18' },
  { bg: '#F4EAEF', fg: '#6B2F4D' },
];

const INITIAL_MESSAGES: Record<string, ChatMessage[]> = {
  t1: [
    {
      id: 'm1',
      sender: 'them',
      text: 'Hi! Are the paperback books still available?',
      time: '5:32 pm',
    },
    {
      id: 'm2',
      sender: 'me',
      text: 'Yes, all 6 are ready to go! Happy to pass them on today.',
      time: '5:40 pm',
    },
    {
      id: 'm3',
      sender: 'them',
      text: 'Happy to hand these over around 6 pm by the gate!',
      time: '5:48 pm',
    },
  ],
  t2: [
    {
      id: 'm4',
      sender: 'them',
      text: 'It’s still available — feel free to drop by tomorrow morning.',
      time: '11:15 am',
    },
  ],
  t3: [
    {
      id: 'm5',
      sender: 'them',
      text: 'Thanks so much for passing this on, it looks lovely!',
      time: 'Yesterday',
    },
  ],
};

function getInitials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

export function ChatView() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [activeFilter, setActiveFilter] = useState<ChatFilterTab>('inbox');
  const [searchTerm, setSearchTerm] = useState('');
  const [readIds, setReadIds] = useState<string[]>([]);
  const [messagesByThread, setMessagesByThread] =
    useState<Record<string, ChatMessage[]>>(INITIAL_MESSAGES);
  const [draft, setDraft] = useState('');

  const filteredThreads = CHAT_THREADS.filter((thread) => {
    const q = searchTerm.trim().toLowerCase();
    const matchesQuery =
      !q ||
      thread.name.toLowerCase().includes(q) ||
      thread.preview.toLowerCase().includes(q) ||
      thread.item.toLowerCase().includes(q);
    if (!matchesQuery) return false;

    if (activeFilter === 'requests') return thread.id === 't1' || thread.id === 't2';
    if (activeFilter === 'received') return thread.id === 't3';
    return true;
  });

  const activeThread = CHAT_THREADS.find((t) => t.id === selectedId) ?? null;
  const activeIndex = CHAT_THREADS.findIndex((t) => t.id === selectedId);
  const activeTone = AVATAR_TONES[(activeIndex >= 0 ? activeIndex : 0) % AVATAR_TONES.length];
  const activeMessages = selectedId ? messagesByThread[selectedId] ?? [] : [];

  const handleSelectThread = (id: string) => {
    setSelectedId(id);
    setReadIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const handleSend = (event: FormEvent) => {
    event.preventDefault();
    if (!selectedId) return;
    const text = draft.trim();
    if (!text) return;

    const newMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: 'me',
      text,
      time: 'Just now',
    };

    setMessagesByThread((prev) => ({
      ...prev,
      [selectedId]: [...(prev[selectedId] ?? []), newMsg],
    }));
    setDraft('');
  };

  const handleAttachImage = (file?: File) => {
    if (!file || !selectedId) return;
    const url = URL.createObjectURL(file);
    const newMsg: ChatMessage = {
      id: `img-${Date.now()}`,
      sender: 'me',
      image: url,
      time: 'Just now',
    };
    setMessagesByThread((prev) => ({
      ...prev,
      [selectedId]: [...(prev[selectedId] ?? []), newMsg],
    }));
  };

  const tabs: { id: ChatFilterTab; label: string }[] = [
    { id: 'inbox', label: 'Inbox' },
    { id: 'requests', label: 'Requests' },
    { id: 'received', label: 'Received' },
  ];

  return (
    <div className={`chat-shell chat-shell--full ${activeThread ? 'chat-shell--active' : ''}`}>
      <aside className="chat-sidebar" aria-label="Conversations">
        <div className="chat-sidebar__top">
          <div className="chat-sidebar__search-row">
            <label className="chat-search-box" aria-label="Search conversations">
              <svg
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#8A8A92"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="M20 20l-3.5-3.5" />
              </svg>
              <input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search"
              />
            </label>
          </div>

          <div className="chat-filter-tabs" role="tablist" aria-label="Conversation filters">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeFilter === tab.id}
                className={`chat-filter-tab ${activeFilter === tab.id ? 'is-active' : ''}`}
                onClick={() => setActiveFilter(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="chat-sidebar__list">
          {filteredThreads.length > 0 ? (
            filteredThreads.map((thread, idx) => {
              const isSelected = thread.id === selectedId;
              const tone = AVATAR_TONES[idx % AVATAR_TONES.length];
              const unreadCount =
                thread.unread && !readIds.includes(thread.id) && !isSelected
                  ? thread.unread
                  : 0;
              return (
                <button
                  key={thread.id}
                  type="button"
                  className={`chat-row ${isSelected ? 'chat-row--selected' : ''}`}
                  onClick={() => handleSelectThread(thread.id)}
                >
                  <div
                    className="chat-row__avatar"
                    style={{ background: tone.bg, color: tone.fg }}
                  >
                    {getInitials(thread.name)}
                  </div>
                  <div className="chat-row__content">
                    <div className="chat-row__top">
                      <strong>{thread.name}</strong>
                      <span className="chat-row__time">{thread.time}</span>
                    </div>
                    <div className="chat-row__bottom">
                      <div className="chat-row__preview">{thread.preview}</div>
                      {unreadCount > 0 ? (
                        <span className="chat-row__badge">{unreadCount}</span>
                      ) : null}
                    </div>
                  </div>
                </button>
              );
            })
          ) : (
            <div className="chat-sidebar__empty">
              No matching conversations.
            </div>
          )}
        </div>
      </aside>

      <section className="chat-main" aria-label="Active conversation">
        {activeThread ? (
          <>
            <div className="chat-main__head">
              <div className="chat-main__head-left">
                <button
                  type="button"
                  className="chat-main__back"
                  onClick={() => setSelectedId(null)}
                  aria-label="Back to conversations"
                >
                  ←
                </button>
                <div
                  className="chat-row__avatar"
                  style={{ background: activeTone.bg, color: activeTone.fg }}
                >
                  {getInitials(activeThread.name)}
                </div>
                <div className="chat-main__identity">
                  <strong>{activeThread.name}</strong>
                  <span>
                    {activeThread.community} · {activeThread.item}
                  </span>
                </div>
              </div>

              <div className="chat-main__head-actions">
                <span className="chat-head-pill" title="Active listing thread">
                  {activeThread.item}
                </span>
                <button
                  type="button"
                  className="chat-head-icon-btn"
                  aria-label="Conversation info"
                  title="Conversation details"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="12" cy="8" r="4" />
                    <path d="M4.5 20c0-3.6 3.4-6 7.5-6s7.5 2.4 7.5 6" />
                  </svg>
                </button>
              </div>
            </div>

            <div className="chat-main__messages">
              <div className="chat-stream-pill">{activeThread.item} · Pickup chat</div>
              <div className="chat-stream-pill chat-stream-pill--date">Today</div>

              {activeMessages.map((msg) => (
                <div
                  key={msg.id}
                  className={`chat-msg-row ${msg.sender === 'me' ? 'chat-msg-row--me' : 'chat-msg-row--them'}`}
                >
                  {msg.sender === 'them' ? (
                    <div
                      className="chat-msg-avatar"
                      style={{ background: activeTone.bg, color: activeTone.fg }}
                      aria-hidden="true"
                    >
                      {getInitials(activeThread.name)}
                    </div>
                  ) : null}

                  <div className="chat-msg-stack">
                    {msg.image ? (
                      <div className={`chat-bubble chat-bubble--media ${msg.sender === 'me' ? 'chat-bubble--me' : 'chat-bubble--them'}`}>
                        <img src={msg.image} alt="Shared attachment" />
                      </div>
                    ) : (
                      <div
                        className={`chat-bubble ${msg.sender === 'me' ? 'chat-bubble--me' : 'chat-bubble--them'}`}
                      >
                        <p>{msg.text}</p>
                      </div>
                    )}
                    <span className="chat-msg-time">{msg.time}</span>
                  </div>

                  {msg.sender === 'me' ? (
                    <div
                      className="chat-msg-avatar chat-msg-avatar--me"
                      aria-hidden="true"
                    >
                      AS
                    </div>
                  ) : null}
                </div>
              ))}
            </div>

            <form className="chat-main__composer" onSubmit={handleSend}>
              <div className="chat-composer-pill">
                <button
                  type="button"
                  className="chat-composer-icon"
                  aria-label="Add emoji"
                  title="Emoji"
                  onClick={() => setDraft((prev) => `${prev}${prev ? ' ' : ''}😊`)}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M8.5 14.5s1.3 2 3.5 2 3.5-2 3.5-2" />
                    <circle cx="9.5" cy="9.5" r=".7" fill="currentColor" stroke="none" />
                    <circle cx="14.5" cy="9.5" r=".7" fill="currentColor" stroke="none" />
                  </svg>
                </button>
                <input
                  type="text"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder="Send a message"
                />
                <label className="chat-composer-icon" title="Attach image" aria-label="Attach image">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="3" y="3" width="18" height="18" rx="3" />
                    <circle cx="8.5" cy="8.5" r="1.5" />
                    <path d="m21 15-5-5L5 21" />
                  </svg>
                  <input
                    type="file"
                    accept="image/*"
                    hidden
                    onChange={(e) => {
                      handleAttachImage(e.target.files?.[0]);
                      e.target.value = '';
                    }}
                  />
                </label>
              </div>
              <button
                type="submit"
                className="chat-send-circle"
                aria-label="Send message"
                title="Send"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m22 2-7 20-4-9-9-4Z" />
                  <path d="M22 2 11 13" />
                </svg>
              </button>
            </form>
          </>
        ) : (
          <div className="chat-main__empty">
            <div className="chat-main__empty-icon" aria-hidden="true">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2Z" />
              </svg>
            </div>
            <h3>Your chats will appear here</h3>
            <p>Select a conversation on the left or start a new chat with a neighbour.</p>
          </div>
        )}
      </section>
    </div>
  );
}

function ProfileStatIcon({ id }: { id: string }) {
  if (id === 'shared') {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
        <path d="m3.3 7 8.7 5 8.7-5M12 22V12" />
      </svg>
    );
  }
  if (id === 'received') {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
      </svg>
    );
  }
  if (id === 'karma') {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z" />
      </svg>
    );
  }
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}

function BadgeGlyph({ id }: { id: string }) {
  if (id === 'first-share') {
    return (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12.5 2c1 3.8 5 5.4 5 10a5.5 5.5 0 1 1-11 0c0-2.6 1.2-4.6 2.8-6.2.1 1.7.9 2.7 1.9 3.1C11 6.7 11.4 4.1 12.5 2Z"
          fill="#FF9F1C"
        />
        <path
          d="M12 10.5c1.1 1.4 2.5 2.4 2.5 4.2a2.5 2.5 0 1 1-5 0c0-1.3.8-2.4 2.5-4.2Z"
          fill="#FFE169"
        />
      </svg>
    );
  }
  if (id === 'kind-neighbour') {
    return (
      <svg width="42" height="42" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="2.5" y="6" width="19" height="13" rx="2.5" fill="#F4F5F7" />
        <path d="M3 7l9 6.5L21 7" stroke="#D5D8DE" strokeWidth="1.6" />
        <path
          d="M12 13.8c-1.8-1.4-3-2.5-3-3.8a1.7 1.7 0 0 1 3-1 1.7 1.7 0 0 1 3 1c0 1.3-1.2 2.4-3 3.8Z"
          fill="#FF5A5F"
        />
      </svg>
    );
  }
  if (id === 'eco-hero') {
    return (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M18.5 3.5c-5.8.2-10.8 2.8-12.5 8.8-.8 2.9 0 5.3 1.4 6.7 2.4.7 5.7.2 8.4-2.5 3.1-3.1 3.7-8.4 2.7-13Z"
          fill="#D9FF9F"
        />
        <path d="M6 19.5c2.2-3.4 5.5-6.6 10-9" stroke="#244B3A" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    );
  }
  if (id === 'book-sharer') {
    return (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="4" y="4.5" width="16" height="5" rx="1.5" fill="#FFF3D6" />
        <rect x="5" y="10.2" width="14" height="5" rx="1.5" fill="#FFD166" />
        <rect x="3.5" y="15.8" width="17" height="4.5" rx="1.5" fill="#FFF3D6" />
      </svg>
    );
  }
  if (id === 'community-host') {
    return (
      <svg width="42" height="42" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M3.5 17.5L2.5 7.5l5.2 4.2L12 5.5l4.3 6.2 5.2-4.2-1 10H3.5Z" fill="#FFD43B" />
        <circle cx="12" cy="13.5" r="1.6" fill="#FF5A5F" />
        <rect x="4" y="17.5" width="16" height="2" rx="1" fill="#F5B301" />
      </svg>
    );
  }
  return (
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M8 3h8l-2 7h-4L8 3Z" fill="#38BDF8" />
      <circle cx="12" cy="15" r="6" fill="#FFD43B" />
      <circle cx="12" cy="15" r="3.6" fill="#F5B301" />
    </svg>
  );
}

function ShieldBadgeCard({
  badge,
  showMeta = true,
}: {
  badge: (typeof PROFILE_BADGES)[number];
  showMeta?: boolean;
}) {
  return (
    <div className={`shield-badge-wrap ${badge.earned ? '' : 'shield-badge-wrap--locked'}`}>
      <div className={`shield-badge shield-badge--${badge.tone}`}>
        <div className="shield-badge__art">
          <BadgeGlyph id={badge.id} />
        </div>
        <div className="shield-badge__stars" aria-label={`${badge.stars} of 3 stars`}>
          {[1, 2, 3].map((n) => (
            <svg
              key={n}
              className={`shield-star ${n === 2 ? 'shield-star--mid' : ''} ${n <= badge.stars ? 'shield-star--on' : ''}`}
              width="20"
              height="20"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                d="M12 2.4l2.9 6 6.6.9-4.8 4.6 1.2 6.6L12 17.3l-5.9 3.2 1.2-6.6-4.8-4.6 6.6-.9L12 2.4z"
                fill="currentColor"
              />
            </svg>
          ))}
        </div>
      </div>
      {showMeta ? (
        <div className="shield-badge__meta">
          <strong>{badge.name}</strong>
          <span>{badge.progress}</span>
        </div>
      ) : null}
    </div>
  );
}

type CommunityTab = 'browse' | 'mine' | 'invite';

interface CommunityViewProps {
  selectedCommunityId?: string | null;
  communities?: CommunitySpace[];
  onCreateCommunity?: (created: CommunitySpace) => void;
  items?: SharedItem[];
  savedIds?: string[];
  requestedIds?: string[];
  onToggleSave?: (id: string) => void;
  onRequest?: (id: string) => void;
  onOpenItem?: (item: SharedItem) => void;
  onOpenShare?: () => void;
  onNavigate?: (path: string) => void;
}

export function CommunityView({
  selectedCommunityId = null,
  communities: externalCommunities,
  onCreateCommunity,
  items = [],
  savedIds = [],
  requestedIds = [],
  onToggleSave,
  onRequest,
  onOpenItem,
  onOpenShare,
  onNavigate,
}: CommunityViewProps) {
  const [localCommunities, setLocalCommunities] = useState(COMMUNITY_SPACES);
  const communities = externalCommunities ?? localCommunities;
  const [activeCommunityTab, setActiveCommunityTab] =
    useState<CommunityTab>('browse');
  const [joinedIds, setJoinedIds] = useState<string[]>(
    COMMUNITY_SPACES.filter((c) => c.joined).map((c) => c.id),
  );
  const [rsvpedIds, setRsvpedIds] = useState<string[]>([]);
  const [inviteCode, setInviteCode] = useState('');
  const [inviteMessage, setInviteMessage] = useState<{
    type: 'ok' | 'err';
    text: string;
  } | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Inside-community tab state
  const [communityDetailTab, setCommunityDetailTab] = useState<
    'listings' | 'leaderboard'
  >('listings');

  // Create Community Modal state
  const [createOpen, setCreateOpen] = useState(false);
  const [newName, setNewName] = useState('');
  const [newType, setNewType] = useState('Neighbourhood');
  const [newPrivacy, setNewPrivacy] = useState<'Public' | 'Invite-only'>('Public');
  const [newCover, setNewCover] = useState<string | undefined>(undefined);
  const [createdInvite, setCreatedInvite] = useState<{
    community: CommunitySpace;
    code: string;
    link: string;
  } | null>(null);
  const [inviteCopied, setInviteCopied] = useState<'code' | 'link' | 'share' | null>(null);

  const closeCreateModal = () => {
    setCreateOpen(false);
    setCreatedInvite(null);
    setInviteCopied(null);
  };

  const copyInviteField = (value: string, field: 'code' | 'link' | 'share') => {
    navigator.clipboard?.writeText(value).catch(() => {});
    setInviteCopied(field);
    window.setTimeout(
      () => setInviteCopied((curr) => (curr === field ? null : curr)),
      1800,
    );
  };

  const handleCreateCommunity = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = newName.trim();
    if (!trimmed) return;
    const id = `cs-${Date.now()}`;
    const prefix = trimmed
      .toUpperCase()
      .replace(/[^A-Z0-9]+/g, '')
      .slice(0, 8) || 'CIRCLE';
    const suffix = Math.random().toString(36).slice(2, 6).toUpperCase();
    const code = `${prefix}-${suffix}`;
    const origin =
      typeof window !== 'undefined' ? window.location.origin : 'https://freeshare.local';
    const link = `${origin}/community/${id}?invite=${code}`;

    const created: CommunitySpace = {
      id,
      name: trimmed,
      type: `${newType}${newPrivacy === 'Invite-only' ? ' · Private' : ''}`,
      members: '1 member',
      itemsShared: 0,
      joined: true,
      isOwner: true,
      inviteCode: code,
      image: newCover || COMMUNITY_SPACES[0].image,
    };
    if (onCreateCommunity) {
      onCreateCommunity(created);
    } else {
      setLocalCommunities((prev) => [created, ...prev]);
    }
    setJoinedIds((prev) => [id, ...prev]);
    setNewName('');
    setNewType('Neighbourhood');
    setNewPrivacy('Public');
    setNewCover(undefined);
    setActiveCommunityTab('mine');
    setCreatedInvite({ community: created, code, link });
    setInviteCopied(null);
  };

  const toggleJoin = (id: string) =>
    setJoinedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );

  const toggleRsvp = (id: string) =>
    setRsvpedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );

  const handleShareCommunity = (id: string, name: string) => {
    const match = communities.find((c) => c.id === id);
    const code =
      match?.inviteCode ||
      name.toUpperCase().replace(/[^A-Z0-9]+/g, '-').slice(0, 14);
    const origin =
      typeof window !== 'undefined' ? window.location.origin : 'https://freeshare.local';
    navigator.clipboard
      ?.writeText(`${origin}/community/${id}?invite=${code}`)
      .catch(() => {});
    setCopiedId(id);
    window.setTimeout(() => setCopiedId((curr) => (curr === id ? null : curr)), 1800);
  };

  const handleJoinByCode = (event: FormEvent) => {
    event.preventDefault();
    const cleaned = inviteCode.trim().toUpperCase();
    if (!cleaned) {
      setInviteMessage({ type: 'err', text: 'Please enter a valid invite code.' });
      return;
    }
    const target = communities.find(
      (space) =>
        space.inviteCode?.toUpperCase() === cleaned ||
        space.name.toUpperCase().includes(cleaned.split('-')[0]),
    );
    if (target) {
      setJoinedIds((prev) => (prev.includes(target.id) ? prev : [...prev, target.id]));
      setInviteMessage({
        type: 'ok',
        text: `Joined ${target.name}! You can now browse and share inside it.`,
      });
    } else {
      setInviteMessage({
        type: 'ok',
        text: `Request sent for invite code "${cleaned}".`,
      });
    }
    setInviteCode('');
  };

  const visibleCommunities =
    activeCommunityTab === 'mine'
      ? communities.filter((space) => joinedIds.includes(space.id))
      : communities;

  const selectedCommunity = selectedCommunityId
    ? communities.find((space) => space.id === selectedCommunityId) ?? null
    : null;

  if (selectedCommunity) {
    const isOwned = Boolean(selectedCommunity.isOwner);
    const matchingKey = selectedCommunity.name.toLowerCase().split(' ')[0];
    const displayItems = isOwned
      ? items.filter(
          (item) =>
            item.giver === 'You' &&
            item.community.toLowerCase().includes(matchingKey),
        )
      : (() => {
          const communityItems = items.filter(
            (item) =>
              item.community.toLowerCase().includes(matchingKey) ||
              matchingKey.includes(item.community.toLowerCase().split(' ')[0]),
          );
          return communityItems.length > 0 ? communityItems : items.slice(0, 4);
        })();

    return (
      <div className="app-container app-view">
        <a
          href="/community"
          className="profile-view-all"
          style={{ marginBottom: 16 }}
          onClick={(e) => {
            e.preventDefault();
            onNavigate?.('/community');
          }}
        >
          <span aria-hidden="true">←</span> Back to communities
        </a>

        <div className="community-detail-head">
          <div>
            <h1 className="app-view__title" style={{ marginBottom: 6 }}>
              {selectedCommunity.name}
            </h1>
            <p className="app-view__subtitle" style={{ marginBottom: 0 }}>
              {selectedCommunity.type} · {selectedCommunity.members}
              {!isOwned ? ` · ${selectedCommunity.itemsShared} items shared nearby` : ''}
            </p>
          </div>

          {isOwned ? (() => {
            const code =
              selectedCommunity.inviteCode ||
              `${selectedCommunity.name.toUpperCase().replace(/[^A-Z0-9]+/g, '').slice(0, 8)}-2026`;
            const origin =
              typeof window !== 'undefined' ? window.location.origin : 'https://freeshare.local';
            const link = `${origin}/community/${selectedCommunity.id}?invite=${code}`;
            const codeCopied = inviteCopied === 'code';
            const shareCopied = copiedId === selectedCommunity.id;
            return (
              <div className="community-detail-invite">
                <button
                  type="button"
                  className="app-nav__invite-code"
                  onClick={() => copyInviteField(code, 'code')}
                  title="Copy invite code"
                  aria-label={`Copy invite code ${code}`}
                >
                  {codeCopied ? 'Copied!' : code}
                </button>
                <button
                  type="button"
                  className={`app-nav__icon-btn ${shareCopied ? 'app-nav__icon-btn--active' : ''}`}
                  aria-label="Share community invite link"
                  title={shareCopied ? 'Link copied!' : 'Share invite link'}
                  onClick={() => {
                    const text = `Join ${selectedCommunity.name} on FreeShare! Code: ${code} · ${link}`;
                    if (navigator.share) {
                      navigator
                        .share({ title: `Join ${selectedCommunity.name}`, text, url: link })
                        .catch(() => {});
                    } else {
                      handleShareCommunity(selectedCommunity.id, selectedCommunity.name);
                    }
                  }}
                >
                  {shareCopied ? (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  ) : (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <circle cx="18" cy="5" r="3" />
                      <circle cx="6" cy="12" r="3" />
                      <circle cx="18" cy="19" r="3" />
                      <path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4" />
                    </svg>
                  )}
                </button>
              </div>
            );
          })() : null}
        </div>

        <div className="home-tabs community-tabs" role="tablist" style={{ marginTop: 22 }}>
          <button
            type="button"
            role="tab"
            aria-selected={communityDetailTab === 'listings'}
            className={`home-tab ${communityDetailTab === 'listings' ? 'home-tab--active' : ''}`}
            onClick={() => setCommunityDetailTab('listings')}
          >
            Listings ({displayItems.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={communityDetailTab === 'leaderboard'}
            className={`home-tab ${communityDetailTab === 'leaderboard' ? 'home-tab--active' : ''}`}
            onClick={() => setCommunityDetailTab('leaderboard')}
          >
            Leaderboard
          </button>
        </div>

        {communityDetailTab === 'leaderboard' ? (
          isOwned && displayItems.length === 0 ? (
            <div className="owned-empty-state">
              <div className="owned-empty-state__icon" aria-hidden="true">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
                  <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
                  <path d="M4 22h16" />
                  <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
                  <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
                  <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
                </svg>
              </div>
              <h3>No rankings yet</h3>
              <p>Rankings will appear here as neighbours share items in {selectedCommunity.name}.</p>
            </div>
          ) : (
            <CommunityLeaderboard
              title={selectedCommunity.name}
              scope="community"
            />
          )
        ) : (
          <>
            <div className="home-section-head" style={{ marginTop: 8 }}>
              <h2>Listings in {selectedCommunity.name}</h2>
              {isOwned && displayItems.length > 0 ? (
                <button
                  type="button"
                  className="fs-btn"
                  style={{ minHeight: 38, padding: '0 16px', fontSize: 13.5 }}
                  onClick={() => onOpenShare?.()}
                >
                  + Add
                </button>
              ) : (
                <span>
                  {displayItems.length}{' '}
                  {displayItems.length === 1 ? 'item' : 'items'} available
                </span>
              )}
            </div>

            {displayItems.length > 0 ? (
              <div className="home-grid">
                {displayItems.map((item) => (
                  <HomeItemCard
                    key={item.id}
                    item={item}
                    saved={savedIds.includes(item.id)}
                    requested={requestedIds.includes(item.id)}
                    onToggleSave={(id) => onToggleSave?.(id)}
                    onRequest={(id) => onRequest?.(id)}
                    onOpenItem={onOpenItem}
                  />
                ))}
              </div>
            ) : (
              <div className="owned-empty-state">
                <h3>Your community is empty right now</h3>
                <p>Add a listing to get {selectedCommunity.name} started.</p>
                <button
                  type="button"
                  className="fs-btn"
                  style={{ minHeight: 42, padding: '0 22px', fontSize: 14, marginTop: 4 }}
                  onClick={() => onOpenShare?.()}
                >
                  Add a listing
                </button>
              </div>
            )}
          </>
        )}
      </div>
    );
  }

  return (
    <div className="app-container app-view">
      <div className="profile-section-head">
        <div>
          <h1 className="app-view__title" style={{ marginBottom: 4 }}>
            Communities
          </h1>
          <p className="app-view__subtitle" style={{ marginBottom: 0 }}>
            Browse nearby circles, manage your enrolled communities, or join with a code.
          </p>
        </div>
        <button
          type="button"
          className="fs-btn"
          style={{ minHeight: 42, padding: '0 20px', fontSize: 14, whiteSpace: 'nowrap' }}
          onClick={() => setCreateOpen(true)}
        >
          + Create community
        </button>
      </div>

      <div className="home-tabs community-tabs" role="tablist" aria-label="Community views" style={{ marginTop: 18 }}>
        <button
          type="button"
          role="tab"
          aria-selected={activeCommunityTab === 'browse'}
          className={`home-tab ${activeCommunityTab === 'browse' ? 'home-tab--active' : ''}`}
          onClick={() => setActiveCommunityTab('browse')}
        >
          Browse communities
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeCommunityTab === 'mine'}
          className={`home-tab ${activeCommunityTab === 'mine' ? 'home-tab--active' : ''}`}
          onClick={() => setActiveCommunityTab('mine')}
        >
          My communities ({joinedIds.length})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeCommunityTab === 'invite'}
          className={`home-tab ${activeCommunityTab === 'invite' ? 'home-tab--active' : ''}`}
          onClick={() => setActiveCommunityTab('invite')}
        >
          Join with code
        </button>
      </div>

      {activeCommunityTab === 'invite' ? (
        <section className="community-invite-grid">
          <form className="profile-section-card community-invite-card" onSubmit={handleJoinByCode}>
            <h2>Join with an invite code</h2>
            <p>Have a code from a neighbour, society admin, or campus club? Enter it below.</p>
            <div className="community-invite-form">
              <input
                type="text"
                placeholder="e.g. GREENWOOD or PALM-2026"
                value={inviteCode}
                onChange={(e) => {
                  setInviteCode(e.target.value);
                  setInviteMessage(null);
                }}
              />
              <button type="submit" className="fs-btn" style={{ minHeight: 44, padding: '0 22px', fontSize: 15 }}>
                Join
              </button>
            </div>
            {inviteMessage ? (
              <div className={`community-invite-msg ${inviteMessage.type === 'err' ? 'community-invite-msg--err' : ''}`}>
                {inviteMessage.text}
              </div>
            ) : null}
          </form>

          <div className="profile-section-card community-invite-card community-invite-card--sage">
            <h2>Share your community</h2>
            <p>Invite neighbours or classmates with your personal FreeShare link.</p>
            <div className="community-invite-share">
              <code>FREESHARE-ALEX</code>
              <button
                type="button"
                className="fs-btn"
                style={{ minHeight: 40, padding: '0 18px', fontSize: 14 }}
                onClick={() => handleShareCommunity('personal', 'FREESHARE-ALEX')}
              >
                {copiedId === 'personal' ? 'Copied!' : 'Copy & share'}
              </button>
            </div>
          </div>
        </section>
      ) : (
        <>
          {visibleCommunities.length > 0 ? (
            <div className="community-spaces-grid">
              {visibleCommunities.map((space) => {
                const isJoined = joinedIds.includes(space.id);
                return (
                  <article
                    key={space.id}
                    className="community-space-card item-card--clickable"
                    onClick={() => onNavigate?.(`/community/${space.id}`)}
                  >
                    <div className="community-space-card__media">
                      <img src={space.image} alt={space.name} />
                      <span className="community-card__tag">{space.type}</span>
                    </div>
                    <div className="community-space-card__body">
                      <h3>{space.name}</h3>
                      <p>
                        {space.members} · {space.itemsShared} items shared
                      </p>
                      <div className="community-space-card__actions">
                        <button
                          type="button"
                          className={`fs-btn ${isJoined ? 'fs-btn--outline' : ''}`}
                          style={{ minHeight: 38, padding: '0 18px', fontSize: 14 }}
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleJoin(space.id);
                          }}
                        >
                          {isJoined ? 'Joined' : 'Join community'}
                        </button>
                        <button
                          type="button"
                          className="community-share-btn"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleShareCommunity(space.id, space.name);
                          }}
                        >
                          {copiedId === space.id ? 'Link copied' : 'Share'}
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="home-empty">
              You haven’t joined any communities yet. Browse nearby circles or enter an invite code.
            </div>
          )}

          <section className="profile-section-card" style={{ marginTop: 24 }}>
            <div className="profile-section-head">
              <div>
                <h2>Upcoming sharing drives</h2>
                <p>Drop off and discover useful items in person</p>
              </div>
            </div>
            <div className="profile-list">
              {COMMUNITY_DRIVES.map((drive) => {
                const isGoing = rsvpedIds.includes(drive.id);
                return (
                  <div key={drive.id} className="profile-list-row">
                    <div className="profile-list-row__icon profile-list-row__icon--warm">
                      <ProfileStatIcon id="communities" />
                    </div>
                    <div className="profile-list-row__content">
                      <strong>{drive.title}</strong>
                      <span>
                        {drive.community} · {drive.when} · {drive.rsvps + (isGoing ? 1 : 0)} going
                      </span>
                    </div>
                    <button
                      type="button"
                      className={`item-card__action ${isGoing ? 'item-card__action--requested' : ''}`}
                      onClick={() => toggleRsvp(drive.id)}
                    >
                      {isGoing ? 'Going' : 'RSVP'}
                    </button>
                  </div>
                );
              })}
            </div>
          </section>
        </>
      )}

      {/* Create Community Modal */}
      {createOpen ? (
        <div
          className="share-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="create-community-title"
          onClick={closeCreateModal}
        >
          <div className="share-modal share-modal--wide" onClick={(e) => e.stopPropagation()}>
            <div className="share-modal__header">
              <div>
                <h3 id="create-community-title">
                  {createdInvite ? `${createdInvite.community.name} is live!` : 'Create a community'}
                </h3>
                <p>
                  {createdInvite
                    ? 'Share this invite code or link so neighbours can join right away.'
                    : 'Start a trusted circle for your society, campus, workplace, or club.'}
                </p>
              </div>
              <button
                type="button"
                className="share-modal__close"
                onClick={closeCreateModal}
                aria-label="Close modal"
              >
                ×
              </button>
            </div>

            {createdInvite ? (
              <div className="share-modal__form">
                <div className="share-modal__field">
                  <label htmlFor="created-invite-code">Invite code</label>
                  <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                    <input
                      id="created-invite-code"
                      type="text"
                      readOnly
                      value={createdInvite.code}
                      style={{
                        flex: 1,
                        fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
                        fontWeight: 600,
                        letterSpacing: '0.06em',
                      }}
                    />
                    <button
                      type="button"
                      className="fs-btn fs-btn--outline"
                      style={{ minHeight: 42, padding: '0 16px', fontSize: 13.5, whiteSpace: 'nowrap' }}
                      onClick={() => copyInviteField(createdInvite.code, 'code')}
                    >
                      {inviteCopied === 'code' ? 'Copied!' : 'Copy code'}
                    </button>
                  </div>
                </div>

                <div className="share-modal__field">
                  <label htmlFor="created-invite-link">Invite link</label>
                  <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                    <input
                      id="created-invite-link"
                      type="text"
                      readOnly
                      value={createdInvite.link}
                      style={{ flex: 1, fontSize: 13 }}
                    />
                    <button
                      type="button"
                      className="fs-btn fs-btn--outline"
                      style={{ minHeight: 42, padding: '0 16px', fontSize: 13.5, whiteSpace: 'nowrap' }}
                      onClick={() => copyInviteField(createdInvite.link, 'link')}
                    >
                      {inviteCopied === 'link' ? 'Copied!' : 'Copy link'}
                    </button>
                  </div>
                </div>

                <div className="share-modal__actions" style={{ flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    className="fs-btn fs-btn--outline"
                    style={{ minHeight: 42, padding: '0 18px', fontSize: 14 }}
                    onClick={() => {
                      const shareText = `Join ${createdInvite.community.name} on FreeShare! Use code ${createdInvite.code} or open ${createdInvite.link}`;
                      if (navigator.share) {
                        navigator
                          .share({
                            title: `Join ${createdInvite.community.name}`,
                            text: shareText,
                            url: createdInvite.link,
                          })
                          .catch(() => {});
                      } else {
                        copyInviteField(shareText, 'share');
                      }
                    }}
                  >
                    {inviteCopied === 'share' ? 'Invite copied!' : 'Share invite'}
                  </button>
                  <button
                    type="button"
                    className="fs-btn fs-btn--outline"
                    style={{ minHeight: 42, padding: '0 18px', fontSize: 14 }}
                    onClick={() => {
                      const targetId = createdInvite.community.id;
                      closeCreateModal();
                      onNavigate?.(`/community/${targetId}`);
                    }}
                  >
                    Open community
                  </button>
                  <button
                    type="button"
                    className="fs-btn"
                    style={{ minHeight: 42, padding: '0 22px', fontSize: 14 }}
                    onClick={closeCreateModal}
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
            <form onSubmit={handleCreateCommunity} className="share-modal__form">
              <div className="share-modal__field">
                <label htmlFor="community-name">Community name</label>
                <input
                  id="community-name"
                  type="text"
                  placeholder="e.g. Koramangala Book Circle"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  required
                />
              </div>

              <div className="share-modal__row">
                <div className="share-modal__field">
                  <label htmlFor="community-type">Type</label>
                  <select
                    id="community-type"
                    value={newType}
                    onChange={(e) => setNewType(e.target.value)}
                  >
                    <option value="Neighbourhood">Neighbourhood</option>
                    <option value="Society">Society</option>
                    <option value="College & hostel">College &amp; hostel</option>
                    <option value="Workplace">Workplace</option>
                    <option value="Club & hobby">Club &amp; hobby</option>
                  </select>
                </div>

                <div className="share-modal__field">
                  <label>Privacy</label>
                  <div className="share-pills">
                    {(['Public', 'Invite-only'] as const).map((option) => (
                      <button
                        key={option}
                        type="button"
                        aria-pressed={newPrivacy === option}
                        className={`share-pill ${newPrivacy === option ? 'share-pill--active' : ''}`}
                        onClick={() => setNewPrivacy(option)}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="share-modal__field">
                <label>Cover photo (optional)</label>
                {newCover ? (
                  <div className="share-upload__preview" style={{ height: 140 }}>
                    <img src={newCover} alt="Community cover preview" />
                    <button
                      type="button"
                      onClick={() => setNewCover(undefined)}
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <label className="share-upload__btn" style={{ minHeight: 68, flexDirection: 'row' }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect x="3" y="3" width="18" height="18" rx="2" />
                      <circle cx="8.5" cy="8.5" r="1.5" />
                      <path d="m21 15-5-5L5 21" />
                    </svg>
                    <span>Upload cover image</span>
                    <input
                      type="file"
                      accept="image/*"
                      hidden
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) setNewCover(URL.createObjectURL(file));
                      }}
                    />
                  </label>
                )}
              </div>

              <div className="share-modal__actions">
                <button
                  type="button"
                  className="fs-btn fs-btn--outline"
                  style={{ minHeight: 42, padding: '0 20px', fontSize: 14 }}
                  onClick={() => setCreateOpen(false)}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="fs-btn"
                  style={{ minHeight: 42, padding: '0 22px', fontSize: 14 }}
                >
                  Create community
                </button>
              </div>
            </form>
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
}

type ProfileSubPage = 'badges' | 'listings' | 'requests' | 'karma' | 'communities' | null;

export function NotificationsView({
  onMarkAllRead,
  onClearUnread,
  unreadCount,
}: {
  unreadCount: number;
  onMarkAllRead: () => void;
  onClearUnread: (id: string) => void;
}) {
  const notifications = [
    {
      id: 'n1',
      title: 'New request on paperback bundle',
      detail: 'Ananya R. wants to pick it up at 6 pm by the Greenwood gate.',
      time: '12m ago',
      unread: unreadCount > 0,
    },
    {
      id: 'n2',
      title: 'Weekend drive starting soon',
      detail: 'Greenwood Society collection table opens this Saturday at 10 am.',
      time: '2h ago',
      unread: unreadCount > 1,
    },
    {
      id: 'n3',
      title: 'Handover confirmed',
      detail: 'Tara D. received your potted indoor plant and left a thank you.',
      time: '1d ago',
      unread: false,
    },
    {
      id: 'n4',
      title: 'You earned +40 karma points',
      detail: 'Thanks for keeping a usable item out of waste!',
      time: '1d ago',
      unread: false,
    },
  ];

  return (
    <div className="app-container app-view">
      <div className="profile-section-head">
        <div>
          <h1 className="app-view__title" style={{ marginBottom: 4 }}>
            Notifications
          </h1>
          <p className="app-view__subtitle" style={{ marginBottom: 0 }}>
            Updates on item requests, handovers, and community drives.
          </p>
        </div>
        {unreadCount > 0 ? (
          <button
            type="button"
            className="fs-btn fs-btn--outline profile-link-btn"
            onClick={onMarkAllRead}
          >
            Mark all read
          </button>
        ) : null}
      </div>

      <div className="profile-section-card" style={{ marginTop: 12 }}>
        <div className="profile-list">
          {notifications.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`profile-list-row ${item.unread ? 'notif-page-row--unread' : ''}`}
              style={{ width: '100%', textAlign: 'left', border: 0, cursor: 'pointer', fontFamily: 'inherit' }}
              onClick={() => onClearUnread(item.id)}
            >
              <div className={`profile-list-row__icon ${item.unread ? 'profile-list-row__icon--warm' : 'profile-list-row__icon--blue'}`}>
                <ProfileStatIcon id="karma" />
              </div>
              <div className="profile-list-row__content">
                <strong>{item.title}</strong>
                <span>{item.detail}</span>
              </div>
              <div className="profile-list-row__end">
                <small>{item.time}</small>
                {item.unread ? <span className="notif-page-dot" /> : null}
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ProfileView({
  savedCount,
  ownedCommunities = COMMUNITY_SPACES.filter((c) => c.isOwner),
  initialSubPage = null,
  onNavigate,
}: {
  savedCount: number;
  ownedCommunities?: CommunitySpace[];
  initialSubPage?: ProfileSubPage;
  onNavigate?: (path: string) => void;
}) {
  const [subPage, setSubPage] = useState<ProfileSubPage>(initialSubPage);
  const [profileName, setProfileName] = useState('Alex Sharma');
  const [profileLocation, setProfileLocation] = useState('Indiranagar');
  const [profileBio, setProfileBio] = useState(
    'Member of Greenwood Society & Design Club',
  );
  const [profileAvatar, setProfileAvatar] = useState<string | undefined>(undefined);
  const [editOpen, setEditOpen] = useState(false);

  const [draftName, setDraftName] = useState(profileName);
  const [draftLocation, setDraftLocation] = useState(profileLocation);
  const [draftBio, setDraftBio] = useState(profileBio);
  const [draftAvatar, setDraftAvatar] = useState<string | undefined>(profileAvatar);

  const openEditModal = () => {
    setDraftName(profileName);
    setDraftLocation(profileLocation);
    setDraftBio(profileBio);
    setDraftAvatar(profileAvatar);
    setEditOpen(true);
  };

  const handleSaveProfile = (event: FormEvent) => {
    event.preventDefault();
    const cleanedName = draftName.trim();
    if (!cleanedName) return;
    setProfileName(cleanedName);
    setProfileLocation(draftLocation.trim() || 'Indiranagar');
    setProfileBio(draftBio.trim());
    setProfileAvatar(draftAvatar);
    setEditOpen(false);
  };

  const previewBadges = PROFILE_BADGES.slice(0, 4);
  const previewListings = MY_LISTINGS.slice(0, 3);
  const previewRequests = MY_REQUESTS.slice(0, 3);
  const previewKarma = KARMA_HISTORY.slice(0, 3);
  const earnedCount = PROFILE_BADGES.filter((b) => b.earned).length;

  const openSubPage = (page: Exclude<ProfileSubPage, null>) => {
    setSubPage(page);
    if (onNavigate) {
      onNavigate(`/profile/${page}`);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  if (subPage) {
    return (
      <div className="app-container app-view">
        <button
          type="button"
          className="fs-btn fs-btn--outline profile-link-btn"
          style={{ marginBottom: 20 }}
          onClick={() => {
            setSubPage(null);
            onNavigate?.('/profile');
          }}
        >
          ← Back to profile
        </button>

        <h1 className="app-view__title">
          {subPage === 'badges' && 'All badges'}
          {subPage === 'listings' && 'My listings'}
          {subPage === 'requests' && 'My requests'}
          {subPage === 'karma' && 'Karma history'}
          {subPage === 'communities' && 'Communities I own'}
        </h1>
        <p className="app-view__subtitle">
          {subPage === 'badges' && `${earnedCount} of ${PROFILE_BADGES.length} community milestones unlocked.`}
          {subPage === 'listings' && `${MY_LISTINGS.length} items you’ve shared with neighbours.`}
          {subPage === 'requests' && `${MY_REQUESTS.length} items you’ve requested nearby.`}
          {subPage === 'karma' && '420 pts total earned across your communities.'}
          {subPage === 'communities' && `${ownedCommunities.length} ${ownedCommunities.length === 1 ? 'community' : 'communities'} created and managed by you.`}
        </p>

        {subPage === 'badges' ? (
          <div className="shield-grid shield-grid--full">
            {PROFILE_BADGES.map((badge) => (
              <div key={badge.id} className="shield-card-detail">
                <ShieldBadgeCard badge={badge} showMeta={false} />
                <strong>{badge.name}</strong>
                <p>{badge.description}</p>
                <small>{badge.progress}</small>
              </div>
            ))}
          </div>
        ) : null}

        {subPage === 'listings' ? (
          <section className="profile-section-card" style={{ marginTop: 0 }}>
            <div className="profile-list">
              {MY_LISTINGS.map((item) => (
                <div key={item.id} className="profile-list-row">
                  <img src={item.image} alt={item.title} className="profile-list-row__thumb" />
                  <div className="profile-list-row__content">
                    <strong>{item.title}</strong>
                    <span>{item.meta}</span>
                  </div>
                  <div className="profile-list-row__end">
                    <span className={`profile-status ${item.status === 'Active' ? 'profile-status--green' : 'profile-status--blue'}`}>
                      {item.status}
                    </span>
                    <small>{item.requests} req</small>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ) : null}

        {subPage === 'requests' ? (
          <section className="profile-section-card" style={{ marginTop: 0 }}>
            <div className="profile-list">
              {MY_REQUESTS.map((req) => (
                <div key={req.id} className="profile-list-row">
                  <div className="profile-list-row__icon profile-list-row__icon--warm">
                    <ProfileStatIcon id="received" />
                  </div>
                  <div className="profile-list-row__content">
                    <strong>{req.title}</strong>
                    <span>from {req.giver} · {req.community}</span>
                  </div>
                  <div className="profile-list-row__end">
                    <span className={`profile-status ${req.status === 'Confirmed' ? 'profile-status--green' : 'profile-status--warm'}`}>
                      {req.status}
                    </span>
                    <small>{req.time}</small>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ) : null}

        {subPage === 'karma' ? (
          <section className="profile-section-card" style={{ marginTop: 0 }}>
            <div className="profile-list">
              {KARMA_HISTORY.map((entry) => (
                <div key={entry.id} className="profile-list-row">
                  <div className="profile-list-row__icon profile-list-row__icon--blue">
                    <ProfileStatIcon id="karma" />
                  </div>
                  <div className="profile-list-row__content">
                    <strong>{entry.reason}</strong>
                    <span>{entry.date}</span>
                  </div>
                  <span className="profile-karma-pill">+{entry.points}</span>
                </div>
              ))}
            </div>
          </section>
        ) : null}

        {subPage === 'communities' ? (
          <section className="profile-section-card" style={{ marginTop: 0 }}>
            {ownedCommunities.length > 0 ? (
              <div className="profile-list">
                {ownedCommunities.map((space) => (
                  <div
                    key={space.id}
                    className="profile-list-row"
                    style={{ cursor: 'pointer' }}
                    onClick={() => onNavigate?.(`/community/${space.id}`)}
                  >
                    <img
                      src={space.image}
                      alt={space.name}
                      className="profile-list-row__thumb"
                    />
                    <div className="profile-list-row__content">
                      <strong>{space.name}</strong>
                      <span>
                        {space.type} · {space.members} · {space.itemsShared} shared
                      </span>
                    </div>
                    <div className="profile-list-row__end">
                      <span className="profile-status profile-status--green">Owner</span>
                      <small>Open →</small>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p style={{ margin: 0, fontSize: 14, color: 'var(--fs-ink-muted)' }}>
                You haven’t created a community yet. Head to{' '}
                <a
                  href="/community"
                  className="profile-view-all"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate?.('/community');
                  }}
                >
                  Communities <span aria-hidden="true">→</span>
                </a>{' '}
                to start one.
              </p>
            )}
          </section>
        ) : null}
      </div>
    );
  }

  return (
    <div className="app-container app-view">
      <div className="profile-card">
        <div className="profile-card__identity">
          <div className="profile-avatar" aria-hidden="true" style={{ overflow: 'hidden' }}>
            {profileAvatar ? (
              <img
                src={profileAvatar}
                alt={profileName}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            ) : (
              <svg width="42" height="42" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="8.5" r="4" fill="#1B3A2D" />
                <path d="M4.5 19.5c0-3.6 3.4-6 7.5-6s7.5 2.4 7.5 6" fill="#1B3A2D" />
              </svg>
            )}
          </div>
          <div className="profile-card__info">
            <h1 style={{ margin: '0 0 6px', fontSize: 28, fontWeight: 500 }}>
              {profileName}
            </h1>
            <p style={{ margin: 0, color: 'var(--fs-quote-sub)', fontSize: 15 }}>
              {profileLocation} · {profileBio} · {savedCount} saved
            </p>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          <div className="profile-card__pill">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="#FFD43B" aria-hidden="true">
              <path d="M12 2.4l2.9 6 6.6.9-4.8 4.6 1.2 6.6L12 17.3l-5.9 3.2 1.2-6.6-4.8-4.6 6.6-.9L12 2.4z" />
            </svg>
            <span>{earnedCount} badges earned</span>
          </div>
          <button
            type="button"
            className="fs-btn"
            style={{
              background: '#ffffff',
              color: 'var(--fs-green-dark)',
              minHeight: 38,
              padding: '0 16px',
              fontSize: 13,
            }}
            onClick={openEditModal}
          >
            Edit profile
          </button>
        </div>
      </div>

      {/* Colorful Stat Cards with Icons */}
      <div className="profile-stats">
        {PROFILE_STATS.map((stat) => (
          <div key={stat.id} className={`profile-stat profile-stat--${stat.tone}`}>
            <div className="profile-stat__icon">
              <ProfileStatIcon id={stat.id} />
            </div>
            <strong>{stat.value}</strong>
            <span>{stat.label}</span>
          </div>
        ))}
      </div>

      {/* Badges Collection */}
      <section className="profile-section-card">
        <div className="profile-section-head">
          <div>
            <h2>Badges collection</h2>
            <p>{earnedCount} of {PROFILE_BADGES.length} community milestones unlocked</p>
          </div>
          <a
            href="#profile/badges"
            className="profile-view-all"
            onClick={(e) => {
              e.preventDefault();
              openSubPage('badges');
            }}
          >
            View all badges <span aria-hidden="true">→</span>
          </a>
        </div>
        <div className="shield-grid">
          {previewBadges.map((badge) => (
            <ShieldBadgeCard key={badge.id} badge={badge} />
          ))}
        </div>
      </section>

      {/* Activity Cards: My Listings, My Requests, Karma History */}
      <div className="profile-activity-grid">
        <section className="profile-section-card">
          <div className="profile-section-head">
            <div>
              <h2>My listings</h2>
              <p>{MY_LISTINGS.length} items you’ve shared</p>
            </div>
            <a
              href="#profile/listings"
              className="profile-view-all"
              onClick={(e) => {
                e.preventDefault();
                openSubPage('listings');
              }}
            >
              View all <span aria-hidden="true">→</span>
            </a>
          </div>
          <div className="profile-list">
            {previewListings.map((item) => (
              <div key={item.id} className="profile-list-row">
                <img src={item.image} alt={item.title} className="profile-list-row__thumb" />
                <div className="profile-list-row__content">
                  <strong>{item.title}</strong>
                  <span>{item.meta}</span>
                </div>
                <div className="profile-list-row__end">
                  <span className={`profile-status ${item.status === 'Active' ? 'profile-status--green' : 'profile-status--blue'}`}>
                    {item.status}
                  </span>
                  <small>{item.requests} req</small>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="profile-section-card">
          <div className="profile-section-head">
            <div>
              <h2>My requests</h2>
              <p>{MY_REQUESTS.length} total requests</p>
            </div>
            <a
              href="#profile/requests"
              className="profile-view-all"
              onClick={(e) => {
                e.preventDefault();
                openSubPage('requests');
              }}
            >
              View all <span aria-hidden="true">→</span>
            </a>
          </div>
          <div className="profile-list">
            {previewRequests.map((req) => (
              <div key={req.id} className="profile-list-row">
                <div className="profile-list-row__icon profile-list-row__icon--warm">
                  <ProfileStatIcon id="received" />
                </div>
                <div className="profile-list-row__content">
                  <strong>{req.title}</strong>
                  <span>from {req.giver} · {req.community}</span>
                </div>
                <div className="profile-list-row__end">
                  <span className={`profile-status ${req.status === 'Confirmed' ? 'profile-status--green' : 'profile-status--warm'}`}>
                    {req.status}
                  </span>
                  <small>{req.time}</small>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <section className="profile-section-card" style={{ marginTop: 20 }}>
        <div className="profile-section-head">
          <div>
            <h2>Communities I own</h2>
            <p>Circles you created and manage as owner</p>
          </div>
          <a
            href="#profile/communities"
            className="profile-view-all"
            onClick={(e) => {
              e.preventDefault();
              openSubPage('communities');
            }}
          >
            View all <span aria-hidden="true">→</span>
          </a>
        </div>
        {ownedCommunities.length > 0 ? (
          <div className="profile-list">
            {ownedCommunities.slice(0, 3).map((space) => (
              <div
                key={space.id}
                className="profile-list-row"
                style={{ cursor: 'pointer' }}
                onClick={() => onNavigate?.(`/community/${space.id}`)}
              >
                <img
                  src={space.image}
                  alt={space.name}
                  className="profile-list-row__thumb"
                />
                <div className="profile-list-row__content">
                  <strong>{space.name}</strong>
                  <span>
                    {space.type} · {space.members}
                  </span>
                </div>
                <div className="profile-list-row__end">
                  <span className="profile-status profile-status--green">Owner</span>
                  <small>{space.itemsShared} shared</small>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p style={{ margin: 0, fontSize: 14, color: 'var(--fs-ink-muted)' }}>
            No communities created yet — start one from the{' '}
            <a
              href="/community"
              className="profile-view-all"
              onClick={(e) => {
                e.preventDefault();
                onNavigate?.('/community');
              }}
            >
              Community tab <span aria-hidden="true">→</span>
            </a>
          </p>
        )}
      </section>

      <section className="profile-section-card" style={{ marginTop: 20 }}>
        <div className="profile-section-head">
          <div>
            <h2>Karma history</h2>
            <p>Recent points earned from sharing and helping</p>
          </div>
          <div className="profile-head-actions">
            <span className="profile-karma-total">420 pts total</span>
            <a
              href="#profile/karma"
              className="profile-view-all"
              onClick={(e) => {
                e.preventDefault();
                openSubPage('karma');
              }}
            >
              View all <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
        <div className="profile-list">
          {previewKarma.map((entry) => (
            <div key={entry.id} className="profile-list-row">
              <div className="profile-list-row__icon profile-list-row__icon--blue">
                <ProfileStatIcon id="karma" />
              </div>
              <div className="profile-list-row__content">
                <strong>{entry.reason}</strong>
                <span>{entry.date}</span>
              </div>
              <span className="profile-karma-pill">+{entry.points}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Edit Profile Modal */}
      {editOpen ? (
        <div
          className="share-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="edit-profile-title"
          onClick={() => setEditOpen(false)}
        >
          <div className="share-modal share-modal--wide" onClick={(e) => e.stopPropagation()}>
            <div className="share-modal__header">
              <div>
                <h3 id="edit-profile-title">Edit profile</h3>
                <p>Update your name, photo, neighbourhood, and short bio.</p>
              </div>
              <button
                type="button"
                className="share-modal__close"
                onClick={() => setEditOpen(false)}
                aria-label="Close modal"
              >
                ×
              </button>
            </div>

            <form onSubmit={handleSaveProfile} className="share-modal__form">
              <div className="share-modal__field">
                <label>Profile photo</label>
                <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                  <div className="profile-avatar" style={{ width: 64, height: 64, overflow: 'hidden' }}>
                    {draftAvatar ? (
                      <img
                        src={draftAvatar}
                        alt="Preview"
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                    ) : (
                      <svg width="34" height="34" viewBox="0 0 24 24" fill="none">
                        <circle cx="12" cy="8.5" r="4" fill="#1B3A2D" />
                        <path d="M4.5 19.5c0-3.6 3.4-6 7.5-6s7.5 2.4 7.5 6" fill="#1B3A2D" />
                      </svg>
                    )}
                  </div>
                  <label
                    className="fs-btn fs-btn--outline"
                    style={{ minHeight: 38, padding: '0 16px', fontSize: 13 }}
                  >
                    Upload photo
                    <input
                      type="file"
                      accept="image/*"
                      hidden
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) setDraftAvatar(URL.createObjectURL(file));
                      }}
                    />
                  </label>
                  {draftAvatar ? (
                    <button
                      type="button"
                      className="cart-remove-btn"
                      style={{ width: 'auto', padding: '0 12px', borderRadius: 999 }}
                      onClick={() => setDraftAvatar(undefined)}
                    >
                      Remove
                    </button>
                  ) : null}
                </div>
              </div>

              <div className="share-modal__row">
                <div className="share-modal__field">
                  <label htmlFor="edit-name">Full name</label>
                  <input
                    id="edit-name"
                    type="text"
                    value={draftName}
                    onChange={(e) => setDraftName(e.target.value)}
                    required
                  />
                </div>
                <div className="share-modal__field">
                  <label htmlFor="edit-location">Neighbourhood</label>
                  <input
                    id="edit-location"
                    type="text"
                    value={draftLocation}
                    onChange={(e) => setDraftLocation(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="share-modal__field">
                <label htmlFor="edit-bio">Short bio</label>
                <textarea
                  id="edit-bio"
                  rows={2}
                  value={draftBio}
                  onChange={(e) => setDraftBio(e.target.value)}
                />
              </div>

              <div className="share-modal__actions">
                <button
                  type="button"
                  className="fs-btn fs-btn--outline"
                  style={{ minHeight: 42, padding: '0 20px', fontSize: 14 }}
                  onClick={() => setEditOpen(false)}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="fs-btn"
                  style={{ minHeight: 42, padding: '0 22px', fontSize: 14 }}
                >
                  Save changes
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : null}
    </div>
  );
}

export function SettingsView() {
  const [prefs, setPrefs] = useState({
    showKarmaPublicly: true,
    hideExactAddress: true,
    nearbyAlerts: true,
    autoJoinDrives: false,
    shareCards: true,
    firstNameOnly: true,
    chatNotifications: true,
  });
  const [radius, setRadius] = useState<'1 km' | '3 km' | '5 km'>('3 km');
  const [copiedInvite, setCopiedInvite] = useState(false);

  const toggle = (key: keyof typeof prefs) =>
    setPrefs((prev) => ({ ...prev, [key]: !prev[key] }));

  const handleCopyInvite = () => {
    const inviteUrl = 'https://freeshare.local/invite/FREESHARE-ALEX';
    navigator.clipboard?.writeText(inviteUrl).catch(() => {});
    setCopiedInvite(true);
    window.setTimeout(() => setCopiedInvite(false), 2000);
  };

  return (
    <div className="app-container app-view">
      <h1 className="app-view__title">Settings</h1>
      <p className="app-view__subtitle">
        Manage your profile, communities, invites, sharing, support, and account.
      </p>

      <div className="settings-groups">
        {/* 1. Profile */}
        <section className="settings-group">
          <h2 className="settings-group__title">Profile</h2>
          <div className="settings-list">
            <div className="settings-row">
              <div>
                <strong>Display profile</strong>
                <span>Alex Sharma · Indiranagar</span>
              </div>
              <span className="settings-chip">Edit soon</span>
            </div>
            <div className="settings-row">
              <div>
                <strong>Show karma publicly</strong>
                <span>Display your karma points and earned badges on your profile.</span>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={prefs.showKarmaPublicly}
                className={`settings-toggle ${prefs.showKarmaPublicly ? 'settings-toggle--on' : ''}`}
                onClick={() => toggle('showKarmaPublicly')}
              />
            </div>
            <div className="settings-row">
              <div>
                <strong>Keep exact address private</strong>
                <span>Show approximate neighbourhood until a handover is confirmed.</span>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={prefs.hideExactAddress}
                className={`settings-toggle ${prefs.hideExactAddress ? 'settings-toggle--on' : ''}`}
                onClick={() => toggle('hideExactAddress')}
              />
            </div>
          </div>
        </section>

        {/* 2. Community */}
        <section className="settings-group">
          <h2 className="settings-group__title">Community</h2>
          <div className="settings-list">
            <div className="settings-row">
              <div>
                <strong>Nearby item alerts</strong>
                <span>Notify me when neighbours post items in my categories.</span>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={prefs.nearbyAlerts}
                className={`settings-toggle ${prefs.nearbyAlerts ? 'settings-toggle--on' : ''}`}
                onClick={() => toggle('nearbyAlerts')}
              />
            </div>
            <div className="settings-row">
              <div>
                <strong>Default discovery radius</strong>
                <span>Choose how far around you to browse shared items.</span>
              </div>
              <div className="settings-radius">
                {(['1 km', '3 km', '5 km'] as const).map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    className={`settings-radius__btn ${radius === opt ? 'settings-radius__btn--active' : ''}`}
                    onClick={() => setRadius(opt)}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
            <div className="settings-row">
              <div>
                <strong>Auto-notify for sharing drives</strong>
                <span>Get reminders for weekend drives in joined societies.</span>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={prefs.autoJoinDrives}
                className={`settings-toggle ${prefs.autoJoinDrives ? 'settings-toggle--on' : ''}`}
                onClick={() => toggle('autoJoinDrives')}
              />
            </div>
          </div>
        </section>

        {/* 3. Invite System */}
        <section className="settings-group">
          <h2 className="settings-group__title">Invite system</h2>
          <div className="settings-list">
            <div className="settings-row settings-row--highlight">
              <div>
                <strong>Your invite link</strong>
                <span>Code: FREESHARE-ALEX · 3 neighbours joined so far</span>
              </div>
              <button
                type="button"
                className="fs-btn"
                style={{ minHeight: 38, padding: '0 18px', fontSize: 13 }}
                onClick={handleCopyInvite}
              >
                {copiedInvite ? 'Copied!' : 'Copy link'}
              </button>
            </div>
          </div>
        </section>

        {/* 4. Social Sharing */}
        <section className="settings-group">
          <h2 className="settings-group__title">Social sharing</h2>
          <div className="settings-list">
            <div className="settings-row">
              <div>
                <strong>Shareable item cards</strong>
                <span>Generate clean preview cards for WhatsApp and Instagram.</span>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={prefs.shareCards}
                className={`settings-toggle ${prefs.shareCards ? 'settings-toggle--on' : ''}`}
                onClick={() => toggle('shareCards')}
              />
            </div>
            <div className="settings-row">
              <div>
                <strong>Use first name only on shared links</strong>
                <span>Hide your last name when someone opens a shared post.</span>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={prefs.firstNameOnly}
                className={`settings-toggle ${prefs.firstNameOnly ? 'settings-toggle--on' : ''}`}
                onClick={() => toggle('firstNameOnly')}
              />
            </div>
            <div className="settings-row">
              <div>
                <strong>Handover message notifications</strong>
                <span>Stay updated when someone replies to your shared items.</span>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={prefs.chatNotifications}
                className={`settings-toggle ${prefs.chatNotifications ? 'settings-toggle--on' : ''}`}
                onClick={() => toggle('chatNotifications')}
              />
            </div>
          </div>
        </section>

        {/* 5. Support */}
        <section className="settings-group">
          <h2 className="settings-group__title">Support</h2>
          <div className="settings-list">
            <div className="settings-row">
              <div>
                <strong>Help center &amp; FAQs</strong>
                <span>Tips for smooth listings, pickups, and community drives.</span>
              </div>
              <a href="#help" className="profile-view-all" onClick={(e) => e.preventDefault()}>
                Open <span aria-hidden="true">→</span>
              </a>
            </div>
            <div className="settings-row">
              <div>
                <strong>Safety guidelines</strong>
                <span>Best practices for safe, trusted neighbourhood handovers.</span>
              </div>
              <a href="#safety" className="profile-view-all" onClick={(e) => e.preventDefault()}>
                Read <span aria-hidden="true">→</span>
              </a>
            </div>
            <div className="settings-row">
              <div>
                <strong>Report an issue or contact us</strong>
                <span>Reach the FreeShare team for help or feedback.</span>
              </div>
              <a href="#contact" className="profile-view-all" onClick={(e) => e.preventDefault()}>
                Contact <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </section>

        {/* 6. Account Controls */}
        <section className="settings-group">
          <h2 className="settings-group__title">Account controls</h2>
          <div className="settings-list">
            <div className="settings-row">
              <div>
                <strong>Pause account</strong>
                <span>Temporarily hide your listings while you’re away.</span>
              </div>
              <button
                type="button"
                className="fs-btn fs-btn--outline"
                style={{ minHeight: 38, padding: '0 16px', fontSize: 13 }}
              >
                Pause
              </button>
            </div>
            <div className="settings-row settings-row--danger">
              <div>
                <strong>Delete account</strong>
                <span>Permanently remove your profile, listings, and karma history.</span>
              </div>
              <button type="button" className="settings-danger-btn">
                Delete
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export interface ShareItemPayload {
  title: string;
  category: Exclude<HomeCategoryId, 'all'>;
  description: string;
  quantity: number;
  condition: 'Like new' | 'Gently used' | 'Good condition';
  neededGoneBy: 'Immediately' | 'Flexible';
  location: string;
  imagePreview?: string;
  status: 'published' | 'draft';
}

interface ShareItemModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (payload: ShareItemPayload) => void;
}

export function ShareItemModal({ open, onClose, onSubmit }: ShareItemModalProps) {
  const [title, setTitle] = useState('');
  const [category, setCategory] =
    useState<Exclude<HomeCategoryId, 'all'>>('books');
  const [description, setDescription] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [condition, setCondition] =
    useState<'Like new' | 'Gently used' | 'Good condition'>('Gently used');
  const [neededGoneBy, setNeededGoneBy] =
    useState<'Immediately' | 'Flexible'>('Flexible');
  const [location, setLocation] = useState('Indiranagar');
  const [locating, setLocating] = useState(false);
  const [locationError, setLocationError] = useState('');
  const [imagePreview, setImagePreview] = useState<string | undefined>(undefined);

  if (!open) return null;

  const step = imagePreview ? 2 : 1;

  const resetForm = () => {
    setTitle('');
    setCategory('books');
    setDescription('');
    setQuantity(1);
    setCondition('Gently used');
    setNeededGoneBy('Flexible');
    setLocation('Indiranagar');
    setLocating(false);
    setLocationError('');
    setImagePreview(undefined);
  };

  const handleFileChange = (file?: File | null) => {
    if (!file) return;
    const url = URL.createObjectURL(file);
    setImagePreview(url);
  };

  const handleAutoLocate = () => {
    setLocationError('');
    if (!navigator.geolocation) {
      setLocationError('Auto-location is not supported in this browser.');
      return;
    }
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude.toFixed(3);
        const lng = pos.coords.longitude.toFixed(3);
        setLocation(`Current location (${lat}, ${lng})`);
        setLocating(false);
      },
      () => {
        setLocationError('Could not detect location. Please type it manually.');
        setLocating(false);
      },
      { timeout: 8000 },
    );
  };

  const submitWithStatus = (status: 'published' | 'draft') => {
    const trimmed = title.trim();
    if (!trimmed || !imagePreview) return;
    onSubmit({
      title: trimmed,
      category,
      description: description.trim(),
      quantity: Math.max(1, quantity),
      condition,
      neededGoneBy,
      location: location.trim() || 'Indiranagar',
      imagePreview,
      status,
    });
    resetForm();
    onClose();
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    submitWithStatus('published');
  };

  return (
    <div
      className="share-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="share-modal-title"
      onClick={onClose}
    >
      <div className="share-modal share-modal--wide" onClick={(e) => e.stopPropagation()}>
        <div className="share-modal__header">
          <div>
            <h3 id="share-modal-title">Share something useful</h3>
            <p>
              {step === 1
                ? 'Start by adding a clear photo of your item.'
                : 'Add a few quick details so neighbours know what to expect.'}
            </p>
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

        <div className="share-steps" aria-label="Listing progress">
          <div className={`share-step ${step >= 1 ? 'share-step--active' : ''}`}>
            <span>1</span>
            <strong>Photo</strong>
          </div>
          <div className={`share-step__line ${step === 2 ? 'share-step__line--active' : ''}`} />
          <div className={`share-step ${step === 2 ? 'share-step--active' : ''}`}>
            <span>2</span>
            <strong>Details</strong>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="share-modal__form">
          {step === 1 ? (
            <div className="share-upload__grid share-upload__grid--tall">
              <label className="share-upload__btn">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" />
                  <circle cx="12" cy="13" r="3" />
                </svg>
                <span>Camera scan</span>
                <input
                  type="file"
                  accept="image/*"
                  capture="environment"
                  hidden
                  onChange={(e) => handleFileChange(e.target.files?.[0])}
                />
              </label>

              <label className="share-upload__btn">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="2" />
                  <circle cx="8.5" cy="8.5" r="1.5" />
                  <path d="m21 15-5-5L5 21" />
                </svg>
                <span>Upload from gallery</span>
                <input
                  type="file"
                  accept="image/*"
                  hidden
                  onChange={(e) => handleFileChange(e.target.files?.[0])}
                />
              </label>
            </div>
          ) : (
            <div className="share-step-details share-step-details--split">
              <div className="share-upload__preview">
                <img src={imagePreview} alt="Item preview" />
                <button
                  type="button"
                  onClick={() => setImagePreview(undefined)}
                  aria-label="Change photo"
                >
                  Change photo
                </button>
              </div>

              <div className="share-step-fields">
                <div className="share-modal__field">
                  <label htmlFor="share-title">Title</label>
                  <input
                    id="share-title"
                    type="text"
                    placeholder="e.g. Wooden study lamp"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                  />
                </div>

                <div className="share-modal__field">
                  <label htmlFor="share-description">Description</label>
                  <textarea
                    id="share-description"
                    rows={2}
                    placeholder="Share size, age, accessories, or any minor marks…"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                  />
                </div>

                <div className="share-modal__row">
                  <div className="share-modal__field">
                    <label htmlFor="share-category">Category</label>
                    <select
                      id="share-category"
                      value={category}
                      onChange={(e) =>
                        setCategory(e.target.value as Exclude<HomeCategoryId, 'all'>)
                      }
                    >
                      {HOME_CATEGORY_TABS.filter((t) => t.id !== 'all').map((tab) => (
                        <option key={tab.id} value={tab.id}>
                          {tab.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="share-modal__field">
                    <label htmlFor="share-quantity">Quantity</label>
                    <input
                      id="share-quantity"
                      type="number"
                      min={1}
                      value={quantity}
                      onChange={(e) => setQuantity(Number(e.target.value) || 1)}
                    />
                  </div>
                </div>

                <div className="share-modal__row">
                  <div className="share-modal__field">
                    <label htmlFor="share-condition">Condition</label>
                    <select
                      id="share-condition"
                      value={condition}
                      onChange={(e) =>
                        setCondition(
                          e.target.value as
                            | 'Like new'
                            | 'Gently used'
                            | 'Good condition',
                        )
                      }
                    >
                      <option value="Like new">Like new</option>
                      <option value="Gently used">Gently used</option>
                      <option value="Good condition">Good condition</option>
                    </select>
                  </div>

                  <div className="share-modal__field">
                    <label>By when do you want this gone?</label>
                    <div className="share-pills" role="group" aria-label="Pickup urgency">
                      {(['Immediately', 'Flexible'] as const).map((option) => (
                        <button
                          key={option}
                          type="button"
                          aria-pressed={neededGoneBy === option}
                          className={`share-pill ${neededGoneBy === option ? 'share-pill--active' : ''}`}
                          onClick={() => setNeededGoneBy(option)}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="share-modal__field">
                  <label htmlFor="share-location">Location</label>
                  <div className="share-location-wrap">
                    <input
                      id="share-location"
                      type="text"
                      placeholder="Neighbourhood, society, or campus gate"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      required
                    />
                    <button
                      type="button"
                      className="share-location-btn"
                      onClick={handleAutoLocate}
                      disabled={locating}
                      title="Auto-detect my location"
                      aria-label="Auto-detect location"
                    >
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                    </button>
                  </div>
                  {locationError ? (
                    <span className="share-location-error">{locationError}</span>
                  ) : null}
                </div>

                <div className="share-modal__disclaimer">
                  <strong>Community note:</strong> Please only share safe, clean, and usable items. Arrange handovers in public or trusted community spaces and avoid sharing your exact apartment number until confirmed.
                </div>

                <div className="share-modal__actions">
                  <button
                    type="button"
                    className="fs-btn fs-btn--outline"
                    style={{ minHeight: 40, padding: '0 18px', fontSize: 14 }}
                    onClick={() => submitWithStatus('draft')}
                  >
                    Save as draft
                  </button>
                  <button
                    type="submit"
                    className="fs-btn"
                    style={{ minHeight: 40, padding: '0 22px', fontSize: 14 }}
                  >
                    Publish
                  </button>
                </div>
              </div>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
