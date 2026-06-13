# Life Balance Tracker

Дигитално решение инспирирано од **HBSC (Health Behaviour in School-aged Children)** студијата — помага на младите (11–18 год.) да воспостават поздрав баланс помеѓу дигиталниот и реалниот живот.

![React](https://img.shields.io/badge/React-19-61DAFB)
![Tailwind](https://img.shields.io/badge/Tailwind-4-38B2AC)
![Firebase](https://img.shields.io/badge/Firebase-Ready-FFCA28)

## Функционалности

- **Дневен внес** — Screen Time, сон, физичка активност, социјална интеракција
- **Digital Wellness Score** — автоматска оценка 0–100 со кружен индикатор
- **Персонализирани препораки** — врз основа на внесени податоци
- **Analytics** — дневен, неделен и месечен приказ (Recharts)
- **AI Wellness Coach** — rule-based анализа и совети
- **Gamification** — XP, нивоа, 5 беџови
- **Daily Challenges** — дневни предизвици со XP награди
- **HBSC Insights** — едукативен центар со HBSC статистики
- **Peer Comparison** — споредба со HBSC просеци по возраст/пол

## Технологии

- React 19 + Vite
- Tailwind CSS 4
- Recharts
- Firebase (Auth + Firestore) — со localStorage demo fallback
- React Router DOM
- Lucide React icons

## Брз старт

```bash
cd life-balance-tracker
npm install
npm run dev
```

Отвори [http://localhost:5173](http://localhost:5173)

### Demo режим (без Firebase)

Апликацијата работи веднаш со **localStorage** — регистрирај се со било кој email/лозинка.

### Firebase конфигурација

1. Копирај `.env.example` во `.env`
2. Внеси ги Firebase credentials од [Firebase Console](https://console.firebase.google.com)
3. Овозможи Email/Password authentication
4. Креирај Firestore database

## Структура на проектот

```
life-balance-tracker/
├── docs/                    # Архитектура, wireframes, DB model
├── public/
├── src/
│   ├── components/
│   │   ├── layout/          # Sidebar, Layout
│   │   └── ui/              # Button, Card, CircularProgress...
│   ├── context/             # AuthContext
│   ├── data/                # HBSC benchmarks, articles, badges
│   ├── pages/               # 8 страници
│   ├── services/            # Firebase + data layer
│   └── utils/               # Wellness scoring, coach logic
└── package.json
```

## Страници

| Route | Опис |
|-------|------|
| `/login` | Најава |
| `/register` | Регистрација |
| `/dashboard` | Главен dashboard |
| `/analytics` | Графици и анализа |
| `/achievements` | Беџови и XP |
| `/challenges` | Дневни предизвици |
| `/coach` | AI Wellness Coach |
| `/hbsc` | HBSC едукативен центар |
| `/profile` | Профил |

## HBSC извори

- [MK HBSC Platform](https://www.mkhbsc.com/en/home/)
- [HBSC International](https://hbsc.org/)
- [HBSC Data Browser](https://data-browser.hbsc.org/)

## Документација

Погледни `docs/` фолдерот за:
- `ARCHITECTURE.md` — архитектура
- `DATABASE.md` — Firestore модел
- `SCREENS.md` — опис на екрани
- `WIREFRAMES.md` — wireframe идеи
- `IMPLEMENTATION.md` — план за имплементација

## Предавање (ПНУВ)

1. GitHub repo линк или zip
2. Live demo (Netlify/Vercel)
3. README со опис на проблемот и HBSC врска

## Лиценца

MIT — студентски проект за ПНУВ предмет.
