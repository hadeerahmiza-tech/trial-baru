import { useState, useEffect } from 'react'
import { Eye, CheckCircle, XCircle, Filter } from 'lucide-react'
import { PageHeader } from '../../components/layout/Layout'
import Table, { TableToolbar, SearchInput } from '../../components/ui/Table'
import Badge from '../../components/ui/Badge'
import { PriorityBadge } from '../../components/ui/Badge'
import Button from '../../components/ui/Button'
import Modal from '../../components/ui/Modal'
import { getTugasan, updateTugasanStatus } from '../../services/mockApi'
import { formatDate } from '../../utils/helpers'
import Timeline from '../../components/ui/Timeline'

const timelineSteps = [
  { label: 'Permohonan Diterima', description: 'Sistem telah menerima permohonan', date: '2024-02-15', by: 'Sistem', status: 'selesai' },
  { label: 'Semakan Awal', description: 'Semakan kelengkapan dokumen', date: '2024-02-16', by: 'Siti Noraini', status: 'selesai' },
  { label: 'Penilaian Teknikal', description: 'Sedang dalam penilaian teknikal', date: '2024-02-18', by: 'Haslinda Sulaiman', status: 'aktif' },
  { label: 'Kelulusan Ketua Unit', description: 'Menunggu kelulusan', date: '-', by: '-', status: 'menunggu' },
  { label: 'Keputusan Akhir', description: 'Keputusan akan dimaklumkan', date: '-', by: '-', status: 'menunggu' },
]

