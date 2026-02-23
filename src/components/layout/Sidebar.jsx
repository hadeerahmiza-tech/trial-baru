import { useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import clsx from 'clsx'
import { ChevronDown, ChevronRight, PanelLeftClose, PanelLeftOpen, Atom } from 'lucide-react'
import { filterNavByRole } from '../../data/rbacConfig'
import { useAuth } from '../../hooks/useAuth'

function NavItem({ item, collapsed }) {
  const location = useLocation()
  const [open, setOpen] = useState(() => {
    if (!item.children) return false
    return item.children.some(c => location.pathname.startsWith(c.path ?? ''))
  })

  const hasChildren = item.children && item.children.length > 0
  const isActive = !hasChildren && location.pathname === item.path

  if (hasChildren) {
    const anyChildActive = item.children.some(c => location.pathname.startsWith(c.path ?? ''))
    return (
      <li>
        <button
          onClick={() => setOpen(p => !p)}
          className={clsx(
            'w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200',
            anyChildActive
              ? 'bg-white/20 text-white'
              : 'text-white/70 hover:bg-white/10 hover:text-white',
            collapsed && 'justify-center',
          )}
        >
          <item.icon className="w-5 h-5 shrink-0" />
          {!collapsed && (
            <>
              <span className="flex-1 text-left truncate">{item.label}</span>
              {open ? <ChevronDown className="w-4 h-4 shrink-0" /> : <ChevronRight className="w-4 h-4 shrink-0" />}
            </>
          )}
        </button>
        {!collapsed && open && (
          <ul className="mt-1 ml-4 pl-4 border-l border-white/10 space-y-0.5">
            {item.children.map(child => (
              <li key={child.id}>
                <NavLink
                  to={child.path}
                  className={({ isActive }) => clsx(
                    'flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-all duration-200',
                    isActive
                      ? 'bg-indigo-400/25 text-indigo-200 font-semibold'
                      : 'text-white/60 hover:bg-white/10 hover:text-white',
                  )}
                >
                  {child.icon && <child.icon className="w-4 h-4 shrink-0" />}
                  <span className="truncate">{child.label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        )}
      </li>
    )
  }

  return (
    <li>
      <NavLink
        to={item.path}
        className={({ isActive }) => clsx(
          'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200',
          isActive
            ? 'bg-white/20 text-white'
            : 'text-white/70 hover:bg-white/10 hover:text-white',
          collapsed && 'justify-center',
        )}
        title={collapsed ? item.label : undefined}
      >
        <item.icon className="w-5 h-5 shrink-0" />
        {!collapsed && <span className="truncate">{item.label}</span>}
      </NavLink>
    </li>
  )
}

export default function Sidebar({ collapsed, onToggle }) {
  const { user } = useAuth()
  const navItems = user ? filterNavByRole(user.role) : []

  return (
    <aside
      className={clsx(
        'flex flex-col h-screen bg-indigo-900 transition-all duration-300 shrink-0 shadow-xl',
        collapsed ? 'w-16' : 'w-64',
      )}
    >
      {/* Logo */}
      <div className={clsx(
        'flex items-center gap-3 px-4 py-5 border-b border-white/10',
        collapsed && 'justify-center px-2',
      )}>
        <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-indigo-400 shrink-0">
          <Atom className="w-5 h-5 text-white" strokeWidth={2} />
        </div>
        {!collapsed && (
          <div className="min-w-0">
            <p className="text-lg font-bold text-white leading-none">eATOM</p>
            <p className="text-[10px] text-white/50 leading-none mt-1">Sistem Pengurusan Atom</p>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-3 px-2 space-y-0.5">
        <ul className="space-y-0.5">
          {navItems.map(item => (
            <NavItem key={item.id} item={item} collapsed={collapsed} />
          ))}
        </ul>
      </nav>

      {/* Toggle button */}
      <div className="p-3 border-t border-white/10">
        <button
          onClick={onToggle}
          className="w-full flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg text-white/60 hover:bg-white/10 hover:text-white text-sm transition-all duration-200"
          title={collapsed ? 'Kembangkan' : 'Runtuhkan'}
        >
          {collapsed
            ? <PanelLeftOpen className="w-5 h-5" />
            : <><PanelLeftClose className="w-5 h-5" /><span>Runtuhkan</span></>
          }
        </button>
      </div>
    </aside>
  )
}
