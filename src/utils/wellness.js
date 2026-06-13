import { format, subDays, parseISO, eachDayOfInterval, startOfMonth, endOfMonth } from 'date-fns';

export function formatDate(date = new Date()) {
  return format(date, 'yyyy-MM-dd');
}

export function getLastNDays(n) {
  return Array.from({ length: n }, (_, i) => formatDate(subDays(new Date(), n - 1 - i)));
}

export function getMonthDays(date = new Date()) {
  const start = startOfMonth(date);
  const end = endOfMonth(date);
  return eachDayOfInterval({ start, end }).map((d) => formatDate(d));
}

export function parseDate(str) {
  return parseISO(str);
}

export function getScoreColor(score) {
  if (score >= 80) return { color: 'text-success', bg: 'bg-success', label: 'Одличен баланс', ring: '#22c55e' };
  if (score >= 50) return { color: 'text-warning', bg: 'bg-warning', label: 'Добар баланс', ring: '#eab308' };
  return { color: 'text-danger', bg: 'bg-danger', label: 'Потребно подобрување', ring: '#ef4444' };
}

export function calculateWellnessScore({ screenTime, sleep, physicalActivity, socialInteraction }) {
  const screenScore = scoreScreenTime(Number(screenTime) || 0);
  const sleepScore = scoreSleep(Number(sleep) || 0);
  const activityScore = scoreActivity(Number(physicalActivity) || 0);
  const socialScore = scoreSocial(Number(socialInteraction) || 0);

  return Math.round(screenScore + sleepScore + activityScore + socialScore);
}

function scoreScreenTime(hours) {
  if (hours <= 2) return 25;
  if (hours <= 3) return 22;
  if (hours <= 4) return 18;
  if (hours <= 5) return 14;
  if (hours <= 6) return 10;
  if (hours <= 8) return 5;
  return 0;
}

function scoreSleep(hours) {
  if (hours >= 8 && hours <= 10) return 25;
  if (hours >= 7 && hours < 8) return 18;
  if (hours >= 6 && hours < 7) return 10;
  if (hours >= 5 && hours < 6) return 5;
  return 0;
}

function scoreActivity(minutes) {
  if (minutes >= 60) return 25;
  if (minutes >= 45) return 20;
  if (minutes >= 30) return 15;
  if (minutes >= 15) return 8;
  if (minutes > 0) return 4;
  return 0;
}

function scoreSocial(hours) {
  if (hours >= 2) return 25;
  if (hours >= 1.5) return 20;
  if (hours >= 1) return 15;
  if (hours >= 0.5) return 10;
  if (hours > 0) return 5;
  return 0;
}

export function generateRecommendations(entry) {
  const recs = [];
  const screenTime = Number(entry.screenTime) || 0;
  const sleep = Number(entry.sleep) || 0;
  const physicalActivity = Number(entry.physicalActivity) || 0;
  const socialInteraction = Number(entry.socialInteraction) || 0;

  if (sleep < 7) {
    recs.push({
      type: 'sleep',
      icon: '🌙',
      title: 'Подобри ги навиките за спиење',
      text: `Спиеш само ${sleep}h. HBSC препорачува 8-10 часа. Обиди се да не користиш телефон 1 час пред спиење.`,
      priority: 'high',
    });
  } else if (sleep < 8) {
    recs.push({
      type: 'sleep',
      icon: '🌙',
      title: 'Малку повеќе сон',
      text: `${sleep}h е прифатливо, но 8+ часа ќе го подобрат твојот фокус и расположение.`,
      priority: 'medium',
    });
  }

  if (screenTime > 6) {
    recs.push({
      type: 'screen',
      icon: '📱',
      title: 'Намали го времето на телефон',
      text: `${screenTime}h screen time е над препорачаното. Постави лимит и прави паузи секои 30 минути.`,
      priority: 'high',
    });
  } else if (screenTime > 4) {
    recs.push({
      type: 'screen',
      icon: '📱',
      title: 'Свесна употреба на телефон',
      text: `${screenTime}h е во среден опseg. Обиди се да намалиш за 30 минути денеска.`,
      priority: 'medium',
    });
  }

  if (physicalActivity < 30) {
    recs.push({
      type: 'fitness',
      icon: '🏃',
      title: 'Повеќе физичка активност',
      text: `Само ${physicalActivity} мин активност. WHO препорачува 60 мин. Започни со 20-минутна прошетка.`,
      priority: 'high',
    });
  } else if (physicalActivity < 60) {
    recs.push({
      type: 'fitness',
      icon: '🏃',
      title: 'Добра активност, продолжи!',
      text: `${physicalActivity} мин е солидно. Додај уште ${60 - physicalActivity} мин за оптимален резултат.`,
      priority: 'low',
    });
  }

  if (socialInteraction < 0.5) {
    recs.push({
      type: 'social',
      icon: '🤝',
      title: 'Повеќе социјална интеракција',
      text: 'Малку време со пријатели/семејство. HBSC покажува дека социјалната поддршка е клучна за добросостојба.',
      priority: 'high',
    });
  } else if (socialInteraction < 1) {
    recs.push({
      type: 'social',
      icon: '🤝',
      title: 'Помини повеќе време со блиски',
      text: `${socialInteraction}h е малку. Обиди се да организираш кафе или прошетка со пријател.`,
      priority: 'medium',
    });
  }

  if (recs.length === 0) {
    recs.push({
      type: 'success',
      icon: '✨',
      title: 'Одличен баланс!',
      text: 'Твоите навики се во одлична форма. Продолжи така и освој го денешниот предизвик!',
      priority: 'low',
    });
  }

  return recs;
}

