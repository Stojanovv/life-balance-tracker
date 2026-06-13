import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Scale, ArrowRight } from 'lucide-react';
import { Button, Input } from '../components/ui';
import { login } from '../services/dataService';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const navigate = useNavigate();
  const { setUser, refresh } = useAuth();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const user = await login(form.email, form.password);
      setUser(user);
      await refresh();
      navigate('/dashboard');
    } catch (err) {
      setError(err.message || 'Грешка при најава');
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
          <p className="text-slate-400 mt-2">Дигитална добросостојба инспирирана од HBSC</p>
        </div>

        <form onSubmit={handleSubmit} className="glass rounded-2xl p-8 space-y-4">
          {error && (
            <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-sm">
              {error}
            </div>
          )}

          <Input
            label="Email"
            type="email"
            placeholder="tvoj@email.com"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />
          <Input
            label="Лозинка"
            type="password"
            placeholder="••••••••"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            required
          />

          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? 'Се најавува...' : 'Најави се'}
            <ArrowRight className="w-4 h-4" />
          </Button>

          <p className="text-center text-sm text-slate-400">
            Немаш профил?{' '}
            <Link to="/register" className="text-brand-400 hover:text-brand-300 font-medium">
              Регистрирај се
            </Link>
          </p>

          <div className="pt-4 border-t border-slate-700/50">
            <p className="text-xs text-slate-500 text-center">
              Demo режим: користи localStorage без Firebase конфигурација
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
