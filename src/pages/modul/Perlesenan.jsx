import { useState, useEffect } from 'react'
import { Plus, Eye, Upload, ChevronRight, ChevronLeft } from 'lucide-react'
import { PageHeader } from '../../components/layout/Layout'
import Table, { TableToolbar, SearchInput } from '../../components/ui/Table'
import Badge from '../../components/ui/Badge'
import { PriorityBadge } from '../../components/ui/Badge'
import Button from '../../components/ui/Button'
import Modal from '../../components/ui/Modal'
import { FormGroup, Input, Select, Textarea, FileUpload, FormGrid, FormSection } from '../../components/ui/FormInput'
import Timeline from '../../components/ui/Timeline'
import Tabs from '../../components/ui/Tabs'
import { getApplications } from '../../services/mockApi'
import { formatDate } from '../../utils/helpers'
import { JENIS_PERMOHONAN, KATEGORI_LESEN } from '../../utils/constants'

const timelineSteps = [
  { label: 'Permohonan Dihantar', description: 'Borang permohonan diterima oleh sistem', date: '2024-02-01', by: 'Sistem', status: 'selesai' },
  { label: 'Semakan Kelengkapan', description: 'Semakan dokumen sokongan', date: '2024-02-03', by: 'Siti Noraini', status: 'selesai' },
  { label: 'Penilaian Teknikal', description: 'Penilaian teknikal oleh pegawai', date: '2024-02-10', by: 'Haslinda Sulaiman', status: 'aktif' },
  { label: 'Kelulusan Ketua Unit', description: 'Menunggu kelulusan', status: 'menunggu' },
  { label: 'Penerbitan Lesen', description: 'Lesen diterbitkan', status: 'menunggu' },
]

const STEPS = ['Maklumat Permohonan', 'Maklumat Organisasi', 'Maklumat Teknikal', 'Dokumen Sokongan', 'Semakan & Hantar']

const tabs = [
  { key: 'semua', label: 'Semua Permohonan' },
  { key: 'dalam_proses', label: 'Dalam Proses' },
  { key: 'diluluskan', label: 'Diluluskan' },
  { key: 'ditolak', label: 'Ditolak' },
  { key: 'menunggu', label: 'Menunggu' },
]

