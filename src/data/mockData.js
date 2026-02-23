// ─── Users ───────────────────────────────────────────────────────────────────
export const users = [
  { id: 1, name: 'Ahmad Farid bin Hassan',      email: 'ahmad.farid@atom.gov.my',     role: 'pentadbir',        unit: 'IT & Sistem',    status: 'aktif',   lastLogin: '2024-02-20 09:15', phone: '03-8885 0001', ic: '800101-14-1234' },
  { id: 2, name: 'Siti Noraini binti Razak',    email: 'siti.noraini@atom.gov.my',    role: 'pegawai_dalaman',  unit: 'Perlesenan',     status: 'aktif',   lastLogin: '2024-02-20 08:30', phone: '03-8885 0002', ic: '850515-10-5678' },
  { id: 3, name: 'Mohd Zulkifli bin Ismail',    email: 'zulkifli@atom.gov.my',        role: 'ketua_unit',       unit: 'Perlesenan',     status: 'aktif',   lastLogin: '2024-02-19 17:45', phone: '03-8885 0003', ic: '750320-08-9012' },
  { id: 4, name: 'Nurul Aina binti Azman',      email: 'nurul.aina@atom.gov.my',      role: 'pegawai_kewangan', unit: 'Kewangan',       status: 'aktif',   lastLogin: '2024-02-20 10:00', phone: '03-8885 0004', ic: '900601-12-3456' },
  { id: 5, name: 'Dr. Kamal bin Ibrahim',       email: 'dr.kamal@hospital.gov.my',    role: 'pemegang_lesen',   unit: 'Hospital KL',    status: 'aktif',   lastLogin: '2024-02-18 14:20', phone: '03-2615 0001', ic: '720811-14-7890' },
  { id: 6, name: 'Farizul Hafiz bin Osman',     email: 'farizul@hospital.gov.my',     role: 'pekerja_sinaran',  unit: 'Hospital KL',    status: 'aktif',   lastLogin: '2024-02-17 09:00', phone: '03-2615 0002', ic: '950115-10-1234' },
  { id: 7, name: 'Rajeshwaran a/l Muthu',       email: 'rajesh@clinic.my',            role: 'orang_awam',       unit: '-',              status: 'aktif',   lastLogin: '2024-02-15 11:30', phone: '016-7890123',  ic: '880320-10-5678' },
  { id: 8, name: 'Haslinda binti Sulaiman',     email: 'haslinda@atom.gov.my',        role: 'pegawai_dalaman',  unit: 'Dos & Radiologi',status: 'aktif',   lastLogin: '2024-02-20 07:55', phone: '03-8885 0005', ic: '870929-06-2222' },
  { id: 9, name: 'Tengku Azri bin Tengku Omar', email: 'tengku.azri@atom.gov.my',     role: 'ketua_unit',       unit: 'Dos & Radiologi',status: 'tidak_aktif', lastLogin: '2024-01-30 16:00', phone: '03-8885 0006', ic: '680705-14-3333' },
  { id: 10, name: 'Lim Wei Shan',               email: 'weishn@nuclear.com.my',       role: 'pemegang_lesen',   unit: 'Nuclear Tech Sdn Bhd', status: 'aktif', lastLogin: '2024-02-19 12:40', phone: '012-3456789', ic: '910615-14-4444' },
]

// ─── Current logged-in user (default for demo) ───────────────────────────────
export const currentUser = users[0]

