import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile,
} from 'firebase/auth';
import { doc, setDoc, getDoc, collection, query, orderBy, getDocs, writeBatch } from 'firebase/firestore';
import { auth, db, isFirebaseConfigured } from './firebase';
import { formatDate, calculateWellnessScore, checkAchievements } from '../utils/wellness';
import { DAILY_CHALLENGES } from '../data/hbscData';

const STORAGE_KEY = 'lbt_user';
const LOGS_KEY = 'lbt_logs';
const BADGES_KEY = 'lbt_badges';
const CHALLENGES_KEY = 'lbt_challenges';

function getLocalUser() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY));
  } catch {
    return null;
  }
}

function setLocalUser(user) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
}

function getLocalLogs(uid) {
  try {
    const all = JSON.parse(localStorage.getItem(LOGS_KEY) || '{}');
    return all[uid] || [];
  } catch {
    return [];
  }
}

function setLocalLogs(uid, logs) {
  const all = JSON.parse(localStorage.getItem(LOGS_KEY) || '{}');
  all[uid] = logs;
  localStorage.setItem(LOGS_KEY, JSON.stringify(all));
}

function getLocalBadges(uid) {
  try {
    const all = JSON.parse(localStorage.getItem(BADGES_KEY) || '{}');
    return all[uid] || [];
  } catch {
    return [];
  }
}

function setLocalBadges(uid, badges) {
  const all = JSON.parse(localStorage.getItem(BADGES_KEY) || '{}');
  all[uid] = badges;
  localStorage.setItem(BADGES_KEY, JSON.stringify(all));
}

function getLocalChallenges(uid) {
  try {
    const all = JSON.parse(localStorage.getItem(CHALLENGES_KEY) || '{}');
    return all[uid] || {};
  } catch {
    return {};
  }
}

function setLocalChallenges(uid, challenges) {
  const all = JSON.parse(localStorage.getItem(CHALLENGES_KEY) || '{}');
  all[uid] = challenges;
  localStorage.setItem(CHALLENGES_KEY, JSON.stringify(all));
}

function getDailyChallengeForDate(dateStr) {
  const hash = dateStr.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0);
  return DAILY_CHALLENGES[hash % DAILY_CHALLENGES.length];
}

export async function register(email, password, profile) {
  if (isFirebaseConfigured && auth && db) {
    const cred = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(cred.user, { displayName: profile.displayName });
    const userData = {
      uid: cred.user.uid,
      email,
      displayName: profile.displayName,
      age: profile.age,
      gender: profile.gender,
      xp: 0,
      level: 1,
      createdAt: new Date().toISOString(),
    };
    await setDoc(doc(db, 'users', cred.user.uid), userData);
    return userData;
  }

  const uid = `local_${Date.now()}`;
  const userData = {
    uid,
    email,
    displayName: profile.displayName,
    age: profile.age,
    gender: profile.gender,
    xp: 0,
    level: 1,
    createdAt: new Date().toISOString(),
  };
  setLocalUser(userData);
  return userData;
}

export async function login(email, password) {
  if (isFirebaseConfigured && auth && db) {
    const cred = await signInWithEmailAndPassword(auth, email, password);
    const snap = await getDoc(doc(db, 'users', cred.user.uid));
    return snap.exists() ? snap.data() : { uid: cred.user.uid, email, displayName: cred.user.displayName };
  }

  const user = getLocalUser();
  if (user && user.email === email) return user;

  const uid = `local_${Date.now()}`;
  const userData = {
    uid,
    email,
    displayName: email.split('@')[0],
    age: 15,
    gender: 'male',
    xp: 0,
    level: 1,
    createdAt: new Date().toISOString(),
  };
  setLocalUser(userData);
  return userData;
}

export async function logout() {
  if (isFirebaseConfigured && auth) {
    await signOut(auth);
  } else {
    localStorage.removeItem(STORAGE_KEY);
  }
}

export function subscribeAuth(callback) {
  if (isFirebaseConfigured && auth && db) {
    return onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        const snap = await getDoc(doc(db, 'users', firebaseUser.uid));
        callback(snap.exists() ? snap.data() : { uid: firebaseUser.uid, email: firebaseUser.email });
      } else {
        callback(null);
      }
    });
  }

  callback(getLocalUser());
  return () => {};
}

export async function updateUserProfile(uid, updates) {
  if (isFirebaseConfigured && db) {
    await setDoc(doc(db, 'users', uid), updates, { merge: true });
  } else {
    const user = getLocalUser();
    if (user?.uid === uid) {
      setLocalUser({ ...user, ...updates });
    }
  }
}

export async function getUserLogs(uid) {
  if (isFirebaseConfigured && db) {
    const q = query(collection(db, 'users', uid, 'dailyLogs'), orderBy('date', 'asc'));
    const snap = await getDocs(q);
    return snap.docs.map((d) => d.data());
  }
  return getLocalLogs(uid);
}