export default function Perlesenan() {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [tab, setTab] = useState('semua')
  const [selected, setSelected] = useState(null)
  const [newOpen, setNewOpen] = useState(false)
  const [step, setStep] = useState(0)

  useEffect(() => { getApplications().then(d => { setData(d); setLoading(false) }) }, [])

  const filtered = data.filter(a => {
    const m = !search || a.id.toLowerCase().includes(search.toLowerCase()) || a.applicant.toLowerCase().includes(search.toLowerCase())
    const t = tab === 'semua' || a.status === tab
    return m && t
  })

  const columns = [
    { key: 'id', label: 'No. Permohonan', cellClass: 'font-mono font-bold text-indigo-700' },
    { key: 'type', label: 'Jenis' },
    { key: 'applicant', label: 'Pemohon / Organisasi' },
    { key: 'category', label: 'Kategori' },
    { key: 'assignedTo', label: 'Pegawai Bertanggungjawab' },
    { key: 'submittedDate', label: 'Tarikh Hantar', render: v => formatDate(v) },
    { key: 'priority', label: 'Keutamaan', render: v => <PriorityBadge priority={v} /> },
    { key: 'status', label: 'Status', render: v => <Badge status={v} dot /> },
    { key: 'view', label: '', render: (_, row) => <Button size="xs" variant="ghost" icon={Eye} onClick={() => setSelected(row)}>Lihat</Button> },
  ]

  return (
    <div className="page-container">
      <PageHeader
        title="Perlesenan & Kawalselia"
        subtitle="Urus permohonan lesen aktiviti atom dan kawalselia berkaitan."
        actions={<Button icon={Plus} onClick={() => { setNewOpen(true); setStep(0) }}>Permohonan Baru</Button>}
      />

      {/* Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Jumlah', count: data.length, color: 'bg-gray-900' },
          { label: 'Dalam Proses', count: data.filter(x => x.status === 'dalam_proses').length, color: 'bg-blue-600' },
          { label: 'Diluluskan', count: data.filter(x => x.status === 'diluluskan').length, color: 'bg-green-600' },
          { label: 'Ditolak', count: data.filter(x => x.status === 'ditolak').length, color: 'bg-red-600' },
        ].map(s => (
          <div key={s.label} className={`card p-4 flex items-center gap-3`}>
            <div className={`w-10 h-10 rounded-xl ${s.color} flex items-center justify-center text-white font-bold shrink-0`}>{s.count}</div>
            <p className="text-sm font-medium text-gray-700">{s.label}</p>
          </div>
        ))}
      </div>

      <Tabs tabs={tabs.map(t => ({ ...t, count: data.filter(a => t.key === 'semua' || a.status === t.key).length }))} activeTab={tab} onChange={setTab} />

      <div className="card mt-4">
        <div className="p-4 border-b border-gray-50">
          <TableToolbar>
            <SearchInput value={search} onChange={setSearch} placeholder="Cari no. permohonan atau pemohon..." />
            <Select className="w-40 ml-auto">
              <option>Semua Kategori</option>
              {KATEGORI_LESEN.map(k => <option key={k}>{k}</option>)}
            </Select>
          </TableToolbar>
        </div>
        <Table columns={columns} data={filtered} loading={loading} emptyMessage="Tiada permohonan dijumpai." />
      </div>

      {/* View Detail Modal */}
      <Modal open={!!selected} onClose={() => setSelected(null)} title={`Permohonan: ${selected?.id}`} size="lg"
        footer={<Button variant="secondary" onClick={() => setSelected(null)}>Tutup</Button>}
      >
        {selected && (
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            <div className="md:col-span-3 space-y-4">
              <dl className="grid grid-cols-2 gap-3">
                {[
                  ['No. Permohonan', selected.id],
                  ['Jenis', selected.type],
                  ['Pemohon', selected.applicant],
                  ['Kategori', selected.category],
                  ['Pegawai', selected.assignedTo],
                  ['Tarikh Hantar', formatDate(selected.submittedDate)],
                  ['Keutamaan', <PriorityBadge key="p" priority={selected.priority} />],
                  ['Status', <Badge key="s" status={selected.status} />],
                ].map(([k, v]) => (
                  <div key={k}>
                    <dt className="text-xs text-gray-400 mb-0.5">{k}</dt>
                    <dd className="text-sm font-semibold text-gray-900">{v}</dd>
                  </div>
                ))}
              </dl>
              <div className="p-4 bg-gray-50 rounded-xl">
                <p className="text-xs font-semibold text-gray-500 mb-2">Dokumen Disertakan</p>
                {['Borang Permohonan', 'Pelan Keselamatan Sinaran', 'Sijil Kalibrasi', 'Insurans'].map(d => (
                  <div key={d} className="flex items-center gap-2 py-1.5 text-sm text-gray-700">
                    <div className="w-6 h-6 bg-red-100 rounded flex items-center justify-center"><span className="text-[10px] font-bold text-red-600">PDF</span></div>
                    {d}
                  </div>
                ))}
              </div>
            </div>
            <div className="md:col-span-2">
              <p className="text-xs font-semibold text-gray-400 uppercase mb-3">Penjejakan Status</p>
              <Timeline steps={timelineSteps} />
            </div>
          </div>
        )}
      </Modal>

      {/* Multi-step New Application Modal */}
      <Modal open={newOpen} onClose={() => setNewOpen(false)} title="Permohonan Lesen Baru" size="xl"
        footer={
          <div className="flex items-center w-full">
            <span className="text-xs text-gray-400">{step + 1} / {STEPS.length}</span>
            <div className="flex gap-2 ml-auto">
              {step > 0 && <Button variant="secondary" icon={ChevronLeft} onClick={() => setStep(p => p - 1)}>Sebelum</Button>}
              {step < STEPS.length - 1
                ? <Button iconRight={ChevronRight} onClick={() => setStep(p => p + 1)}>Seterusnya</Button>
                : <Button onClick={() => setNewOpen(false)}>Hantar Permohonan</Button>
              }
            </div>
          </div>
        }
      >
        {/* Step indicator */}
        <div className="flex items-center gap-0 mb-6 overflow-x-auto pb-2">
          {STEPS.map((s, i) => (
            <div key={i} className="flex items-center">
              <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap ${i === step ? 'bg-indigo-600 text-white' : i < step ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                <span className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold ${i === step ? 'bg-white text-indigo-700' : i < step ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-600'}`}>{i < step ? '✓' : i + 1}</span>
                {s}
              </div>
              {i < STEPS.length - 1 && <div className="w-6 h-px bg-gray-200 shrink-0" />}
            </div>
          ))}
        </div>

        {step === 0 && (
          <FormSection title="Maklumat Asas Permohonan">
            <FormGrid cols={2}>
              <FormGroup label="Jenis Permohonan" required>
                <Select><option value="">-- Pilih --</option>{JENIS_PERMOHONAN.map(j => <option key={j}>{j}</option>)}</Select>
              </FormGroup>
              <FormGroup label="Kategori Lesen" required>
                <Select><option value="">-- Pilih --</option>{KATEGORI_LESEN.map(k => <option key={k}>{k}</option>)}</Select>
              </FormGroup>
              <FormGroup label="Tujuan Permohonan" required className="md:col-span-2">
                <Textarea placeholder="Huraikan tujuan permohonan ini..." />
              </FormGroup>
            </FormGrid>
          </FormSection>
        )}
        {step === 1 && (
          <FormSection title="Maklumat Organisasi">
            <FormGrid cols={2}>
              <FormGroup label="Nama Organisasi" required><Input placeholder="Nama penuh organisasi" /></FormGroup>
              <FormGroup label="No. Pendaftaran"><Input placeholder="ROC / ROB" /></FormGroup>
              <FormGroup label="Alamat" className="md:col-span-2"><Textarea placeholder="Alamat penuh" rows={3} /></FormGroup>
              <FormGroup label="No. Telefon"><Input placeholder="03-XXXX XXXX" /></FormGroup>
              <FormGroup label="E-mel"><Input type="email" placeholder="e-mel@organisasi.com" /></FormGroup>
              <FormGroup label="Nama Pemohon" required><Input placeholder="Nama penuh" /></FormGroup>
              <FormGroup label="Jawatan"><Input placeholder="Jawatan dalam organisasi" /></FormGroup>
            </FormGrid>
          </FormSection>
        )}
        {step === 2 && (
          <FormSection title="Maklumat Teknikal">
            <FormGrid cols={2}>
              <FormGroup label="Jenis Bahan Radioaktif"><Input placeholder="Contoh: Cs-137, Co-60" /></FormGroup>
              <FormGroup label="Aktiviti (MBq)"><Input type="number" placeholder="Aktiviti" /></FormGroup>
              <FormGroup label="Bilangan Peralatan"><Input type="number" placeholder="0" /></FormGroup>
              <FormGroup label="Lokasi Penggunaan"><Input placeholder="Nama kemudahan / bilik" /></FormGroup>
              <FormGroup label="Nama Pegawai Keselamatan Sinaran (PKS)" required><Input placeholder="Nama PKS" /></FormGroup>
              <FormGroup label="No. Sijil PKS"><Input placeholder="ATOM/PKS/XXXX" /></FormGroup>
              <FormGroup label="Keterangan Tambahan" className="md:col-span-2"><Textarea placeholder="Maklumat teknikal tambahan..." /></FormGroup>
            </FormGrid>
          </FormSection>
        )}
        {step === 3 && (
          <FormSection title="Dokumen Sokongan" description="Sila muat naik semua dokumen yang diperlukan dalam format PDF (maks. 10MB setiap satu).">
            <div className="space-y-4">
              {['Borang Permohonan Lesen (discan)', 'Pelan Keselamatan Sinaran', 'Sijil Kalibrasi Peralatan', 'Polisi Insurans Liabiliti Awam', 'Salinan Sijil PKS'].map(d => (
                <div key={d} className="flex items-center justify-between p-3 border border-dashed border-gray-200 rounded-xl">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center"><span className="text-[10px] font-bold text-red-600">PDF</span></div>
                    <div>
                      <p className="text-sm font-medium text-gray-800">{d}</p>
                      <p className="text-xs text-gray-400">Wajib · PDF, maks 10MB</p>
                    </div>
                  </div>
                  <Button size="xs" variant="secondary" icon={Upload}>Muat Naik</Button>
                </div>
              ))}
            </div>
          </FormSection>
        )}
        {step === 4 && (
          <div className="space-y-5">
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-xl">
              <p className="text-sm font-semibold text-blue-800 mb-1">Sila Semak Sebelum Menghantar</p>
              <p className="text-sm text-blue-700">Pastikan semua maklumat dan dokumen adalah tepat dan lengkap. Permohonan yang tidak lengkap mungkin akan ditolak.</p>
            </div>
            <div className="p-4 bg-gray-50 rounded-xl space-y-2">
              {['Maklumat Permohonan: Lengkap', 'Maklumat Organisasi: Lengkap', 'Maklumat Teknikal: Lengkap', 'Dokumen Sokongan: 3/5 dokumen dimuat naik'].map((s, i) => (
                <div key={i} className={`flex items-center gap-2 text-sm ${i < 3 ? 'text-green-700' : 'text-orange-600'}`}>
                  <div className={`w-4 h-4 rounded-full flex items-center justify-center text-white text-xs ${i < 3 ? 'bg-green-500' : 'bg-orange-400'}`}>{i < 3 ? '✓' : '!'}</div>
                  {s}
                </div>
              ))}
            </div>
            <div className="flex items-start gap-2">
              <input type="checkbox" id="agree" className="mt-0.5 accent-indigo-600" />
              <label htmlFor="agree" className="text-sm text-gray-700">Saya mengesahkan bahawa semua maklumat yang diberikan adalah benar dan tepat. Saya memahami bahawa maklumat palsu boleh menyebabkan permohonan ditolak atau tindakan undang-undang.</label>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}
