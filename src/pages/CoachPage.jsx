import { Bot, Sparkles, TrendingUp, Lightbulb } from 'lucide-react';
import { Layout } from '../components/layout/Layout';
import { Card, Badge } from '../components/ui';
import { useAuth } from '../context/AuthContext';
import { generateCoachMessage } from '../utils/wellness';

export default function CoachPage() {
  const { user, logs } = useAuth();
  const coach = generateCoachMessage(logs, user);

  return (
    <Layout title="AI Wellness Coach" subtitle="Персонализирани анализи и препораки врз основа на твоите податоци">
      <div className="max-w-3xl mx-auto space-y-6">
        <Card className="border border-brand-500/20 bg-gradient-to-br from-brand-500/10 to-transparent">
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-2xl bg-gradient-to-br from-brand-500 to-accent-500 shrink-0">
              <Bot className="w-8 h-8 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">{coach.greeting}</h2>
              <Badge variant="default" className="mt-2">AI Wellness Coach</Badge>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-5 h-5 text-brand-400" />
            <h3 className="font-semibold text-white">Анализа</h3>
          </div>
          <p className="text-slate-300 leading-relaxed">{coach.analysis}</p>
        </Card>

        {coach.stats && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <StatBox label="Screen Time" value={`${coach.stats.avgScreen}h`} />
            <StatBox label="Сон" value={`${coach.stats.avgSleep}h`} />
            <StatBox label="Активност" value={`${coach.stats.avgActivity}min`} />
            <StatBox label="Score" value={`${coach.stats.avgScore}/100`} />
          </div>
        )}

        <Card>
          <div className="flex items-center gap-2 mb-4">
            <Lightbulb className="w-5 h-5 text-yellow-400" />
            <h3 className="font-semibold text-white">Препораки за тебе</h3>
          </div>
          <ul className="space-y-3">
            {coach.tips.map((tip, i) => (
              <li key={i} className="flex items-start gap-3 p-3 rounded-xl bg-slate-800/50">
                <Sparkles className="w-4 h-4 text-brand-400 mt-0.5 shrink-0" />
                <span className="text-sm text-slate-300">{tip}</span>
              </li>
            ))}
          </ul>
        </Card>

        <Card className="text-center py-6">
          <p className="text-xs text-slate-500">
            AI Coach користи rule-based анализа инспирирана од HBSC податоци.
            За сериозни проблеми со ментално здравје, обратете се кај професионалец.
          </p>
        </Card>
      </div>
    </Layout>
  );
}

function StatBox({ label, value }) {
  return (
    <Card className="text-center py-4">
      <p className="text-xs text-slate-400">{label}</p>
      <p className="text-lg font-bold text-white mt-1">{value}</p>
    </Card>
  );
}
