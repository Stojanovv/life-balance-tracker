import { useState, useEffect } from 'react';
import { Smartphone, Moon, Activity, Users, Save, Lightbulb } from 'lucide-react';
import { Layout } from '../components/layout/Layout';
import { Card, StatCard, Button, Input, Badge } from '../components/ui';
import { CircularProgress } from '../components/ui/CircularProgress';
import { useAuth } from '../context/AuthContext';
import { saveDailyLog, getDailyChallengeForDate, getChallengeStatus, completeChallenge } from '../services/dataService';
import { formatDate, generateRecommendations, calculateWellnessScore } from '../utils/wellness';
import { getBenchmark } from '../data/hbscData';

export default function DashboardPage() {
  const { user, logs, refresh } = useAuth();
  const today = formatDate();
  const todayLog = logs.find((l) => l.date === today);

  const [form, setForm] = useState({
    screenTime: todayLog?.screenTime ?? '',
    sleep: todayLog?.sleep ?? '',
    physicalActivity: todayLog?.physicalActivity ?? '',
    socialInteraction: todayLog?.socialInteraction ?? '',
  });
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [challenge, setChallenge] = useState(null);
  const [challengeDone, setChallengeDone] = useState(false);
  const [completingChallenge, setCompletingChallenge] = useState(false);

  useEffect(() => {
    if (todayLog) {
      setForm({
        screenTime: todayLog.screenTime,
        sleep: todayLog.sleep,
        physicalActivity: todayLog.physicalActivity,
        socialInteraction: todayLog.socialInteraction,
      });
    }
  }, [todayLog]);

  useEffect(() => {
    if (user?.uid) {
      getChallengeStatus(user.uid, today).then(setChallengeDone);
      setChallenge(getDailyChallengeForDate(today));
    }
  }, [user?.uid, today]);

  const currentScore = calculateWellnessScore({
    screenTime: form.screenTime || 0,
    sleep: form.sleep || 0,
    physicalActivity: form.physicalActivity || 0,
    socialInteraction: form.socialInteraction || 0,
  });

  const recommendations = generateRecommendations(form);

  const handleSave = async () => {
    setSaving(true);
    try {
      await saveDailyLog(user.uid, { ...form, date: today });
      await refresh();
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } finally {
      setSaving(false);
    }
  };

  const handleCompleteChallenge = async () => {
    if (challengeDone?.completed || completingChallenge) return;
    setCompletingChallenge(true);
    try {
      await completeChallenge(user.uid, today);
      setChallengeDone({ completed: true });
      await refresh();
    } finally {
      setCompletingChallenge(false);
    }
  };

  const isChallengeCompleted = !!challengeDone?.completed;

  const benchmark = user?.age && user?.gender ? getBenchmark(user.age, user.gender) : null;
  const avgScreen = logs.length
    ? logs.reduce((s, l) => s + l.screenTime, 0) / logs.length
    : 0;

  return (
    <Layout subtitle="Следи го твојот дневен баланс помеѓу дигиталниот и реалниот живот">
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 space-y-6">
          <Card>
            <h2 className="text-lg font-semibold text-white mb-4">Дневен внес на навики</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="📱 Screen Time (часови)"
                type="number"
                min="0"
                max="24"
                step="0.5"
                placeholder="напр. 4"
                value={form.screenTime}
                onChange={(e) => setForm({ ...form, screenTime: e.target.value })}
              />
              <Input
                label="🌙 Сон (часови)"
                type="number"
                min="0"
                max="14"
                step="0.5"
                placeholder="напр. 8"
                value={form.sleep}
                onChange={(e) => setForm({ ...form, sleep: e.target.value })}
              />
              <Input
                label="🏃 Физичка активност (минути)"
                type="number"
                min="0"
                max="300"
                placeholder="напр. 45"
                value={form.physicalActivity}
                onChange={(e) => setForm({ ...form, physicalActivity: e.target.value })}
              />
              <Input
                label="🤝 Социјална интеракција (часови)"
                type="number"
                min="0"
                max="12"
                step="0.5"
                placeholder="напр. 2"
                value={form.socialInteraction}
                onChange={(e) => setForm({ ...form, socialInteraction: e.target.value })}
              />
            </div>
            <Button onClick={handleSave} disabled={saving} className="mt-4">
              <Save className="w-4 h-4" />
              {saving ? 'Зачувува...' : saved ? 'Зачувано ✓' : 'Зачувај денес'}
            </Button>
          </Card>

          <Card>
            <div className="flex items-center gap-2 mb-4">
              <Lightbulb className="w-5 h-5 text-yellow-400" />
              <h2 className="text-lg font-semibold text-white">Персонализирани препораки</h2>
            </div>
            <div className="space-y-3">
              {recommendations.map((rec, i) => (
                <div
                  key={i}
                  className={`p-4 rounded-xl border ${
                    rec.priority === 'high'
                      ? 'bg-red-500/5 border-red-500/20'
                      : rec.priority === 'medium'
                        ? 'bg-yellow-500/5 border-yellow-500/20'
                        : 'bg-green-500/5 border-green-500/20'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">{rec.icon}</span>
                    <div>
                      <h3 className="font-medium text-white">{rec.title}</h3>
                      <p className="text-sm text-slate-400 mt-1">{rec.text}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {benchmark && logs.length > 0 && (
            <Card>
              <h2 className="text-lg font-semibold text-white mb-3">Споредба со врсници (HBSC)</h2>
              <p className="text-sm text-slate-400 mb-4">{benchmark.label}</p>
              <div className="space-y-3">
                <ComparisonRow
                  label="Screen Time"
                  yours={avgScreen.toFixed(1)}
                  peer={benchmark.screenTime}
                  unit="h"
                  lowerIsBetter
                />
                <ComparisonRow
                  label="Сон"
                  yours={(logs.reduce((s, l) => s + l.sleep, 0) / logs.length).toFixed(1)}
                  peer={benchmark.sleep}
                  unit="h"
                />
                <ComparisonRow
                  label="Физичка активност"
                  yours={Math.round(logs.reduce((s, l) => s + l.physicalActivity, 0) / logs.length)}
                  peer={benchmark.physicalActivity}
                  unit="min"
                />
                <ComparisonRow
                  label="Социјална интеракција"
                  yours={(logs.reduce((s, l) => s + l.socialInteraction, 0) / logs.length).toFixed(1)}
                  peer={benchmark.socialInteraction}
                  unit="h"
                />
              </div>
            </Card>
          )}
        </div>

        <div className="space-y-6">
          <Card className="flex flex-col items-center py-8">
            <h2 className="text-lg font-semibold text-white mb-6">Digital Wellness Score</h2>
            <CircularProgress score={currentScore} />
            <p className="text-sm text-slate-400 mt-4 text-center">
              Оценка од 0-100 врз основа на твоите дневни навики
            </p>
          </Card>

          <div className="grid grid-cols-2 gap-3">
            <StatCard icon={Smartphone} label="Screen Time" value={form.screenTime || '–'} unit="h" color="purple" />
            <StatCard icon={Moon} label="Сон" value={form.sleep || '–'} unit="h" color="blue" />
            <StatCard icon={Activity} label="Активност" value={form.physicalActivity || '–'} unit="min" color="green" />
            <StatCard icon={Users} label="Социјално" value={form.socialInteraction || '–'} unit="h" color="orange" />
          </div>

          {challenge && (
            <button
              type="button"
              onClick={handleCompleteChallenge}
              disabled={isChallengeCompleted || completingChallenge}
              className={`w-full text-left rounded-2xl p-5 border transition-all duration-200 ${
                isChallengeCompleted
                  ? 'border-green-500/30 bg-green-500/5 cursor-default'
                  : 'border-brand-500/20 bg-brand-500/5 hover:bg-brand-500/15 hover:border-brand-400/40 hover:scale-[1.02] cursor-pointer active:scale-[0.99]'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-semibold text-white">🎯 Дневен предизвик</h3>
                {isChallengeCompleted ? (
                  <Badge variant="success">Завршено ✓</Badge>
                ) : (
                  <Badge variant="default">{completingChallenge ? '...' : 'Кликни →'}</Badge>
                )}
              </div>
              <p className="text-sm text-slate-300">{challenge.text}</p>
              <p className="text-xs text-brand-400 mt-2">+{challenge.xp} XP</p>
              {!isChallengeCompleted && (
                <p className="text-xs text-slate-500 mt-3">Кликни за да го завршиш предизвикот</p>
              )}
            </button>
          )}
        </div>
      </div>
    </Layout>
  );
}

function ComparisonRow({ label, yours, peer, unit, lowerIsBetter = false }) {
  const yoursNum = Number(yours);
  const diff = yoursNum - peer;
  const isBetter = lowerIsBetter ? diff < 0 : diff > 0;
  const isWorse = lowerIsBetter ? diff > 0 : diff < 0;

  return (
    <div className="flex items-center justify-between p-3 rounded-xl bg-slate-800/50">
      <span className="text-sm text-slate-300">{label}</span>
      <div className="text-right">
        <span className="text-white font-medium">{yours}{unit}</span>
        <span className="text-slate-500 text-xs ml-2">просек: {peer}{unit}</span>
        {Math.abs(diff) > 0.1 && (
          <span className={`block text-xs ${isBetter ? 'text-green-400' : isWorse ? 'text-red-400' : 'text-slate-400'}`}>
            {isBetter ? '✓ Подобро од просекот' : isWorse ? 'X Под просекот' : '≈ На просек'}
          </span>
        )}
      </div>
    </div>
  );
}
