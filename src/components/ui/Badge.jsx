import clsx from 'clsx'
import { getStatusColor, getStatusLabel } from '../../utils/helpers'

export default function Badge({ status, label, className, dot = false }) {
  const text = label ?? getStatusLabel(status)
  const colorClass = getStatusColor(status)

  return (
    <span className={clsx('inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium', colorClass, className)}>
      {dot && <span className="w-1.5 h-1.5 rounded-full bg-current opacity-70" />}
      {text}
    </span>
  )
}

export function SeverityBadge({ severity, className }) {
  const map = {
    info:    { cls: 'bg-blue-100 text-blue-800',   label: 'Info' },
    warning: { cls: 'bg-yellow-100 text-yellow-800', label: 'Amaran' },
    error:   { cls: 'bg-red-100 text-red-800',     label: 'Ralat' },
    success: { cls: 'bg-green-100 text-green-800', label: 'Berjaya' },
  }
  const { cls, label } = map[severity] ?? map.info
  return (
    <span className={clsx('inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium', cls, className)}>
      {label}
    </span>
  )
}

export function PriorityBadge({ priority, className }) {
  const map = {
    kritikal: 'bg-red-100 text-red-800',
    tinggi:   'bg-orange-100 text-orange-800',
    sederhana:'bg-yellow-100 text-yellow-800',
    rendah:   'bg-blue-100 text-blue-800',
  }
  const labels = { kritikal: 'Kritikal', tinggi: 'Tinggi', sederhana: 'Sederhana', rendah: 'Rendah' }
  return (
    <span className={clsx('inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium', map[priority] ?? 'bg-gray-100 text-gray-600', className)}>
      {labels[priority] ?? priority}
    </span>
  )
}
