import { useState } from 'react'
import { RefreshCw, Wifi, WifiOff, AlertTriangle, CheckCircle, ExternalLink, Activity } from 'lucide-react'
import { PageHeader } from '../components/layout/Layout'
import Button from '../components/ui/Button'
import { apiIntegrations } from '../data/mockData'

const statusConfig = {
  connected:    { icon: CheckCircle,   cls: 'bg-green-100 text-green-800', dot: 'bg-green-500', label: 'Disambung',        cardBorder: 'border-l-4 border-l-green-500' },
  disconnected: { icon: WifiOff,       cls: 'bg-gray-100 text-gray-600',   dot: 'bg-gray-400',  label: 'Tidak Disambung',  cardBorder: 'border-l-4 border-l-gray-300' },
  error:        { icon: AlertTriangle, cls: 'bg-red-100 text-red-800',     dot: 'bg-red-500',   label: 'Ralat',            cardBorder: 'border-l-4 border-l-red-500' },
}

const apiIcons = {
  JKDM: '🏛️', MOF: '💰', MITI: '🏭', ANM: '📚', POS_DIGICERT: '🔐', MYDIGITAL_ID: '🪪'
}

export default function IntegrasiSistem() {
  const [integrations, setIntegrations] = useState(apiIntegrations)
  const [testingId, setTestingId] = useState(null)

  async function testConnection(id) {
    setTestingId(id)
    await new Promise(r => setTimeout(r, 1500))
    setIntegrations(prev => prev.map(i =>
      i.id === id ? { ...i, status: i.status === 'error' ? 'connected' : i.status, lastSync: new Date().toLocaleString('ms-MY') } : i
    ))
    setTestingId(null)
  }

  async function syncAll() {
    for (const api of integrations) {
      await testConnection(api.id)
    }
  }

  const connectedCount = integrations.filter(i => i.status === 'connected').length
  const errorCount = integrations.filter(i => i.status === 'error').length

  return (
    <div className="page-container">
      <PageHeader
        title="Integrasi Sistem (API Gateway)"
        subtitle="Status sambungan dan pemantauan API integrasi dengan sistem kerajaan."
        actions={
          <div className="flex gap-2">
            <Button variant="secondary" icon={RefreshCw} onClick={syncAll}>Segar Semua</Button>
          </div>
        }
      />

      {/* Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="card p-4"><p className="text-xs text-gray-500">Jumlah Integrasi</p><p className="text-2xl font-bold text-gray-900 mt-1">{integrations.length}</p></div>
        <div className="card p-4"><p className="text-xs text-gray-500">Disambung</p><p className="text-2xl font-bold text-green-600 mt-1">{connectedCount}</p></div>
        <div className="card p-4"><p className="text-xs text-gray-500">Tidak Disambung</p><p className="text-2xl font-bold text-gray-600 mt-1">{integrations.filter(i => i.status === 'disconnected').length}</p></div>
        <div className="card p-4"><p className="text-xs text-gray-500">Ralat</p><p className="text-2xl font-bold text-red-600 mt-1">{errorCount}</p></div>
      </div>

      {/* Error Alert */}
      {errorCount > 0 && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-xl flex items-center gap-3">
          <AlertTriangle className="w-5 h-5 text-red-600 shrink-0" />
          <div>
            <p className="text-sm font-semibold text-red-800">Kegagalan Integrasi Dikesan</p>
            <p className="text-sm text-red-700">{errorCount} API mengalami ralat sambungan. Sila semak log sistem untuk maklumat lanjut.</p>
          </div>
        </div>
      )}

      {/* Integration Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {integrations.map(api => {
          const cfg = statusConfig[api.status]
          const StatusIcon = cfg.icon
          const isTesting = testingId === api.id
          return (
            <div key={api.id} className={`card p-5 ${cfg.cardBorder}`}>
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gray-50 border border-gray-100 rounded-xl flex items-center justify-center text-2xl shrink-0">
                    {apiIcons[api.id]}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-900">{api.name}</p>
                    <p className="text-xs text-gray-500">{api.description}</p>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 mb-3">
                <div className={`w-2 h-2 rounded-full ${isTesting ? 'bg-yellow-400 animate-pulse' : cfg.dot}`} />
                <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${cfg.cls}`}>
                  {isTesting ? 'Menguji...' : cfg.label}
                </span>
                <span className="text-xs text-gray-400 font-mono ml-1">{api.version}</span>
              </div>

              <div className="space-y-1.5 mb-4 p-3 bg-gray-50 rounded-xl">
                <div className="flex justify-between text-xs">
                  <span className="text-gray-500">Uptime</span>
                  <span className="font-semibold text-gray-900">{api.uptime}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-gray-500">Requests</span>
                  <span className="font-semibold text-gray-900">{api.requests.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-gray-500">Sinkronisasi Terakhir</span>
                  <span className="font-semibold text-gray-900">{api.lastSync}</span>
                </div>
              </div>

              <div className="text-xs font-mono text-gray-400 truncate mb-3 px-1">{api.endpoint}</div>

              <div className="flex items-center gap-2">
                <Button
                  size="xs"
                  variant={api.status === 'error' ? 'danger' : 'secondary'}
                  icon={isTesting ? undefined : RefreshCw}
                  loading={isTesting}
                  onClick={() => testConnection(api.id)}
                  className="flex-1"
                >
                  {isTesting ? 'Menguji...' : 'Uji Sambungan'}
                </Button>
                <Button size="xs" variant="ghost" icon={ExternalLink} title="Buka API Docs" />
                <Button size="xs" variant="ghost" icon={Activity} title="Log API" />
              </div>
            </div>
          )
        })}
      </div>

      {/* API Activity Log */}
      <div className="card overflow-hidden">
        <div className="px-5 py-3 border-b border-gray-100 flex items-center justify-between">
          <h3 className="text-sm font-semibold text-gray-900">Log Aktiviti API (Terkini)</h3>
          <Button size="xs" variant="ghost">Lihat Semua</Button>
        </div>
        <div className="divide-y divide-gray-50">
          {[
            { masa: '11:00', api: 'JKDM', tindakan: 'SYNC', perihalan: 'Sinkronisasi data kastam berjaya (142 rekod)', status: 'berjaya' },
            { masa: '10:45', api: 'MOF', tindakan: 'QUERY', perihalan: 'Pertanyaan status bayaran PL-2024-001', status: 'berjaya' },
            { masa: '10:02', api: 'MYDIGITAL_ID', tindakan: 'AUTH', perihalan: 'Pengesahan identiti gagal – timeout', status: 'gagal' },
            { masa: '09:30', api: 'MITI', tindakan: 'SYNC', perihalan: 'Kemaskini senarai syarikat berlesen', status: 'berjaya' },
          ].map((log, i) => (
            <div key={i} className="flex items-center gap-4 px-5 py-3">
              <span className="text-xs font-mono text-gray-400 w-16 shrink-0">{log.masa}</span>
              <span className="text-xs font-bold text-indigo-600 w-24 shrink-0">{log.api}</span>
              <span className="text-xs font-mono bg-gray-100 px-2 py-0.5 rounded text-gray-700 w-16 shrink-0 text-center">{log.tindakan}</span>
              <span className="text-xs text-gray-600 flex-1 truncate">{log.perihalan}</span>
              <span className={`text-xs font-medium shrink-0 ${log.status === 'berjaya' ? 'text-green-600' : 'text-red-600'}`}>{log.status}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
