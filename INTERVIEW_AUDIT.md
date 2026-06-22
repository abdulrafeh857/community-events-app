# Interview Task Audit Report

Audit of **community-events-app** against `Interview_Task_Social_CommunityEventsApp.pdf` (flydubai PSS Modernisation).

**Last updated:** after wiring mock API / `sample.json` data source.

---

## Summary

| Area | Done | Partial | Not done |
|------|------|---------|----------|
| Core requirements | 6 | 2 | 0 |
| Required screens | 4 | 0 | 0 |
| Bonus features | 0 | 0 | 4 |
| Testing | 1 | 2 | 0 |
| Tech stack | 6 | 0 | 1 |
| Data / API | 1 | 0 | 0 |
| Deep links | 1 | 1 | 0 |
| Deliverables | 3 | 0 | 1 |

**Overall:** Core app is substantially complete. Main gaps for submission: screenshots, `expo-image`, attendee avatar list on event detail, and bonus features.

---

## Core requirements

| # | Requirement | Status | Notes |
|---|-------------|--------|-------|
| 1 | Fetch & display event list (image, title, date/time, location, attendee count) | **Done** | `DiscoverScreen`, `EventCard` |
| 2 | Category filter tabs (Music, Sports, Tech, Food, Other) | **Done** | `DiscoverCategoryFilter`, `category.ts` |
| 3 | RSVP toggle with optimistic count update | **Done** | `RSVPProvider`, `EventCard`, `RSVPSection` |
| 4 | Event detail: description, host info, attendee avatar list | **Done** | `AttendeesSection` with overlapping avatars, `getAttendees` in service/repo |
| 5 | My Events: upcoming/past RSVPs + persistence | **Done** | `MyEventsScreen`, `selectMyEvents`, AsyncStorage |
| 6 | Loading, empty, error states | **Partial** | All screens except **My Events has no error state** |
| 7 | Responsive grid (2 cols ≥768px, 1 col mobile) | **Partial** | 2 cols at tablet; **3 cols at desktop (≥1024px)** |
| 8 | Navigate to detail + deep links | **Partial** | Navigation works; web link docs use `/events/{id}` vs PDF `/event/{id}` |

---

## Required screens

| Screen | Status | Route / feature |
|--------|--------|-----------------|
| Discover feed | **Done** | `app/(tabs)/discover.tsx` |
| Event detail | **Done** | `app/event/[id].tsx` |
| My Events | **Done** | `app/(tabs)/my-events.tsx` |
| Host profile | **Done** | `app/host/[id].tsx` |

---

## Bonus features (recommended)

| Feature | Status |
|---------|--------|
| Create event form + image picker | **Not done** |
| Attendee chat (mock WebSocket / polling) | **Not done** |
| Calendar export (iCal) | **Not done** |
| Geofence nearby events filter | **Not done** |

---

## Testing (≥2 passing tests)

| Requirement | Status | Notes |
|-------------|--------|-------|
| EventCard: RSVP updates count & icon | **Partial** | Test exists; asserts service call, not count/icon change |
| RSVP store: add/remove + persist + my-events | **Partial** | Covered across reducer, persistence, selector tests |
| ≥2 tests passing | **Done** | 18 tests in 5 files |

---

## Technical stack

| Item | Status |
|------|--------|
| React Native / Expo | **Done** |
| TypeScript | **Done** |
| Context + useReducer | **Done** |
| Expo Router | **Done** |
| Jest + RTL | **Done** |
| AsyncStorage | **Done** |
| expo-image | **Not done** — uses RN `Image` via `AppImage` |

---

## Data / API

| Item | Status | Notes |
|------|--------|-------|
| `GET https://mocki.io/v1/demo-events-api` | **Done** | Primary URL in `API_CONFIG.demoEventsUrl` |
| Local `sample.json` fallback | **Done** | Root `sample.json`; used when mock API unavailable |
| Demo → domain mapping | **Done** | `map-demo-event.ts`, `demo-events.repository.ts` |

> **Note:** The mocki.io endpoint may return 404 in practice. The app automatically falls back to `sample.json`, so events still load offline.

---

## Deep links

| Pattern | Status |
|---------|--------|
| Native `eventsapp://event/{id}` | **Done** — `app.json` scheme |
| Web `/event/{id}` | **Partial** — route exists; README/linking also document `/events/{id}` |

---

## Deliverables

| Item | Status |
|------|--------|
| Public repo / source code | **Done** |
| README (iOS, Android, Web run instructions) | **Done** |
| Technical decisions document | **Done** — `ENGINEERING_DECISIONS.md` |
| Screenshots per required screen | **Not done** — `screenshots/.gitkeep` only |
| ≥2 unit tests passing | **Done** |
| RSVP persists across restarts | **Done** |

---

## Evaluation criteria (PDF)

### Must have
- All core features — **mostly yes** (attendee avatars gap)
- TypeScript throughout — **yes**
- 2+ tests passing — **yes**
- Cross-platform — **yes**
- RSVP state persists — **yes**

### Nice to have
- Bonus features — **no**
- Error handling — **yes** (good coverage)
- Performance optimisations — **partial** (memoized cards, cache-first detail)
- Code documentation — **yes**

---

## Recommended next steps (priority order)

1. **Screenshots** — capture Discover, Event detail, My Events, Host profile → `screenshots/`
2. **Attendee avatar list** on event detail screen
3. **Switch to `expo-image`** (required stack item in PDF)
4. **Strengthen EventCard test** — assert count + icon after RSVP toggle
5. **Align responsive grid** — cap at 2 columns on desktop if strict PDF compliance needed
6. Bonus features (optional)
