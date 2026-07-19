<div align="center">

<img src="public/favicon.svg" width="80" height="80" alt="Collector's Hub Logo" />

# Collector's Hub

**A production-grade collectibles marketplace SaaS built with React 19 + TypeScript**

Browse rare trading cards, sneakers, vinyl records, watches, comics, coins, art, and stamps in a premium dark-mode interface.

[![React](https://img.shields.io/badge/React-19-61dafb?style=flat-square&logo=react)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178c6?style=flat-square&logo=typescript)](https://typescriptlang.org)
[![Vite](https://img.shields.io/badge/Vite-8.1-646cff?style=flat-square&logo=vite)](https://vitejs.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8?style=flat-square&logo=tailwindcss)](https://tailwindcss.com)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-12-ff0080?style=flat-square&logo=framer)](https://www.framer.com/motion)

[Live Demo](#) · [Report Bug](../../issues/new?template=bug_report.yml) · [Request Feature](../../issues/new?template=feature_request.yml)

---

![Marketplace Screenshot](https://images.unsplash.com/photo-1591696205602-2f950c417cb9?w=1200&q=80&auto=format&fit=crop)

</div>

---

## Features

### Marketplace
- **25+ curated items** across 10 categories (Trading Cards, Sneakers, Vinyl Records, Watches, Comics, Sports Memorabilia, Art, Coins, Toys, Stamps)
- Real-time search with debounce — queries title, description, tags, and brand
- Multi-dimensional filtering: category, condition (6 grades), price range
- 6 sort modes: Newest, Oldest, Price (asc/desc), Most Popular, A–Z
- Grid / List view toggle with smooth layout animation
- Paginated results with page indicators
- Full product detail pages: image gallery, seller profile, grade/rarity metadata, related items
- Add to Collection / Wishlist directly from grid or detail views
- Recently viewed items tracked and shown in sidebar

### Community Feed
- 10 rich posts from 8 unique collector personas
- Multi-image post carousels
- Optimistic like / save with instant toast feedback
- Trending section (ranked by engagement)
- Category filter tabs + full-text search
- Verified seller badges (blue checkmarks)
- Post detail with full comments + nested likes

### My Collection
- Three tabs: **Owned** · **Wishlist** · **Selling**
- Real-time stat cards: item count, total estimated value per tab
- Move items between tabs with a single click
- Remove items with confirmation
- Empty states with actionable CTAs
- Persisted in localStorage — survives page refresh

### App Shell
| Feature | Detail |
|---|---|
| Command Palette | Ctrl+K / ⌘K — keyboard-navigable quick launcher |
| Sidebar | Spring-animated collapse; collection stats; recently viewed |
| Navbar | Inline search; theme toggle; breadcrumb |
| Mobile Nav | Fixed bottom bar with scale animations and badge counts |
| FAB | Floating Action Button with staggered quick links |
| Back to Top | Appears after 600px scroll |
| Theme | Dark / Light / System — persisted across sessions |

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 19 + Vite 8 |
| Language | TypeScript 5.8 (strict mode) |
| Styling | Tailwind CSS v3 · CSS custom properties |
| State | Zustand v5 with persist middleware |
| Data Fetching | TanStack Query v5 |
| Routing | React Router v6 (lazy loading + code splitting) |
| Animations | Framer Motion v12 |
| Icons | Lucide React |
| Notifications | Sonner |
| UI Primitives | Class Variance Authority (CVA) + Radix UI Slot |

---

## Getting Started

### Prerequisites
- **Node.js** 18+ ([download](https://nodejs.org))
- **npm** 9+

### Installation

`ash
# Clone the repo
git clone https://github.com/sriiverse/collectors-hub.git
cd collectors-hub

# Install dependencies
npm install

# Start development server
npm run dev
`

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start Vite dev server with HMR |
| `npm run build` | TypeScript compile + production bundle |
| `npm run preview` | Preview production build locally |

---

## Project Structure

```text
collectors-hub/
├── public/                  # Static assets (favicon.svg)
├── src/
│   ├── components/
│   │   ├── ui/              # Design system primitives
│   │   │   ├── Button.tsx   # 7 variants × 8 sizes
│   │   │   ├── Badge.tsx    # 7 variants × 3 sizes
│   │   │   ├── Avatar.tsx   # With online indicator
│   │   │   ├── Input.tsx    # With icons, error, hint
│   │   │   ├── Skeleton.tsx # Card, Post, StatCard variants
│   │   │   ├── EmptyState.tsx
│   │   │   └── StatCard.tsx
│   │   ├── layout/          # App chrome
│   │   │   ├── AppShell.tsx
│   │   │   ├── Navbar.tsx
│   │   │   ├── Sidebar.tsx
│   │   │   ├── MobileNav.tsx
│   │   │   └── CommandPalette.tsx
│   │   └── shared/          # Cross-feature components
│   │       ├── FloatingActionButton.tsx
│   │       ├── LazyImage.tsx
│   │       └── AppToaster.tsx
│   ├── features/
│   │   ├── marketplace/     # MarketplacePage, ProductDetailPage, ProductCard, Filters
│   │   ├── feed/            # FeedPage, PostDetailPage, PostCard
│   │   └── collection/      # CollectionPage
│   ├── data/                # Mock datasets
│   │   ├── items.ts         # 25 collectible items
│   │   ├── posts.ts         # 10 community posts
│   │   └── sellers.ts       # 8 seller profiles
│   ├── services/
│   │   └── api.ts           # Async API layer (filter, sort, paginate)
│   ├── store/               # Zustand state
│   │   ├── useUIStore.ts    # Theme, sidebar, recently viewed
│   │   ├── useCollectionStore.ts
│   │   └── useFeedStore.ts  # Likes, saves
│   ├── hooks/               # 9 custom React hooks
│   ├── lib/
│   │   ├── utils.ts         # Formatting, helpers
│   │   ├── constants.ts     # Categories, conditions, sort options
│   │   ├── motion.ts        # Framer Motion variant library
│   │   └── queryClient.ts   # TanStack Query setup
│   ├── types/
│   │   └── index.ts         # All TypeScript interfaces
│   └── styles/
│       └── globals.css      # CSS variables, Tailwind, utilities
├── .github/
│   ├── workflows/ci.yml     # GitHub Actions: type-check + build
│   ├── ISSUE_TEMPLATE/      # Bug report & feature request templates
│   └── PULL_REQUEST_TEMPLATE.md
├── tailwind.config.ts
├── vite.config.ts
└── tsconfig.json
```

---

## Design System

### Colour Palette
| Token | Value | Usage |
|---|---|---|
| `brand-500` | `#6366f1` | Primary accent, CTAs, active states |
| `brand-600` | `#4f46e5` | Hover states |
| `zinc-950` | `#09090b` | Page background (dark) |
| `zinc-900` | `#18181b` | Surface background (dark) |
| `zinc-800` | `#27272a` | Borders, dividers (dark) |

### Typography
- **Body**: Inter (300–700)
- **Headings**: Plus Jakarta Sans (600–800)
- **Prices / Mono**: JetBrains Mono (400–500)

### Motion Principles
- **Stagger grid loads**: 50ms delay between children for cascade effect
- **Spring sidebar**: stiffness: 300, damping: 30
- **Page transitions**: 350ms cubic-bezier(0.16, 1, 0.3, 1) fade-up
- **Hover lifts**: `translateY(-2px)` with shadow upgrade
- **Reduced motion**: Respects prefers-reduced-motion

---

## Architecture Decisions

**Feature-sliced structure** — each domain (marketplace, feed, collection) owns its own components, keeping domain logic collocated and making it trivial to add new modules.

**Optimistic updates** — Like/save operations update Zustand state immediately; no waiting for a server round-trip. Errors would revert state in production.

**Simulated API with realistic delays** — 200–400ms artificial latency in services/api.ts exercises TanStack Query's loading/skeleton states in development.

**Code splitting** — All three page-level features are React.lazy-loaded. Only the shell loads on initial paint.

**Persistent state** — Zustand persist middleware serialises collection, UI prefs, and feed interactions to localStorage. Users return to exactly where they left off.

---

## Contributing

Contributions are welcome! Please read the contributing guidelines:

1. Fork the repository
2. Create your feature branch: git checkout -b feat/amazing-feature
3. Commit your changes: git commit -m 'feat: add amazing feature'
4. Push to the branch: git push origin feat/amazing-feature
5. Open a Pull Request using the provided template

Please use [Conventional Commits](https://www.conventionalcommits.org/) for commit messages.

---

## License

Distributed under the MIT License. See LICENSE for more information.

---

<div align="center">

Built with precision by **sriiverse**

⭐ Star this repo if you found it useful!

</div>