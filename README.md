# Life Balance Tracker

A digital solution inspired by the **HBSC (Health Behaviour in School-aged Children)** study — designed to help young people (ages 11–18) build a healthier balance between their digital and real-life activities.

## Live Demo

https://life-balance-tracker.vercel.app/

## Features

* **Daily Input** — Screen Time, sleep, physical activity, social interaction
* **Digital Wellness Score** — automatic 0–100 scoring with a circular indicator
* **Personalized Recommendations** — based on user input data
* **Analytics** — daily, weekly, and monthly insights (Recharts)
* **AI Wellness Coach** — rule-based analysis and advice
* **Gamification** — XP system, levels, and 5 achievement badges
* **Daily Challenges** — tasks with XP rewards
* **HBSC Insights** — educational section with HBSC statistics
* **Peer Comparison** — comparison with HBSC averages by age/gender

## Technologies

* React 19 + Vite
* Tailwind CSS 4
* Recharts
* Firebase (Auth + Firestore) — with localStorage demo fallback
* React Router DOM
* Lucide React icons


## Project Structure

```
life-balance-tracker/
├── docs/                    # Architecture, wireframes, DB model
├── public/
├── src/
│   ├── components/
│   │   ├── layout/
│   │   └── ui/
│   ├── context/
│   ├── data/
│   ├── pages/
│   ├── services/
│   └── utils/
└── package.json
```

## Pages

| Route           | Description             |
| --------------- | ----------------------- |
| `/login`        | Login                   |
| `/register`     | Register                |
| `/dashboard`    | Main dashboard          |
| `/analytics`    | Charts and analytics    |
| `/achievements` | Badges and XP           |
| `/challenges`   | Daily challenges        |
| `/coach`        | AI Wellness Coach       |
| `/hbsc`         | HBSC educational center |
| `/profile`      | User profile            |

## HBSC Sources

* MK HBSC Platform: https://www.mkhbsc.com/en/home/
* HBSC International: https://hbsc.org/
* HBSC Data Browser: https://data-browser.hbsc.org/