// ─── Applications / Permohonan ───────────────────────────────────────────────
export const applications = [
  { id: 'PL-2024-001', type: 'Lesen Baru',     applicant: 'Hospital Kuala Lumpur',     submittedDate: '2024-02-01', status: 'dalam_proses', assignedTo: 'Siti Noraini',      category: 'Perubatan',    priority: 'tinggi' },
  { id: 'PL-2024-002', type: 'Perbaharuan',    applicant: 'Pusat Diagnostik Murni',    submittedDate: '2024-02-05', status: 'diluluskan',   assignedTo: 'Siti Noraini',      category: 'Diagnostik',   priority: 'sederhana' },
  { id: 'PL-2024-003', type: 'Lesen Baru',     applicant: 'Nuclear Tech Sdn Bhd',      submittedDate: '2024-02-08', status: 'dalam_proses', assignedTo: 'Haslinda Sulaiman', category: 'Industri',     priority: 'tinggi' },
  { id: 'PL-2024-004', type: 'Pindaan',        applicant: 'Universiti Malaya',         submittedDate: '2024-02-10', status: 'ditolak',      assignedTo: 'Haslinda Sulaiman', category: 'Penyelidikan', priority: 'rendah' },
  { id: 'PL-2024-005', type: 'Perbaharuan',    applicant: 'Klinik Pakar Jaya',         submittedDate: '2024-02-12', status: 'menunggu',     assignedTo: '-',                 category: 'Perubatan',    priority: 'sederhana' },
  { id: 'PL-2024-006', type: 'Lesen Baru',     applicant: 'Institut Kajian Atom',      submittedDate: '2024-02-14', status: 'dalam_proses', assignedTo: 'Siti Noraini',      category: 'Penyelidikan', priority: 'sederhana' },
  { id: 'PL-2024-007', type: 'Pindaan',        applicant: 'Hospital Putrajaya',        submittedDate: '2024-02-15', status: 'diluluskan',   assignedTo: 'Haslinda Sulaiman', category: 'Perubatan',    priority: 'tinggi' },
  { id: 'PL-2024-008', type: 'Perbaharuan',    applicant: 'Suruhanjaya Tenaga',        submittedDate: '2024-02-16', status: 'menunggu',     assignedTo: '-',                 category: 'Industri',     priority: 'rendah' },
]

// ─── Worklist / Tugasan ───────────────────────────────────────────────────────
export const tugasanList = [
  { id: 'TGS-001', refNo: 'PL-2024-001', tajuk: 'Semak Permohonan Lesen Baru - Hospital KL', jenis: 'Semakan Teknikal', pemohon: 'Hospital Kuala Lumpur', tarikh: '2024-02-18', tarikh_tamat: '2024-02-25', status: 'dalam_proses', keutamaan: 'tinggi',    catatan: 'Dokumen sokongan perlu disemak' },
  { id: 'TGS-002', refNo: 'PL-2024-003', tajuk: 'Penilaian Teknikal - Nuclear Tech',         jenis: 'Penilaian',        pemohon: 'Nuclear Tech Sdn Bhd',  tarikh: '2024-02-17', tarikh_tamat: '2024-02-22', status: 'menunggu',     keutamaan: 'tinggi',    catatan: 'Menunggu laporan pakar' },
  { id: 'TGS-003', refNo: 'PL-2024-006', tajuk: 'Semak Permohonan - Institut Kajian Atom',   jenis: 'Semakan Dokumen',  pemohon: 'Institut Kajian Atom',  tarikh: '2024-02-16', tarikh_tamat: '2024-02-23', status: 'selesai',      keutamaan: 'sederhana', catatan: '' },
  { id: 'TGS-004', refNo: 'ADU-2024-012', tajuk: 'Aduan Kebisingan - Kawasan Industri',      jenis: 'Aduan',            pemohon: 'Orang Awam',            tarikh: '2024-02-15', tarikh_tamat: '2024-02-20', status: 'ditolak',      keutamaan: 'rendah',    catatan: 'Tidak dalam bidang kuasa' },
  { id: 'TGS-005', refNo: 'PL-2024-008', tajuk: 'Perbaharuan Lesen - Suruhanjaya Tenaga',    jenis: 'Perbaharuan',      pemohon: 'Suruhanjaya Tenaga',    tarikh: '2024-02-19', tarikh_tamat: '2024-02-28', status: 'dalam_proses', keutamaan: 'sederhana', catatan: '' },
  { id: 'TGS-006', refNo: 'DOS-2024-003', tajuk: 'Pengesahan Dos Tahunan - Hospital Ampang', jenis: 'Pengesahan Dos',   pemohon: 'Hospital Ampang',       tarikh: '2024-02-20', tarikh_tamat: '2024-03-01', status: 'menunggu',     keutamaan: 'sederhana', catatan: 'Menunggu data dosimeter' },
]

