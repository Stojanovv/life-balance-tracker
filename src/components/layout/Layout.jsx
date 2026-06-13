import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  BarChart3,
  Trophy,
  Target,
  Bot,
  BookOpen,
  User,
  LogOut,
  Scale,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { xpToNextLevel } from '../../utils/wellness';

const navItems = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/analytics', icon: BarChart3, label: 'Analytics' },
  { to: '/achievements', icon: Trophy, label: 'Achievements' },
  { to: '/challenges', icon: Target, label: 'Challenges' },
  { to: '/coach', icon: Bot, label: 'AI Coach' },
  { to: '/hbsc', icon: BookOpen, label: 'HBSC' },
  { to: '/profile', icon: User, label: 'Profile' },
];

export function TopNavbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const xpInfo = xpToNextLevel(user?.xp || 0);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <header className="navbar-hero sticky top-0 z-50 w-full">
      <div className="navbar-hero-overlay" />

      <div className="relative z-10">
        {/* Горен ред: бренд + поздрав десно */}
        <div className="max-w-[1600px] mx-auto px-4 lg:px-8 pt-4 pb-2 flex items-start justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="p-2.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 shadow-lg shrink-0">
              <Scale className="w-7 h-7 text-white" />
            </div>
            <div className="min-w-0 hidden sm:block">
              <h1 className="font-bold text-white text-lg leading-tight truncate">Life Balance Tracker</h1>
              <p className="text-xs text-white/60">Дигитална добросостојба</p>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="flex flex-col items-end gap-1.5">
              <div className="navbar-logo-ring">
                <img
                  src="/logo-wellness.svg"
                  alt="Life Balance Tracker"
                  className="w-12 h-12 lg:w-14 lg:h-14 rounded-full object-cover"
                />
              </div>
              <p className="text-white font-semibold text-xs lg:text-sm text-right">
                Здраво, {user?.displayName || 'таму'}! 👋
              </p>
              <p className="text-white/50 text-[10px] lg:text-xs text-right">
                Level {xpInfo.level} · {user?.xp || 0} XP
              </p>
            </div>

            <button
              onClick={handleLogout}
              title="Одјави се"
              className="p-2.5 rounded-xl bg-white/10 hover:bg-red-500/20 border border-white/10 hover:border-red-400/30 text-white/70 hover:text-red-300 transition-all"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Навигација – цела ширина, секогаш видлива */}
        <nav className="navbar-nav w-full border-t border-white/10 bg-black/20 backdrop-blur-md">
          <div className="max-w-[1600px] mx-auto px-2 lg:px-6">
            <ul className="flex items-stretch justify-start lg:justify-center gap-0 overflow-x-auto scrollbar-hide py-0">
              {navItems.map(({ to, icon: Icon, label }) => (
                <li key={to} className="shrink-0">
                  <NavLink
                    to={to}
                    className={({ isActive }) =>
                      `navbar-link flex items-center gap-2 px-4 lg:px-5 py-3.5 text-sm font-medium whitespace-nowrap border-b-2 transition-all ${
                        isActive
                          ? 'text-white border-brand-400 bg-white/10'
                          : 'text-white/70 border-transparent hover:text-white hover:bg-white/5 hover:border-white/20'
                      }`
                    }
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    {label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      </div>
    </header>
  );
}

export function Layout({ children, title, subtitle }) {
  return (
    <div className="min-h-screen flex flex-col page-bg">
      <TopNavbar />
      <main className="flex-1 p-4 lg:p-8 max-w-[1600px] mx-auto w-full overflow-x-hidden">
        {(title || subtitle) && (
          <header className="mb-8 animate-fade-in">
            {title && <h1 className="text-2xl lg:text-3xl font-bold text-white">{title}</h1>}
            {subtitle && <p className="text-slate-400 mt-1">{subtitle}</p>}
          </header>
        )}
        <div className="animate-fade-in">{children}</div>
      </main>
    </div>
  );
}

export function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-900">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-brand-500/30 border-t-brand-500 rounded-full animate-spin" />
          <p className="text-slate-400">Се вчитува...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    window.location.href = '/login';
    return null;
  }

  return children;
}
