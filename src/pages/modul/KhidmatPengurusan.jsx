import { PageHeader } from '../../components/layout/Layout'
import { CreditCard, Receipt, Building, Clock } from 'lucide-react'
import Button from '../../components/ui/Button'

const services = [
  { icon: Receipt, label: 'Bayaran Fee Lesen', desc: 'Semak dan bayar fi perlesenan yang tertunggak', color: 'bg-blue-100 text-blue-700', count: 3 },
  { icon: CreditCard, label: 'Sejarah Pembayaran', desc: 'Lihat rekod semua pembayaran yang telah dibuat', color: 'bg-green-100 text-green-700', count: null },
  { icon: Building, label: 'Maklumat Organisasi', desc: 'Kemaskini profil dan maklumat organisasi anda', color: 'bg-purple-100 text-purple-700', count: null },
  { icon: Clock, label: 'Status Perkhidmatan', desc: 'Semak status terkini semua perkhidmatan anda', color: 'bg-orange-100 text-orange-700', count: 1 },
]

const payments = [
  { ref: 'PAY-2024-001', tajuk: 'Fi Lesen Baru – PL-2024-001', amaun: 'RM 2,500.00', tarikh: '2024-02-01', status: 'menunggu' },
  { ref: 'PAY-2024-002', tajuk: 'Fi Perbaharuan – PL-2024-002', amaun: 'RM 1,200.00', tarikh: '2024-01-20', status: 'disahkan' },
  { ref: 'PAY-2023-045', tajuk: 'Fi Lesen Industri 2023',       amaun: 'RM 3,800.00', tarikh: '2023-12-15', status: 'disahkan' },
]

export default function KhidmatPengurusan() {
  return (
    <div className="page-container">
      <PageHeader title="Khidmat Pengurusan" subtitle="Perkhidmatan pentadbiran dan sokongan untuk pemegang lesen." />

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {services.map(s => (
          <div key={s.label} className="card p-5 hover:shadow-md transition-shadow cursor-pointer group">
            <div className="flex items-start justify-between mb-3">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${s.color} group-hover:scale-110 transition-transform`}>
                <s.icon className="w-6 h-6" />
              </div>
              {s.count && (
                <span className="w-6 h-6 bg-indigo-600 text-white text-xs font-bold rounded-full flex items-center justify-center">{s.count}</span>
              )}
            </div>
            <p className="text-sm font-semibold text-gray-900">{s.label}</p>
            <p className="text-xs text-gray-500 mt-1">{s.desc}</p>
          </div>
        ))}
      </div>

      <div className="card">
        <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
          <h3 className="text-base font-semibold text-gray-900">Rekod Pembayaran</h3>
          <Button variant="secondary" size="sm">Lihat Semua</Button>
        </div>
        <div className="divide-y divide-gray-50">
          {payments.map(p => (
            <div key={p.ref} className="flex items-center gap-4 px-5 py-4">
              <div className="w-10 h-10 rounded-xl bg-indigo-100 flex items-center justify-center shrink-0">
                <Receipt className="w-5 h-5 text-indigo-600" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900">{p.tajuk}</p>
                <p className="text-xs text-gray-400">{p.ref} · {p.tarikh}</p>
              </div>
              <div className="text-right shrink-0">
                <p className="text-sm font-bold text-gray-900">{p.amaun}</p>
                <span className={`text-xs font-medium ${p.status === 'disahkan' ? 'text-green-600' : 'text-orange-600'}`}>{p.status === 'disahkan' ? 'Disahkan' : 'Menunggu'}</span>
              </div>
              {p.status === 'menunggu' && <Button size="xs">Bayar</Button>}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
