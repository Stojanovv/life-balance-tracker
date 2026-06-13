/**
 * HBSC-inspired benchmark data for peer comparison.
 * Based on Health Behaviour in School-aged Children (2021/2022) trends.
 * Values are illustrative averages for North Macedonia / regional context.
 */
export const HBSC_BENCHMARKS = {
  11: {
    male: {
      screenTime: 3.5,
      sleep: 9.0,
      physicalActivity: 55,
      socialInteraction: 2.5,
      label: '11 години (машки)',
    },
    female: {
      screenTime: 3.2,
      sleep: 9.2,
      physicalActivity: 48,
      socialInteraction: 2.8,
      label: '11 години (женски)',
    },
  },
  13: {
    male: {
      screenTime: 4.5,
      sleep: 8.5,
      physicalActivity: 45,
      socialInteraction: 2.2,
      label: '13 години (машки)',
    },
    female: {
      screenTime: 4.8,
      sleep: 8.3,
      physicalActivity: 38,
      socialInteraction: 2.5,
      label: '13 години (женски)',
    },
  },
  15: {
    male: {
      screenTime: 5.5,
      sleep: 8.0,
      physicalActivity: 40,
      socialInteraction: 2.0,
      label: '15 години (машки)',
    },
    female: {
      screenTime: 6.0,
      sleep: 7.8,
      physicalActivity: 32,
      socialInteraction: 2.3,
      label: '15 години (женски)',
    },
  },
  17: {
    male: {
      screenTime: 6.0,
      sleep: 7.5,
      physicalActivity: 35,
      socialInteraction: 1.8,
      label: '17-18 години (машки)',
    },
    female: {
      screenTime: 6.5,
      sleep: 7.3,
      physicalActivity: 28,
      socialInteraction: 2.0,
      label: '17-18 години (женски)',
    },
  },
};

export const HBSC_ARTICLES = [
  {
    id: 'sleep',
    title: 'Значењето на квалитетниот сон',
    icon: '🌙',
    summary: 'Според HBSC 2021/22, околу 29% од адолесцентите пријавуваат проблеми со спиење.',
    content: `Квалитетниот сон е клучен за менталното здравје, концентрацијата и емоционалната стабилност кај младите. HBSC студијата покажува дека проблемите со спиење се поврќани со стрес, лошо расположение и намалена училишна успешност.

Препораки:
• Спиј 8-10 часа дневно (11-15 години)
• Избегнувај телефон 1 час пред спиење
• Одржувај редовен распоред на спиење
• Креирај мирна рутина пред спиење`,
    stat: '29%',
    statLabel: 'пријавуваат проблеми со спиење',
  },
  {
    id: 'screen',
    title: 'Влијанието на прекумерното користење на телефони',
    icon: '📱',
    summary: 'Дигиталната употреба расте со возраста и е поврзана со намалена физичка активност.',
    content: `Прекумерното време пред екран влијае на сон, социјални односи и ментално здравје. HBSC податоците покажуваат дека младите кои поминуваат повеќе од 6 часа дневно на телефон имаат поголем риzik од osamlенost и стрес.

Препораки:
• Ограничи screen time на 3-4 часа дневно
• Користи техники за digital detox
• Постави граници за социјални мрежи
• Замени scroll со физичка активност`,
    stat: '6+',
    statLabel: 'часа screen time = повисок риzik',
  },
  {
    id: 'fitness',
    title: 'Придобивките од физичката активност',
    icon: '🏃',
    summary: 'Физичката активност го подобрува менталното здравје и ја намалува анксиозноста.',
    content: `HBSC истражувањата consistently покажуваат дека физички активните млади имаат подобро ментално здравје, повисока самодоверба и подобри социјални односи. WHO препорачува најмалку 60 минути умерена активност дневно.

Препораки:
• Минимум 60 минути активност дневно
• Комбинирај спорт, прошетки и игра
• Најди активност што ти е забавна
• Движењето е најдобриот антидепресив`,
    stat: '60',
    statLabel: 'минути дневно (WHO препорака)',
  },
  {
    id: 'social',
    title: 'Важноста на социјалната поврзаност',
    icon: '🤝',
    summary: 'Социјалната поддршка е клучен фактор за добросостојба кај младите.',
    content: `HBSC покажува дека osamlенosta расте со возраста, особено кај девојки. Квалитетното време со пријатели и семејство е поврзано со подобро ментално здравје и поголема отпорност на стрес.

Препораки:
• Помини време face-to-face со пријатели
• Разговарај отворено со семејството
• Учествувај во групни активности
• Балансирај онлајн и офлајн социјализација`,
    stat: '28%',
    statLabel: 'девојки 15г. се чувствуваат osamlени',
  },
  {
    id: 'mental',
    title: 'Ментално здравје и добросостојба',
    icon: '🧠',
    summary: 'Менталното здравје е приоритетна тема во HBSC 2021/22 извештајот.',
    content: `HBSC студијата покажува дека менталното здравје на младите е под растечки pritisok. Девoјкite пријавуваат повисоки нивoa на стрес, анkсиозnost и psihosomatski tegobи.

Препораки:
• Развивај емоционална писменост
• Барај помош кога ти треба
• Практикувај self-care рутини
• Знај дека не си сам/а`,
    stat: '33%',
    statLabel: 'пријавуваат нервоза/irritabilnost',
  },
  {
    id: 'balance',
    title: 'Баланс помеѓу онлајн и офлајн живот',
    icon: '⚖️',
    summary: 'Здравиот баланс е клучен за дигитална добросостојба.',
    content: `Дигиталната благосостојба не значи откажување од технологија, туку свесна употреба. HBSC податоците покажуваат дека младите кои имаат баланс помеѓу онлајн и офлајн активности имаат подобри исходи за здравје.

Препораки:
• Постави digital boundaries
• Користи tech за учење и креативност
• Редовно прави digital detox
• Следи го својот баланс со Life Balance Tracker`,
    stat: '50+',
    statLabel: 'земји во HBSC мрежата',
  },
];

