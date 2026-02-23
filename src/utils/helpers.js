export function formatDate(dateStr) {
  if (!dateStr) return '-'
  const d = new Date(dateStr)
  return d.toLocaleDateString('ms-MY', { day: '2-digit', month: 'short', year: 'numeric' })
}

export function formatDateTime(dateStr) {
  if (!dateStr) return '-'
  const d = new Date(dateStr)
  return d.toLocaleString('ms-MY', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })
}

export function getStatusColor(status) {
  const map = {
    aktif:         'bg-green-100 text-green-800',
    tidak_aktif:   'bg-gray-100 text-gray-600',
    dalam_proses:  'bg-blue-100 text-blue-800',
    diluluskan:    'bg-green-100 text-green-800',
    ditolak:       'bg-red-100 text-red-800',
    menunggu:      'bg-yellow-100 text-yellow-800',
    selesai:       'bg-green-100 text-green-800',
    tamat_kontrak: 'bg-orange-100 text-orange-800',
    disahkan:      'bg-green-100 text-green-800',
    connected:     'bg-green-100 text-green-800',
    disconnected:  'bg-gray-100 text-gray-600',
    error:         'bg-red-100 text-red-800',
    kritikal:      'bg-red-100 text-red-800',
    tinggi:        'bg-orange-100 text-orange-800',
    sederhana:     'bg-yellow-100 text-yellow-800',
    rendah:        'bg-blue-100 text-blue-800',
    tetap:         'bg-green-100 text-green-800',
    kontrak:       'bg-purple-100 text-purple-800',
  }
  return map[status] || 'bg-gray-100 text-gray-600'
}

export function getSeverityColor(severity) {
  const map = {
    info:    'bg-blue-100 text-blue-800',
    warning: 'bg-yellow-100 text-yellow-800',
    error:   'bg-red-100 text-red-800',
    success: 'bg-green-100 text-green-800',
  }
  return map[severity] || 'bg-gray-100 text-gray-600'
}

export function getStatusLabel(status) {
  const map = {
    aktif:         'Aktif',
    tidak_aktif:   'Tidak Aktif',
    dalam_proses:  'Dalam Proses',
    diluluskan:    'Diluluskan',
    ditolak:       'Ditolak',
    menunggu:      'Menunggu',
    selesai:       'Selesai',
    tamat_kontrak: 'Tamat Kontrak',
    disahkan:      'Disahkan',
    connected:     'Disambung',
    disconnected:  'Tidak Disambung',
    error:         'Ralat',
    kritikal:      'Kritikal',
    tinggi:        'Tinggi',
    sederhana:     'Sederhana',
    rendah:        'Rendah',
    tetap:         'Tetap',
    kontrak:       'Kontrak',
  }
  return map[status] || status
}

export function truncate(str, n = 40) {
  return str?.length > n ? str.slice(0, n) + '…' : str
}

export function classNames(...classes) {
  return classes.filter(Boolean).join(' ')
}
