import { useState } from 'react'
import { Activity, AlertTriangle, CheckCircle } from 'lucide-react'
import { PageHeader } from '../../components/layout/Layout'
import StatCard from '../../components/ui/StatCard'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts'
import Badge from '../../components/ui/Badge'

const stationData = [
  { id: 'STN-001', nama: 'Hospital KL – Radiology Wing', jenis: 'Perubatan', bacaan_semasa: 0.12, had: 2.5, unit: 'μSv/h', status: 'normal',  tarikh: '2024-02-20 11:00' },
  { id: 'STN-002', nama: 'Nuclear Tech Plant – Area A',  jenis: 'Industri',  bacaan_semasa: 1.85, had: 2.5, unit: 'μSv/h', status: 'amaran',  tarikh: '2024-02-20 10:55' },
  { id: 'STN-003', nama: 'IKA – Lab Penyelidikan',       jenis: 'Kajian',    bacaan_semasa: 0.08, had: 2.5, unit: 'μSv/h', status: 'normal',  tarikh: '2024-02-20 11:02' },
  { id: 'STN-004', nama: 'Klinik Pakar Jaya – X-Ray',   jenis: 'Perubatan', bacaan_semasa: 2.64, had: 2.5, unit: 'μSv/h', status: 'melebihi', tarikh: '2024-02-20 10:48' },
  { id: 'STN-005', nama: 'Pusat Pemantauan ATOM HQ',     jenis: 'Kawalan',   bacaan_semasa: 0.05, had: 2.5, unit: 'μSv/h', status: 'normal',  tarikh: '2024-02-20 11:05' },
]

const trendData = [
  { masa: '06:00', stn1: 0.10, stn2: 1.20, stn4: 1.80 },
  { masa: '07:00', stn1: 0.12, stn2: 1.40, stn4: 2.00 },
  { masa: '08:00', stn1: 0.11, stn2: 1.55, stn4: 2.15 },
  { masa: '09:00', stn1: 0.13, stn2: 1.70, stn4: 2.30 },
  { masa: '10:00', stn1: 0.12, stn2: 1.80, stn4: 2.50 },
  { masa: '11:00', stn1: 0.12, stn2: 1.85, stn4: 2.64 },
]

const statusInfo = {
  normal:   { cls: 'bg-green-100 text-green-800', icon: CheckCircle, color: 'text-green-500', label: 'Normal' },
  amaran:   { cls: 'bg-yellow-100 text-yellow-800', icon: AlertTriangle, color: 'text-yellow-500', label: 'Amaran' },
  melebihi: { cls: 'bg-red-100 text-red-800', icon: AlertTriangle, color: 'text-red-500', label: 'Melebihi Had' },
}

export default function Pemantauan() {
  return (
    <div className="page-container">
      <PageHeader title="Pemantauan Radiologi / Persekitaran" subtitle="Bacaan sinaran masa nyata daripada stesen pemantauan berdaftar." />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard title="Stesen Aktif" value={stationData.length} icon={Activity} color="indigo" />
        <StatCard title="Status Normal" value={stationData.filter(s => s.status === 'normal').length} icon={CheckCircle} color="green" />
        <StatCard title="Amaran" value={stationData.filter(s => s.status === 'amaran').length} icon={AlertTriangle} color="yellow" />
        <StatCard title="Melebihi Had" value={stationData.filter(s => s.status === 'melebihi').length} icon={AlertTriangle} color="red" />
      </div>

      {/* Alert banner */}
      {stationData.some(s => s.status === 'melebihi') && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-xl flex items-center gap-3">
          <AlertTriangle className="w-5 h-5 text-red-600 shrink-0" />
          <div className="flex-1">
            <p className="text-sm font-semibold text-red-800">AMARAN: Bacaan Melebihi Had</p>
            <p className="text-sm text-red-700">Stesen STN-004 (Klinik Pakar Jaya) mencatatkan bacaan 2.64 μSv/h, melebihi had 2.5 μSv/h. Tindakan segera diperlukan.</p>
          </div>
          <button className="px-3 py-1.5 bg-red-600 text-white text-xs font-semibold rounded-lg hover:bg-red-700">Hantar Amaran</button>
        </div>
      )}

      {/* Station grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {stationData.map(stn => {
          const info = statusInfo[stn.status]
          const pct = Math.min((stn.bacaan_semasa / stn.had) * 100, 100)
          const Icon = info.icon
          return (
            <div key={stn.id} className="card p-5">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-gray-900 truncate">{stn.nama}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{stn.id} · {stn.jenis}</p>
                </div>
                <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${info.cls}`}>
                  <Icon className="w-3 h-3" />{info.label}
                </span>
              </div>
              <div className="flex items-end gap-2 mb-2">
                <span className={`text-3xl font-bold ${stn.status === 'melebihi' ? 'text-red-600' : stn.status === 'amaran' ? 'text-yellow-600' : 'text-gray-900'}`}>{stn.bacaan_semasa}</span>
                <span className="text-sm text-gray-500 mb-1">{stn.unit}</span>
              </div>
              <div className="h-2 bg-gray-100 rounded-full overflow-hidden mb-1">
                <div className={`h-full rounded-full ${stn.status === 'melebihi' ? 'bg-red-500' : stn.status === 'amaran' ? 'bg-yellow-500' : 'bg-green-500'}`} style={{ width: `${pct}%` }} />
              </div>
              <div className="flex justify-between text-xs text-gray-400">
                <span>0 {stn.unit}</span>
                <span>Had: {stn.had} {stn.unit}</span>
              </div>
              <p className="text-xs text-gray-400 mt-2">Kemaskini: {stn.tarikh}</p>
            </div>
          )
        })}
      </div>

      {/* Trend Chart */}
      <div className="card p-5">
        <h3 className="text-base font-semibold text-gray-900 mb-4">Trend Bacaan Hari Ini (μSv/h)</h3>
        <ResponsiveContainer width="100%" height={240}>
          <LineChart data={trendData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
            <XAxis dataKey="masa" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11 }} axisLine={false} tickLine={false} domain={[0, 3]} />
            <Tooltip contentStyle={{ borderRadius: 8, border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
            <ReferenceLine y={2.5} stroke="#ef4444" strokeDasharray="4 4" label={{ value: 'Had', position: 'right', fontSize: 10, fill: '#ef4444' }} />
            <Line dataKey="stn1" name="STN-001" stroke="#4f46e5" strokeWidth={2} dot={false} />
            <Line dataKey="stn2" name="STN-002" stroke="#818cf8" strokeWidth={2} dot={false} />
            <Line dataKey="stn4" name="STN-004" stroke="#ef4444" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
