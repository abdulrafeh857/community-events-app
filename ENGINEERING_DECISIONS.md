# Engineering Decisions

This document records the architectural rationale behind the Community Events App. It is intended for technical reviewers, interview panels, and future maintainers.

---

## 1. Architecture Rationale

The application follows a **strict unidirectional data flow**:

```
UI → Hooks → Context/Providers → Reducers → Services → Repositories → API
```

### Why this shape?

| Layer                               | Responsibility                                    | Why separated                            |
| ----------------------------------- | ------------------------------------------------- | ---------------------------------------- |
| **UI (`features/`, `components/`)** | Render, user interaction, navigation calls        | Keeps screens thin and testable          |
| **Hooks (`state/hooks/`)**          | Stable consumer API for features                  | Screens never touch context internals    |
| **Providers (`state/context/`)**    | Side effects, orchestration, dependency injection | Single place for fetch/persist logic     |
| **Reducers (`state/reducers/`)**    | Pure state transitions                            | Predictable, unit-testable state machine |
| **Services (`services/`)**          | Business orchestration contracts                  | Swappable implementations                |
| **Repositories (`repositories/`)**  | Data access + mapping                             | API shapes never leak to UI              |
| **API (`api/`)**                    | HTTP transport                                    | Network concerns isolated                |

**Invariant:** UI never imports repositories, API clients, or DTOs. Domain models are the only data shape above the service boundary.

---

## 2. State Model

### Context + Reducer (not Redux / Zustand)

Three isolated state domains:

| Domain     | State                                         | Persistence     |
| ---------- | --------------------------------------------- | --------------- |
| **App**    | Category filter, connectivity, sync timestamp | AsyncStorage    |
| **Events** | List, selected event, pagination              | In-memory cache |
| **RSVP**   | RSVPed IDs, toggling IDs, errors              | AsyncStorage    |

**Why Context + Reducer?**

- Sufficient complexity for MVP without Redux boilerplate
- Reducers remain pure and testable in isolation
- Providers compose naturally with React Native lifecycle
- No additional runtime dependency

### Async state machine

All remote data uses a discriminated union:

```
idle | loading | success | error | refreshing
```

This powers consistent `LoadingState`, `ErrorState`, and `EmptyState` rendering across features.

### RSVP optimistic updates

RSVP toggles apply immediately in the reducer, then confirm or rollback after the service call:

1. `TOGGLE_RSVP_OPTIMISTIC` — update local state
2. `updateEventRsvpStatus` — sync event list/detail attendee counts
3. `TOGGLE_RSVP_SUCCESS` or `TOGGLE_RSVP_ERROR` — confirm or rollback

**Why optimistic?** Perceived instant feedback on a high-frequency mobile interaction. Rollback on failure preserves correctness.

---

## 3. Domain vs DTO Separation

| Layer         | Naming                   | Location                    |
| ------------- | ------------------------ | --------------------------- |
| API DTOs      | `snake_case`             | `src/services/api/types.ts` |
| Domain models | `camelCase`, typed dates | `src/models/`               |
| Mappers       | DTO → Domain             | `src/services/mappers/`     |

UI and features depend exclusively on domain models (`Event`, `Host`, `RSVP`). API response shapes are mapped at the repository boundary and never cross into components.

---

## 4. Derived Features (No Extra API)

Two features derive data from existing caches rather than calling dedicated endpoints:

### My Events

```
rsvpedEventIds (RSVP state) + events cache → filter/sort → upcoming | past
```

### Host Profile

```
events cache → filter by host.id → resolve host from event.host → stats + event list
```

**Why?** Host is embedded in the `Event` model. A separate host API would duplicate data and introduce sync risk for MVP scope.

---

## 5. Navigation Design

- **Expo Router** file-based routing with typed params
- **Navigation contracts** (`src/navigation/navigation.ts`) — no raw route strings in UI
- **Deep linking:** `eventsapp://event/{id}` (native), `https://app/events/{id}` (web)
- **Dual event routes:** `event/[id]` (native) and `events/[id]` (web alias)

---

## 6. Testing Strategy

### Three-level model

| Level         | What                        | Example                  |
| ------------- | --------------------------- | ------------------------ |
| **Component** | UI + provider integration   | `EventCard.test.tsx`     |
| **Store**     | Pure reducers + persistence | `rsvp.reducer.test.ts`   |
| **Selector**  | Pure derivation logic       | `selectMyEvents.test.ts` |

### Mocking boundaries

| Boundary       | Mock location                        |
| -------------- | ------------------------------------ |
| AsyncStorage   | `jest.setup.ts`                      |
| Navigation     | `jest.setup.ts`                      |
| EventService   | `src/test/mock-services.ts`          |
| Native modules | Reanimated, Gesture Handler in setup |

### CI stability

- `CI=true` disables Watchman
- `test:ci` runs `--runInBand` for deterministic execution
- Fake timers for date-dependent selector tests

---

## 7. Performance Strategy

| Technique                       | Application                                   |
| ------------------------------- | --------------------------------------------- |
| `FlatList` virtualization       | Discover, My Events, Host events              |
| `memo()` on cards and sections  | EventCard, HostHeader, HostStats, etc.        |
| `useMemo` in selector hooks     | `useMyEvents`, `useHostProfile`               |
| `useCallback` for list handlers | `keyExtractor`, `renderItem`                  |
| Cache-first detail navigation   | Event detail skips fetch when list cache hit  |
| Idle-only host fetch bootstrap  | Host profile does not re-fetch on every mount |

### Known trade-off: RSVP context re-renders

RSVP state lives in a single context. Any toggle re-renders all `useRSVP()` subscribers (including EventCards). Acceptable for MVP list sizes. Future: selector hook or split context.

---

## 8. Scaling Considerations

| Area          | Current                       | Future path                                      |
| ------------- | ----------------------------- | ------------------------------------------------ |
| Pagination    | Contract exists, UI not wired | `onEndReached` + `pagination` from `useEvents`   |
| Host API      | Derived from events           | Dedicated endpoint when hosts become first-class |
| Caching       | In-memory event list          | Stale-while-revalidate or React Query layer      |
| Offline       | RSVP persisted locally        | NetInfo + offline banner via `useAppState`       |
| Context perf  | Single RSVP context           | Selector hooks or Zustand for RSVP only          |
| Image caching | AppImage with loading state   | expo-image with disk cache                       |
| Auth          | Not implemented               | `(auth)` route group + token interceptor         |

---

## 9. Key Trade-offs Summary

| Decision            | Chosen                    | Alternative         | Reason                                         |
| ------------------- | ------------------------- | ------------------- | ---------------------------------------------- |
| State management    | Context + Reducer         | Redux, Zustand      | Right complexity for MVP; reducers stay pure   |
| Host profile        | Derived from events       | `GET /hosts/:id`    | Host embedded in Event model; zero duplication |
| My Events           | Derived from RSVP + cache | `getMyEvents()` API | Offline-capable; no extra round-trip           |
| Optimistic RSVP     | Yes with rollback         | Pessimistic         | Better mobile UX                               |
| No pagination UI    | Full list fetch           | Infinite scroll     | MVP scope; contract ready                      |
| Single RSVP context | Simple wiring             | Split contexts      | Faster delivery; documented perf trade-off     |

---

## 10. Submission Readiness Checklist

- [x] TypeScript strict mode, zero `any` in production code
- [x] ESLint + Prettier enforced (`--max-warnings 0`)
- [x] 18/18 tests passing
- [x] Web export builds successfully
- [x] No `console.log` in production source
- [x] Architecture boundaries verified
- [x] README + engineering documentation complete