// ─── Workers (Pekerja Sinaran) ────────────────────────────────────────────────
export const pekerjaList = [
  { id: 'PS-001', nama: 'Farizul Hafiz bin Osman',   ic: '950115-10-1234', jawatan: 'Juruteknik Radiologi', organisasi: 'Hospital Kuala Lumpur', tarikh_mula: '2020-03-01', dos_terkumpul: 12.4, had_dos: 20.0, status: 'aktif',      telefon: '012-3456789', email: 'farizul@hkl.gov.my', kategori: 'Kategori A' },
  { id: 'PS-002', nama: 'Nor Hidayah binti Samat',   ic: '880620-06-5678', jawatan: 'Pegawai Fizikal Perubatan', organisasi: 'Hospital Putrajaya', tarikh_mula: '2018-07-15', dos_terkumpul: 8.7, had_dos: 20.0, status: 'aktif',      telefon: '013-9876543', email: 'hidayah@hpj.gov.my', kategori: 'Kategori A' },
  { id: 'PS-003', nama: 'Gan Boon Huat',              ic: '761205-14-9012', jawatan: 'Jurutera Nuklear',     organisasi: 'Nuclear Tech Sdn Bhd',  tarikh_mula: '2015-01-10', dos_terkumpul: 18.9, had_dos: 20.0, status: 'aktif',      telefon: '017-1234567', email: 'gan@nucleartech.my', kategori: 'Kategori A' },
  { id: 'PS-004', nama: 'Rania binti Abdul Rahman',  ic: '920807-10-3456', jawatan: 'Pegawai Keselamatan Sinaran', organisasi: 'Institut Kajian Atom', tarikh_mula: '2019-09-01', dos_terkumpul: 5.2, had_dos: 20.0, status: 'aktif', telefon: '011-2345678', email: 'rania@ika.gov.my', kategori: 'Kategori B' },
  { id: 'PS-005', nama: 'Selvam a/l Krishnan',       ic: '830415-10-7890', jawatan: 'Juruteknik Senior',    organisasi: 'Klinik Pakar Jaya',     tarikh_mula: '2016-04-22', dos_terkumpul: 14.1, had_dos: 20.0, status: 'tamat_kontrak', telefon: '014-5678901', email: 'selvam@kpj.my', kategori: 'Kategori A' },
]

// ─── Dose Records ─────────────────────────────────────────────────────────────
export const dosRecords = [
  { id: 'DOS-001', pekerjaid: 'PS-001', nama: 'Farizul Hafiz bin Osman', tarikh_mula: '2024-01-01', tarikh_tamat: '2024-01-31', dos_hp10: 1.2, dos_hp007: 0.8, dos_hp3: 0.3, jenis_dosimeter: 'TLD', pembaca: 'MINT', status: 'disahkan' },
  { id: 'DOS-002', pekerjaid: 'PS-001', nama: 'Farizul Hafiz bin Osman', tarikh_mula: '2023-12-01', tarikh_tamat: '2023-12-31', dos_hp10: 0.9, dos_hp007: 0.6, dos_hp3: 0.2, jenis_dosimeter: 'TLD', pembaca: 'MINT', status: 'disahkan' },
  { id: 'DOS-003', pekerjaid: 'PS-002', nama: 'Nor Hidayah binti Samat', tarikh_mula: '2024-01-01', tarikh_tamat: '2024-01-31', dos_hp10: 0.4, dos_hp007: 0.3, dos_hp3: 0.1, jenis_dosimeter: 'OSL', pembaca: 'MINT', status: 'disahkan' },
  { id: 'DOS-004', pekerjaid: 'PS-003', nama: 'Gan Boon Huat',            tarikh_mula: '2024-01-01', tarikh_tamat: '2024-01-31', dos_hp10: 1.8, dos_hp007: 1.2, dos_hp3: 0.5, jenis_dosimeter: 'TLD', pembaca: 'MINT', status: 'dalam_proses' },
  { id: 'DOS-005', pekerjaid: 'PS-004', nama: 'Rania binti Abdul Rahman', tarikh_mula: '2024-01-01', tarikh_tamat: '2024-01-31', dos_hp10: 0.2, dos_hp007: 0.1, dos_hp3: 0.0, jenis_dosimeter: 'OSL', pembaca: 'MINT', status: 'disahkan' },
  { id: 'DOS-006', pekerjaid: 'PS-005', nama: 'Selvam a/l Krishnan',      tarikh_mula: '2024-01-01', tarikh_tamat: '2024-01-31', dos_hp10: 1.5, dos_hp007: 1.0, dos_hp3: 0.4, jenis_dosimeter: 'TLD', pembaca: 'MINT', status: 'disahkan' },
]

