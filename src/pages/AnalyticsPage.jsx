import { useState, useMemo } from 'react';
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { Layout } from '../components/layout/Layout';
import { Card, Button } from '../components/ui';
import { useAuth } from '../context/AuthContext';
import { getLastNDays, getMonthDays } from '../utils/wellness';
import { format, parseISO } from 'date-fns';

const PERIODS = [
  { id: 'daily', label: 'Дневен', days: 7 },
  { id: 'weekly', label: 'Неделен', days: 28 },
  { id: 'monthly', label: 'Месечен', days: 30 },
];

export default function AnalyticsPage() {
  const { logs } = useAuth();
  const [period, setPeriod] = useState('daily');

  const chartData = useMemo(() => {
    const days = period === 'monthly' ? getMonthDays() : getLastNDays(PERIODS.find((p) => p.id === period)?.days || 7);

    return days.map((date) => {
      const log = logs.find((l) => l.date === date);
      return {
        date,
        label: format(parseISO(date), period === 'daily' ? 'EEE' : 'dd/MM'),
        screenTime: log?.screenTime ?? null,
        sleep: log?.sleep ?? null,
        physicalActivity: log?.physicalActivity ?? null,
        socialInteraction: log?.socialInteraction ?? null,
        wellnessScore: log?.wellnessScore ?? null,
      };
    });
  }, [logs, period]);

  const stats = useMemo(() => {
    const validLogs = logs.filter((l) => l.wellnessScore != null);
    if (!validLogs.length) return null;
    return {
      avgScore: Math.round(validLogs.reduce((s, l) => s + l.wellnessScore, 0) / validLogs.length),
      avgScreen: (validLogs.reduce((s, l) => s + l.screenTime, 0) / validLogs.length).toFixed(1),
      avgSleep: (validLogs.reduce((s, l) => s + l.sleep, 0) / validLogs.length).toFixed(1),
      avgActivity: Math.round(validLogs.reduce((s, l) => s + l.physicalActivity, 0) / validLogs.length),
      totalDays: validLogs.length,
    };
  }, [logs]);

  const tooltipStyle = {
    backgroundColor: '#1e293b',
    border: '1px solid #334155',
    borderRadius: '12px',
    color: '#f8fafc',
  };

  return (
    <Layout title="Analytics" subtitle="Интерактивна анализа на твоите навики">
      <div className="flex flex-wrap gap-2 mb-6">
        {PERIODS.map((p) => (
          <Button
            key={p.id}
            variant={period === p.id ? 'primary' : 'secondary'}
            size="sm"
            onClick={() => setPeriod(p.id)}
          >
            {p.label}
          </Button>
        ))}
      </div>

      {stats && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <MiniStat label="Просечен Score" value={stats.avgScore} suffix="/100" />
          <MiniStat label="Screen Time" value={stats.avgScreen} suffix="h" />
          <MiniStat label="Сон" value={stats.avgSleep} suffix="h" />
          <MiniStat label="Активност" value={stats.avgActivity} suffix="min" />
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h3 className="font-semibold text-white mb-4">Digital Wellness Score</h3>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="scoreGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="label" stroke="#64748b" fontSize={12} />
              <YAxis domain={[0, 100]} stroke="#64748b" fontSize={12} />
              <Tooltip contentStyle={tooltipStyle} />
              <Area type="monotone" dataKey="wellnessScore" stroke="#6366f1" fill="url(#scoreGrad)" name="Score" connectNulls />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <h3 className="font-semibold text-white mb-4">Screen Time & Сон</h3>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="label" stroke="#64748b" fontSize={12} />
              <YAxis stroke="#64748b" fontSize={12} />
              <Tooltip contentStyle={tooltipStyle} />
              <Legend />
              <Line type="monotone" dataKey="screenTime" stroke="#a78bfa" name="Screen Time (h)" connectNulls dot={{ r: 3 }} />
              <Line type="monotone" dataKey="sleep" stroke="#38bdf8" name="Сон (h)" connectNulls dot={{ r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <h3 className="font-semibold text-white mb-4">Физичка активност</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="label" stroke="#64748b" fontSize={12} />
              <YAxis stroke="#64748b" fontSize={12} />
              <Tooltip contentStyle={tooltipStyle} />
              <Bar dataKey="physicalActivity" fill="#22c55e" name="Минути" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <h3 className="font-semibold text-white mb-4">Социјална интеракција</h3>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="socialGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f97316" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#f97316" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="label" stroke="#64748b" fontSize={12} />
              <YAxis stroke="#64748b" fontSize={12} />
              <Tooltip contentStyle={tooltipStyle} />
              <Area type="monotone" dataKey="socialInteraction" stroke="#f97316" fill="url(#socialGrad)" name="Часови" connectNulls />
            </AreaChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {logs.length === 0 && (
        <Card className="mt-6 text-center py-12">
          <p className="text-slate-400">Нема податоци за приказ. Започни со внесување на Dashboard.</p>
        </Card>
      )}
    </Layout>
  );
}

function MiniStat({ label, value, suffix }) {
  return (
    <Card className="text-center py-4">
      <p className="text-xs text-slate-400">{label}</p>
      <p className="text-2xl font-bold text-white mt-1">
        {value}
        <span className="text-sm text-slate-400">{suffix}</span>
      </p>
    </Card>
  );
}
