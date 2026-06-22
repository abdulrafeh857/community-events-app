# Community Events App

A production-grade React Native community events application built with Expo, TypeScript, and a layered architecture designed for maintainability, testability, and interview-level engineering review.

Browse events, filter by category, RSVP with optimistic updates, view event details, manage your personal event list, and explore host profiles — all with responsive layouts for phone, tablet, and web.

---

## Features

| Feature          | Description                                                                                     |
| ---------------- | ----------------------------------------------------------------------------------------------- |
| **Discover**     | Paginated event grid with category filtering, pull-to-refresh, and responsive 1–2 column layout |
| **Event Detail** | Full event view with hero image, RSVP toggle, and host navigation                               |
| **My Events**    | Derived upcoming/past lists from RSVP state + event cache                                       |
| **Host Profile** | Host info, event stats, and hosted events derived from event cache                              |
| **RSVP**         | Optimistic toggle with AsyncStorage persistence and rollback on error                           |
| **Deep Linking** | `eventsapp://event/{id}` (native) · `https://app/events/{id}` (web)                             |

---

## Tech Stack

| Technology        | Version    | Role                                  |
| ----------------- | ---------- | ------------------------------------- |
| Expo SDK          | 56         | Build tooling, routing, native APIs   |
| React Native      | 0.85       | Cross-platform UI                     |
| React             | 19         | UI runtime                            |
| TypeScript        | 6 (strict) | Type safety                           |
| Expo Router       | 56         | File-based navigation + deep links    |
| Context + Reducer | —          | State management (no Redux/Zustand)   |
| AsyncStorage      | 2.2        | RSVP + preference persistence         |
| Jest + RTL        | 29 / 13    | Unit, component, and selector testing |

---

## Architecture

```
┌─────────────────────────────────────────────────────────────┐
│  UI Layer          features/ · components/ · app/           │
│  (screens, primitives — hooks & navigation helpers only)    │
└──────────────────────────┬──────────────────────────────────┘
                           │ useEvents · useRSVP · useAppState
┌──────────────────────────▼──────────────────────────────────┐
│  Hooks Layer       state/hooks/                             │
│  (stable consumer API — no context internals in UI)        │
└──────────────────────────┬──────────────────────────────────┘
                           │
┌──────────────────────────▼──────────────────────────────────┐
│  Context Layer     state/context/                             │
│  AppProvider · EventProvider · RSVPProvider                   │
│  (side effects, fetch orchestration, persistence)             │
└──────────────────────────┬──────────────────────────────────┘
                           │ dispatch
┌──────────────────────────▼──────────────────────────────────┐
│  Reducer Layer     state/reducers/  (pure state machines)     │
└──────────────────────────┬──────────────────────────────────┘
                           │
┌──────────────────────────▼──────────────────────────────────┐
│  Service Layer     services/  (EventService contract)         │
└──────────────────────────┬──────────────────────────────────┘
                           │
┌──────────────────────────▼──────────────────────────────────┐
│  Repository Layer  repositories/  (data access + mapping)     │
└──────────────────────────┬──────────────────────────────────┘
                           │
┌──────────────────────────▼──────────────────────────────────┐
│  API Layer         api/  (fetch client, interceptors)         │
└─────────────────────────────────────────────────────────────┘

         ┌──────────────────────────────────────┐
         │  Pure Selectors (derived features)   │
         │  selectMyEvents · selectHostProfile    │
         └──────────────────────────────────────┘
```

**Layer rules (enforced throughout the codebase):**

- UI → hooks only (no API, no reducers, no services)
- Hooks → providers only
- Providers → services only
- Services → repositories → API
- Reducers and selectors are pure functions
- Domain models (`src/models/`) are the only data shape in UI

See [ENGINEERING_DECISIONS.md](./ENGINEERING_DECISIONS.md) for full rationale.

---

## Folder Structure

```
app/                          # Expo Router routes
  (tabs)/                     # Tab navigator (Discover, My Events)
  event/[id].tsx              # Event detail
  events/[id].tsx             # Web deep-link alias
  host/[id].tsx               # Host profile

src/
  features/                   # Feature screens + feature components
    discover/
    event-detail/
    my-events/
    host/
  components/                 # Shared UI primitives (Screen, AppHeader, etc.)
  state/
    context/                  # Providers (App, Event, RSVP)
    hooks/                    # useEvents, useRSVP, useAppState
    reducers/                 # Pure reducers
    actions/                  # Action type definitions
    utils/                    # Persistence helpers
  services/
    contracts/                # Service interfaces
    mappers/                  # DTO → domain mapping
    api/                      # API DTO types
  repositories/               # Data access layer
  api/                        # HTTP client + interceptors
  models/                     # Domain models (Event, Host, RSVP, etc.)
  navigation/                 # Routes, linking, navigation contracts
  theme/                      # Design tokens + responsive utilities
  utils/                      # Date formatting, validation
  types/                      # Shared types (AsyncState, primitives)
  test/                       # Test utilities (render, mocks)
  config/                     # API configuration
  constants/                  # Storage keys
  storage/                    # AsyncStorage wrapper

screenshots/                  # App screenshots (see below)
```

---

## Getting Started

### Prerequisites

> **Node.js:** Use **Node 22.13+** (recommended) or Node 20.19+. Node 21 is not supported and will show engine warnings.

```bash
node --version   # should be v20.19+, v22.13+, or v24.3+
```

### Install & Run

```bash
npm install
npm start          # Expo dev server (press i/a/w for iOS/Android/Web)
```