export const DAILY_CHALLENGES = [
  { id: 'walk', text: 'Прошетај 20 минути', xp: 25, category: 'fitness' },
  { id: 'no-phone-sleep', text: 'Не користи телефон 1 час пред спиење', xp: 25, category: 'sleep' },
  { id: 'activity-30', text: 'Помини 30 минути во физичка активност', xp: 25, category: 'fitness' },
  { id: 'friend-talk', text: 'Разговарај со пријател најмалку 15 минути', xp: 25, category: 'social' },
  { id: 'no-social', text: 'Помини 1 час без социјални мрежи', xp: 25, category: 'digital' },
  { id: 'early-sleep', text: 'Легни да спиеш пред 22:00', xp: 25, category: 'sleep' },
  { id: 'family-time', text: 'Помини 30 минути со семејството', xp: 25, category: 'social' },
  { id: 'stretch', text: 'Направи 10-минутна истегнување', xp: 20, category: 'fitness' },
  { id: 'gratitude', text: 'Запиши 3 работи за кои си благодарен/на', xp: 20, category: 'mental' },
  { id: 'water', text: 'Пиј 8 чаши вода денеска', xp: 15, category: 'health' },
];

export const BADGES = [
  {
    id: 'sleep-master',
    name: 'Sleep Master',
    emoji: '🌙',
    description: '7 последователни дена со најмалку 8 часа сон',
    xp: 50,
  },
  {
    id: 'digital-detox',
    name: 'Digital Detox',
    emoji: '📵',
    description: '7 последователни дена со помалку од 3 часа Screen Time',
    xp: 50,
  },
  {
    id: 'fitness-hero',
    name: 'Fitness Hero',
    emoji: '💪',
    description: '5 дена со најмалку 30 минути физичка активност',
    xp: 50,
  },
  {
    id: 'social-butterfly',
    name: 'Social Butterfly',
    emoji: '🦋',
    description: '10 дена со активна социјална интеракција (1+ час)',
    xp: 50,
  },
  {
    id: 'balance-champion',
    name: 'Balance Champion',
    emoji: '🏆',
    description: 'Digital Wellness Score над 80 во текот на еден месец',
    xp: 100,
  },
];

export function getBenchmark(age, gender) {
  const ageKey = age <= 12 ? 11 : age <= 14 ? 13 : age <= 16 ? 15 : 17;
  const genderKey = gender === 'female' ? 'female' : 'male';
  return HBSC_BENCHMARKS[ageKey][genderKey];
}
