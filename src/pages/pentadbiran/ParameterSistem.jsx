import { useState, useEffect } from 'react'
import { Edit2, Save, X } from 'lucide-react'
import { PageHeader } from '../../components/layout/Layout'
import Button from '../../components/ui/Button'
import { getSystemParams } from '../../services/mockApi'
import { formatDate } from '../../utils/helpers'

const categoryColors = {
  'Had Dos': 'bg-red-50 text-red-700 border-red-100',
  'Sesi': 'bg-blue-50 text-blue-700 border-blue-100',
  'Notifikasi': 'bg-yellow-50 text-yellow-700 border-yellow-100',
  'Fail': 'bg-purple-50 text-purple-700 border-purple-100',
  'Perlesenan': 'bg-green-50 text-green-700 border-green-100',
}

export default function ParameterSistem() {
  const [params, setParams] = useState([])
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState(null)
  const [editValue, setEditValue] = useState('')

  useEffect(() => { getSystemParams().then(d => { setParams(d); setLoading(false) }) }, [])

  function startEdit(param) {
    setEditing(param.id)
    setEditValue(param.nilai)
  }

  function saveEdit(id) {
    setParams(prev => prev.map(p => p.id === id ? { ...p, nilai: editValue, dikemaskini: new Date().toISOString().slice(0, 10) } : p))
    setEditing(null)
  }

  const grouped = params.reduce((acc, p) => {
    if (!acc[p.kategori]) acc[p.kategori] = []
    acc[p.kategori].push(p)
    return acc
  }, {})

  return (
    <div className="page-container">
      <PageHeader title="Parameter Sistem & Tetapan" subtitle="Urus konfigurasi dan parameter sistem eATOM." />

      {loading ? (
        <div className="card p-12 text-center text-gray-400">Memuatkan...</div>
      ) : (
        <div className="space-y-6">
          {Object.entries(grouped).map(([category, items]) => (
            <div key={category} className="card overflow-hidden">
              <div className={`px-5 py-3 border-b flex items-center gap-2 ${categoryColors[category] ?? 'bg-gray-50 text-gray-700 border-gray-100'}`}>
                <h3 className="text-sm font-semibold">{category}</h3>
                <span className="text-xs opacity-70">({items.length} parameter)</span>
              </div>
              <div className="divide-y divide-gray-50">
                {items.map(param => (
                  <div key={param.id} className="flex items-center gap-4 px-5 py-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-0.5">
                        <code className="text-xs font-mono bg-gray-100 px-2 py-0.5 rounded text-gray-700">{param.kunci}</code>
                        <span className="text-xs text-gray-400">· {param.unit}</span>
                      </div>
                      <p className="text-sm text-gray-600 mt-1">{param.keterangan}</p>
                      <p className="text-xs text-gray-400 mt-1">Dikemaskini: {formatDate(param.dikemaskini)} oleh {param.oleh}</p>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      {editing === param.id ? (
                        <>
                          <input
                            type="text"
                            value={editValue}
                            onChange={e => setEditValue(e.target.value)}
                            className="w-28 px-2.5 py-1.5 text-sm border border-indigo-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-200"
                            autoFocus
                          />
                          <Button size="xs" variant="success" icon={Save} onClick={() => saveEdit(param.id)}>Simpan</Button>
                          <Button size="xs" variant="ghost" icon={X} onClick={() => setEditing(null)} />
                        </>
                      ) : (
                        <>
                          <div className="text-right">
                            <p className="text-sm font-bold text-gray-900">{param.nilai}</p>
                            <p className="text-xs text-gray-400">{param.unit}</p>
                          </div>
                          <Button size="xs" variant="ghost" icon={Edit2} onClick={() => startEdit(param)}>Edit</Button>
                        </>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
