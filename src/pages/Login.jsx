import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Atom, Eye, EyeOff, Shield } from 'lucide-react'
import { useAuth } from '../hooks/useAuth'
import Button from '../components/ui/Button'
import { ROLES, ROLE_LABELS } from '../data/rbacConfig'

const demoAccounts = [
  { role: ROLES.PENTADBIR,        email: 'ahmad.farid@atom.gov.my' },
  { role: ROLES.PEGAWAI_DALAMAN,  email: 'siti.noraini@atom.gov.my' },
  { role: ROLES.KETUA_UNIT,       email: 'zulkifli@atom.gov.my' },
  { role: ROLES.PEGAWAI_KEWANGAN, email: 'nurul.aina@atom.gov.my' },
  { role: ROLES.PEMEGANG_LESEN,   email: 'dr.kamal@hospital.gov.my' },
  { role: ROLES.PEKERJA_SINARAN,  email: 'farizul@hospital.gov.my' },
  { role: ROLES.ORANG_AWAM,       email: 'rajesh@clinic.my' },
]

export default function Login() {
  const navigate = useNavigate()
  const { login, loading, error } = useAuth()
  const [email, setEmail] = useState('ahmad.farid@atom.gov.my')
  const [password, setPassword] = useState('password123')
  const [showPw, setShowPw] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    const ok = await login(email, password)
    if (ok) navigate('/dashboard')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-indigo-700 to-indigo-950 flex items-center justify-center p-4">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '32px 32px' }} />

      <div className="relative w-full max-w-5xl flex rounded-2xl shadow-2xl overflow-hidden">
        {/* Left panel */}
        <div className="hidden lg:flex flex-col justify-between w-1/2 bg-white/10 backdrop-blur-sm p-10 text-white">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-indigo-400 rounded-xl flex items-center justify-center shadow-lg">
              <Atom className="w-7 h-7 text-white" />
            </div>
            <div>
              <p className="text-2xl font-bold">eATOM</p>
              <p className="text-xs text-white/60">Sistem Pengurusan Atom Malaysia</p>
            </div>
          </div>
          <div>
            <h2 className="text-3xl font-bold leading-tight">Portal Pengurusan<br />Aktiviti Atom & Nuklear</h2>
            <p className="text-sm text-white/70 mt-3 leading-relaxed">
              Sistem pengurusan bersepadu untuk perlesenan, pemantauan radiologi, pengurusan pekerja sinaran, dan kawalselia aktiviti atom di Malaysia.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {['Perlesenan Digital', 'Pemantauan Dos', 'Integrasi API', 'Keselamatan Maklumat'].map(f => (
              <div key={f} className="flex items-center gap-2 text-xs text-white/80">
                <div className="w-1.5 h-1.5 rounded-full bg-indigo-300 shrink-0" />
                {f}
              </div>
            ))}
          </div>
          <p className="text-xs text-white/40">© 2024 Agensi Nuklear Malaysia. Hak Cipta Terpelihara.</p>
        </div>

        {/* Right panel - Login form */}
        <div className="flex-1 bg-white p-8 md:p-10">
          <div className="max-w-sm mx-auto">
            {/* Mobile logo */}
            <div className="flex items-center gap-3 mb-8 lg:hidden">
              <div className="w-10 h-10 bg-indigo-700 rounded-xl flex items-center justify-center">
                <Atom className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-xl font-bold text-indigo-700">eATOM</p>
                <p className="text-xs text-gray-400">Sistem Pengurusan Atom Malaysia</p>
              </div>
            </div>

            <h1 className="text-2xl font-bold text-gray-900 mb-1">Log Masuk</h1>
            <p className="text-sm text-gray-500 mb-8">Masukkan kelayakan anda untuk meneruskan.</p>

            {error && (
              <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-sm text-red-700">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">E-mel</label>
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-200 focus:border-indigo-500"
                  placeholder="e-mel@atom.gov.my"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Kata Laluan</label>
                <div className="relative">
                  <input
                    type={showPw ? 'text' : 'password'}
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    className="w-full px-3.5 py-2.5 pr-10 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-200 focus:border-indigo-500"
                    placeholder="••••••••"
                    required
                  />
                  <button type="button" onClick={() => setShowPw(p => !p)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                    {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
              <Button type="submit" variant="primary" className="w-full" size="lg" loading={loading}>
                Log Masuk
              </Button>
            </form>

            {/* Demo accounts */}
            <div className="mt-8 pt-6 border-t border-gray-100">
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3 flex items-center gap-2">
                <Shield className="w-3.5 h-3.5" /> Akaun Demo (Kata laluan: password123)
              </p>
              <div className="space-y-1.5">
                {demoAccounts.map(acc => (
                  <button
                    key={acc.role}
                    onClick={() => setEmail(acc.email)}
                    className="w-full text-left px-3 py-2 rounded-lg hover:bg-indigo-50 transition-colors group"
                  >
                    <p className="text-xs font-medium text-gray-700 group-hover:text-indigo-700">{ROLE_LABELS[acc.role]}</p>
                    <p className="text-xs text-gray-400">{acc.email}</p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
