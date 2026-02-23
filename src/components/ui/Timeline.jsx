import clsx from 'clsx'
import { Check, Clock, X, AlertCircle } from 'lucide-react'

const stepVariants = {
  selesai:       { icon: Check,        bg: 'bg-green-500',    ring: 'ring-green-200' },
  aktif:         { icon: Clock,        bg: 'bg-indigo-600',   ring: 'ring-indigo-200' },
  dalam_proses:  { icon: Clock,        bg: 'bg-blue-500',     ring: 'ring-blue-200' },
  menunggu:      { icon: Clock,        bg: 'bg-gray-300',     ring: 'ring-gray-100' },
  ditolak:       { icon: X,            bg: 'bg-red-500',      ring: 'ring-red-200' },
  amaran:        { icon: AlertCircle,  bg: 'bg-yellow-500',   ring: 'ring-yellow-200' },
}

export default function Timeline({ steps }) {
  return (
    <ol className="relative space-y-0">
      {steps.map((step, i) => {
        const variant = stepVariants[step.status] ?? stepVariants.menunggu
        const Icon = variant.icon
        const isLast = i === steps.length - 1
        return (
          <li key={i} className="flex gap-4 pb-6 relative">
            {/* connector line */}
            {!isLast && (
              <div className="absolute left-[19px] top-10 bottom-0 w-0.5 bg-gray-200" />
            )}
            {/* circle */}
            <div className={clsx('relative z-10 flex shrink-0 items-center justify-center w-10 h-10 rounded-full ring-4', variant.bg, variant.ring)}>
              <Icon className="w-4 h-4 text-white" strokeWidth={2.5} />
            </div>
            {/* content */}
            <div className="flex-1 min-w-0 pt-1.5">
              <p className="text-sm font-semibold text-gray-900">{step.label}</p>
              {step.description && <p className="text-xs text-gray-500 mt-0.5">{step.description}</p>}
              {step.date && <p className="text-xs text-gray-400 mt-1">{step.date}</p>}
              {step.by && <p className="text-xs text-gray-400">{step.by}</p>}
            </div>
          </li>
        )
      })}
    </ol>
  )
}
