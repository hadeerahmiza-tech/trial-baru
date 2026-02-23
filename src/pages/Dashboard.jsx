import { FileText, Clock, CheckCircle, XCircle, Award, Users } from 'lucide-react'
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, PieChart, Pie, Cell, ResponsiveContainer } from 'recharts'
import StatCard from '../components/ui/StatCard'
import { PageHeader } from '../components/layout/Layout'
import Badge from '../components/ui/Badge'
import { dashboardKPIs, monthlyTrend, categoryDistribution, recentActivity } from '../data/mockData'
import { formatDate } from '../utils/helpers'
import { useAuth } from '../hooks/useAuth'
import { ROLE_LABELS } from '../data/rbacConfig'

const activityIcon = {
  create:   { cls: 'bg-blue-100 text-blue-600',   label: 'Baru' },
  approve:  { cls: 'bg-green-100 text-green-600',  label: 'Lulus' },
  upload:   { cls: 'bg-purple-100 text-purple-600', label: 'Muat Naik' },
  download: { cls: 'bg-gray-100 text-gray-600',    label: 'Muat Turun' },
  delete:   { cls: 'bg-red-100 text-red-600',      label: 'Padam' },
}

export default function Dashboard() {
  const { user } = useAuth()
  const today = new Date().toLocaleDateString('ms-MY', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })

  return (
    <div className="page-container">
      <PageHeader
        title="Dashboard"
        subtitle={`Selamat datang, ${user?.name?.split(' ').slice(0, 2).join(' ')}. ${today}.`}
      />

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <StatCard title="Jumlah Permohonan" value={dashboardKPIs.totalPermohonan} icon={FileText} color="indigo" trend={12} />
        <StatCard title="Dalam Proses" value={dashboardKPIs.dalamProses} icon={Clock} color="yellow" trend={-5} />
        <StatCard title="Diluluskan" value={dashboardKPIs.diluluskan} icon={CheckCircle} color="green" trend={18} />
        <StatCard title="Ditolak" value={dashboardKPIs.ditolak} icon={XCircle} color="red" trend={-2} />
        <StatCard title="Lesen Aktif" value={dashboardKPIs.perlesenanAktif} icon={Award} color="blue" trend={8} />
        <StatCard title="Pekerja Sinaran" value={dashboardKPIs.pekerjaSinaran.toLocaleString()} icon={Users} color="white" trend={3} />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        {/* Monthly Trend Chart */}
        <div className="card p-5 xl:col-span-2">
          <h3 className="text-base font-semibold text-gray-900 mb-4">Trend Permohonan Bulanan</h3>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={monthlyTrend} barCategoryGap="30%">
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
              <XAxis dataKey="bulan" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: 8, border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
              <Legend iconType="circle" iconSize={8} />
              <Bar dataKey="permohonan" name="Permohonan" fill="#4f46e5" radius={[4, 4, 0, 0]} />
              <Bar dataKey="diluluskan" name="Diluluskan" fill="#10b981" radius={[4, 4, 0, 0]} />
              <Bar dataKey="ditolak" name="Ditolak" fill="#ef4444" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Category Distribution */}
        <div className="card p-5">
          <h3 className="text-base font-semibold text-gray-900 mb-4">Pengagihan Kategori</h3>
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie data={categoryDistribution} cx="50%" cy="50%" outerRadius={70} innerRadius={35} dataKey="value" paddingAngle={3}>
                {categoryDistribution.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: 8, border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-2">
            {categoryDistribution.map(item => (
              <div key={item.name} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                  <span className="text-gray-600">{item.name}</span>
                </div>
                <span className="font-semibold text-gray-900">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="card p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-base font-semibold text-gray-900">Aktiviti Terkini</h3>
          <span className="text-xs text-gray-400">Hari ini, {new Date().toLocaleDateString('ms-MY')}</span>
        </div>
        <div className="divide-y divide-gray-50">
          {recentActivity.map((a, i) => {
            const info = activityIcon[a.jenis] ?? activityIcon.create
            return (
              <div key={i} className="flex items-center gap-4 py-3">
                <div className={`flex items-center justify-center w-8 h-8 rounded-lg text-xs font-bold shrink-0 ${info.cls}`}>
                  {info.label}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-800 font-medium">{a.tindakan}</p>
                  <p className="text-xs text-gray-500">{a.pengguna} · Ref: <span className="font-mono text-indigo-600">{a.ref}</span></p>
                </div>
                <span className="text-xs text-gray-400 shrink-0">{a.masa}</span>
              </div>
            )
          })}
        </div>
      </div>

      {/* Role-based info card */}
      <div className="card p-5 border-l-4 border-indigo-600">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-xl bg-indigo-100 flex items-center justify-center text-indigo-700 shrink-0">
            <Users className="w-5 h-5" />
          </div>
          <div>
            <p className="text-sm font-semibold text-gray-900">Maklumat Peranan</p>
            <p className="text-sm text-gray-600 mt-0.5">
              Anda log masuk sebagai <span className="font-semibold text-indigo-700">{ROLE_LABELS[user?.role]}</span>.
              Akses modul tersedia berdasarkan peranan anda. Hubungi Pentadbir Sistem untuk perubahan akses.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
