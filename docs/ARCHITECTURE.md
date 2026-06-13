# Архитектура — Life Balance Tracker

## Преглед

Life Balance Tracker е **Single Page Application (SPA)** изградена со React, со client-side routing, context-based state management и dual storage layer (Firebase / localStorage).

```
┌─────────────────────────────────────────────────────────────┐
│                        Browser (React SPA)                   │
├─────────────────────────────────────────────────────────────┤
│  Pages Layer                                                 │
│  Login │ Register │ Dashboard │ Analytics │ Achievements    │
│  Challenges │ Coach │ HBSC │ Profile                        │
├─────────────────────────────────────────────────────────────┤
│  Components Layer                                            │
│  Layout/Sidebar │ UI (Card, Button, CircularProgress...)   │
├─────────────────────────────────────────────────────────────┤
│  Context Layer                                               │
│  AuthContext (user, logs, badges, refresh)                   │
├─────────────────────────────────────────────────────────────┤
│  Services Layer                                              │
│  dataService.js ──► firebase.js (optional)                 │
│                   └──► localStorage (demo fallback)          │
├─────────────────────────────────────────────────────────────┤
│  Business Logic                                              │
│  wellness.js (scoring, recommendations, coach, achievements)│
│  hbscData.js (benchmarks, articles, challenges, badges)    │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
              ┌───────────────────────────────┐
              │  Firebase (production)         │
              │  Auth + Firestore              │
              └───────────────────────────────┘
```

## Архитектурни одлуки

### 1. Dual Storage Pattern

Апликацијата користи **adapter pattern** во `dataService.js`:
- Ако Firebase е конфигуриран → Firestore + Firebase Auth
- Инаку → localStorage (demo режим за презентација без backend)

### 2. State Management

- **AuthContext** — глобален state за user, logs, badges
- **Local component state** — form inputs, UI toggles
- **No Redux** — complexity не оправдува за овој scope

### 3. Wellness Score Algorithm

Scoring е **rule-based** (0–100), 4 категории × 25 поени:
- Screen Time (inverse — помалку = подобро)
- Sleep (optimal 8–10h)
- Physical Activity (WHO 60 min target)
- Social Interaction (2+ hours optimal)

### 4. AI Coach

Rule-based engine во `generateCoachMessage()` — анализира последни 5 дена и генерира текст. Може да се замени со OpenAI API без промена на UI.

### 5. Routing

React Router v7 со `PrivateRoute` / `PublicRoute` guards.

## Tech Stack

| Layer | Technology |
|-------|------------|
| Build | Vite 6 |
| UI Framework | React 19 |
| Styling | Tailwind CSS 4 |
| Charts | Recharts |
| Auth/DB | Firebase Auth + Firestore |
| Icons | Lucide React |
| Dates | date-fns |

## Folder Structure

```
src/
├── components/
│   ├── layout/
│   │   └── Layout.jsx          # Sidebar + page wrapper
│   └── ui/
│       ├── index.jsx           # Card, Button, Input, Badge...
│       └── CircularProgress.jsx
├── context/
│   └── AuthContext.jsx
├── data/
│   └── hbscData.js             # Static HBSC data
├── pages/
│   ├── LoginPage.jsx
│   ├── RegisterPage.jsx
│   ├── DashboardPage.jsx
│   ├── AnalyticsPage.jsx
│   ├── AchievementsPage.jsx
│   ├── ChallengesPage.jsx
│   ├── CoachPage.jsx
│   ├── HBSCPage.jsx
│   └── ProfilePage.jsx
├── services/
│   ├── firebase.js
│   └── dataService.js
├── utils/
│   └── wellness.js
├── App.jsx
├── main.jsx
└── index.css
```

## Data Flow

```
User Input (Dashboard)
    │
    ▼
saveDailyLog()
    │
    ├── calculateWellnessScore()
    ├── persist (Firebase/localStorage)
    ├── checkAchievements()
    └── award XP
    │
    ▼
AuthContext.refresh()
    │
    ▼
All pages re-render with new data
```

## Security Considerations

- Firebase Security Rules треба да ограничат read/write само на `users/{ownUid}`
- Не чувај чувствителни health data без encryption
- AI Coach вклучува disclaimer — не е медицински совет

## Deployment

Рекомендирано: **Vercel** или **Netlify**
- `npm run build` → `dist/`
- Environment variables за Firebase
