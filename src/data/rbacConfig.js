import {
  LayoutDashboard, Inbox, Settings, Shield, FileText, Users,
  Activity, UserCheck, FolderOpen, BarChart3, ClipboardList,
  BookOpen, Wifi, Key, MessageSquare, SlidersHorizontal,
  Radiation, Briefcase, FileBadge, Zap
} from 'lucide-react'

export const ROLES = {
  PENTADBIR: 'pentadbir',
  PEGAWAI_DALAMAN: 'pegawai_dalaman',
  KETUA_UNIT: 'ketua_unit',
  PEGAWAI_KEWANGAN: 'pegawai_kewangan',
  PEMEGANG_LESEN: 'pemegang_lesen',
  PEKERJA_SINARAN: 'pekerja_sinaran',
  ORANG_AWAM: 'orang_awam',
}

export const ALL_ROLES = Object.values(ROLES)

export const ROLE_LABELS = {
  pentadbir: 'Pentadbir Sistem',
  pegawai_dalaman: 'Pegawai Dalaman (Operasi)',
  ketua_unit: 'Ketua Unit / Pelulus',
  pegawai_kewangan: 'Pegawai Kewangan',
  pemegang_lesen: 'Pemegang Lesen',
  pekerja_sinaran: 'Pekerja Sinaran',
  orang_awam: 'Orang Awam',
}

export const navConfig = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    path: '/dashboard',
    icon: LayoutDashboard,
    roles: ALL_ROLES,
  },
  {
    id: 'peti-pesanan',
    label: 'Peti Pesanan',
    icon: Inbox,
    roles: ['pentadbir', 'pegawai_dalaman', 'ketua_unit', 'pegawai_kewangan', 'pemegang_lesen'],
    children: [
      {
        id: 'tugasan-saya',
        label: 'Tugasan Saya',
        path: '/peti-pesanan/tugasan-saya',
        icon: ClipboardList,
        roles: ['pentadbir', 'pegawai_dalaman', 'ketua_unit'],
      },
    ],
  },
  {
    id: 'pentadbiran',
    label: 'Pentadbiran Sistem',
    icon: Settings,
    roles: ['pentadbir', 'pegawai_dalaman', 'ketua_unit', 'pegawai_kewangan', 'pemegang_lesen', 'pekerja_sinaran'],
    children: [
      {
        id: 'tukar-kata-laluan',
        label: 'Tukar Kata Laluan',
        path: '/pentadbiran/tukar-kata-laluan',
        icon: Key,
        roles: ALL_ROLES,
      },
      {
        id: 'terima-hantar-aduan',
        label: 'Terima/Hantar Aduan',
        path: '/pentadbiran/terima-hantar-aduan',
        icon: MessageSquare,
        roles: ['pentadbir', 'pegawai_dalaman', 'ketua_unit'],
      },
      {
        id: 'pengurusan-pengguna',
        label: 'Pengurusan Pengguna & Peranan',
        path: '/pentadbiran/pengurusan-pengguna',
        icon: Shield,
        roles: ['pentadbir'],
      },
      {
        id: 'parameter-sistem',
        label: 'Parameter Sistem & Tetapan',
        path: '/pentadbiran/parameter-sistem',
        icon: SlidersHorizontal,
        roles: ['pentadbir'],
      },
    ],
  },
  {
    id: 'modul-utama',
    label: 'Modul Utama',
    icon: Zap,
    roles: ALL_ROLES,
    children: [
      {
        id: 'perlesenan',
        label: 'Perlesenan & Kawalselia',
        path: '/modul/perlesenan',
        icon: FileBadge,
        roles: ['pentadbir', 'pegawai_dalaman', 'ketua_unit', 'pemegang_lesen', 'orang_awam'],
      },
      {
        id: 'sumber-manusia',
        label: 'Pengurusan Sumber Manusia',
        path: '/modul/sumber-manusia',
        icon: Briefcase,
        roles: ['pentadbir', 'pegawai_dalaman', 'ketua_unit'],
      },
      {
        id: 'pemantauan',
        label: 'Pemantauan Radiologi / Persekitaran',
        path: '/modul/pemantauan',
        icon: Radiation,
        roles: ['pentadbir', 'pegawai_dalaman', 'ketua_unit'],
      },
      {
        id: 'maklumat-pekerja',
        label: 'Maklumat Pekerja Sinaran',
        path: '/modul/maklumat-pekerja',
        icon: UserCheck,
        roles: ['pentadbir', 'pegawai_dalaman', 'ketua_unit', 'pemegang_lesen', 'pekerja_sinaran'],
      },
      {
        id: 'pengurusan-dokumen',
        label: 'Pengurusan Dokumen',
        path: '/modul/pengurusan-dokumen',
        icon: FolderOpen,
        roles: ['pentadbir', 'pegawai_dalaman', 'ketua_unit', 'pemegang_lesen'],
      },
      {
        id: 'maklumat-dos',
        label: 'Maklumat Dos Pekerja Sinaran',
        path: '/modul/maklumat-dos',
        icon: Activity,
        roles: ['pentadbir', 'pegawai_dalaman', 'ketua_unit', 'pemegang_lesen', 'pekerja_sinaran'],
      },
      {
        id: 'khidmat-pengurusan',
        label: 'Khidmat Pengurusan',
        path: '/modul/khidmat-pengurusan',
        icon: FileText,
        roles: ['pentadbir', 'pegawai_dalaman', 'ketua_unit', 'pegawai_kewangan'],
      },
    ],
  },
  {
    id: 'laporan',
    label: 'Laporan & Statistik',
    path: '/laporan',
    icon: BarChart3,
    roles: ['pentadbir', 'pegawai_dalaman', 'ketua_unit', 'pegawai_kewangan'],
  },
  {
    id: 'audit-trail',
    label: 'Audit Trail / Log',
    path: '/audit-trail',
    icon: ClipboardList,
    roles: ['pentadbir', 'ketua_unit'],
  },
  {
    id: 'manual-pengguna',
    label: 'Manual Pengguna',
    path: '/manual-pengguna',
    icon: BookOpen,
    roles: ALL_ROLES,
  },
  {
    id: 'integrasi-sistem',
    label: 'Integrasi Sistem',
    path: '/integrasi-sistem',
    icon: Wifi,
    roles: ['pentadbir'],
  },
]

export function filterNavByRole(role) {
  return navConfig
    .filter(item => item.roles.includes(role))
    .map(item => ({
      ...item,
      children: item.children
        ? item.children.filter(child => child.roles.includes(role))
        : undefined,
    }))
}