export const dosChartData = [
  { bulan: 'Jan 23', dos: 0.9 },
  { bulan: 'Feb 23', dos: 1.1 },
  { bulan: 'Mar 23', dos: 0.8 },
  { bulan: 'Apr 23', dos: 1.3 },
  { bulan: 'May 23', dos: 0.7 },
  { bulan: 'Jun 23', dos: 1.0 },
  { bulan: 'Jul 23', dos: 1.2 },
  { bulan: 'Aug 23', dos: 0.9 },
  { bulan: 'Sep 23', dos: 1.4 },
  { bulan: 'Oct 23', dos: 1.1 },
  { bulan: 'Nov 23', dos: 0.8 },
  { bulan: 'Dec 23', dos: 0.9 },
  { bulan: 'Jan 24', dos: 1.2 },
]

// ─── Documents ────────────────────────────────────────────────────────────────
export const documents = [
  { id: 'DOC-001', tajuk: 'Pelan Keselamatan Sinaran 2024',    kategori: 'Keselamatan',   organisasi: 'Hospital KL',        tarikh_muat_naik: '2024-01-15', saiz: '2.4 MB', format: 'PDF', status: 'disahkan', dimuat_naik_oleh: 'Siti Noraini' },
  { id: 'DOC-002', tajuk: 'Laporan Pemantauan Bulanan - Jan',  kategori: 'Laporan',       organisasi: 'Nuclear Tech',       tarikh_muat_naik: '2024-02-05', saiz: '1.8 MB', format: 'PDF', status: 'menunggu', dimuat_naik_oleh: 'Gan Boon Huat' },
  { id: 'DOC-003', tajuk: 'Sijil Kalibrasi Dosimeter 2024',    kategori: 'Sijil',         organisasi: 'MINT',               tarikh_muat_naik: '2024-01-20', saiz: '0.5 MB', format: 'PDF', status: 'disahkan', dimuat_naik_oleh: 'Haslinda Sulaiman' },
  { id: 'DOC-004', tajuk: 'Prosedur Operasi Standard v3.1',    kategori: 'SOP',           organisasi: 'ATOM',               tarikh_muat_naik: '2024-01-10', saiz: '3.2 MB', format: 'DOCX', status: 'disahkan', dimuat_naik_oleh: 'Ahmad Farid' },
  { id: 'DOC-005', tajuk: 'Rekod Latihan Keselamatan Q4 2023', kategori: 'Latihan',       organisasi: 'Institut Kajian Atom', tarikh_muat_naik: '2024-01-30', saiz: '1.1 MB', format: 'XLSX', status: 'disahkan', dimuat_naik_oleh: 'Rania Abdul Rahman' },
]

