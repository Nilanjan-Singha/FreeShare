interface LeaderboardMember {
  rank: number;
  name: string;
  handle: string;
  community: string;
  points: number;
  initials: string;
  bg: string;
  isYou?: boolean;
}

const COMMUNITY_LEADERS: LeaderboardMember[] = [
  { rank: 1, name: 'Ananya R.', handle: '@ananya_r', community: 'Greenwood Society', points: 1242, initials: 'AR', bg: '#E4ECDD' },
  { rank: 2, name: 'Kabir S.', handle: '@kabir_s', community: 'North Campus', points: 1103, initials: 'KS', bg: '#DCE7F0' },
  { rank: 3, name: 'Meera K.', handle: '@meera_k', community: 'Palm Meadows', points: 984, initials: 'MK', bg: '#F6E7D2' },
  { rank: 4, name: 'Rohan M.', handle: '@rohan_m', community: 'Indiranagar', points: 865, initials: 'RM', bg: '#E4ECDD' },
  { rank: 5, name: 'Tara D.', handle: '@tara_d', community: 'Indiranagar', points: 742, initials: 'TD', bg: '#F2E8F6' },
  { rank: 6, name: 'Alex Sharma', handle: '@alex_s (you)', community: 'Greenwood Society', points: 420, initials: 'AS', bg: '#D5DFCB', isYou: true },
  { rank: 7, name: 'Vikram N.', handle: '@vikram_n', community: 'Hostel Block C', points: 368, initials: 'VN', bg: '#DCE7F0' },
];

const GLOBAL_LEADERS: LeaderboardMember[] = [
  { rank: 1, name: 'Priya V.', handle: '@priya_v', community: 'Library Circle', points: 2480, initials: 'PV', bg: '#F2E8F6' },
  { rank: 2, name: 'Arjun B.', handle: '@arjun_b', community: 'Sports Club', points: 2194, initials: 'AB', bg: '#DCE7F0' },
  { rank: 3, name: 'Sana A.', handle: '@sana_a', community: 'Maple Heights', points: 1924, initials: 'SA', bg: '#F6E7D2' },
  { rank: 4, name: 'Ananya R.', handle: '@ananya_r', community: 'Greenwood Society', points: 1242, initials: 'AR', bg: '#E4ECDD' },
  { rank: 5, name: 'Kabir S.', handle: '@kabir_s', community: 'North Campus', points: 1103, initials: 'KS', bg: '#DCE7F0' },
  { rank: 6, name: 'Meera K.', handle: '@meera_k', community: 'Palm Meadows', points: 984, initials: 'MK', bg: '#F6E7D2' },
  { rank: 7, name: 'Rohan M.', handle: '@rohan_m', community: 'Indiranagar', points: 865, initials: 'RM', bg: '#E4ECDD' },
  { rank: 8, name: 'Alex Sharma', handle: '@alex_s (you)', community: 'Greenwood Society', points: 420, initials: 'AS', bg: '#D5DFCB', isYou: true },
];

export function CommunityLeaderboard({
  title,
  subtitle = 'December 2026',
  scope = 'community',
}: {
  title: string;
  subtitle?: string;
  scope?: 'community' | 'global';
  plain?: boolean;
}) {
  const leaders = scope === 'global' ? GLOBAL_LEADERS : COMMUNITY_LEADERS;
  const first = leaders[0];
  const second = leaders[1];
  const third = leaders[2];
  const rest = leaders.slice(3);

  return (
    <div className="leaderboard-layout" aria-label={title}>
      {/* Top: Title + 3D Podium */}
      <div className="leaderboard-podium-col">
        <div className="leaderboard-card__head">
          <span className="leaderboard-scope-pill">
            {scope === 'global' ? 'Global Leaderboard' : 'Community Leaderboard'}
          </span>
          <h2>{title}</h2>
          <span className="leaderboard-month">{subtitle}</span>
        </div>

        <div className="podium">
          <div className="podium__slot podium__slot--2">
            <div className="podium__avatar" style={{ background: second.bg }}>
              {second.initials}
            </div>
            <strong>{second.name}</strong>
            <small>◆ {second.points.toLocaleString()}</small>
            <div className="podium__block podium__block--2">
              <span className="podium__num">2</span>
            </div>
          </div>

          <div className="podium__slot podium__slot--1">
            <div className="podium__crown" aria-hidden="true">👑</div>
            <div className="podium__avatar podium__avatar--1" style={{ background: first.bg }}>
              {first.initials}
            </div>
            <strong>{first.name}</strong>
            <small>◆ {first.points.toLocaleString()}</small>
            <div className="podium__block podium__block--1">
              <span className="podium__num">1</span>
            </div>
          </div>

          <div className="podium__slot podium__slot--3">
            <div className="podium__avatar" style={{ background: third.bg }}>
              {third.initials}
            </div>
            <strong>{third.name}</strong>
            <small>◆ {third.points.toLocaleString()}</small>
            <div className="podium__block podium__block--3">
              <span className="podium__num">3</span>
            </div>
          </div>
        </div>

        <div className="leaderboard-updated">
          ↻ Leaderboard updated 2h ago
        </div>
      </div>

      {/* Bottom: Ranks 4+ */}
      <div className="leaderboard-list-col">
        <div className="leaderboard-list-head">
          <strong>Top sharers</strong>
          <span>Karma points</span>
        </div>
        <div className="leaderboard-list">
          {rest.map((member) => (
            <div
              key={member.rank}
              className={`leaderboard-row ${member.isYou ? 'leaderboard-row--you' : ''}`}
            >
              <span className="leaderboard-row__rank">{member.rank}</span>
              <div className="leaderboard-row__avatar" style={{ background: member.bg }}>
                {member.initials}
              </div>
              <div className="leaderboard-row__info">
                <strong>{member.name}</strong>
                <span>
                  {member.handle} · {member.community}
                </span>
              </div>
              <span className="leaderboard-row__pts">
                ◆ {member.points.toLocaleString()}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
