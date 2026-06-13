import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Scale, ArrowRight } from 'lucide-react';
import { Button, Input, Select } from '../components/ui';
import { register } from '../services/dataService';
import { useAuth } from '../context/AuthContext';

export default function RegisterPage() {
  const navigate = useNavigate();
  const { setUser, refresh } = useAuth();
  const [form, setForm] = useState({
    displayName: '',
    email: '',
    password: '',
    confirmPassword: '',
    age: '15',
    gender: 'male',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (form.password !== form.confirmPassword) {
      setError('Лозинките не се совпаѓаат');
      return;
    }
    if (form.password.length < 6) {
      setError('Лозинката мора да има најмалку 6 карактери');
      return;
    }

    setLoading(true);
    try {
      const user = await register(form.email, form.password, {
        displayName: form.displayName,
        age: Number(form.age),
        gender: form.gender,
      });
      setUser(user);
      await refresh();
      navigate('/dashboard');
    } catch (err) {
      setError(err.message || 'Грешка при регистрација');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-slate-900 via-slate-900 to-brand-900/20">
      <div className="w-full max-w-md animate-fade-in">
        <div className="text-center mb-8">
          <div className="inline-flex p-3 rounded-2xl bg-gradient-to-br from-brand-500 to-accent-500 mb-4">
            <Scale className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold gradient-text">Life Balance Tracker</h1>
          <p className="text-slate-400 mt-2">Креирај профил и започни со следење</p>
        </div>

        <form onSubmit={handleSubmit} className="glass rounded-2xl p-8 space-y-4">
          {error && (
            <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-sm">
              {error}
            </div>
          )}

          <Input
            label="Име"
            placeholder="Твоето име"
            value={form.displayName}
            onChange={(e) => setForm({ ...form, displayName: e.target.value })}
            required
          />
          <Input
            label="Email"
            type="email"
            placeholder="tvoj@email.com"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />
          <div className="grid grid-cols-2 gap-4">
            <Select
              label="Возраст"
              value={form.age}
              onChange={(e) => setForm({ ...form, age: e.target.value })}
              options={[
                { value: '11', label: '11 години' },
                { value: '12', label: '12 години' },
                { value: '13', label: '13 години' },
                { value: '14', label: '14 години' },
                { value: '15', label: '15 години' },
                { value: '16', label: '16 години' },
                { value: '17', label: '17 години' },
                { value: '18', label: '18 години' },
              ]}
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
          <Input
            label="Лозинка"
            type="password"
            placeholder="••••••••"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            required
          />
          <Input
            label="Потврди лозинка"
            type="password"
            placeholder="••••••••"
            value={form.confirmPassword}
            onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
            required
          />

          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? 'Се регистрира...' : 'Регистрирај се'}
            <ArrowRight className="w-4 h-4" />
          </Button>

          <p className="text-center text-sm text-slate-400">
            Веќе имаш профил?{' '}
            <Link to="/login" className="text-brand-400 hover:text-brand-300 font-medium">
              Најави се
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
