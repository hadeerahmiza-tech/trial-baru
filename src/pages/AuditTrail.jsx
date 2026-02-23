import { useState, useEffect } from 'react'
import { Download, Filter } from 'lucide-react'
import { PageHeader } from '../components/layout/Layout'
import Table, { TableToolbar, SearchInput } from '../components/ui/Table'
import { SeverityBadge } from '../components/ui/Badge'
import Button from '../components/ui/Button'
import { Select } from '../components/ui/FormInput'
import { getAuditLogs } from '../services/mockApi'

export default function AuditTrail() {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [severityFilter, setSeverityFilter] = useState('semua')
  const [modulFilter, setModulFilter] = useState('semua')

  useEffect(() => { getAuditLogs().then(d => { setData(d); setLoading(false) }) }, [])

  const moduls = ['semua', ...new Set(data.map(d => d.modul))]

  const filtered = data.filter(d => {
    const m = !search || d.pengguna.toLowerCase().includes(search.toLowerCase()) || d.perihalan.toLowerCase().includes(search.toLowerCase()) || d.modul.toLowerCase().includes(search.toLowerCase())
    const s = severityFilter === 'semua' || d.severity === severityFilter
    const mod = modulFilter === 'semua' || d.modul === modulFilter
    return m && s && mod
  })

  const actionColors = { LOGIN: 'text-blue-600 bg-blue-50', CREATE: 'text-green-600 bg-green-50', UPDATE: 'text-yellow-600 bg-yellow-50', DELETE: 'text-red-600 bg-red-50', DOWNLOAD: 'text-purple-600 bg-purple-50', APPROVE: 'text-green-600 bg-green-50', UPLOAD: 'text-indigo-600 bg-indigo-50', ERROR: 'text-red-600 bg-red-50', SYNC: 'text-teal-600 bg-teal-50', EXPORT: 'text-orange-600 bg-orange-50' }

  const columns = [
    { key: 'masa', label: 'Masa', cellClass: 'font-mono text-xs whitespace-nowrap', render: v => v },
    { key: 'pengguna', label: 'Pengguna', render: v => <span className="text-xs">{v}</span> },
    { key: 'modul', label: 'Modul', render: v => <span className="text-xs font-medium">{v}</span> },
    { key: 'tindakan', label: 'Tindakan', render: v => (
      <span className={`px-2 py-0.5 rounded text-xs font-bold font-mono ${actionColors[v] ?? 'text-gray-600 bg-gray-50'}`}>{v}</span>
    )},
    { key: 'perihalan', label: 'Perihalan', render: v => <span className="text-xs text-gray-600">{v}</span> },
    { key: 'ip', label: 'IP', cellClass: 'font-mono text-xs' },
    { key: 'severity', label: 'Tahap', render: v => <SeverityBadge severity={v} /> },
  ]

  return (
    <div className="page-container">
      <PageHeader
        title="Audit Trail / Log Sistem"
        subtitle="Rekod semua aktiviti pengguna dan peristiwa sistem untuk tujuan keselamatan dan pematuhan."
        actions={<Button variant="secondary" icon={Download}>Eksport Log</Button>}
      />

      {/* Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[['Jumlah Log', data.length, 'text-gray-900'], ['Info', data.filter(d => d.severity === 'info').length, 'text-blue-600'], ['Amaran', data.filter(d => d.severity === 'warning').length, 'text-yellow-600'], ['Ralat', data.filter(d => d.severity === 'error').length, 'text-red-600']].map(([l, v, c]) => (
          <div key={l} className="card p-4"><p className="text-xs text-gray-500">{l}</p><p className={`text-2xl font-bold mt-1 ${c}`}>{v}</p></div>
        ))}
      </div>

      <div className="card">
        <div className="p-4 border-b border-gray-50">
          <TableToolbar>
            <SearchInput value={search} onChange={setSearch} placeholder="Cari pengguna, modul atau penerangan..." />
            <div className="flex items-center gap-2 ml-auto">
              <Filter className="w-4 h-4 text-gray-400" />
              <Select className="w-36" value={severityFilter} onChange={e => setSeverityFilter(e.target.value)}>
                <option value="semua">Semua Tahap</option>
                <option value="info">Info</option>
                <option value="warning">Amaran</option>
                <option value="error">Ralat</option>
              </Select>
              <Select className="w-40" value={modulFilter} onChange={e => setModulFilter(e.target.value)}>
                {moduls.map(m => <option key={m} value={m}>{m === 'semua' ? 'Semua Modul' : m}</option>)}
              </Select>
            </div>
          </TableToolbar>
        </div>
        <Table columns={columns} data={filtered} loading={loading} emptyMessage="Tiada log dijumpai." />
      </div>
    </div>
  )
}
