# Опис на екрани

## 1. Login (`/login`)

**Цел:** Најава на постоечки корисник

**Елементи:**
- Logo + app name
- Email / Password fields
- Submit button
- Link to Register
- Demo mode notice

**Flow:** Login → AuthContext → redirect to Dashboard

---

## 2. Register (`/register`)

**Цел:** Креирање нов профил

**Елементи:**
- Име, Email, Password, Confirm Password
- Возраст (11–18), Пол (M/F)
- Submit → Dashboard

**HBSC врска:** Возраст и пол се користат за peer comparison

---

## 3. Dashboard (`/dashboard`)

**Цел:** Главен hub — дневен внес и wellness score

**Елементи:**
| Зона | Содржина |
|------|----------|
| Left | Habit input form (4 fields) + Save |
| Left | Personalized recommendations (priority-colored cards) |
| Left | HBSC peer comparison (if profile complete) |
| Right | Circular Wellness Score (0–100) |
| Right | 4 stat mini-cards |
| Right | Today's daily challenge preview |

**Interactions:**
- Real-time score update as user types
- Save persists to DB + awards 10 XP (first log of day)

---

## 4. Analytics (`/analytics`)

**Цел:** Визуелизација на трендови

**Елементи:**
- Period toggle: Daily (7d) / Weekly (28d) / Monthly
- Summary stats row
- 4 charts: Wellness Score, Screen+Sleep, Activity, Social

**Charts:** Recharts Area/Line/Bar with dark theme tooltips

---

## 5. Achievements (`/achievements`)

**Цел:** Gamification — беџови и XP

**Елементи:**
- Level + XP progress bar
- Badge count (X/5)
- 5 badge cards (earned/locked states)
- XP earning guide

---

## 6. Daily Challenges (`/challenges`)

**Цел:** Дневна мотивација

**Елементи:**
- Featured today's challenge + Complete button
- Last 7 days grid
- Full challenge pool list

**Interaction:** Complete → +25 XP

---

## 7. AI Wellness Coach (`/coach`)

**Цел:** Персонализирана анализа

**Елементи:**
- Greeting with user name
- Analysis paragraph (based on last 5 days)
- Stats row (avg screen, sleep, activity, score)
- Tips list
- Disclaimer

---

## 8. HBSC Insights (`/hbsc`)

**Цел:** Едукативен центар

**Елементи:**
- HBSC intro banner + external link
- Article sidebar (6 topics)
- Article detail with stat highlight
- Source attribution

**Topics:** Sleep, Screen time, Fitness, Social, Mental health, Balance

---

## 9. Profile (`/profile`)

**Цел:** User settings and stats

**Елементи:**
- Edit name, age, gender
- Read-only email
- Storage mode indicator (Firebase/Demo)
- Avatar card with level
- Stats: days tracked, badges, XP, avg score

---

## Navigation (Sidebar)

Persistent on all authenticated pages:
- Dashboard, Analytics, Achievements, Challenges, AI Coach, HBSC Insights, Profile
- XP/Level indicator
- Logout

Mobile: hamburger menu overlay
