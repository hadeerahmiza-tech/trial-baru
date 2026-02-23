import {
  applications, tugasanList, pekerjaList, dosRecords,
  documents, auditLogs, users, aduanList, kakitanganList, systemParams
} from '../data/mockData.js'

const delay = (ms = 400) => new Promise(r => setTimeout(r, ms))

// ─── Applications ─────────────────────────────────────────────────────────────
export async function getApplications() {
  await delay()
  return [...applications]
}

export async function getApplicationById(id) {
  await delay()
  return applications.find(a => a.id === id) || null
}

export async function updateApplicationStatus(id, status) {
  await delay()
  const app = applications.find(a => a.id === id)
  if (app) app.status = status
  return app
}

// ─── Tugasan ──────────────────────────────────────────────────────────────────
export async function getTugasan() {
  await delay()
  return [...tugasanList]
}

export async function updateTugasanStatus(id, status) {
  await delay()
  const t = tugasanList.find(x => x.id === id)
  if (t) t.status = status
  return t
}

// ─── Pekerja ──────────────────────────────────────────────────────────────────
export async function getPekerja() {
  await delay()
  return [...pekerjaList]
}

export async function getPekerjaById(id) {
  await delay()
  return pekerjaList.find(p => p.id === id) || null
}

// ─── Dos Records ──────────────────────────────────────────────────────────────
export async function getDosRecords(pekerjaid = null) {
  await delay()
  if (pekerjaid) return dosRecords.filter(d => d.pekerjaid === pekerjaid)
  return [...dosRecords]
}

// ─── Documents ────────────────────────────────────────────────────────────────
export async function getDocuments() {
  await delay()
  return [...documents]
}

// ─── Audit Logs ───────────────────────────────────────────────────────────────
export async function getAuditLogs() {
  await delay()
  return [...auditLogs]
}

// ─── Users ────────────────────────────────────────────────────────────────────
export async function getUsers() {
  await delay()
  return [...users]
}

export async function updateUserRole(id, role) {
  await delay()
  const u = users.find(x => x.id === id)
  if (u) u.role = role
  return u
}

// ─── Aduan ────────────────────────────────────────────────────────────────────
export async function getAduan() {
  await delay()
  return [...aduanList]
}

// ─── Kakitangan ───────────────────────────────────────────────────────────────
export async function getKakitangan() {
  await delay()
  return [...kakitanganList]
}

// ─── System Parameters ────────────────────────────────────────────────────────
export async function getSystemParams() {
  await delay()
  return [...systemParams]
}
