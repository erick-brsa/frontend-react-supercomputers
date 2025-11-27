import type { BaseSyntheticEvent } from 'react'
import type { FieldErrors, UseFormRegister } from 'react-hook-form'
import Field from '../common/Field'
import type { SupercomputerPayload } from '../../types'

interface SupercomputerFormModalProps {
  isOpen: boolean
  actionLabel: string
  onClose: () => void
  onSubmit: (e?: BaseSyntheticEvent) => Promise<void>
  register: UseFormRegister<SupercomputerPayload>
  errors: FieldErrors<SupercomputerPayload>
  isSubmitting: boolean
}

const inputClasses = (hasError: boolean) =>
  `w-full rounded-2xl border bg-white/70 px-4 py-3 text-sm font-medium text-brand-dark shadow-sm outline-none transition-all focus:ring-2 focus:ring-brand ${
    hasError ? 'border-red-400 ring-2 ring-red-300' : 'border-slate-200'
  }`

const numericFields: Array<{
  name: keyof Pick<SupercomputerPayload, 'cores' | 'ram' | 'storage' | 'teraflops'>
  label: string
  placeholder?: string
}> = [
  { name: 'cores', label: 'Núcleos' },
  { name: 'ram', label: 'RAM (TB)' },
  { name: 'storage', label: 'Almacenamiento (TB)' },
  { name: 'teraflops', label: 'Rendimiento (TFLOPS)' },
]

function SupercomputerFormModal({
  isOpen,
  actionLabel,
  onClose,
  onSubmit,
  register,
  errors,
  isSubmitting,
}: SupercomputerFormModalProps) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
      <div className="w-full max-w-2xl rounded-3xl bg-white p-6 shadow-2xl">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-brand">Formulario</p>
            <h2 className="text-2xl font-semibold text-brand-dark">{actionLabel} supercomputadora</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full bg-slate-100 px-3 py-1 text-sm font-semibold text-slate-600 hover:bg-slate-200"
          >
            Cerrar
          </button>
        </div>

        <form className="grid gap-4 sm:grid-cols-2" onSubmit={onSubmit}>
          <Field
            label="Nombre"
            error={errors.name?.message}
            input={
              <input
                {...register('name', { required: 'Este campo es obligatorio.' })}
                placeholder="Frontier"
                className={inputClasses(Boolean(errors.name))}
              />
            }
          />

          <Field
            label="País"
            error={errors.country?.message}
            input={
              <input
                {...register('country', { required: 'Este campo es obligatorio.' })}
                placeholder="Estados Unidos"
                className={inputClasses(Boolean(errors.country))}
              />
            }
          />

          {numericFields.map(({ name, label, placeholder }) => (
            <Field
              key={name}
              label={label}
              error={errors[name]?.message}
              input={
                <input
                  type="number"
                  inputMode="numeric"
                  min={1}
                  placeholder={placeholder}
                  {...register(name, {
                    required: 'Este campo es obligatorio.',
                    valueAsNumber: true,
                    min: { value: 1, message: 'Debe ser mayor a 0.' },
                  })}
                  className={inputClasses(Boolean(errors[name]))}
                />
              }
            />
          ))}

          <Field
            label="Sistema operativo"
            error={errors.operating_system?.message}
            className="sm:col-span-2"
            input={
              <input
                {...register('operating_system', {
                  required: 'Indica el sistema operativo.',
                })}
                placeholder="Linux"
                className={inputClasses(Boolean(errors.operating_system))}
              />
            }
          />

          <button
            type="submit"
            className="sm:col-span-2 inline-flex items-center justify-center rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-brand/90 disabled:cursor-not-allowed disabled:opacity-60"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Guardando…' : actionLabel}
          </button>
        </form>
      </div>
    </div>
  )
}

export default SupercomputerFormModal

