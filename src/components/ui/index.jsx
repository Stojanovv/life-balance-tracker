export function Card({ children, className = '', hover = false }) {
  return (
    <div
      className={`glass rounded-2xl p-5 ${hover ? 'hover:border-brand-500/30 transition-all duration-300 hover:shadow-lg hover:shadow-brand-500/5' : ''} ${className}`}
    >
      {children}
    </div>
  );
}

export function StatCard({ icon: Icon, label, value, unit, trend, color = 'brand' }) {
  const colors = {
    brand: 'from-brand-500/20 to-brand-600/5 border-brand-500/20',
    purple: 'from-accent-500/20 to-purple-600/5 border-accent-500/20',
    green: 'from-green-500/20 to-emerald-600/5 border-green-500/20',
    blue: 'from-blue-500/20 to-cyan-600/5 border-blue-500/20',
    orange: 'from-orange-500/20 to-amber-600/5 border-orange-500/20',
  };

  return (
    <Card className={`bg-gradient-to-br ${colors[color]} border`}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-slate-400 mb-1">{label}</p>
          <p className="text-2xl font-bold text-white">
            {value}
            {unit && <span className="text-sm font-normal text-slate-400 ml-1">{unit}</span>}
          </p>
          {trend && <p className="text-xs text-slate-500 mt-1">{trend}</p>}
        </div>
        {Icon && (
          <div className="p-2.5 rounded-xl bg-white/5">
            <Icon className="w-5 h-5 text-brand-400" />
          </div>
        )}
      </div>
    </Card>
  );
}

export function Button({ children, variant = 'primary', size = 'md', className = '', ...props }) {
  const variants = {
    primary: 'bg-gradient-to-r from-brand-500 to-accent-500 hover:from-brand-600 hover:to-accent-600 text-white shadow-lg shadow-brand-500/25',
    secondary: 'bg-slate-700/50 hover:bg-slate-700 text-white border border-slate-600',
    ghost: 'hover:bg-white/5 text-slate-300',
    danger: 'bg-danger/20 hover:bg-danger/30 text-red-300 border border-red-500/30',
    success: 'bg-success/20 hover:bg-success/30 text-green-300 border border-green-500/30',
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-5 py-2.5 text-sm',
    lg: 'px-6 py-3 text-base',
  };

  return (
    <button
      className={`inline-flex items-center justify-center gap-2 font-medium rounded-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export function Input({ label, error, ...props }) {
  return (
    <div className="space-y-1.5">
      {label && <label className="block text-sm font-medium text-slate-300">{label}</label>}
      <input
        className={`w-full px-4 py-2.5 rounded-xl bg-slate-800/80 border border-slate-600/50 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-500/50 focus:border-brand-500 transition-all ${error ? 'border-red-500' : ''}`}
        {...props}
      />
      {error && <p className="text-xs text-red-400">{error}</p>}
    </div>
  );
}

export function Select({ label, options, error, ...props }) {
  return (
    <div className="space-y-1.5">
      {label && <label className="block text-sm font-medium text-slate-300">{label}</label>}
      <select
        className={`w-full px-4 py-2.5 rounded-xl bg-slate-800/80 border border-slate-600/50 text-white focus:outline-none focus:ring-2 focus:ring-brand-500/50 focus:border-brand-500 transition-all ${error ? 'border-red-500' : ''}`}
        {...props}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {error && <p className="text-xs text-red-400">{error}</p>}
    </div>
  );
}

export function Badge({ children, variant = 'default' }) {
  const variants = {
    default: 'bg-brand-500/20 text-brand-300 border-brand-500/30',
    success: 'bg-green-500/20 text-green-300 border-green-500/30',
    warning: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30',
    danger: 'bg-red-500/20 text-red-300 border-red-500/30',
  };

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${variants[variant]}`}>
      {children}
    </span>
  );
}

export function ProgressBar({ value, max = 100, color = 'brand' }) {
  const pct = Math.min(100, (value / max) * 100);
  const colors = {
    brand: 'bg-gradient-to-r from-brand-500 to-accent-500',
    green: 'bg-gradient-to-r from-green-500 to-emerald-400',
    yellow: 'bg-gradient-to-r from-yellow-500 to-amber-400',
  };

  return (
    <div className="h-2 bg-slate-700/50 rounded-full overflow-hidden">
      <div className={`h-full rounded-full transition-all duration-500 ${colors[color]}`} style={{ width: `${pct}%` }} />
    </div>
  );
}