export async function saveDailyLog(uid, entry) {
  const date = entry.date || formatDate();
  const wellnessScore = calculateWellnessScore(entry);
  const log = {
    date,
    screenTime: Number(entry.screenTime) || 0,
    sleep: Number(entry.sleep) || 0,
    physicalActivity: Number(entry.physicalActivity) || 0,
    socialInteraction: Number(entry.socialInteraction) || 0,
    wellnessScore,
    updatedAt: new Date().toISOString(),
  };

  let xpGain = 10;
  const isNew = !getLocalLogs(uid).find((l) => l.date === date);

  if (isFirebaseConfigured && db) {
    await setDoc(doc(db, 'users', uid, 'dailyLogs', date), log, { merge: true });
    const logs = await getUserLogs(uid);
    const badges = await checkAndAwardBadges(uid, logs, xpGain, isNew);
    return { log, xpGain, badges };
  }

  const logs = getLocalLogs(uid);
  const idx = logs.findIndex((l) => l.date === date);
  if (idx >= 0) logs[idx] = log;
  else logs.push(log);
  logs.sort((a, b) => a.date.localeCompare(b.date));
  setLocalLogs(uid, logs);

  const badges = await checkAndAwardBadges(uid, logs, isNew ? xpGain : 0, isNew);
  return { log, xpGain: isNew ? xpGain : 0, badges };
}

async function checkAndAwardBadges(uid, logs, xpGain, isNewLog) {
  const existingBadges = isFirebaseConfigured && db
    ? (await getUserBadges(uid))
    : getLocalBadges(uid);

  const newBadges = checkAchievements(logs, existingBadges);
  const newlyEarned = newBadges.filter((b) => !existingBadges.find((e) => e.id === b.id));

  let totalXpGain = isNewLog ? xpGain : 0;
  for (const badge of newlyEarned) {
    totalXpGain += 50;
    if (badge.id === 'balance-champion') totalXpGain += 50;
  }

  if (newlyEarned.length > 0 || totalXpGain > 0) {
    if (isFirebaseConfigured && db) {
      const batch = writeBatch(db);
      for (const badge of newlyEarned) {
        batch.set(doc(db, 'users', uid, 'achievements', badge.id), badge);
      }
      const userSnap = await getDoc(doc(db, 'users', uid));
      const currentXp = (userSnap.data()?.xp || 0) + totalXpGain;
      batch.update(doc(db, 'users', uid), { xp: currentXp, level: Math.floor(currentXp / 100) + 1 });
      await batch.commit();
    } else {
      setLocalBadges(uid, newBadges);
      const user = getLocalUser();
      if (user?.uid === uid) {
        const newXp = (user.xp || 0) + totalXpGain;
        setLocalUser({ ...user, xp: newXp, level: Math.floor(newXp / 100) + 1 });
      }
    }
  }

  return newlyEarned;
}

export async function getUserBadges(uid) {
  if (isFirebaseConfigured && db) {
    const snap = await getDocs(collection(db, 'users', uid, 'achievements'));
    return snap.docs.map((d) => d.data());
  }
  return getLocalBadges(uid);
}

export async function completeChallenge(uid, dateStr) {
  const challenge = getDailyChallengeForDate(dateStr);
  const xpGain = challenge.xp;

  if (isFirebaseConfigured && db) {
    await setDoc(doc(db, 'users', uid, 'challenges', dateStr), {
      challengeId: challenge.id,
      completed: true,
      completedAt: new Date().toISOString(),
    });
    const userSnap = await getDoc(doc(db, 'users', uid));
    const currentXp = (userSnap.data()?.xp || 0) + xpGain;
    await setDoc(doc(db, 'users', uid), { xp: currentXp, level: Math.floor(currentXp / 100) + 1 }, { merge: true });
  } else {
    const challenges = getLocalChallenges(uid);
    challenges[dateStr] = { challengeId: challenge.id, completed: true, completedAt: new Date().toISOString() };
    setLocalChallenges(uid, challenges);
    const user = getLocalUser();
    if (user?.uid === uid) {
      const newXp = (user.xp || 0) + xpGain;
      setLocalUser({ ...user, xp: newXp, level: Math.floor(newXp / 100) + 1 });
    }
  }

  return { challenge, xpGain };
}

export async function getChallengeStatus(uid, dateStr) {
  if (isFirebaseConfigured && db) {
    const snap = await getDoc(doc(db, 'users', uid, 'challenges', dateStr));
    return snap.exists() ? snap.data() : null;
  }
  const challenges = getLocalChallenges(uid);
  return challenges[dateStr] || null;
}

export async function refreshUser(uid) {
  if (isFirebaseConfigured && db) {
    const snap = await getDoc(doc(db, 'users', uid));
    return snap.exists() ? snap.data() : null;
  }
  return getLocalUser();
}

export { getDailyChallengeForDate };