Platform shortcuts:

```bash
npm run ios        # iOS simulator
npm run android    # Android emulator
npm run web        # Web browser
```

### Data source

Events load from the interview mock API (`GET https://mocki.io/v1/demo-events-api`). If that endpoint is unavailable, the app falls back to the local `sample.json` file at the project root.

Override the URL with `EXPO_PUBLIC_DEMO_EVENTS_URL` in `.env` if needed.

### Quality Checks

```bash
npm run lint       # ESLint (zero warnings enforced)
npm run typecheck  # TypeScript strict check
npm test           # Jest (18 tests)
npm run test:ci    # CI-safe single-threaded run
npm run build      # Static web export
npm run format:check
```

---

## Key Engineering Decisions

### Context + Reducer instead of Redux

The app's state has three bounded domains (app preferences, events, RSVP). Context + pure reducers provide Redux-like predictability without middleware, boilerplate, or an extra dependency. Each reducer is independently unit-testable.

### Pure selectors for derived features

My Events and Host Profile do not call APIs. Pure selector functions (`selectMyEvents`, `selectHostProfile`) merge RSVP IDs with the event cache, filter by date, and compute stats. This keeps screens thin and selectors fully testable with fake timers.

### Optimistic RSVP updates

RSVP toggles update UI immediately, persist to AsyncStorage, and roll back on API failure. `EventProvider` syncs `attendeeCount` across list and detail views.

### Repository layer isolates API shapes

API responses use `snake_case` DTOs. Repositories map to `camelCase` domain models before any data reaches services or UI. UI never sees raw API payloads.

### Domain models separated from DTOs

`Event`, `Host`, and `RSVP` in `src/models/` are the contract for all features. Mapper implementations live in `src/services/mappers/`. Type contracts in `*.mapper.ts` files document expected transformations.

---

## Testing Strategy

### Three-level model

| Level         | Scope                  | Files                                                 |
| ------------- | ---------------------- | ----------------------------------------------------- |
| **Component** | UI + provider wiring   | `EventCard.test.tsx`                                  |
| **Store**     | Reducers + persistence | `rsvp.reducer.test.ts`, `persistence.test.ts`         |
| **Selector**  | Pure derivation logic  | `selectMyEvents.test.ts`, `selectHostProfile.test.ts` |

### Mocking strategy

All external boundaries are mocked in `jest.setup.ts`:

- AsyncStorage (deterministic persistence)
- Reanimated + Gesture Handler (native module stability)
- Navigation helpers (no real routing)
- EventService via `src/test/mock-services.ts` (no real API)

Test utilities in `src/test/`:

```tsx
import { createMockEvent, renderWithProviders, flushProviderEffects } from '@/test';
```

### CI stability

- `CI=true` disables Watchman (prevents CI/sandbox flakiness)
- `test:ci` uses `--runInBand` for deterministic parallel safety
- Fake timers for date-dependent selector tests

---

## Performance Considerations

| Technique                       | Where                                           |
| ------------------------------- | ----------------------------------------------- |
| `FlatList` virtualization       | Discover, My Events, Host events list           |
| `memo()` on cards/sections      | EventCard, HostHeader, HostStats, primitives    |
| `useMemo` in hooks              | `useMyEvents`, `useHostProfile`                 |
| `useCallback` for list handlers | `keyExtractor`, `renderItem`                    |
| Cache-first navigation          | Event detail skips fetch when list cache exists |
| Idle-only bootstrap fetch       | Host profile fetches only when cache is `idle`  |

### Context splitting note

RSVP state uses a single context — any RSVP toggle re-renders all `useRSVP()` subscribers. Acceptable for MVP list sizes. See trade-offs below.

---

## Trade-offs

| Area             | Current choice               | Alternative            | Why                                               |
| ---------------- | ---------------------------- | ---------------------- | ------------------------------------------------- |
| State management | Context + Reducer            | Redux, Zustand         | Right complexity; reducers stay pure and testable |
| Host profile     | Derived from event cache     | Dedicated host API     | Host embedded in Event model; avoids duplication  |
| RSVP re-renders  | Single RSVP context          | Selector/split context | Simpler wiring; documented perf trade-off         |
| Caching          | In-memory event list         | SWR / React Query      | MVP scope; service contract supports pagination   |
| Pagination       | Backend contract ready       | Infinite scroll UI     | Deferred; `pagination` available in `useEvents`   |
| Image loading    | AppImage + ActivityIndicator | expo-image disk cache  | Sufficient for MVP; upgrade path clear            |

---

## Screenshots

> Add screenshots after running the app locally. Expected paths:

| Screen       | Path                                                             |
| ------------ | ---------------------------------------------------------------- |
| Discover     | [`screenshots/discover.png`](./screenshots/discover.png)         |
| Event Detail | [`screenshots/event-detail.png`](./screenshots/event-detail.png) |
| My Events    | [`screenshots/my-events.png`](./screenshots/my-events.png)       |
| Host Profile | [`screenshots/host.png`](./screenshots/host.png)                 |

```bash
# Capture screenshots after running the app:
npm start
# Then save simulator/device screenshots to screenshots/
```

---

## Deep Linking

| Platform | URL pattern               |
| -------- | ------------------------- |
| Native   | `eventsapp://event/{id}`  |
| Web      | `https://app/events/{id}` |
| Host     | `eventsapp://host/{id}`   |

Configured in `app.json` (`scheme: eventsapp`) and `src/navigation/linking.ts`.

---

## License

Private — interview / assessment submission.