// ─── Audit Logs ───────────────────────────────────────────────────────────────
export const auditLogs = [
  { id: 'LOG-001', masa: '2024-02-20 09:15:32', pengguna: 'ahmad.farid@atom.gov.my', modul: 'Log Masuk',            tindakan: 'LOGIN',          perihalan: 'Log masuk berjaya',                          ip: '10.10.1.45',  severity: 'info' },
  { id: 'LOG-002', masa: '2024-02-20 09:18:10', pengguna: 'siti.noraini@atom.gov.my', modul: 'Perlesenan',         tindakan: 'CREATE',         perihalan: 'Permohonan baru PL-2024-008 dicipta',        ip: '10.10.1.67',  severity: 'info' },
  { id: 'LOG-003', masa: '2024-02-20 09:22:45', pengguna: 'ahmad.farid@atom.gov.my', modul: 'Pengurusan Pengguna', tindakan: 'UPDATE',         perihalan: 'Peranan pengguna ID-009 dikemaskini',        ip: '10.10.1.45',  severity: 'warning' },
  { id: 'LOG-004', masa: '2024-02-20 09:35:00', pengguna: 'zulkifli@atom.gov.my',    modul: 'Perlesenan',         tindakan: 'APPROVE',        perihalan: 'Permohonan PL-2024-002 diluluskan',          ip: '10.10.1.88',  severity: 'info' },
  { id: 'LOG-005', masa: '2024-02-20 09:55:12', pengguna: 'haslinda@atom.gov.my',    modul: 'Dos',                tindakan: 'UPLOAD',         perihalan: 'Data dos DOS-2024-004 dimuat naik',          ip: '10.10.1.72',  severity: 'info' },
  { id: 'LOG-006', masa: '2024-02-20 10:02:33', pengguna: 'system@atom.gov.my',      modul: 'Sistem',             tindakan: 'ERROR',          perihalan: 'Kegagalan sambungan API MyDigital ID',       ip: '127.0.0.1',   severity: 'error' },
  { id: 'LOG-007', masa: '2024-02-20 10:15:08', pengguna: 'siti.noraini@atom.gov.my', modul: 'Dokumen',           tindakan: 'DOWNLOAD',       perihalan: 'Muat turun DOC-004 Prosedur Operasi Standard', ip: '10.10.1.67', severity: 'info' },
  { id: 'LOG-008', masa: '2024-02-20 10:30:00', pengguna: 'ahmad.farid@atom.gov.my', modul: 'Pengguna',           tindakan: 'DELETE',         perihalan: 'Akaun pengguna ID-012 dinyahaktifkan',       ip: '10.10.1.45',  severity: 'warning' },
  { id: 'LOG-009', masa: '2024-02-20 11:00:45', pengguna: 'system@atom.gov.my',      modul: 'Integrasi',          tindakan: 'SYNC',           perihalan: 'Sinkronisasi data JKDM berjaya (142 rekod)', ip: '127.0.0.1',   severity: 'info' },
  { id: 'LOG-010', masa: '2024-02-20 11:20:00', pengguna: 'zulkifli@atom.gov.my',    modul: 'Laporan',            tindakan: 'EXPORT',         perihalan: 'Laporan statistik Q1 2024 dieksport (PDF)',  ip: '10.10.1.88',  severity: 'info' },
]

// ─── Dashboard KPIs ───────────────────────────────────────────────────────────
export const dashboardKPIs = {
  totalPermohonan: 142,
  dalamProses: 38,
  diluluskan: 89,
  ditolak: 15,
  perlesenanAktif: 327,
  pekerjaSinaran: 1248,
}

export const monthlyTrend = [
  { bulan: 'Sep', permohonan: 18, diluluskan: 14, ditolak: 2 },
  { bulan: 'Okt', permohonan: 22, diluluskan: 17, ditolak: 3 },
  { bulan: 'Nov', permohonan: 19, diluluskan: 15, ditolak: 2 },
  { bulan: 'Dis', permohonan: 25, diluluskan: 20, ditolak: 3 },
  { bulan: 'Jan', permohonan: 30, diluluskan: 24, ditolak: 4 },
  { bulan: 'Feb', permohonan: 28, diluluskan: 0,  ditolak: 1 },
]

export const categoryDistribution = [
  { name: 'Perubatan',    value: 45, color: '#4f46e5' },
  { name: 'Industri',     value: 25, color: '#818cf8' },
  { name: 'Penyelidikan', value: 18, color: '#3b82f6' },
  { name: 'Diagnostik',   value: 12, color: '#10b981' },
]

export const recentActivity = [
  { masa: '09:18', pengguna: 'Siti Noraini', tindakan: 'Permohonan baru dicipta', ref: 'PL-2024-008', jenis: 'create' },
  { masa: '09:35', pengguna: 'Mohd Zulkifli', tindakan: 'Permohonan diluluskan', ref: 'PL-2024-002', jenis: 'approve' },
  { masa: '09:55', pengguna: 'Haslinda Sulaiman', tindakan: 'Data dos dimuat naik', ref: 'DOS-2024-004', jenis: 'upload' },
  { masa: '10:15', pengguna: 'Siti Noraini', tindakan: 'Dokumen dimuat turun', ref: 'DOC-004', jenis: 'download' },
  { masa: '10:30', pengguna: 'Ahmad Farid', tindakan: 'Akaun dinyahaktifkan', ref: 'USR-012', jenis: 'delete' },
]