export function generateCoachMessage(logs, profile) {
  if (!logs || logs.length === 0) {
    return {
      greeting: `Здраво${profile?.displayName ? `, ${profile.displayName}` : ''}! 👋`,
      analysis: 'Уште немаш внесено податоци. Започни со следење на денешните навики на Dashboard-от.',
      tips: ['Внеси ги денешните навики', 'Заврши го денешниот предизвик', 'Провери ги HBSC Insights за инспирација'],
    };
  }

  const recent = logs.slice(-5);
  const avgScreen = recent.reduce((s, l) => s + (l.screenTime || 0), 0) / recent.length;
  const avgSleep = recent.reduce((s, l) => s + (l.sleep || 0), 0) / recent.length;
  const avgActivity = recent.reduce((s, l) => s + (l.physicalActivity || 0), 0) / recent.length;
  const avgSocial = recent.reduce((s, l) => s + (l.socialInteraction || 0), 0) / recent.length;
  const avgScore = recent.reduce((s, l) => s + (l.wellnessScore || 0), 0) / recent.length;

  const tips = [];
  let analysis = '';

  if (avgScreen > 6 && avgSleep < 7) {
    analysis = `Во последните ${recent.length} дена имаш просечно ${avgScreen.toFixed(1)} часа време на телефон и само ${avgSleep.toFixed(1)} часа сон. Обиди се да го намалиш користењето на социјалните мрежи пред спиење за да го подобриш квалитетот на сонот.`;
    tips.push('Активирај Night Mode на телефонот после 21:00');
    tips.push('Стави го телефонот надвор од собата при спиење');
  } else if (avgScore >= 80) {
    analysis = `Браво! Твојот просечен Wellness Score е ${avgScore.toFixed(0)}/100 – одличен баланс! Продолжи со здравите навики.`;
    tips.push('Освој го Balance Champion беџот');
    tips.push('Помогни на пријател да го подобри својот баланс');
  } else if (avgActivity < 30) {
    analysis = `Забележав дека твојата просечна физичка активност е ${avgActivity.toFixed(0)} минути. HBSC покажува дека активните млади имаат подобро ментално здравје.`;
    tips.push('Започни со 20-минутна прошетка утре');
    tips.push('Најди спорт или активност што ти е забавна');
  } else if (avgSocial < 1) {
    analysis = `Твојата просечна социјална интеракција е ${avgSocial.toFixed(1)} часа. Квалитетното време со пријатели е клучно за добросостојба.`;
    tips.push('Организирај кафе или прошетка оваа недела');
    tips.push('Разговарај отворено со семејството');
  } else {
    analysis = `Твојот Wellness Score е ${avgScore.toFixed(0)}/100. Имаш простор за подобрување – фокусирај се на областите со најниски поени.`;
    tips.push('Провери ги персонализираните препораки на Dashboard');
    tips.push('Заврши го денешниот предизвик за XP');
  }

  return {
    greeting: `Здраво${profile?.displayName ? `, ${profile.displayName}` : ''}! 👋`,
    analysis,
    tips,
    stats: {
      avgScreen: avgScreen.toFixed(1),
      avgSleep: avgSleep.toFixed(1),
      avgActivity: avgActivity.toFixed(0),
      avgSocial: avgSocial.toFixed(1),
      avgScore: avgScore.toFixed(0),
      days: recent.length,
    },
  };
}

import { DAILY_CHALLENGES } from '../data/hbscData';

export function getDailyChallenge(dateStr) {
  const hash = dateStr.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0);
  return DAILY_CHALLENGES[hash % DAILY_CHALLENGES.length];
}

export function calculateLevel(xp) {
  return Math.floor(xp / 100) + 1;
}

export function xpToNextLevel(xp) {
  const currentLevel = calculateLevel(xp);
  const xpForNext = currentLevel * 100;
  return { current: xp % 100, needed: 100, level: currentLevel, total: xp };
}

export function checkAchievements(logs, existingBadges = []) {
  const earned = [...existingBadges];
  const badgeIds = new Set(earned.map((b) => b.id));

  const sortedLogs = [...logs].sort((a, b) => a.date.localeCompare(b.date));

  if (!badgeIds.has('sleep-master')) {
    let streak = 0;
    for (const log of sortedLogs) {
      if (log.sleep >= 8) streak++;
      else streak = 0;
      if (streak >= 7) {
        earned.push({ id: 'sleep-master', earnedAt: log.date });
        badgeIds.add('sleep-master');
        break;
      }
    }
  }

  if (!badgeIds.has('digital-detox')) {
    let streak = 0;
    for (const log of sortedLogs) {
      if (log.screenTime < 3) streak++;
      else streak = 0;
      if (streak >= 7) {
        earned.push({ id: 'digital-detox', earnedAt: log.date });
        badgeIds.add('digital-detox');
        break;
      }
    }
  }

  if (!badgeIds.has('fitness-hero')) {
    const fitnessDays = sortedLogs.filter((l) => l.physicalActivity >= 30).length;
    if (fitnessDays >= 5) {
      earned.push({ id: 'fitness-hero', earnedAt: sortedLogs[sortedLogs.length - 1]?.date });
      badgeIds.add('fitness-hero');
    }
  }

  if (!badgeIds.has('social-butterfly')) {
    const socialDays = sortedLogs.filter((l) => l.socialInteraction >= 1).length;
    if (socialDays >= 10) {
      earned.push({ id: 'social-butterfly', earnedAt: sortedLogs[sortedLogs.length - 1]?.date });
      badgeIds.add('social-butterfly');
    }
  }

  if (!badgeIds.has('balance-champion')) {
    const last30 = sortedLogs.slice(-30);
    if (last30.length >= 20 && last30.every((l) => l.wellnessScore >= 80)) {
      earned.push({ id: 'balance-champion', earnedAt: sortedLogs[sortedLogs.length - 1]?.date });
    }
  }

  return earned;
}
