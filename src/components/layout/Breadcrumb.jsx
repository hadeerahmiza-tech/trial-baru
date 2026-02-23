import { Link, useLocation } from 'react-router-dom'
import { Home } from 'lucide-react'

const routeNames = {
  '':                         'Utama',
  'dashboard':                'Dashboard',
  'peti-pesanan':             'Peti Pesanan',
  'tugasan-saya':             'Tugasan Saya',
  'pentadbiran':              'Pentadbiran Sistem',
  'tukar-kata-laluan':        'Tukar Kata Laluan',
  'terima-hantar-aduan':      'Terima/Hantar Aduan',
  'pengurusan-pengguna':      'Pengurusan Pengguna & Peranan',
  'parameter-sistem':         'Parameter Sistem & Tetapan',
  'modul':                    'Modul Utama',
  'perlesenan':               'Perlesenan & Kawalselia',
  'sumber-manusia':           'Pengurusan Sumber Manusia',
  'pemantauan':               'Pemantauan Radiologi / Persekitaran',
  'maklumat-pekerja':         'Maklumat Pekerja Sinaran',
  'pengurusan-dokumen':       'Pengurusan Dokumen',
  'maklumat-dos':             'Maklumat Dos Pekerja Sinaran',
  'khidmat-pengurusan':       'Khidmat Pengurusan',
  'laporan':                  'Laporan & Statistik',
  'audit-trail':              'Audit Trail / Log',
  'manual-pengguna':          'Manual Pengguna',
  'integrasi-sistem':         'Integrasi Sistem',
}

export default function Breadcrumb() {
  const location = useLocation()
  const parts = location.pathname.split('/').filter(Boolean)

  const crumbs = [
    { label: 'Dashboard', path: '/dashboard', isHome: true },
    ...parts.map((part, i) => ({
      label: routeNames[part] ?? part,
      path: '/' + parts.slice(0, i + 1).join('/'),
      isHome: false,
    })),
  ]

  // Remove duplicate Dashboard entry
  const filtered = crumbs.filter((c, i) => !(i > 0 && c.path === '/dashboard'))

  return (
    <nav className="flex items-center gap-1.5 text-xs">
      {filtered.map((crumb, i) => (
        <span key={crumb.path} className="flex items-center gap-1.5">
          {i > 0 && <span className="text-gray-300">/</span>}
          {i === filtered.length - 1 ? (
            <span className="text-gray-600 font-medium flex items-center gap-1">
              {crumb.isHome && <Home className="w-3 h-3" />}
              {!crumb.isHome && crumb.label}
            </span>
          ) : (
            <Link to={crumb.path} className="text-gray-400 hover:text-indigo-600 flex items-center gap-1 transition-colors">
              {crumb.isHome && <Home className="w-3 h-3" />}
              {!crumb.isHome && crumb.label}
            </Link>
          )}
        </span>
      ))}
    </nav>
  )
}