// ─── API Integrations ─────────────────────────────────────────────────────────
export const apiIntegrations = [
  { id: 'JKDM',        name: 'JKDM (Kastam)',            description: 'Jabatan Kastam Diraja Malaysia',               status: 'connected',     lastSync: '2024-02-20 11:00', version: 'v2.3', endpoint: 'https://api.customs.gov.my/v2', uptime: '99.8%', requests: 1842 },
  { id: 'MOF',         name: 'MOF (Kewangan)',            description: 'Kementerian Kewangan Malaysia',                status: 'connected',     lastSync: '2024-02-20 10:45', version: 'v1.8', endpoint: 'https://api.treasury.gov.my/v1', uptime: '99.5%', requests: 423 },
  { id: 'MITI',        name: 'MITI (Perdagangan)',        description: 'Kementerian Pelaburan, Perdagangan & Industri', status: 'connected',     lastSync: '2024-02-20 09:30', version: 'v3.0', endpoint: 'https://api.miti.gov.my/v3', uptime: '99.1%', requests: 287 },
  { id: 'ANM',         name: 'ANM (Arkib Negara)',        description: 'Arkib Negara Malaysia',                        status: 'disconnected',  lastSync: '2024-02-19 15:20', version: 'v1.2', endpoint: 'https://api.arkib.gov.my/v1', uptime: '87.3%', requests: 56 },
  { id: 'POS_DIGICERT', name: 'Pos Digicert',            description: 'Perkhidmatan Sijil Digital Pos Malaysia',      status: 'connected',     lastSync: '2024-02-20 10:00', version: 'v4.1', endpoint: 'https://api.posdigicert.com.my/v4', uptime: '99.9%', requests: 3201 },
  { id: 'MYDIGITAL_ID', name: 'MyDigital ID',            description: 'Platform Identiti Digital Kebangsaan',         status: 'error',         lastSync: '2024-02-20 10:02', version: 'v2.0', endpoint: 'https://api.mydigitalid.gov.my/v2', uptime: '95.2%', requests: 612 },
]

// ─── Notifications ────────────────────────────────────────────────────────────
export const notifications = [
  { id: 1, tajuk: 'Permohonan baru menunggu semakan',     masa: '5 min lalu',   jenis: 'info',    dibaca: false },
  { id: 2, tajuk: 'Dos pekerja PS-003 hampir had',        masa: '1 jam lalu',   jenis: 'warning', dibaca: false },
  { id: 3, tajuk: 'Sambungan MyDigital ID gagal',         masa: '2 jam lalu',   jenis: 'error',   dibaca: false },
  { id: 4, tajuk: 'Laporan bulanan sedia untuk eksport',  masa: '3 jam lalu',   jenis: 'info',    dibaca: true  },
  { id: 5, tajuk: 'Lesen PL-2024-002 telah diluluskan',  masa: 'Semalam',      jenis: 'success', dibaca: true  },
]

// ─── HR / Sumber Manusia ──────────────────────────────────────────────────────
export const kakitanganList = [
  { id: 'HR-001', nama: 'Ahmad Farid bin Hassan',   jawatan: 'Pegawai Teknologi Maklumat F52', gred: 'F52', unit: 'IT & Sistem',     tarikh_lantik: '2015-03-01', status: 'tetap',    email: 'ahmad.farid@atom.gov.my' },
  { id: 'HR-002', nama: 'Siti Noraini binti Razak', jawatan: 'Pegawai Sains S41',              gred: 'S41', unit: 'Perlesenan',      tarikh_lantik: '2018-07-01', status: 'tetap',    email: 'siti.noraini@atom.gov.my' },
  { id: 'HR-003', nama: 'Mohd Zulkifli bin Ismail', jawatan: 'Ketua Unit (S48)',               gred: 'S48', unit: 'Perlesenan',      tarikh_lantik: '2010-01-15', status: 'tetap',    email: 'zulkifli@atom.gov.my' },
  { id: 'HR-004', nama: 'Nurul Aina binti Azman',   jawatan: 'Pegawai Kewangan W41',           gred: 'W41', unit: 'Kewangan',        tarikh_lantik: '2020-04-01', status: 'tetap',    email: 'nurul.aina@atom.gov.my' },
  { id: 'HR-005', nama: 'Haslinda binti Sulaiman',  jawatan: 'Pegawai Sains S41',              gred: 'S41', unit: 'Dos & Radiologi', tarikh_lantik: '2017-09-01', status: 'kontrak',  email: 'haslinda@atom.gov.my' },
]

