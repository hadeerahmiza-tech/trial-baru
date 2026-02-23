import { useState, useEffect } from 'react'
import { Download, Filter } from 'lucide-react'
import { PageHeader } from '../../components/layout/Layout'
import Table, { TableToolbar, SearchInput } from '../../components/ui/Table'
import Badge from '../../components/ui/Badge'
import Button from '../../components/ui/Button'
import { FormGroup, Select } from '../../components/ui/FormInput'
import { getDosRecords } from '../../services/mockApi'
import { dosChartData as chartData } from '../../data/mockData'
import { formatDate } from '../../utils/helpers'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts'

export default function MaklumatDos() {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [yearFilter, setYearFilter] = useState('2024')

  useEffect(() => { getDosRecords().then(d => { setData(d); setLoading(false) }) }, [])

  const filtered = data.filter(d =>
    !search ||
    d.nama.toLowerCase().includes(search.toLowerCase()) ||
    d.pekerjaid.toLowerCase().includes(search.toLowerCase())
  )

  const totalDos = filtered.reduce((s, d) => s + d.dos_hp10, 0).toFixed(2)
  const avgDos = filtered.length ? (filtered.reduce((s, d) => s + d.dos_hp10, 0) / filtered.length).toFixed(2) : 0

  const columns = [
    { key: 'id', label: 'ID Rekod', cellClass: 'font-mono text-xs text-indigo-700 font-bold' },
    { key: 'pekerjaid', label: 'ID Pekerja', cellClass: 'font-mono text-xs' },
    { key: 'nama', label: 'Nama Pekerja' },
    { key: 'tarikh_mula', label: 'Tempoh', render: (v, row) => <span className="text-xs">{formatDate(v)} – {formatDate(row.tarikh_tamat)}</span> },
    { key: 'dos_hp10', label: 'Hp(10) mSv', render: v => <span className="font-bold text-gray-900">{v}</span> },
    { key: 'dos_hp007', label: 'Hp(0.07) mSv', render: v => <span>{v}</span> },
    { key: 'dos_hp3', label: 'Hp(3) mSv', render: v => <span>{v}</span> },
    { key: 'jenis_dosimeter', label: 'Dosimeter' },
    { key: 'pembaca', label: 'Pembaca' },
    { key: 'status', label: 'Status', render: v => <Badge status={v} dot /> },
  ]

  return (
    <div className="page-container">
      <PageHeader
        title="Maklumat Dos Pekerja Sinaran"
        subtitle="Rekod dan analisis dos sinaran terkumpul pekerja sinaran."
        actions={<Button variant="secondary" icon={Download}>Eksport Excel</Button>}
      />

      {/* Summary cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="card p-4"><p className="text-xs text-gray-500">Jumlah Rekod</p><p className="text-2xl font-bold text-gray-900 mt-1">{data.length}</p></div>
        <div className="card p-4"><p className="text-xs text-gray-500">Jumlah Dos (mSv)</p><p className="text-2xl font-bold text-gray-900 mt-1">{totalDos}</p></div>
        <div className="card p-4"><p className="text-xs text-gray-500">Purata Dos / Rekod</p><p className="text-2xl font-bold text-gray-900 mt-1">{avgDos}</p></div>
        <div className="card p-4"><p className="text-xs text-gray-500">Dos Tertinggi (mSv)</p><p className="text-2xl font-bold text-red-600 mt-1">{Math.max(...data.map(d => d.dos_hp10)).toFixed(1)}</p></div>
      </div>

      {/* Chart */}
      <div className="card p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-base font-semibold text-gray-900">Trend Dos Bulanan – PS-001 (Farizul Hafiz)</h3>
          <Select className="w-32">
            <option>2024</option>
            <option>2023</option>
          </Select>
        </div>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
            <XAxis dataKey="bulan" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11 }} axisLine={false} tickLine={false} domain={[0, 2]} />
            <Tooltip contentStyle={{ borderRadius: 8, border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
            <ReferenceLine y={1.667} stroke="#ef4444" strokeDasharray="4 4" label={{ value: 'Had Bulanan', position: 'right', fontSize: 10, fill: '#ef4444' }} />
            <Bar dataKey="dos" name="Dos Hp(10) mSv" fill="#4f46e5" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Filter & Table */}
      <div className="card">
        <div className="p-4 border-b border-gray-50">
          <TableToolbar>
            <SearchInput value={search} onChange={setSearch} placeholder="Cari nama atau ID pekerja..." />
            <div className="flex items-center gap-2 ml-auto">
              <Filter className="w-4 h-4 text-gray-400" />
              <Select className="w-36">
                <option>Semua Status</option>
                <option value="disahkan">Disahkan</option>
                <option value="dalam_proses">Dalam Proses</option>
              </Select>
              <Select className="w-28">
                <option>2024</option>
                <option>2023</option>
              </Select>
              <Button variant="secondary" icon={Download} size="sm">Eksport</Button>
            </div>
          </TableToolbar>
        </div>
        <Table columns={columns} data={filtered} loading={loading} emptyMessage="Tiada rekod dos dijumpai." />
      </div>
    </div>
  )
}
