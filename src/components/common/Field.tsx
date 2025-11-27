import type { ReactNode } from 'react'

interface FieldProps {
  label: string
  input: ReactNode
  error?: string
  className?: string
}

function Field({ label, input, error, className = '' }: FieldProps) {
  return (
    <label className={`flex flex-col gap-1 text-sm font-semibold text-brand-dark ${className}`}>
      {label}
      {input}
      {error && <span className="text-xs font-medium text-red-500">{error}</span>}
    </label>
  )
}

export default Field

