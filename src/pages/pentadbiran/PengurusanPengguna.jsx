import { useState, useEffect } from 'react'
import { Plus, Edit2, UserX, Shield } from 'lucide-react'
import { PageHeader } from '../../components/layout/Layout'
import Table, { TableToolbar, SearchInput } from '../../components/ui/Table'
import Badge from '../../components/ui/Badge'
import Button from '../../components/ui/Button'
import Modal, { ConfirmModal } from '../../components/ui/Modal'
import { FormGroup, Input, Select, FormGrid, FormSection } from '../../components/ui/FormInput'
import { getUsers, updateUserRole } from '../../services/mockApi'
import { ROLE_LABELS } from '../../data/rbacConfig'
import { formatDate } from '../../utils/helpers'

export default function PengurusanPengguna() {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [editUser, setEditUser] = useState(null)
  const [addOpen, setAddOpen] = useState(false)
  const [deactivateTarget, setDeactivateTarget] = useState(null)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    getUsers().then(d => { setData(d); setLoading(false) })
  }, [])

  async function handleSaveRole(id, role) {
    setSaving(true)
    await updateUserRole(id, role)
    setData(prev => prev.map(u => u.id === id ? { ...u, role } : u))
    setSaving(false)
    setEditUser(null)
  }

  const filtered = data.filter(u =>
    !search ||
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase())
  )

  const columns = [
    { key: 'id', label: '#', render: (_, __, i) => i + 1, className: 'w-10' },
    {
      key: 'name', label: 'Nama Pengguna', render: (v, row) => (
        <div>
          <p className="font-medium text-gray-900">{v}</p>
          <p className="text-xs text-gray-400">{row.email}</p>
        </div>
      )
    },
    { key: 'unit', label: 'Unit' },
    { key: 'role', label: 'Peranan', render: v => (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-700">
        <Shield className="w-3 h-3" />{ROLE_LABELS[v]}
      </span>
    )},
    { key: 'status', label: 'Status', render: v => <Badge status={v} dot /> },
    { key: 'lastLogin', label: 'Log Masuk Terakhir', render: v => <span className="text-xs">{v}</span> },
    { key: 'actions', label: '', render: (_, row) => (
      <div className="flex items-center gap-2">
        <Button size="xs" variant="ghost" icon={Edit2} onClick={() => setEditUser({ ...row })}>Edit</Button>
        <Button size="xs" variant="danger" icon={UserX} onClick={() => setDeactivateTarget(row)}>Nyahaktif</Button>
      </div>
    )},
  ]

  return (
    <div className="page-container">
      <PageHeader
        title="Pengurusan Pengguna & Peranan"
        subtitle="Urus akaun pengguna dan penugasan peranan akses sistem."
        actions={<Button icon={Plus} onClick={() => setAddOpen(true)}>Tambah Pengguna</Button>}
      />

      {/* Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {Object.entries(ROLE_LABELS).map(([role, label]) => (
          <div key={role} className="card p-4">
            <p className="text-xs text-gray-500">{label}</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">{data.filter(u => u.role === role).length}</p>
          </div>
        ))}
      </div>

      <div className="card">
        <div className="p-4 border-b border-gray-50">
          <TableToolbar>
            <SearchInput value={search} onChange={setSearch} placeholder="Cari nama atau e-mel..." />
            <span className="ml-auto text-xs text-gray-400">{filtered.length} pengguna</span>
          </TableToolbar>
        </div>
        <Table
          columns={columns}
          data={filtered.map((r, i) => ({ ...r, _i: i }))}
          loading={loading}
          emptyMessage="Tiada pengguna dijumpai."
        />
      </div>

      {/* Edit Modal */}
      <Modal
        open={!!editUser}
        onClose={() => setEditUser(null)}
        title="Edit Pengguna"
        size="md"
        footer={
          <>
            <Button variant="secondary" onClick={() => setEditUser(null)}>Batal</Button>
            <Button loading={saving} onClick={() => handleSaveRole(editUser.id, editUser.role)}>Simpan</Button>
          </>
        }
      >
        {editUser && (
          <div className="space-y-4">
            <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
              <div className="w-12 h-12 rounded-xl bg-indigo-700 flex items-center justify-center text-white text-lg font-bold">{editUser.name.charAt(0)}</div>
              <div>
                <p className="font-semibold text-gray-900">{editUser.name}</p>
                <p className="text-sm text-gray-500">{editUser.email}</p>
              </div>
            </div>
            <FormGrid cols={2}>
              <FormGroup label="Nama Penuh">
                <Input value={editUser.name} onChange={e => setEditUser(p => ({ ...p, name: e.target.value }))} />
              </FormGroup>
              <FormGroup label="E-mel">
                <Input value={editUser.email} type="email" onChange={e => setEditUser(p => ({ ...p, email: e.target.value }))} />
              </FormGroup>
              <FormGroup label="Unit">
                <Input value={editUser.unit} onChange={e => setEditUser(p => ({ ...p, unit: e.target.value }))} />
              </FormGroup>
              <FormGroup label="Peranan">
                <Select value={editUser.role} onChange={e => setEditUser(p => ({ ...p, role: e.target.value }))}>
                  {Object.entries(ROLE_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
                </Select>
              </FormGroup>
              <FormGroup label="Status">
                <Select value={editUser.status} onChange={e => setEditUser(p => ({ ...p, status: e.target.value }))}>
                  <option value="aktif">Aktif</option>
                  <option value="tidak_aktif">Tidak Aktif</option>
                </Select>
              </FormGroup>
            </FormGrid>
          </div>
        )}
      </Modal>

      {/* Add User Modal */}
      <Modal open={addOpen} onClose={() => setAddOpen(false)} title="Tambah Pengguna Baru" size="md"
        footer={<><Button variant="secondary" onClick={() => setAddOpen(false)}>Batal</Button><Button onClick={() => setAddOpen(false)}>Simpan</Button></>}
      >
        <div className="space-y-4">
          <FormGrid cols={2}>
            <FormGroup label="Nama Penuh" required><Input placeholder="Nama penuh" /></FormGroup>
            <FormGroup label="No. Kad Pengenalan" required><Input placeholder="XXXXXX-XX-XXXX" /></FormGroup>
            <FormGroup label="E-mel" required><Input type="email" placeholder="e-mel@domain.my" /></FormGroup>
            <FormGroup label="No. Telefon"><Input placeholder="01X-XXXXXXX" /></FormGroup>
            <FormGroup label="Unit / Jabatan"><Input placeholder="Unit" /></FormGroup>
            <FormGroup label="Peranan" required>
              <Select><option value="">-- Pilih Peranan --</option>{Object.entries(ROLE_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</Select>
            </FormGroup>
          </FormGrid>
          <p className="text-xs text-gray-400">Kata laluan sementara akan dihantar ke e-mel pengguna.</p>
        </div>
      </Modal>

      {/* Deactivate Confirm */}
      <ConfirmModal
        open={!!deactivateTarget}
        onClose={() => setDeactivateTarget(null)}
        onConfirm={() => { setData(prev => prev.map(u => u.id === deactivateTarget.id ? { ...u, status: 'tidak_aktif' } : u)); setDeactivateTarget(null) }}
        title="Nyahaktifkan Pengguna"
        message={`Adakah anda pasti mahu nyahaktifkan akaun ${deactivateTarget?.name}? Pengguna tidak akan dapat log masuk selepas ini.`}
        confirmLabel="Nyahaktifkan"
      />
    </div>
  )
}
