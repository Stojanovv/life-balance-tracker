# План за имплементација

## Фаза 1: Основа ✅

- [x] Vite + React + Tailwind setup
- [x] Project folder structure
- [x] Routing (8 routes + auth guards)
- [x] AuthContext + dual storage layer
- [x] Firebase config with env vars

## Фаза 2: Core Features ✅

- [x] Login / Register pages
- [x] Dashboard with habit tracking form
- [x] Wellness Score algorithm (0–100)
- [x] Circular progress indicator
- [x] Personalized recommendations engine
- [x] Save daily log + XP award

## Фаза 3: Analytics & Visualization ✅

- [x] Recharts integration
- [x] Daily / Weekly / Monthly views
- [x] 4 chart types (Score, Screen+Sleep, Activity, Social)
- [x] Summary statistics

## Фаза 4: Gamification ✅

- [x] XP system + levels
- [x] 5 achievement badges with auto-detection
- [x] Daily challenges with deterministic daily selection
- [x] Challenge completion + XP

## Фаза 5: AI & Education ✅

- [x] Rule-based AI Wellness Coach
- [x] HBSC Insights educational center (6 articles)
- [x] Peer comparison with HBSC benchmarks

## Фаза 6: Polish ✅

- [x] Responsive mobile sidebar
- [x] Dark theme startup aesthetic
- [x] Profile page with settings
- [x] Documentation (architecture, DB, screens, wireframes)

---

## Фаза 7: Deployment (следен чекор)

```bash
# Build
npm run build

# Deploy to Vercel
npx vercel --prod

# Or Netlify
npx netlify deploy --prod --dir=dist
```

**Checklist:**
- [ ] Firebase project created
- [ ] `.env` configured
- [ ] Firestore security rules applied
- [ ] Deploy to hosting
- [ ] Test on mobile devices

---

## Фаза 8: Предавање

1. **GitHub repo** — push code with README
2. **Live demo URL** — Vercel/Netlify link
3. **Документ (PDF/Word)** со:
   - HBSC проблем (digital balance)
   - Целна група (11–18)
   - Како работи решението
   - Expected impact
   - Screenshots

---

## Идеи за идни надградби

### Краткoroк (1–2 недели)

| Feature | Опис |
|---------|------|
| **Push notifications** | Daily reminder to log habits |
| **Export data** | CSV/PDF export of logs |
| **Dark/Light theme toggle** | User preference |
| **Macedonian/English i18n** | Full localization |

### Среден рок (1 месец)

| Feature | Опис |
|---------|------|
| **Real OpenAI integration** | Replace rule-based coach with GPT-4 |
| **Social features** | Friend leaderboard (anonymous) |
| **Wearable sync** | Apple Health / Google Fit API |
| **Parent/teacher dashboard** | Aggregated anonymous class stats |

### Долг рок (3+ месеци)

| Feature | Опис |
|---------|------|
| **Native mobile app** | React Native / Flutter port |
| **School integration** | Partner with MK HBSC team |
| **Real-time HBSC API** | Live benchmark data from mkhbsc.com |
| **ML predictions** | Predict wellness trends |
| **Crisis resources** | Integration with mental health hotlines |

### Technical Improvements

- Unit tests (Vitest) for wellness scoring
- E2E tests (Playwright)
- PWA support (offline mode)
- Firebase Cloud Functions for scheduled reminders
- Rate limiting on AI coach API

---

## Временска линија (препорака)

```
Week 1: Setup + Dashboard + Scoring     ✅ Done
Week 2: Analytics + Gamification        ✅ Done
Week 3: Coach + HBSC + Profile          ✅ Done
Week 4: Firebase deploy + Documentation + Presentation
```

## Оценка на complexity

| Component | Effort | Status |
|-----------|--------|--------|
| Auth | Medium | ✅ |
| Dashboard | High | ✅ |
| Analytics | Medium | ✅ |
| Gamification | Medium | ✅ |
| AI Coach | Low (rule-based) | ✅ |
| HBSC Content | Low | ✅ |
| Firebase Deploy | Medium | Pending |
