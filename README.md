# FreeShare

**Someone’s unused, someone else’s useful.**

FreeShare is a calm, community-first item-sharing platform built for neighbourhoods, apartment societies, college campuses, hostels, workplaces, and hobby clubs. Instead of letting good items gather dust or end up in landfills, members list what they no longer need for free and pass it on to someone nearby who will actually use it.

---

## Screenshots

### Landing Page (`/`)
![FreeShare Landing Page](docs/screenshots/landing-page.png)

### Home Feed (`/home`)
![FreeShare Home Feed](docs/screenshots/home-page.png)

---

## The Problem

Most households, hostels, and offices sit on dozens of usable things — textbooks, study lamps, kitchenware, sports gear, board games, bicycles — that are no longer needed but too good to throw away.

- **Unnecessary waste:** Perfectly functional items end up binned during moves or clean-outs.
- **Unmet everyday needs:** Someone two streets over or one floor down often buys the exact same item brand new.
- **Friction & low trust:** Generic classifieds are noisy, built for haggling, and feel risky for simple free handovers.

## The Solution

FreeShare replaces noisy public marketplaces with **small, trusted local circles**. You share inside communities you already belong to — your society, campus, workplace, or club — using a fast photo-first listing flow, direct messaging for pickups, and lightweight karma/badge recognition that rewards generosity.

- Zero pricing, bidding, or clutter — everything is shared for free.
- Circle-scoped discovery so items stay within walking distance.
- Invite-code and link onboarding for private or neighbourhood groups.

## The Story

FreeShare started from a simple observation: giving away a stack of books or an extra desk chair should feel like lending a hand to a neighbour, not running a yard sale with strangers.

The design deliberately avoids loud e-commerce tropes. Using a grounded botanical palette (`#1B3A2D`, `#244B3A`, `#E9F0E5`, `#F7F7F5`, `#17171A`) and `Inter Tight` typography, every screen — from the scroll-driven landing page to the floating Liquid Glass dock — is tuned to feel calm, trustworthy, and effortless on both desktop and mobile.

---

## Features

- **Landing Page (`/`)**: Responsive editorial showcase with sticky scroll-driven category deck, horizontal parallax communities carousel, image-matched bento grid, impact metrics, and founder note.
- **Authentication (`/login`, `/signup`)**: Full-bleed split-screen sign-in and account creation screens aligned with the FreeShare brand system.
- **Home Feed (`/home`)**: Searchable local feed with 13 category tabs, **Newly arrived**, **Featured items**, **Popular categories**, curated category rows, and a bottom-up Dribbble-style **Item Detail modal**.
- **Category Pages (`/category/:id`)**: Dedicated filtered listing views with quick sharing directly into the selected category.
- **Stepwise Share Item Modal**: Two-step listing flow — capture/upload a photo first, then fill in title, description, category, quantity, condition, urgency (`Immediately` / `Flexible`), and auto-detected location.
- **Wishlist & Requests Popover**: Floating bottom-right heart control with compact **Wishlist** and **Requested** tabs, quick **Request all**, and direct handoff to chat.
- **Direct Chat (`/chat`)**: Centered two-pane messaging layout with search, **Inbox / Requests / Received** tabs, image attachments, emoji insert, soft sage message stream, and single-pane mobile navigation.
- **Communities (`/community`, `/community/:id`)**:
  - Browse circles, view enrolled communities, or join via invite code.
  - **Create Community modal** that generates a unique **invite code** and shareable **invite link** immediately on creation.
  - Owned communities stay clean with zero mock listings, showing an empty-state prompt with an **Add a listing** action plus the **invite code pill and share icon** right beside the community title.
- **Sustainability Feed (`/feed`)**: Community stories filtered by drives, events, handovers, and eco wins, with a contextual **Post** composer modal.
- **Leaderboards (`/leaderboard` & per-community)**: Unwrapped vertical layout with animated 3D podium bars for top 3 sharers and full ranked member list below.
- **Profile & Sub-pages (`/profile/*`)**:
  - Edit profile modal (photo, name, neighbourhood, bio).
  - 2×2 colorful stat cards, shield-style achievement badges with 3-star progress, **My listings**, **My requests**, **Communities I own**, and **Karma history**.
  - Dedicated routes for every `View all →` section.
- **Notifications & Settings (`/notifications`, `/settings`)**: Dedicated inbox with **Mark all read** and six organized settings sections (profile, community radius, invites, social sharing, support, account controls).
- **Responsive Across Devices**: Fluid layouts tuned for desktop, tablet, and phone viewports with smooth fade-and-pop transitions and a floating **Liquid Glass** dock.

---

## Routes

| Route | View |
| --- | --- |
| `/` | Landing page |
| `/login`, `/signup` | Authentication |
| `/home` | Home discovery feed |
| `/category/:id` | Dedicated category listings |
| `/chat` | Direct messaging |
| `/feed` | Sustainability community feed |
| `/community` | Browse communities |
| `/community/mine` | Enrolled communities |
| `/community/invite` | Join with invite code |
| `/community/:id` | Community listings & leaderboard |
| `/leaderboard` | Global leaderboard |
| `/profile` | Profile overview |
| `/profile/badges` | All achievement badges |
| `/profile/listings` | Complete listings list |
| `/profile/requests` | Complete requests list |
| `/profile/communities` | Communities owned by you |
| `/profile/karma` | Karma points history |
| `/notifications` | Notifications center |
| `/settings` | Account & app settings |

---

## Tech Stack

- **Framework:** [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Bundler / Dev Server:** [Vite 8](https://vite.dev/)
- **Styling:** Custom CSS with CSS custom properties (`--fs-*` brand tokens), self-hosted `Inter Tight` webfont, responsive breakpoints, and keyframe motion
- **Routing:** Lightweight History API router (`src/hooks/useAppRoute.ts`) with Back/Forward support and dynamic `document.title`
- **Linting:** [Oxlint](https://oxc.rs/)

---

## Project Structure

```text
freeshare/
├── docs/screenshots/          # README preview screenshots
├── public/fonts/              # Self-hosted Inter Tight webfont
├── src/
│   ├── assets/landing/        # Local bundled photography & illustrations
│   ├── components/
│   │   ├── app/               # Navbar, Dock, Wishlist popover, Leaderboard, Modals & Views
│   │   └── landing/           # Modular landing page sections
│   ├── data/                  # Brand tokens & structured content
│   ├── hooks/                 # History API routing & scroll reveal hooks
│   ├── pages/                 # Landing, Auth, Home, and Feed pages
│   ├── styles/                # brand.css, landing.css, app.css
│   ├── App.tsx                # Root route switcher
│   └── main.tsx               # App entry point
├── BRAND_IDENTITY.md          # Complete visual & typographic brand guide
└── package.json
```

---

## Getting Started

```bash
# Clone the repository
git clone https://github.com/Nilanjan-Singha/FreeShare.git
cd FreeShare

# Install dependencies
npm install

# Start the development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## Notes

- All data is currently client-side in-memory state — ideal for prototyping and easy to wire up to a backend (e.g. Supabase, Firebase, or a REST/GraphQL API).
- See [`BRAND_IDENTITY.md`](BRAND_IDENTITY.md) for the full color system, typography scale, spacing rules, and motion guidelines.
