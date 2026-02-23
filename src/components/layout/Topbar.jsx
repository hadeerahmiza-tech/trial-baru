import { useState, useRef, useEffect } from 'react'
import { Bell, ChevronDown, User, LogOut, Settings, Shield, RefreshCw } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import clsx from 'clsx'
import { useAuth } from '../../hooks/useAuth'
import { ROLE_LABELS, ROLES } from '../../data/rbacConfig'
import { notifications } from '../../data/mockData'

function NotifPanel({ onClose }) {
  const unread = notifications.filter(n => !n.dibaca)
  const jenisCls = { info: 'text-blue-600', warning: 'text-yellow-600', error: 'text-red-600', success: 'text-green-600' }
  return (
    <div className="absolute right-0 top-12 w-80 bg-white rounded-xl shadow-2xl border border-gray-100 z-50 overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
        <p className="text-sm font-semibold text-gray-900">Notifikasi</p>
        {unread.length > 0 && <span className="text-xs font-semibold text-indigo-600">{unread.length} belum dibaca</span>}
      </div>
      <ul className="divide-y divide-gray-50 max-h-72 overflow-y-auto">
        {notifications.map(n => (
          <li key={n.id} className={clsx('px-4 py-3 hover:bg-gray-50 cursor-pointer', !n.dibaca && 'bg-blue-50/40')}>
            <p className={clsx('text-sm font-medium', jenisCls[n.jenis] ?? 'text-gray-800')}>{n.tajuk}</p>
            <p className="text-xs text-gray-400 mt-0.5">{n.masa}</p>
          </li>
        ))}
      </ul>
      <div className="px-4 py-2.5 border-t border-gray-100 bg-gray-50">
        <button className="text-xs text-indigo-600 font-medium hover:underline" onClick={onClose}>Lihat semua notifikasi</button>
      </div>
    </div>
  )
}

export default function Topbar({ breadcrumb }) {
  const { user, logout, switchRole } = useAuth()
  const navigate = useNavigate()
  const [showNotif, setShowNotif] = useState(false)
  const [showUser, setShowUser] = useState(false)
  const [showSwitch, setShowSwitch] = useState(false)
  const notifRef = useRef(null)
  const userRef = useRef(null)

  useEffect(() => {
    function handle(e) {
      if (notifRef.current && !notifRef.current.contains(e.target)) setShowNotif(false)
      if (userRef.current && !userRef.current.contains(e.target)) { setShowUser(false); setShowSwitch(false) }
    }
    document.addEventListener('mousedown', handle)
    return () => document.removeEventListener('mousedown', handle)
  }, [])

  async function handleLogout() {
    await logout()
    navigate('/login')
  }

  const unreadCount = notifications.filter(n => !n.dibaca).length

  return (
    <header className="h-14 bg-white border-b border-gray-100 flex items-center px-4 gap-4 shadow-sm shrink-0">
      {/* Breadcrumb */}
      <div className="flex-1 min-w-0">
        <nav className="flex items-center gap-1.5 text-xs text-gray-400">
          {breadcrumb?.map((crumb, i) => (
            <span key={i} className="flex items-center gap-1.5">
              {i > 0 && <span>/</span>}
              <span className={i === breadcrumb.length - 1 ? 'text-gray-700 font-medium' : 'hover:text-gray-600 cursor-pointer'}>
                {crumb}
              </span>
            </span>
          ))}
        </nav>
      </div>

      {/* Notification bell */}
      <div className="relative" ref={notifRef}>
        <button
          onClick={() => setShowNotif(p => !p)}
          className="relative p-2 rounded-lg text-gray-500 hover:text-gray-700 hover:bg-gray-100 transition-colors"
        >
          <Bell className="w-5 h-5" />
          {unreadCount > 0 && (
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
          )}
        </button>
        {showNotif && <NotifPanel onClose={() => setShowNotif(false)} />}
      </div>

      {/* User menu */}
      <div className="relative" ref={userRef}>
        <button
          onClick={() => setShowUser(p => !p)}
          className="flex items-center gap-2.5 pl-1 pr-3 py-1.5 rounded-xl hover:bg-gray-100 transition-colors"
        >
          <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white text-xs font-bold shrink-0">
            {user?.name?.charAt(0) ?? 'U'}
          </div>
          <div className="text-left hidden md:block min-w-0">
            <p className="text-sm font-semibold text-gray-800 truncate max-w-[140px]">{user?.name?.split(' ').slice(0, 2).join(' ')}</p>
            <p className="text-xs text-gray-400 truncate">{ROLE_LABELS[user?.role] ?? user?.role}</p>
          </div>
          <ChevronDown className="w-4 h-4 text-gray-400 shrink-0" />
        </button>

        {showUser && (
          <div className="absolute right-0 top-12 w-64 bg-white rounded-xl shadow-2xl border border-gray-100 z-50 overflow-hidden">
            <div className="px-4 py-3 bg-indigo-50 border-b border-gray-100">
              <p className="text-sm font-semibold text-gray-900">{user?.name}</p>
              <p className="text-xs text-gray-500">{user?.email}</p>
              <p className="text-xs text-indigo-600 font-medium mt-0.5">{ROLE_LABELS[user?.role]}</p>
            </div>

            <div className="py-1">
              <button
                onClick={() => { navigate('/pentadbiran/tukar-kata-laluan'); setShowUser(false) }}
                className="flex items-center gap-3 w-full px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50"
              >
                <Settings className="w-4 h-4 text-gray-400" /> Tetapan Akaun
              </button>
              <button
                onClick={() => setShowSwitch(p => !p)}
                className="flex items-center gap-3 w-full px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50"
              >
                <RefreshCw className="w-4 h-4 text-gray-400" /> Tukar Peranan (Demo)
              </button>
              {showSwitch && (
                <div className="mx-3 mb-1 rounded-lg border border-gray-100 overflow-hidden">
                  {Object.entries(ROLES).map(([k, v]) => (
                    <button
                      key={v}
                      onClick={() => { switchRole(v); setShowUser(false); navigate('/dashboard') }}
                      className={clsx(
                        'flex items-center gap-2 w-full px-3 py-2 text-xs hover:bg-gray-50',
                        user?.role === v ? 'text-indigo-700 font-semibold bg-indigo-50' : 'text-gray-600'
                      )}
                    >
                      <Shield className="w-3 h-3 shrink-0" />
                      {ROLE_LABELS[v]}
                    </button>
                  ))}
                </div>
              )}
              <hr className="my-1 border-gray-100" />
              <button
                onClick={handleLogout}
                className="flex items-center gap-3 w-full px-4 py-2.5 text-sm text-red-600 hover:bg-red-50"
              >
                <LogOut className="w-4 h-4" /> Log Keluar
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
