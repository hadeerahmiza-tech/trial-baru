import clsx from 'clsx'

export default function StatCard({ title, value, subtitle, icon: Icon, color = 'maroon', trend, className }) {
  const colorMap = {
    maroon: { bg: 'bg-indigo-700',       text: 'text-white',      icon: 'bg-white/20 text-white' },
    gold:   { bg: 'bg-indigo-500',       text: 'text-white',      icon: 'bg-white/20 text-white' },
    blue:   { bg: 'bg-blue-600',         text: 'text-white',      icon: 'bg-white/20 text-white' },
    green:  { bg: 'bg-emerald-600',      text: 'text-white',      icon: 'bg-white/20 text-white' },
    red:    { bg: 'bg-red-600',          text: 'text-white',      icon: 'bg-white/20 text-white' },
    white:  { bg: 'bg-white border border-gray-100', text: 'text-gray-900', icon: 'bg-indigo-100 text-indigo-700' },
    indigo: { bg: 'bg-indigo-600',       text: 'text-white',      icon: 'bg-white/20 text-white' },
    yellow: { bg: 'bg-amber-500',        text: 'text-white',      icon: 'bg-white/20 text-white' },
    purple: { bg: 'bg-purple-600',       text: 'text-white',      icon: 'bg-white/20 text-white' },
  }
  const c = colorMap[color] ?? colorMap.white

  return (
    <div className={clsx('rounded-xl p-5 shadow-sm', c.bg, className)}>
      <div className="flex items-start justify-between">
        <div className="flex-1 min-w-0">
          <p className={clsx('text-sm font-medium truncate', color !== 'white' ? 'text-white/80' : 'text-gray-500')}>{title}</p>
          <p className={clsx('text-3xl font-bold mt-1', c.text)}>{value}</p>
          {subtitle && (
            <p className={clsx('text-xs mt-1', color !== 'white' ? 'text-white/70' : 'text-gray-400')}>{subtitle}</p>
          )}
          {trend && (
            <p className={clsx('text-xs mt-1.5 font-medium', trend > 0 ? 'text-green-300' : trend < 0 ? 'text-red-300' : 'text-white/60')}>
              {trend > 0 ? '▲' : trend < 0 ? '▼' : '─'} {Math.abs(trend)}% berbanding bulan lalu
            </p>
          )}
        </div>
        {Icon && (
          <div className={clsx('p-3 rounded-xl shrink-0', c.icon)}>
            <Icon className="w-6 h-6" />
          </div>
        )}
      </div>
    </div>
  )
}
