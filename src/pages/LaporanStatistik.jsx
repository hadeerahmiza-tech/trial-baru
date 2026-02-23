import { useState } from 'react'
import { Download, FileText, BarChart2, PieChart as PieIcon, Filter } from 'lucide-react'
import { PageHeader } from '../components/layout/Layout'
import Button from '../components/ui/Button'
import { FormGroup, Select, Input, FormGrid } from '../components/ui/FormInput'
import { BarChart, Bar, PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { monthlyTrend, categoryDistribution } from '../data/mockData'
import Tabs from '../components/ui/Tabs'

const tabs = [
  { key: 'perlesenan', label: 'Perlesenan' },
  { key: 'dos', label: 'Dos Sinaran' },
  { key: 'pekerja', label: 'Pekerja Sinaran' },
]

const dosMonthly = [
  { bulan: 'Sep', purata: 0.89, maks: 1.45 },
  { bulan: 'Okt', purata: 0.95, maks: 1.62 },
  { bulan: 'Nov', purata: 0.82, maks: 1.38 },
  { bulan: 'Dis', purata: 1.02, maks: 1.75 },
  { bulan: 'Jan', purata: 0.91, maks: 1.52 },
  { bulan: 'Feb', purata: 0.88, maks: 1.48 },
]

export default function LaporanStatistik() {
  const [tab, setTab] = useState('perlesenan')
  const [generating, setGenerating] = useState(false)

  async function handleGenerate() {
    setGenerating(true)
    await new Promise(r => setTimeout(r, 1200))
    setGenerating(false)
  }

  return (
    <div className="page-container">
      <PageHeader
        title="Laporan & Statistik"
        subtitle="Jana laporan dan analisis statistik berdasarkan data sistem."
        actions={
          <div className="flex gap-2">
            <Button variant="secondary" icon={Download}>Eksport PDF</Button>
            <Button variant="secondary" icon={Download}>Eksport Excel</Button>
          </div>
        }
      />

      {/* Report Generator */}
      <div className="card p-5">
        <h3 className="text-base font-semibold text-gray-900 mb-4 flex items-center gap-2"><Filter className="w-4 h-4 text-indigo-600" />Jana Laporan</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
          <FormGroup label="Jenis Laporan">
            <Select>
              <option>Laporan Perlesenan</option>
              <option>Laporan Dos Pekerja</option>
              <option>Laporan Audit</option>
              <option>Laporan Aduan</option>
            </Select>
          </FormGroup>
          <FormGroup label="Tahun">
            <Select><option>2024</option><option>2023</option><option>2022</option></Select>
          </FormGroup>
          <FormGroup label="Dari Tarikh">
            <Input type="date" defaultValue="2024-01-01" />
          </FormGroup>
          <FormGroup label="Hingga Tarikh">
            <Input type="date" defaultValue="2024-12-31" />
          </FormGroup>
        </div>
        <div className="flex items-center gap-3">
          <Button icon={BarChart2} loading={generating} onClick={handleGenerate}>Jana Laporan</Button>
          <Button variant="secondary" icon={FileText}>Laporan Tersimpan</Button>
        </div>
      </div>

      <Tabs tabs={tabs} activeTab={tab} onChange={setTab} />

      {tab === 'perlesenan' && (
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 mt-4">
          <div className="card p-5 xl:col-span-2">
            <h3 className="text-sm font-semibold text-gray-900 mb-4">Bilangan Permohonan Bulanan</h3>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={monthlyTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
                <XAxis dataKey="bulan" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius: 8, border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
                <Legend iconType="circle" iconSize={8} />
                <Bar dataKey="permohonan" name="Permohonan" fill="#4f46e5" radius={[4, 4, 0, 0]} />
                <Bar dataKey="diluluskan" name="Diluluskan" fill="#10b981" radius={[4, 4, 0, 0]} />
                <Bar dataKey="ditolak" name="Ditolak" fill="#ef4444" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="card p-5">
            <h3 className="text-sm font-semibold text-gray-900 mb-4">Pengagihan Kategori</h3>
            <ResponsiveContainer width="100%" height={180}>
              <PieChart>
                <Pie data={categoryDistribution} cx="50%" cy="50%" outerRadius={65} innerRadius={30} dataKey="value" paddingAngle={3}>
                  {categoryDistribution.map((e, i) => <Cell key={i} fill={e.color} />)}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: 8, border: 'none' }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-2 mt-2">
              {categoryDistribution.map(item => (
                <div key={item.name} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full" style={{ background: item.color }} /><span className="text-gray-600">{item.name}</span></div>
                  <span className="font-bold text-gray-900">{item.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === 'dos' && (
        <div className="card p-5 mt-4">
          <h3 className="text-sm font-semibold text-gray-900 mb-4">Trend Dos Pekerja Sinaran (Purata & Maksimum)</h3>
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={dosMonthly}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
              <XAxis dataKey="bulan" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11 }} axisLine={false} tickLine={false} unit=" mSv" />
              <Tooltip contentStyle={{ borderRadius: 8, border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
              <Legend iconType="circle" iconSize={8} />
              <Line dataKey="purata" name="Purata" stroke="#4f46e5" strokeWidth={2.5} dot={{ fill: '#4f46e5', r: 4 }} />
              <Line dataKey="maks" name="Maksimum" stroke="#818cf8" strokeWidth={2.5} strokeDasharray="5 5" dot={{ fill: '#818cf8', r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}

      {tab === 'pekerja' && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
          {[['Jumlah Pekerja Sinaran', '1,248', 'bg-indigo-700 text-white'], ['Kategori A', '892', 'bg-blue-600 text-white'], ['Kategori B', '356', 'bg-green-600 text-white'], ['Dos Melebihi Had', '3', 'bg-red-600 text-white']].map(([l, v, cls]) => (
            <div key={l} className={`rounded-xl p-5 shadow-sm ${cls}`}>
              <p className="text-sm opacity-80">{l}</p>
              <p className="text-3xl font-bold mt-1">{v}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
