import { useState, useEffect } from 'react'
import { Plus, Edit2, Briefcase } from 'lucide-react'
import { PageHeader } from '../../components/layout/Layout'
import Table, { TableToolbar, SearchInput } from '../../components/ui/Table'
import Badge from '../../components/ui/Badge'
import Button from '../../components/ui/Button'
import Modal from '../../components/ui/Modal'
import { FormGroup, Input, Select, FormGrid } from '../../components/ui/FormInput'
import { getKakitangan } from '../../services/mockApi'
import { formatDate } from '../../utils/helpers'

export default function SumberManusia() {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [addOpen, setAddOpen] = useState(false)

  useEffect(() => { getKakitangan().then(d => { setData(d); setLoading(false) }) }, [])

  const filtered = data.filter(k =>
    !search || k.nama.toLowerCase().includes(search.toLowerCase()) || k.unit.toLowerCase().includes(search.toLowerCase())
  )

  const columns = [
    { key: 'id', label: 'No. Pekerja', cellClass: 'font-mono text-xs text-indigo-700 font-bold' },
    { key: 'nama', label: 'Nama', render: (v, row) => <div><p className="font-medium">{v}</p><p className="text-xs text-gray-400">{row.email}</p></div> },
    { key: 'jawatan', label: 'Jawatan' },
    { key: 'gred', label: 'Gred', render: v => <span className="font-mono text-sm font-bold text-gray-700">{v}</span> },
    { key: 'unit', label: 'Unit / Bahagian' },
    { key: 'tarikh_lantik', label: 'Tarikh Lantikan', render: v => formatDate(v) },
    { key: 'status', label: 'Status', render: v => <Badge status={v} dot /> },
    { key: 'actions', label: '', render: (_, row) => <Button size="xs" variant="ghost" icon={Edit2}>Edit</Button> },
  ]

  return (
    <div className="page-container">
      <PageHeader
        title="Pengurusan Sumber Manusia"
        subtitle="Rekod kakitangan Agensi Nuklear Malaysia."
        actions={<Button icon={Plus} onClick={() => setAddOpen(true)}>Tambah Kakitangan</Button>}
      />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[['Jumlah Kakitangan', data.length, 'gray'], ['Tetap', data.filter(x => x.status === 'tetap').length, 'green'], ['Kontrak', data.filter(x => x.status === 'kontrak').length, 'purple'], ['Unit', [...new Set(data.map(x => x.unit))].length, 'blue']].map(([l, v, c]) => (
          <div key={l} className="card p-4"><p className="text-xs text-gray-500">{l}</p><p className={`text-2xl font-bold mt-1 text-${c}-600`}>{v}</p></div>
        ))}
      </div>

      <div className="card">
        <div className="p-4 border-b border-gray-50"><TableToolbar><SearchInput value={search} onChange={setSearch} placeholder="Cari nama atau unit..." /></TableToolbar></div>
        <Table columns={columns} data={filtered} loading={loading} />
      </div>

      <Modal open={addOpen} onClose={() => setAddOpen(false)} title="Tambah Kakitangan Baru" size="md"
        footer={<><Button variant="secondary" onClick={() => setAddOpen(false)}>Batal</Button><Button>Simpan</Button></>}
      >
        <FormGrid cols={2}>
          <FormGroup label="Nama Penuh" required><Input placeholder="Nama" /></FormGroup>
          <FormGroup label="No. IC"><Input placeholder="XXXXXX-XX-XXXX" /></FormGroup>
          <FormGroup label="Jawatan" required><Input placeholder="Jawatan" /></FormGroup>
          <FormGroup label="Gred"><Input placeholder="S41, F52, W41..." /></FormGroup>
          <FormGroup label="Unit"><Input placeholder="Unit" /></FormGroup>
          <FormGroup label="E-mel"><Input type="email" placeholder="e-mel@atom.gov.my" /></FormGroup>
          <FormGroup label="Tarikh Lantikan"><Input type="date" /></FormGroup>
          <FormGroup label="Status"><Select><option value="tetap">Tetap</option><option value="kontrak">Kontrak</option></Select></FormGroup>
        </FormGrid>
      </Modal>
    </div>
  )
}
