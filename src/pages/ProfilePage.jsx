import { useState } from 'react';
import { User, Save, Mail, Calendar } from 'lucide-react';
import { Layout } from '../components/layout/Layout';
import { Card, Button, Input, Select, Badge } from '../components/ui';
import { useAuth } from '../context/AuthContext';
import { updateUserProfile } from '../services/dataService';
import { xpToNextLevel } from '../utils/wellness';
import { isFirebaseConfigured } from '../services/firebase';

export default function ProfilePage() {
  const { user, logs, badges, refresh } = useAuth();
  const xpInfo = xpToNextLevel(user?.xp || 0);

  const [form, setForm] = useState({
    displayName: user?.displayName || '',
    age: String(user?.age || 15),
    gender: user?.gender || 'male',
  });
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    try {
      await updateUserProfile(user.uid, {
        displayName: form.displayName,
        age: Number(form.age),
        gender: form.gender,
      });
      await refresh();
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } finally {
      setSaving(false);
    }
  };

  return (
    <Layout title="Profile" subtitle="Управувај со твојот профил и поставки">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <h2 className="text-lg font-semibold text-white mb-4">Лични информации</h2>
            <div className="space-y-4">
              <Input
                label="Име"
                value={form.displayName}
                onChange={(e) => setForm({ ...form, displayName: e.target.value })}
              />
              <div className="grid grid-cols-2 gap-4">
                <Select
                  label="Возраст"
                  value={form.age}
                  onChange={(e) => setForm({ ...form, age: e.target.value })}
                  options={[11, 12, 13, 14, 15, 16, 17, 18].map((a) => ({
                    value: String(a),
                    label: `${a} години`,
                  }))}
                />
                <Select
                  label="Пол"
                  value={form.gender}
                  onChange={(e) => setForm({ ...form, gender: e.target.value })}
                  options={[
                    { value: 'male', label: 'Машки' },
                    { value: 'female', label: 'Женски' },
                  ]}
                />
              </div>
              <Input label="Email" value={user?.email || ''} disabled />
              <Button onClick={handleSave} disabled={saving}>
                <Save className="w-4 h-4" />
                {saving ? 'Зачувува...' : saved ? 'Зачувано ✓' : 'Зачувај промени'}
              </Button>
            </div>
          </Card>

          <Card>
            <h2 className="text-lg font-semibold text-white mb-4">Систем</h2>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between p-3 rounded-xl bg-slate-800/50">
                <span className="text-slate-400">Storage</span>
                <Badge variant={isFirebaseConfigured ? 'success' : 'warning'}>
                  {isFirebaseConfigured ? 'Firebase' : 'Local Demo'}
                </Badge>
              </div>
              <div className="flex justify-between p-3 rounded-xl bg-slate-800/50">
                <span className="text-slate-400">Член од</span>
                <span className="text-white">{user?.createdAt?.split('T')[0] || '–'}</span>
              </div>
            </div>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="text-center py-8">
            <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-brand-500 to-accent-500 flex items-center justify-center mb-4">
              <User className="w-10 h-10 text-white" />
            </div>
            <h2 className="text-xl font-bold text-white">{user?.displayName}</h2>
            <p className="text-slate-400 text-sm flex items-center justify-center gap-1 mt-1">
              <Mail className="w-3 h-3" /> {user?.email}
            </p>
            <Badge variant="default" className="mt-3">Level {xpInfo.level}</Badge>
          </Card>

          <Card>
            <h3 className="font-semibold text-white mb-4">Статистики</h3>
            <div className="space-y-3">
              <StatRow icon={Calendar} label="Дена следено" value={logs.length} />
              <StatRow icon={User} label="Беџови" value={`${badges.length}/5`} />
              <StatRow label="XP" value={user?.xp || 0} />
              <StatRow label="Просечен Score" value={
                logs.length
                  ? Math.round(logs.reduce((s, l) => s + l.wellnessScore, 0) / logs.length)
                  : '–'
              } />
            </div>
          </Card>
        </div>
      </div>
    </Layout>
  );
}

function StatRow({ icon: Icon, label, value }) {
  return (
    <div className="flex items-center justify-between p-3 rounded-xl bg-slate-800/50">
      <span className="text-sm text-slate-400 flex items-center gap-2">
        {Icon && <Icon className="w-4 h-4" />}
        {label}
      </span>
      <span className="font-medium text-white">{value}</span>
    </div>
  );
}
