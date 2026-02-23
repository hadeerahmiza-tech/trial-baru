import { BookOpen, Download, ExternalLink, ChevronRight, Search } from 'lucide-react'
import { PageHeader } from '../components/layout/Layout'
import Button from '../components/ui/Button'
import { useState } from 'react'

const manuals = [
  { id: 1, kategori: 'Panduan Asas', tajuk: 'Panduan Log Masuk & Navigasi Sistem eATOM', versi: 'v1.2', tarikh: '2024-01-15', saiz: '2.1 MB', icon: '📖' },
  { id: 2, kategori: 'Panduan Asas', tajuk: 'Pengenalan kepada Peranan & Hak Akses (RBAC)', versi: 'v1.0', tarikh: '2024-01-15', saiz: '1.5 MB', icon: '🔐' },
  { id: 3, kategori: 'Perlesenan', tajuk: 'Panduan Permohonan Lesen Baru Secara Dalam Talian', versi: 'v2.1', tarikh: '2024-02-01', saiz: '3.8 MB', icon: '📋' },
  { id: 4, kategori: 'Perlesenan', tajuk: 'Panduan Perbaharuan Lesen & Pindaan', versi: 'v1.3', tarikh: '2024-02-01', saiz: '2.9 MB', icon: '🔄' },
  { id: 5, kategori: 'Dos & Radiologi', tajuk: 'Cara Memasukkan & Mengesahkan Rekod Dos Sinaran', versi: 'v1.1', tarikh: '2024-01-20', saiz: '2.4 MB', icon: '☢️' },
  { id: 6, kategori: 'Dos & Radiologi', tajuk: 'Tafsiran Laporan Dos & Ambang Amaran', versi: 'v1.0', tarikh: '2024-01-20', saiz: '1.8 MB', icon: '📊' },
  { id: 7, kategori: 'Pentadbiran', tajuk: 'Panduan Pentadbir Sistem – Pengurusan Pengguna', versi: 'v1.4', tarikh: '2024-02-10', saiz: '4.2 MB', icon: '⚙️' },
  { id: 8, kategori: 'Pentadbiran', tajuk: 'Konfigurasi Parameter Sistem & Tetapan', versi: 'v1.0', tarikh: '2024-02-10', saiz: '1.6 MB', icon: '🛠️' },
  { id: 9, kategori: 'Integrasi', tajuk: 'Panduan Integrasi API & Pemantauan Gateway', versi: 'v1.2', tarikh: '2024-01-30', saiz: '3.1 MB', icon: '🔌' },
]

const faqs = [
  { soal: 'Bagaimana saya boleh menetapkan semula kata laluan?', jawapan: 'Klik "Terlupa Kata Laluan" di halaman log masuk atau hubungi Pentadbir Sistem di ext. 5001.' },
  { soal: 'Berapa lama proses kelulusan lesen mengambil masa?', jawapan: 'Biasanya 14-21 hari bekerja bergantung kepada jenis dan kelengkapan permohonan.' },
  { soal: 'Apakah format fail yang diterima untuk muat naik dokumen?', jawapan: 'PDF, DOCX, XLSX, dan JPEG. Saiz maksimum ialah 10MB bagi setiap fail.' },
  { soal: 'Siapa yang perlu saya hubungi jika terdapat masalah teknikal?', jawapan: 'Hubungi Meja Bantuan IT di helpdesk@atom.gov.my atau talian 03-8885 0001.' },
]

export default function ManualPengguna() {
  const [search, setSearch] = useState('')
  const [openFaq, setOpenFaq] = useState(null)

  const grouped = manuals
    .filter(m => !search || m.tajuk.toLowerCase().includes(search.toLowerCase()))
    .reduce((acc, m) => {
      if (!acc[m.kategori]) acc[m.kategori] = []
      acc[m.kategori].push(m)
      return acc
    }, {})

  return (
    <div className="page-container">
      <PageHeader title="Manual Pengguna" subtitle="Panduan penggunaan sistem eATOM untuk semua peringkat pengguna." />

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Cari manual..."
          className="w-full pl-9 pr-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-200 focus:border-indigo-500"
        />
      </div>

      {/* Manuals grouped by category */}
      {Object.entries(grouped).map(([kategori, items]) => (
        <div key={kategori} className="card overflow-hidden">
          <div className="px-5 py-3 bg-indigo-50 border-b border-indigo-100">
            <h3 className="text-sm font-semibold text-indigo-700">{kategori}</h3>
          </div>
          <div className="divide-y divide-gray-50">
            {items.map(m => (
              <div key={m.id} className="flex items-center gap-4 px-5 py-4 hover:bg-gray-50 transition-colors group">
                <span className="text-2xl shrink-0">{m.icon}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 group-hover:text-indigo-700 transition-colors">{m.tajuk}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{m.versi} · Dikemaskini: {m.tarikh} · {m.saiz}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <Button size="xs" variant="ghost" icon={Download}>Muat Turun</Button>
                  <Button size="xs" variant="ghost" icon={ExternalLink}>Buka</Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}

      {/* FAQ */}
      <div className="card overflow-hidden">
        <div className="px-5 py-3 bg-indigo-50 border-b border-indigo-100">
          <h3 className="text-sm font-semibold text-indigo-700">Soalan Lazim (FAQ)</h3>
        </div>
        <div className="divide-y divide-gray-50">
          {faqs.map((faq, i) => (
            <div key={i} className="px-5">
              <button
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="w-full flex items-center justify-between py-4 text-left gap-4"
              >
                <p className="text-sm font-medium text-gray-900">{faq.soal}</p>
                <ChevronRight className={`w-4 h-4 text-gray-400 shrink-0 transition-transform ${openFaq === i ? 'rotate-90' : ''}`} />
              </button>
              {openFaq === i && (
                <p className="pb-4 text-sm text-gray-600">{faq.jawapan}</p>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Help contact */}
      <div className="card p-5 bg-gradient-to-r from-indigo-700 to-indigo-900 text-white">
        <p className="text-base font-semibold">Perlukan Bantuan Lanjut?</p>
        <p className="text-sm text-white/80 mt-1">Hubungi Meja Bantuan eATOM untuk sokongan teknikal dan pertanyaan penggunaan sistem.</p>
        <div className="flex items-center gap-4 mt-3 text-sm">
          <span>📧 helpdesk@atom.gov.my</span>
          <span>📞 03-8885 0001 (ext. 5001)</span>
        </div>
      </div>
    </div>
  )
}