// ─── Complaints / Aduan ───────────────────────────────────────────────────────
export const aduanList = [
  { id: 'ADU-001', tajuk: 'Sinaran berlebihan di tapak industri',   pengadu: 'Ramli bin Salleh',   tarikh: '2024-02-10', status: 'dalam_proses', keutamaan: 'tinggi',    tindakan: 'Sedang disiasat oleh Haslinda Sulaiman' },
  { id: 'ADU-002', tajuk: 'Peralatan radiologi tidak berpagar',     pengadu: 'Orang Awam (anon)',  tarikh: '2024-02-12', status: 'selesai',      keutamaan: 'sederhana', tindakan: 'Telah diselesaikan pada 2024-02-15' },
  { id: 'ADU-003', tajuk: 'Pekerja tidak memakai dosimeter',        pengadu: 'Dr. Kamal Ibrahim',  tarikh: '2024-02-15', status: 'menunggu',     keutamaan: 'tinggi',    tindakan: 'Menunggu penugasan pegawai' },
  { id: 'ADU-004', tajuk: 'Pelupusan bahan radioaktif haram',       pengadu: 'Jabatan Alam Sekitar', tarikh: '2024-02-18', status: 'dalam_proses', keutamaan: 'kritikal', tindakan: 'Siasatan lapangan dijadual 22 Feb' },
]

// ─── System Parameters ────────────────────────────────────────────────────────
export const systemParams = [
  { id: 'PARAM-001', kategori: 'Had Dos',         kunci: 'DOS_HAD_TAHUNAN',      nilai: '20',     unit: 'mSv/tahun', keterangan: 'Had dos efektif tahunan untuk pekerja sinaran',  dikemaskini: '2024-01-01', oleh: 'Ahmad Farid' },
  { id: 'PARAM-002', kategori: 'Had Dos',         kunci: 'DOS_HAD_5_TAHUN',      nilai: '100',    unit: 'mSv/5 tahun', keterangan: 'Had dos terkumpul 5 tahun',                   dikemaskini: '2024-01-01', oleh: 'Ahmad Farid' },
  { id: 'PARAM-003', kategori: 'Sesi',            kunci: 'SESSION_TIMEOUT',      nilai: '30',     unit: 'minit',     keterangan: 'Tempoh tamat sesi tidak aktif',                  dikemaskini: '2024-01-15', oleh: 'Ahmad Farid' },
  { id: 'PARAM-004', kategori: 'Notifikasi',      kunci: 'EMAIL_NOTIF_ENABLED',  nilai: 'true',   unit: 'boolean',   keterangan: 'Aktifkan pemberitahuan e-mel',                   dikemaskini: '2024-01-15', oleh: 'Ahmad Farid' },
  { id: 'PARAM-005', kategori: 'Fail',            kunci: 'MAX_UPLOAD_SIZE',      nilai: '10',     unit: 'MB',        keterangan: 'Saiz maksimum fail yang boleh dimuat naik',       dikemaskini: '2024-02-01', oleh: 'Ahmad Farid' },
  { id: 'PARAM-006', kategori: 'Perlesenan',      kunci: 'LESEN_TEMPOH_INGATAN', nilai: '30',     unit: 'hari',      keterangan: 'Hari amaran sebelum lesen tamat tempoh',          dikemaskini: '2024-01-01', oleh: 'Ahmad Farid' },
]
