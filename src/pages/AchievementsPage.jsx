import { Layout } from '../components/layout/Layout';
import { Card, Badge, ProgressBar } from '../components/ui';
import { useAuth } from '../context/AuthContext';
import { BADGES } from '../data/hbscData';
import { xpToNextLevel } from '../utils/wellness';

export default function AchievementsPage() {
  const { user, badges } = useAuth();
  const xpInfo = xpToNextLevel(user?.xp || 0);
  const earnedIds = new Set(badges.map((b) => b.id));

  return (
    <Layout title="Achievements" subtitle="Освој беџови и XP поени за здрави навики">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <Card className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-xl font-bold text-white">Level {xpInfo.level}</h2>
              <p className="text-slate-400 text-sm">{user?.xp || 0} XP вкупно</p>
            </div>
            <div className="text-4xl">⭐</div>
          </div>
          <ProgressBar value={xpInfo.current} max={100} color="brand" />
          <p className="text-xs text-slate-500 mt-2">
            {100 - xpInfo.current} XP до Level {xpInfo.level + 1}
          </p>
        </Card>

        <Card className="text-center">
          <p className="text-4xl font-bold text-white">{badges.length}</p>
          <p className="text-slate-400 text-sm">/ {BADGES.length} беџови</p>
          <Badge variant="success" className="mt-2">
            {Math.round((badges.length / BADGES.length) * 100)}% завршено
          </Badge>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {BADGES.map((badge) => {
          const earned = earnedIds.has(badge.id);
          const earnedData = badges.find((b) => b.id === badge.id);

          return (
            <Card
              key={badge.id}
              hover
              className={`relative overflow-hidden ${earned ? 'border-green-500/30' : 'opacity-70'}`}
            >
              {earned && (
                <div className="absolute top-3 right-3">
                  <Badge variant="success">Освоено</Badge>
                </div>
              )}
              <div className="text-center py-4">
                <span className={`text-5xl ${earned ? '' : 'grayscale opacity-50'}`}>{badge.emoji}</span>
                <h3 className="font-bold text-white mt-3">{badge.name}</h3>
                <p className="text-sm text-slate-400 mt-2">{badge.description}</p>
                <p className="text-xs text-brand-400 mt-3">+{badge.xp} XP</p>
                {earned && earnedData?.earnedAt && (
                  <p className="text-xs text-slate-500 mt-1">Освоено: {earnedData.earnedAt}</p>
                )}
              </div>
            </Card>
          );
        })}
      </div>

      <Card className="mt-8">
        <h3 className="font-semibold text-white mb-4">Како да заработиш XP?</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
          <div className="p-4 rounded-xl bg-slate-800/50">
            <p className="text-brand-400 font-medium">+10 XP</p>
            <p className="text-slate-400 mt-1">Дневен внес на навики</p>
          </div>
          <div className="p-4 rounded-xl bg-slate-800/50">
            <p className="text-brand-400 font-medium">+25 XP</p>
            <p className="text-slate-400 mt-1">Завршен дневен предизвик</p>
          </div>
          <div className="p-4 rounded-xl bg-slate-800/50">
            <p className="text-brand-400 font-medium">+50 XP</p>
            <p className="text-slate-400 mt-1">Нов освоен беџ</p>
          </div>
        </div>
      </Card>
    </Layout>
  );
}
