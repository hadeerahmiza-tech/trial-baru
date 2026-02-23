import { useState, useEffect } from 'react'
import { Upload, Download, Eye, Trash2, Plus } from 'lucide-react'
import { PageHeader } from '../../components/layout/Layout'
import Table, { TableToolbar, SearchInput } from '../../components/ui/Table'
import Badge from '../../components/ui/Badge'
import Button from '../../components/ui/Button'
import Modal from '../../components/ui/Modal'
import { FormGroup, Input, Select, FormGrid, FileUpload } from '../../components/ui/FormInput'
import { getDocuments } from '../../services/mockApi'
import { formatDate } from '../../utils/helpers'
import { KATEGORI_DOKUMEN } from '../../utils/constants'

const formatIcon = { PDF: 'bg-red-100 text-red-600', DOCX: 'bg-blue-100 text-blue-600', XLSX: 'bg-green-100 text-green-600', JPEG: 'bg-yellow-100 text-yellow-600' }

export default function PengurusanDokumen() {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [kategoriFilter, setKategoriFilter] = useState('semua')
  const [uploadOpen, setUploadOpen] = useState(false)

  useEffect(() => { getDocuments().then(d => { setData(d); setLoading(false) }) }, [])

  const filtered = data.filter(d => {
    const m = !search || d.tajuk.toLowerCase().includes(search.toLowerCase())
    const k = kategoriFilter === 'semua' || d.kategori === kategoriFilter
    return m && k
  })

  const columns = [
    {
      key: 'tajuk', label: 'Dokumen', render: (v, row) => (
        <div className="flex items-center gap-3">
          <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 ${formatIcon[row.format] ?? 'bg-gray-100 text-gray-600'}`}>{row.format}</div>
          <div><p className="text-sm font-medium text-gray-900">{v}</p><p className="text-xs text-gray-400">{row.saiz}</p></div>
        </div>
      )
    },
    { key: 'kategori', label: 'Kategori' },
    { key: 'organisasi', label: 'Organisasi' },
    { key: 'tarikh_muat_naik', label: 'Tarikh', render: v => formatDate(v) },
    { key: 'dimuat_naik_oleh', label: 'Dimuat Naik Oleh', render: v => <span className="text-xs">{v}</span> },
    { key: 'status', label: 'Status', render: v => <Badge status={v} dot /> },
    {
      key: 'actions', label: '', render: (_, row) => (
        <div className="flex items-center gap-1.5">
          <Button size="xs" variant="ghost" icon={Eye}>Lihat</Button>
          <Button size="xs" variant="ghost" icon={Download}>Muat Turun</Button>
          <Button size="xs" variant="danger" icon={Trash2}></Button>
        </div>
      )
    },
  ]

  return (
    <div className="page-container">
      <PageHeader
        title="Pengurusan Dokumen"
        subtitle="Stor dan urus semua dokumen berkaitan perlesenan dan operasi."
        actions={<Button icon={Upload} onClick={() => setUploadOpen(true)}>Muat Naik Dokumen</Button>}
      />

      {/* Category filter pills */}
      <div className="flex items-center gap-2 flex-wrap">
        {['semua', ...KATEGORI_DOKUMEN].map(k => (
          <button
            key={k}
            onClick={() => setKategoriFilter(k)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${kategoriFilter === k ? 'bg-indigo-600 text-white' : 'bg-white text-gray-600 border border-gray-200 hover:border-indigo-300'}`}
          >
            {k === 'semua' ? 'Semua' : k}
            {k !== 'semua' && <span className="ml-1 opacity-60">({data.filter(d => d.kategori === k).length})</span>}
          </button>
        ))}
      </div>

      <div className="card">
        <div className="p-4 border-b border-gray-50">
          <TableToolbar>
            <SearchInput value={search} onChange={setSearch} placeholder="Cari nama dokumen..." />
            <span className="ml-auto text-xs text-gray-400">{filtered.length} dokumen</span>
          </TableToolbar>
        </div>
        <Table columns={columns} data={filtered} loading={loading} emptyMessage="Tiada dokumen dijumpai." />
      </div>

      {/* Upload Modal */}
      <Modal open={uploadOpen} onClose={() => setUploadOpen(false)} title="Muat Naik Dokumen" size="md"
        footer={<><Button variant="secondary" onClick={() => setUploadOpen(false)}>Batal</Button><Button icon={Upload}>Muat Naik</Button></>}
      >
        <div className="space-y-4">
          <FileUpload label="Klik atau seret fail ke sini" />
          <FormGrid cols={2}>
            <FormGroup label="Tajuk Dokumen" required><Input placeholder="Tajuk dokumen" /></FormGroup>
            <FormGroup label="Kategori" required>
              <Select><option value="">-- Pilih --</option>{KATEGORI_DOKUMEN.map(k => <option key={k}>{k}</option>)}</Select>
            </FormGroup>
            <FormGroup label="Organisasi"><Input placeholder="Organisasi / Unit" /></FormGroup>
            <FormGroup label="Tarikh Dokumen"><Input type="date" /></FormGroup>
          </FormGrid>
        </div>
      </Modal>
    </div>
  )
}
