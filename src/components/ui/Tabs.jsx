import clsx from 'clsx'

export default function Tabs({ tabs, activeTab, onChange, className }) {
  return (
    <div className={clsx('border-b border-gray-200', className)}>
      <nav className="-mb-px flex gap-1">
        {tabs.map(tab => (
          <button
            key={tab.key}
            onClick={() => onChange(tab.key)}
            className={clsx(
              'flex items-center gap-2 px-4 py-2.5 text-sm font-medium border-b-2 transition-all duration-150 whitespace-nowrap',
              activeTab === tab.key
                ? 'border-indigo-600 text-indigo-700'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300',
            )}
          >
            {tab.icon && <tab.icon className="w-4 h-4" />}
            {tab.label}
            {tab.count !== undefined && (
              <span className={clsx(
                'ml-1 px-2 py-0.5 rounded-full text-xs font-semibold',
                activeTab === tab.key ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-600'
              )}>
                {tab.count}
              </span>
            )}
          </button>
        ))}
      </nav>
    </div>
  )
}
