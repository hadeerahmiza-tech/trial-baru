import { useState, useEffect } from 'react'
import { Plus, Eye } from 'lucide-react'
import { PageHeader } from '../../components/layout/Layout'
import Table, { TableToolbar, SearchInput } from '../../components/ui/Table'
import Badge from '../../components/ui/Badge'
import { PriorityBadge } from '../../components/ui/Badge'
import Button from '../../components/ui/Button'
import Modal from '../../components/ui/Modal'
import { FormGroup, Input, Textarea, Select, FormGrid } from '../../components/ui/FormInput'
import { getAduan } from '../../services/mockApi'
import { formatDate } from '../../utils/helpers'
import Tabs from '../../components/ui/Tabs'

const tabs = [
  { key: 'semua', label: 'Semua' },
  { key: 'dalam_proses', label: 'Dalam Proses' },
  { key: 'menunggu', label: 'Menunggu' },
  { key: 'selesai', label: 'Selesai' },
]

export default function TerimaHantarAduan() {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [tab, setTab] = useState('semua')
  const [selected, setSelected] = useState(null)
  const [addOpen, setAddOpen] = useState(false)

  useEffect(() => { getAduan().then(d => { setData(d); setLoading(false) }) }, [])

  const filtered = data.filter(a => {
    const matchSearch = !search || a.tajuk.toLowerCase().includes(search.toLowerCase()) || a.pengadu.toLowerCase().includes(search.toLowerCase())
    const matchTab = tab === 'semua' || a.status === tab
    return matchSearch && matchTab
  })

  const columns = [
    { key: 'id', label: 'ID', cellClass: 'font-mono text-xs text-indigo-700 font-bold' },
    { key: 'tajuk', label: 'Tajuk Aduan', render: v => <span className="text-sm font-medium">{v}</span> },
    { key: 'pengadu', label: 'Pengadu' },
    { key: 'keutamaan', label: 'Keutamaan', render: v => <PriorityBadge priority={v} /> },
    { key: 'tarikh', label: 'Tarikh', render: v => formatDate(v) },
    { key: 'status', label: 'Status', render: v => <Badge status={v} dot /> },
    { key: 'actions', label: '', render: (_, row) => <Button size="xs" variant="ghost" icon={Eye} onClick={() => setSelected(row)}>Lihat</Button> },
  ]

  return (
    <div className="page-container">
      <PageHeader
        title="Terima / Hantar Aduan"
        subtitle="Urus aduan yang diterima daripada orang awam dan pihak berkaitan."
        actions={<Button icon={Plus} onClick={() => setAddOpen(true)}>Hantar Aduan Baru</Button>}
      />

      <Tabs tabs={tabs.map(t => ({ ...t, count: data.filter(a => t.key === 'semua' || a.status === t.key).length }))} activeTab={tab} onChange={setTab} />

      <div className="card mt-4">
        <div className="p-4 border-b border-gray-50">
          <TableToolbar>
            <SearchInput value={search} onChange={setSearch} placeholder="Cari tajuk atau pengadu..." />
          </TableToolbar>
        </div>
        <Table columns={columns} data={filtered} loading={loading} />
      </div>

      {/* Detail Modal */}
      <Modal open={!!selected} onClose={() => setSelected(null)} title={`Aduan: ${selected?.id}`} size="md"
        footer={<Button variant="secondary" onClick={() => setSelected(null)}>Tutup</Button>}
      >
        {selected && (
          <div className="space-y-4">
            <dl className="space-y-3">
              {[
                ['ID Aduan', selected.id],
                ['Tajuk', selected.tajuk],
                ['Pengadu', selected.pengadu],
                ['Tarikh', formatDate(selected.tarikh)],
                ['Keutamaan', <PriorityBadge key="p" priority={selected.keutamaan} />],
                ['Status', <Badge key="s" status={selected.status} />],
                ['Tindakan Diambil', selected.tindakan || '-'],
              ].map(([k, v]) => (
                <div key={k} className="flex gap-3 text-sm">
                  <dt className="text-gray-500 w-36 shrink-0 font-medium">{k}</dt>
                  <dd className="text-gray-900">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="p-3 bg-gray-50 rounded-xl">
              <p className="text-xs font-semibold text-gray-500 mb-2">Kemaskini Tindakan</p>
              <Textarea placeholder="Masukkan tindakan yang diambil..." rows={3} />
              <div className="flex justify-end mt-2">
                <Button size="sm">Kemaskini</Button>
              </div>
            </div>
          </div>
        )}
      </Modal>

      {/* Add Modal */}
      <Modal open={addOpen} onClose={() => setAddOpen(false)} title="Hantar Aduan Baru" size="md"
        footer={<><Button variant="secondary" onClick={() => setAddOpen(false)}>Batal</Button><Button>Hantar</Button></>}
      >
        <div className="space-y-4">
          <FormGroup label="Tajuk Aduan" required><Input placeholder="Tajuk aduan" /></FormGroup>
          <FormGrid cols={2}>
            <FormGroup label="Nama Pengadu"><Input placeholder="Nama" /></FormGroup>
            <FormGroup label="Keutamaan">
              <Select><option>Rendah</option><option>Sederhana</option><option>Tinggi</option><option>Kritikal</option></Select>
            </FormGroup>
          </FormGrid>
          <FormGroup label="Penerangan Aduan" required><Textarea placeholder="Huraikan aduan secara terperinci..." rows={4} /></FormGroup>
          <FormGroup label="Lokasi Kejadian"><Input placeholder="Alamat atau kawasan" /></FormGroup>
        </div>
      </Modal>
    </div>
  )
}
