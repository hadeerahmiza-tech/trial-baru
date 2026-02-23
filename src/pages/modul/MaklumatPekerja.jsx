import { useState, useEffect } from 'react'
import { Plus, Edit2, Eye, User } from 'lucide-react'
import { PageHeader } from '../../components/layout/Layout'
import Table, { TableToolbar, SearchInput } from '../../components/ui/Table'
import Badge from '../../components/ui/Badge'
import Button from '../../components/ui/Button'
import Modal from '../../components/ui/Modal'
import { FormGroup, Input, Select, FormGrid, FormSection } from '../../components/ui/FormInput'
import { getPekerja } from '../../services/mockApi'
import { formatDate } from '../../utils/helpers'

export default function MaklumatPekerja() {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState(null)
  const [editOpen, setEditOpen] = useState(false)
  const [addOpen, setAddOpen] = useState(false)

  useEffect(() => { getPekerja().then(d => { setData(d); setLoading(false) }) }, [])

  const filtered = data.filter(p =>
    !search || p.nama.toLowerCase().includes(search.toLowerCase()) || p.ic.includes(search)
  )

  const columns = [
    { key: 'id', label: 'ID', cellClass: 'font-mono text-xs text-indigo-700 font-bold' },
    { key: 'nama', label: 'Nama Pekerja', render: (v, row) => <div><p className="font-medium">{v}</p><p className="text-xs text-gray-400">{row.ic}</p></div> },
    { key: 'jawatan', label: 'Jawatan' },
    { key: 'organisasi', label: 'Organisasi' },
    { key: 'kategori', label: 'Kategori' },
    {
      key: 'dos_terkumpul', label: 'Dos Terkumpul (mSv)', render: (v, row) => (
        <div>
          <div className="flex items-center gap-2">
            <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden w-20">
              <div className={`h-full rounded-full ${v / row.had_dos > 0.9 ? 'bg-red-500' : v / row.had_dos > 0.7 ? 'bg-yellow-500' : 'bg-green-500'}`} style={{ width: `${(v / row.had_dos) * 100}%` }} />
            </div>
            <span className="text-sm font-bold">{v}</span>
          </div>
          <p className="text-xs text-gray-400 mt-0.5">Had: {row.had_dos} mSv/tahun</p>
        </div>
      )
    },
    { key: 'status', label: 'Status', render: v => <Badge status={v} dot /> },
    {
      key: 'actions', label: '', render: (_, row) => (
        <div className="flex items-center gap-2">
          <Button size="xs" variant="ghost" icon={Eye} onClick={() => setSelected(row)}>Profil</Button>
          <Button size="xs" variant="ghost" icon={Edit2} onClick={() => { setSelected(row); setEditOpen(true) }}>Edit</Button>
        </div>
      )
    },
  ]

  return (
    <div className="page-container">
      <PageHeader
        title="Maklumat Pekerja Sinaran"
        subtitle="Urus rekod dan profil pekerja yang terdedah kepada sinaran."
        actions={<Button icon={Plus} onClick={() => setAddOpen(true)}>Tambah Pekerja</Button>}
      />

      {/* Alert for high dose */}
      {data.some(p => p.dos_terkumpul / p.had_dos > 0.9) && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-xl flex items-start gap-3">
          <div className="w-8 h-8 bg-red-500 rounded-lg flex items-center justify-center text-white font-bold shrink-0">!</div>
          <div>
            <p className="text-sm font-semibold text-red-800">Amaran Dos Hampir Had</p>
            <p className="text-sm text-red-700">Terdapat pekerja yang dos sinaran terkumpul telah melebihi 90% had tahunan. Sila ambil tindakan segera.</p>
          </div>
        </div>
      )}

      <div className="card">
        <div className="p-4 border-b border-gray-50">
          <TableToolbar>
            <SearchInput value={search} onChange={setSearch} placeholder="Cari nama atau IC..." />
          </TableToolbar>
        </div>
        <Table columns={columns} data={filtered} loading={loading} />
      </div>

      {/* Profile Modal */}
      {!editOpen && (
        <Modal open={!!selected} onClose={() => setSelected(null)} title="Profil Pekerja Sinaran" size="lg"
          footer={<Button variant="secondary" onClick={() => setSelected(null)}>Tutup</Button>}
        >
          {selected && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="flex flex-col items-center gap-3 p-5 bg-gray-50 rounded-xl">
                <div className="w-20 h-20 rounded-2xl bg-indigo-700 flex items-center justify-center text-white text-3xl font-bold">
                  {selected.nama.charAt(0)}
                </div>
                <div className="text-center">
                  <p className="font-semibold text-gray-900">{selected.nama}</p>
                  <p className="text-sm text-gray-500">{selected.jawatan}</p>
                  <Badge status={selected.status} className="mt-2" />
                </div>
                <div className="w-full pt-3 border-t border-gray-200 space-y-2">
                  <p className="text-xs text-center text-gray-500">{selected.kategori}</p>
                  <p className="text-xs text-center text-gray-500">{selected.organisasi}</p>
                </div>
              </div>
              <div className="md:col-span-2 space-y-4">
                <dl className="grid grid-cols-2 gap-3">
                  {[
                    ['ID Pekerja', selected.id],
                    ['No. IC', selected.ic],
                    ['E-mel', selected.email],
                    ['Telefon', selected.telefon],
                    ['Tarikh Mula Berkhidmat', formatDate(selected.tarikh_mula)],
                    ['Kategori Pendedahan', selected.kategori],
                  ].map(([k, v]) => (
                    <div key={k}>
                      <dt className="text-xs text-gray-400 mb-0.5">{k}</dt>
                      <dd className="text-sm font-semibold text-gray-900">{v}</dd>
                    </div>
                  ))}
                </dl>
                <div className="p-4 bg-gray-50 rounded-xl">
                  <p className="text-xs font-semibold text-gray-600 mb-3">Ringkasan Dos Sinaran</p>
                  <div className="flex items-end gap-3 mb-2">
                    <p className="text-3xl font-bold text-gray-900">{selected.dos_terkumpul}</p>
                    <p className="text-sm text-gray-500 mb-1">mSv / {selected.had_dos} mSv (had tahunan)</p>
                  </div>
                  <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${selected.dos_terkumpul / selected.had_dos > 0.9 ? 'bg-red-500' : selected.dos_terkumpul / selected.had_dos > 0.7 ? 'bg-yellow-500' : 'bg-green-500'}`}
                      style={{ width: `${(selected.dos_terkumpul / selected.had_dos) * 100}%` }}
                    />
                  </div>
                  <p className="text-xs text-gray-400 mt-1.5">{((selected.dos_terkumpul / selected.had_dos) * 100).toFixed(1)}% daripada had tahunan</p>
                </div>
              </div>
            </div>
          )}
        </Modal>
      )}

      {/* Edit Modal */}
      <Modal open={editOpen} onClose={() => { setEditOpen(false); setSelected(null) }} title="Edit Maklumat Pekerja" size="md"
        footer={<><Button variant="secondary" onClick={() => { setEditOpen(false); setSelected(null) }}>Batal</Button><Button>Simpan</Button></>}
      >
        {selected && (
          <FormGrid cols={2}>
            <FormGroup label="Nama Penuh" required><Input defaultValue={selected.nama} /></FormGroup>
            <FormGroup label="No. IC" required><Input defaultValue={selected.ic} /></FormGroup>
            <FormGroup label="Jawatan"><Input defaultValue={selected.jawatan} /></FormGroup>
            <FormGroup label="Organisasi"><Input defaultValue={selected.organisasi} /></FormGroup>
            <FormGroup label="E-mel"><Input defaultValue={selected.email} /></FormGroup>
            <FormGroup label="Telefon"><Input defaultValue={selected.telefon} /></FormGroup>
            <FormGroup label="Kategori"><Select defaultValue={selected.kategori}><option>Kategori A</option><option>Kategori B</option></Select></FormGroup>
            <FormGroup label="Status"><Select defaultValue={selected.status}><option value="aktif">Aktif</option><option value="tamat_kontrak">Tamat Kontrak</option></Select></FormGroup>
          </FormGrid>
        )}
      </Modal>

      {/* Add Modal */}
      <Modal open={addOpen} onClose={() => setAddOpen(false)} title="Tambah Pekerja Sinaran Baru" size="md"
        footer={<><Button variant="secondary" onClick={() => setAddOpen(false)}>Batal</Button><Button>Simpan</Button></>}
      >
        <FormGrid cols={2}>
          <FormGroup label="Nama Penuh" required><Input placeholder="Nama penuh" /></FormGroup>
          <FormGroup label="No. IC" required><Input placeholder="XXXXXX-XX-XXXX" /></FormGroup>
          <FormGroup label="Jawatan" required><Input placeholder="Jawatan" /></FormGroup>
          <FormGroup label="Organisasi" required><Input placeholder="Nama organisasi" /></FormGroup>
          <FormGroup label="E-mel"><Input type="email" placeholder="e-mel" /></FormGroup>
          <FormGroup label="Telefon"><Input placeholder="01X-XXXXXXX" /></FormGroup>
          <FormGroup label="Tarikh Mula" required><Input type="date" /></FormGroup>
          <FormGroup label="Kategori Pendedahan"><Select><option>Kategori A</option><option>Kategori B</option></Select></FormGroup>
        </FormGrid>
      </Modal>
    </div>
  )
}
