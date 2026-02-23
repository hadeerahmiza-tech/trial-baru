import clsx from 'clsx'

export function FormGroup({ label, htmlFor, required, error, hint, children, className }) {
  return (
    <div className={clsx('space-y-1.5', className)}>
      {label && (
        <label htmlFor={htmlFor} className="block text-sm font-medium text-gray-700">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      {children}
      {hint && !error && <p className="text-xs text-gray-400">{hint}</p>}
      {error && <p className="text-xs text-red-600">{error}</p>}
    </div>
  )
}

const inputBase = 'w-full px-3 py-2.5 text-sm border rounded-lg transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-indigo-200 focus:border-indigo-500 disabled:bg-gray-50 disabled:cursor-not-allowed placeholder-gray-400'

export function Input({ className, error, ...props }) {
  return (
    <input
      className={clsx(inputBase, error ? 'border-red-400' : 'border-gray-200', className)}
      {...props}
    />
  )
}

export function Textarea({ className, error, rows = 4, ...props }) {
  return (
    <textarea
      rows={rows}
      className={clsx(inputBase, 'resize-y', error ? 'border-red-400' : 'border-gray-200', className)}
      {...props}
    />
  )
}

export function Select({ className, error, children, ...props }) {
  return (
    <select
      className={clsx(inputBase, error ? 'border-red-400' : 'border-gray-200', className)}
      {...props}
    >
      {children}
    </select>
  )
}

export function FileUpload({ label = 'Pilih fail atau seret ke sini', accept, onChange, className }) {
  return (
    <label className={clsx('flex flex-col items-center justify-center gap-2 border-2 border-dashed border-gray-200 rounded-xl p-8 cursor-pointer hover:border-indigo-400 hover:bg-indigo-50 transition-colors', className)}>
      <svg className="w-10 h-10 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
      </svg>
      <div className="text-center">
        <p className="text-sm font-medium text-indigo-600">{label}</p>
        <p className="text-xs text-gray-400 mt-1">PDF, DOCX, XLSX, JPEG (maks. 10MB)</p>
      </div>
      <input type="file" accept={accept} onChange={onChange} className="hidden" />
    </label>
  )
}

export function FormSection({ title, description, children, className }) {
  return (
    <div className={clsx('space-y-4', className)}>
      {(title || description) && (
        <div className="pb-3 border-b border-gray-100">
          {title && <h3 className="text-base font-semibold text-gray-900">{title}</h3>}
          {description && <p className="text-sm text-gray-500 mt-0.5">{description}</p>}
        </div>
      )}
      {children}
    </div>
  )
}

export function FormGrid({ cols = 2, children, className }) {
  const colMap = { 1: 'grid-cols-1', 2: 'grid-cols-1 md:grid-cols-2', 3: 'grid-cols-1 md:grid-cols-3' }
  return (
    <div className={clsx('grid gap-4', colMap[cols] ?? colMap[2], className)}>
      {children}
    </div>
  )
}