export default function TugasanSaya() {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('semua')
  const [selected, setSelected] = useState(null)
  const [actionLoading, setActionLoading] = useState(false)

  useEffect(() => {
    getTugasan().then(d => { setData(d); setLoading(false) })
  }, [])

  async function handleAction(id, status) {
    setActionLoading(true)
    await updateTugasanStatus(id, status)
    setData(prev => prev.map(t => t.id === id ? { ...t, status } : t))
    setActionLoading(false)
    setSelected(null)
  }

  const filtered = data.filter(t => {
    const matchSearch = !search || t.tajuk.toLowerCase().includes(search.toLowerCase()) || t.refNo.toLowerCase().includes(search.toLowerCase())
    const matchStatus = statusFilter === 'semua' || t.status === statusFilter
    return matchSearch && matchStatus
  })

  const columns = [
    { key: 'refNo', label: 'No. Rujukan', cellClass: 'font-mono text-indigo-700 font-semibold' },
    { key: 'tajuk', label: 'Tajuk Tugasan', cellClass: 'max-w-xs', render: v => <span className="line-clamp-2 text-xs leading-relaxed">{v}</span> },
    { key: 'jenis', label: 'Jenis' },
    { key: 'keutamaan', label: 'Keutamaan', render: v => <PriorityBadge priority={v} /> },
    { key: 'tarikh_tamat', label: 'Tarikh Tamat', render: v => formatDate(v) },
    { key: 'status', label: 'Status', render: v => <Badge status={v} dot /> },
    {
      key: 'actions', label: '', render: (_, row) => (
        <div className="flex items-center gap-2">
          <Button size="xs" variant="ghost" icon={Eye} onClick={() => setSelected(row)}>Lihat</Button>
          {(row.status === 'menunggu' || row.status === 'dalam_proses') && (
            <>
              <Button size="xs" variant="success" icon={CheckCircle} onClick={() => handleAction(row.id, 'selesai')} loading={actionLoading}>Lulus</Button>
              <Button size="xs" variant="danger" icon={XCircle} onClick={() => handleAction(row.id, 'ditolak')} loading={actionLoading}>Tolak</Button>
            </>
          )}
        </div>
      )
    },
  ]

  const statusOptions = ['semua', 'menunggu', 'dalam_proses', 'selesai', 'ditolak']
  const counts = { semua: data.length, menunggu: data.filter(x => x.status === 'menunggu').length, dalam_proses: data.filter(x => x.status === 'dalam_proses').length }

  return (
    <div className="page-container">
      <PageHeader title="Tugasan Saya" subtitle="Senarai tugasan dan tindak balas yang perlu diselesaikan." />

      {/* Status pills */}
      <div className="flex items-center gap-2 flex-wrap">
        {statusOptions.map(s => (
          <button
            key={s}
            onClick={() => setStatusFilter(s)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${statusFilter === s ? 'bg-indigo-600 text-white shadow-sm' : 'bg-white text-gray-600 border border-gray-200 hover:border-indigo-300'}`}
          >
            {s === 'semua' ? 'Semua' : s === 'menunggu' ? 'Menunggu' : s === 'dalam_proses' ? 'Dalam Proses' : s === 'selesai' ? 'Selesai' : 'Ditolak'}
            {counts[s] !== undefined && <span className="ml-1.5 opacity-70">({counts[s]})</span>}
          </button>
        ))}
      </div>

      <div className="card">
        <div className="p-4 border-b border-gray-50">
          <TableToolbar>
            <SearchInput value={search} onChange={setSearch} placeholder="Cari tajuk / no. rujukan..." />
            <div className="flex items-center gap-2 ml-auto">
              <Filter className="w-4 h-4 text-gray-400" />
              <select
                className="text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-200"
                onChange={e => setStatusFilter(e.target.value)}
                value={statusFilter}
              >
                {statusOptions.map(s => <option key={s} value={s}>{s === 'semua' ? 'Semua Status' : s}</option>)}
              </select>
            </div>
          </TableToolbar>
        </div>
        <Table columns={columns} data={filtered} loading={loading} emptyMessage="Tiada tugasan dijumpai." />
      </div>

      {/* Detail Modal */}
      <Modal
        open={!!selected}
        onClose={() => setSelected(null)}
        title={`Tugasan: ${selected?.id}`}
        size="lg"
        footer={
          <>
            {(selected?.status === 'menunggu' || selected?.status === 'dalam_proses') && (
              <>
                <Button variant="danger" icon={XCircle} onClick={() => handleAction(selected.id, 'ditolak')} loading={actionLoading}>Tolak</Button>
                <Button variant="success" icon={CheckCircle} onClick={() => handleAction(selected.id, 'selesai')} loading={actionLoading}>Luluskan</Button>
              </>
            )}
            <Button variant="secondary" onClick={() => setSelected(null)}>Tutup</Button>
          </>
        }
      >
        {selected && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <p className="text-xs font-semibold text-gray-400 uppercase mb-2">Maklumat Tugasan</p>
                <dl className="space-y-2">
                  {[
                    ['No. Rujukan', selected.refNo],
                    ['Tajuk', selected.tajuk],
                    ['Jenis', selected.jenis],
                    ['Pemohon', selected.pemohon],
                    ['Tarikh Tugasan', formatDate(selected.tarikh)],
                    ['Tarikh Tamat', formatDate(selected.tarikh_tamat)],
                    ['Status', <Badge key="s" status={selected.status} />],
                    ['Keutamaan', <PriorityBadge key="p" priority={selected.keutamaan} />],
                  ].map(([k, v]) => (
                    <div key={k} className="flex items-start gap-2">
                      <dt className="text-xs text-gray-500 w-32 shrink-0">{k}</dt>
                      <dd className="text-sm text-gray-800 font-medium">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              {selected.catatan && (
                <div className="p-3 bg-yellow-50 rounded-lg border border-yellow-100">
                  <p className="text-xs font-semibold text-yellow-800 mb-1">Catatan</p>
                  <p className="text-sm text-yellow-700">{selected.catatan}</p>
                </div>
              )}
            </div>
            <div>
              <p className="text-xs font-semibold text-gray-400 uppercase mb-3">Status Pemprosesan</p>
              <Timeline steps={timelineSteps} />
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}
