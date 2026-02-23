import { useState } from 'react'
import { Eye, EyeOff, Lock, CheckCircle } from 'lucide-react'
import { PageHeader } from '../../components/layout/Layout'
import Button from '../../components/ui/Button'
import { FormGroup, Input, FormSection } from '../../components/ui/FormInput'

const rules = [
  { label: 'Sekurang-kurangnya 8 aksara', test: v => v.length >= 8 },
  { label: 'Mengandungi huruf besar', test: v => /[A-Z]/.test(v) },
  { label: 'Mengandungi huruf kecil', test: v => /[a-z]/.test(v) },
  { label: 'Mengandungi nombor', test: v => /\d/.test(v) },
  { label: 'Mengandungi aksara khas (@#$%^&*)', test: v => /[@#$%^&*!]/.test(v) },
]

export default function TukarKataLaluan() {
  const [form, setForm] = useState({ lama: '', baru: '', sahkan: '' })
  const [show, setShow] = useState({ lama: false, baru: false, sahkan: false })
  const [saving, setSaving] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  function toggle(field) { setShow(p => ({ ...p, [field]: !p[field] })) }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    if (form.lama !== 'password123') { setError('Kata laluan semasa tidak sah.'); return }
    if (form.baru !== form.sahkan) { setError('Kata laluan baru tidak sepadan.'); return }
    const failed = rules.filter(r => !r.test(form.baru))
    if (failed.length) { setError('Kata laluan baru tidak memenuhi keperluan keselamatan.'); return }
    setSaving(true)
    await new Promise(r => setTimeout(r, 1000))
    setSaving(false)
    setSuccess(true)
    setForm({ lama: '', baru: '', sahkan: '' })
  }

  const strength = rules.filter(r => r.test(form.baru)).length

  return (
    <div className="page-container">
      <PageHeader title="Tukar Kata Laluan" subtitle="Kemaskini kata laluan akaun anda secara berkala untuk keselamatan terbaik." />

      <div className="max-w-lg">
        {success && (
          <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-xl flex items-center gap-3">
            <CheckCircle className="w-5 h-5 text-green-600 shrink-0" />
            <div>
              <p className="text-sm font-semibold text-green-800">Kata laluan berjaya dikemaskini!</p>
              <p className="text-xs text-green-600 mt-0.5">Sila gunakan kata laluan baru anda pada log masuk seterusnya.</p>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="card p-6 space-y-5">
          <FormSection title="Tukar Kata Laluan" description="Masukkan kata laluan semasa dan kata laluan baru anda." />

          {error && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-700">{error}</div>
          )}

          <FormGroup label="Kata Laluan Semasa" required>
            <div className="relative">
              <Input
                type={show.lama ? 'text' : 'password'}
                value={form.lama}
                onChange={e => setForm(p => ({ ...p, lama: e.target.value }))}
                placeholder="Kata laluan semasa"
                className="pr-10"
                required
              />
              <button type="button" onClick={() => toggle('lama')} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                {show.lama ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </FormGroup>

          <FormGroup label="Kata Laluan Baru" required>
            <div className="relative">
              <Input
                type={show.baru ? 'text' : 'password'}
                value={form.baru}
                onChange={e => setForm(p => ({ ...p, baru: e.target.value }))}
                placeholder="Kata laluan baru"
                className="pr-10"
                required
              />
              <button type="button" onClick={() => toggle('baru')} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                {show.baru ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            {form.baru && (
              <div className="mt-2 space-y-1">
                <div className="flex gap-1 mt-1">
                  {[1, 2, 3, 4, 5].map(n => (
                    <div key={n} className={`h-1.5 flex-1 rounded-full transition-colors ${n <= strength ? (strength <= 2 ? 'bg-red-400' : strength <= 3 ? 'bg-yellow-400' : 'bg-green-400') : 'bg-gray-100'}`} />
                  ))}
                </div>
                <p className="text-xs text-gray-500">Kekuatan: {strength <= 2 ? 'Lemah' : strength <= 3 ? 'Sederhana' : strength <= 4 ? 'Kuat' : 'Sangat Kuat'}</p>
              </div>
            )}
          </FormGroup>

          <FormGroup label="Sahkan Kata Laluan Baru" required>
            <div className="relative">
              <Input
                type={show.sahkan ? 'text' : 'password'}
                value={form.sahkan}
                onChange={e => setForm(p => ({ ...p, sahkan: e.target.value }))}
                placeholder="Ulang kata laluan baru"
                className="pr-10"
                error={form.sahkan && form.baru !== form.sahkan ? 'Kata laluan tidak sepadan' : ''}
                required
              />
              <button type="button" onClick={() => toggle('sahkan')} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                {show.sahkan ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </FormGroup>

          {/* Requirements */}
          <div className="p-4 bg-gray-50 rounded-xl">
            <p className="text-xs font-semibold text-gray-600 mb-2">Keperluan Kata Laluan:</p>
            <ul className="space-y-1.5">
              {rules.map(r => (
                <li key={r.label} className="flex items-center gap-2 text-xs">
                  <div className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 ${r.test(form.baru) ? 'bg-green-500' : 'bg-gray-200'}`}>
                    {r.test(form.baru) && <CheckCircle className="w-3 h-3 text-white" />}
                  </div>
                  <span className={r.test(form.baru) ? 'text-green-700' : 'text-gray-500'}>{r.label}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <Button type="button" variant="secondary" onClick={() => setForm({ lama: '', baru: '', sahkan: '' })}>Batal</Button>
            <Button type="submit" icon={Lock} loading={saving}>Simpan Kata Laluan</Button>
          </div>
        </form>
      </div>
    </div>
  )
}
