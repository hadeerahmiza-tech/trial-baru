import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './hooks/useAuth'
import Layout from './components/layout/Layout'

// Pages
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import TugasanSaya from './pages/petiPesanan/TugasanSaya'
import TukarKataLaluan from './pages/pentadbiran/TukarKataLaluan'
import TerimaHantarAduan from './pages/pentadbiran/TerimaHantarAduan'
import PengurusanPengguna from './pages/pentadbiran/PengurusanPengguna'
import ParameterSistem from './pages/pentadbiran/ParameterSistem'
import Perlesenan from './pages/modul/Perlesenan'
import SumberManusia from './pages/modul/SumberManusia'
import Pemantauan from './pages/modul/Pemantauan'
import MaklumatPekerja from './pages/modul/MaklumatPekerja'
import PengurusanDokumen from './pages/modul/PengurusanDokumen'
import MaklumatDos from './pages/modul/MaklumatDos'
import KhidmatPengurusan from './pages/modul/KhidmatPengurusan'
import LaporanStatistik from './pages/LaporanStatistik'
import AuditTrail from './pages/AuditTrail'
import ManualPengguna from './pages/ManualPengguna'
import IntegrasiSistem from './pages/IntegrasiSistem'

function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/" element={<Navigate to="/dashboard" replace />} />

      {/* Protected routes */}
      <Route path="/dashboard" element={<Layout><Dashboard /></Layout>} />

      {/* Peti Pesanan */}
      <Route path="/peti-pesanan/tugasan-saya" element={<Layout><TugasanSaya /></Layout>} />

      {/* Pentadbiran */}
      <Route path="/pentadbiran/tukar-kata-laluan" element={<Layout><TukarKataLaluan /></Layout>} />
      <Route path="/pentadbiran/terima-hantar-aduan" element={<Layout><TerimaHantarAduan /></Layout>} />
      <Route path="/pentadbiran/pengurusan-pengguna" element={<Layout><PengurusanPengguna /></Layout>} />
      <Route path="/pentadbiran/parameter-sistem" element={<Layout><ParameterSistem /></Layout>} />

      {/* Modul Utama */}
      <Route path="/modul/perlesenan" element={<Layout><Perlesenan /></Layout>} />
      <Route path="/modul/sumber-manusia" element={<Layout><SumberManusia /></Layout>} />
      <Route path="/modul/pemantauan" element={<Layout><Pemantauan /></Layout>} />
      <Route path="/modul/maklumat-pekerja" element={<Layout><MaklumatPekerja /></Layout>} />
      <Route path="/modul/pengurusan-dokumen" element={<Layout><PengurusanDokumen /></Layout>} />
      <Route path="/modul/maklumat-dos" element={<Layout><MaklumatDos /></Layout>} />
      <Route path="/modul/khidmat-pengurusan" element={<Layout><KhidmatPengurusan /></Layout>} />

      {/* Other */}
      <Route path="/laporan" element={<Layout><LaporanStatistik /></Layout>} />
      <Route path="/audit-trail" element={<Layout><AuditTrail /></Layout>} />
      <Route path="/manual-pengguna" element={<Layout><ManualPengguna /></Layout>} />
      <Route path="/integrasi-sistem" element={<Layout><IntegrasiSistem /></Layout>} />

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  )
}
