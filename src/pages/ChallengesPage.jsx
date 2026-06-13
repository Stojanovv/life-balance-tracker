import { useState, useEffect } from 'react';
import { CheckCircle, Target, Sparkles } from 'lucide-react';
import { Layout } from '../components/layout/Layout';
import { Card, Button, Badge } from '../components/ui';
import { useAuth } from '../context/AuthContext';
import { completeChallenge, getChallengeStatus, getDailyChallengeForDate } from '../services/dataService';
import { formatDate, getLastNDays } from '../utils/wellness';
import { DAILY_CHALLENGES } from '../data/hbscData';
import { format, parseISO } from 'date-fns';

export default function ChallengesPage() {
  const { user, refresh } = useAuth();
  const today = formatDate();
  const [todayChallenge, setTodayChallenge] = useState(null);
  const [completed, setCompleted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [recentDays, setRecentDays] = useState([]);

  useEffect(() => {
    if (!user?.uid) return;
    const challenge = getDailyChallengeForDate(today);
    setTodayChallenge(challenge);
    getChallengeStatus(user.uid, today).then((status) => {
      setCompleted(!!status?.completed);
    });

    const days = getLastNDays(7).map((date) => ({
      date,
      label: format(parseISO(date), 'EEE dd'),
      challenge: getDailyChallengeForDate(date),
    }));
    Promise.all(
      days.map(async (d) => {
        const status = await getChallengeStatus(user.uid, d.date);
        return { ...d, completed: !!status?.completed };
      })
    ).then(setRecentDays);
  }, [user?.uid, today]);

  const handleComplete = async () => {
    setLoading(true);
    try {
      await completeChallenge(user.uid, today);
      setCompleted(true);
      await refresh();
      setRecentDays((prev) =>
        prev.map((d) => (d.date === today ? { ...d, completed: true } : d))
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout title="Daily Challenges" subtitle="Заврши дневни предизвици и освој XP">
      {todayChallenge && (
        <Card className="mb-8 border-2 border-brand-500/30 bg-gradient-to-br from-brand-500/10 to-accent-500/5">
          <div className="flex items-start justify-between">
            <div>
              <Badge variant="default" className="mb-3">Денешен предизвик</Badge>
              <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                <Target className="w-6 h-6 text-brand-400" />
                {todayChallenge.text}
              </h2>
              <p className="text-brand-400 mt-2">+{todayChallenge.xp} XP награда</p>
            </div>
            {completed ? (
              <div className="flex items-center gap-2 text-green-400">
                <CheckCircle className="w-6 h-6" />
                <span className="font-medium">Завршено!</span>
              </div>
            ) : (
              <Button onClick={handleComplete} disabled={loading}>
                <Sparkles className="w-4 h-4" />
                {loading ? '...' : 'Заврши предизвик'}
              </Button>
            )}
          </div>
        </Card>
      )}

      <h3 className="font-semibold text-white mb-4">Последни 7 дена</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-8">
        {recentDays.map((day) => (
          <Card key={day.date} className={day.completed ? 'border-green-500/30' : ''}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-slate-400">{day.label}</span>
              {day.completed ? (
                <CheckCircle className="w-5 h-5 text-green-400" />
              ) : (
                <div className="w-5 h-5 rounded-full border-2 border-slate-600" />
              )}
            </div>
            <p className="text-sm text-white">{day.challenge?.text}</p>
          </Card>
        ))}
      </div>

      <Card>
        <h3 className="font-semibold text-white mb-4">Сите можни предизвици</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {DAILY_CHALLENGES.map((c) => (
            <div key={c.id} className="flex items-center gap-3 p-3 rounded-xl bg-slate-800/50">
              <span className="text-brand-400 text-sm font-medium">+{c.xp} XP</span>
              <span className="text-sm text-slate-300">{c.text}</span>
            </div>
          ))}
        </div>
      </Card>
    </Layout>
  );
}
