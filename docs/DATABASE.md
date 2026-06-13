# Database Model — Firestore

## Collections Overview

```
firestore/
└── users/
    └── {userId}/
        ├── (user document)
        ├── dailyLogs/
        │   └── {date}/
        ├── achievements/
        │   └── {badgeId}/
        └── challenges/
            └── {date}/
```

## User Document

**Path:** `users/{userId}`

```javascript
{
  uid: string,              // Firebase UID
  email: string,
  displayName: string,
  age: number,              // 11-18
  gender: "male" | "female",
  xp: number,               // Total XP points
  level: number,            // floor(xp/100) + 1
  createdAt: string         // ISO timestamp
}
```

## Daily Log Document

**Path:** `users/{userId}/dailyLogs/{date}`  
**Document ID:** `yyyy-MM-dd` (e.g. `2026-06-07`)

```javascript
{
  date: string,             // "2026-06-07"
  screenTime: number,       // hours (0-24)
  sleep: number,            // hours (0-14)
  physicalActivity: number, // minutes (0-300)
  socialInteraction: number,// hours (0-12)
  wellnessScore: number,    // 0-100 (computed)
  updatedAt: string         // ISO timestamp
}
```

## Achievement Document

**Path:** `users/{userId}/achievements/{badgeId}`

```javascript
{
  id: string,               // sleep-master | digital-detox | ...
  earnedAt: string          // date when earned (yyyy-MM-dd)
}
```

**Badge IDs:**
- `sleep-master`
- `digital-detox`
- `fitness-hero`
- `social-butterfly`
- `balance-champion`

## Challenge Document

**Path:** `users/{userId}/challenges/{date}`

```javascript
{
  challengeId: string,        // walk | no-phone-sleep | ...
  completed: boolean,
  completedAt: string         // ISO timestamp
}
```

## Local Storage Keys (Demo Mode)

| Key | Structure |
|-----|-----------|
| `lbt_user` | User object |
| `lbt_logs` | `{ [uid]: DailyLog[] }` |
| `lbt_badges` | `{ [uid]: Achievement[] }` |
| `lbt_challenges` | `{ [uid]: { [date]: Challenge } }` |

## Firestore Security Rules (препорака)

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;

      match /dailyLogs/{logId} {
        allow read, write: if request.auth != null && request.auth.uid == userId;
      }
      match /achievements/{badgeId} {
        allow read, write: if request.auth != null && request.auth.uid == userId;
      }
      match /challenges/{date} {
        allow read, write: if request.auth != null && request.auth.uid == userId;
      }
    }
  }
}
```

## Indexes

Default indexes се доволни. За analytics queries по date range, користи:
- `dailyLogs` ordered by `date` ASC

## Entity Relationship

```
User 1 ──── * DailyLog
User 1 ──── * Achievement
User 1 ──── * Challenge
User.age + User.gender ──── HBSC_BENCHMARKS (static, not in DB)
```
