import type { Supercomputer } from '../../types'

interface SupercomputerCardProps {
  record: Supercomputer
  onEdit: (record: Supercomputer) => void
  onDelete: (id?: number) => void
}

function SupercomputerCard({ record, onEdit, onDelete }: SupercomputerCardProps) {
  return (
    <article className="rounded-3xl border border-slate-100 bg-gradient-to-br from-white to-slate-50 p-4 shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">{record.country}</p>
          <h3 className="text-2xl font-semibold text-brand-dark">{record.name}</h3>
        </div>
        <span className="rounded-full bg-brand-light/70 px-3 py-1 text'md font-semibold text-brand-dark">
          {record.operating_system}
        </span>
      </div>

      <dl className="mt-4 grid grid-cols-2 gap-4 text-base text-slate-600">
        <div>
          <dt className="text-sm uppercase tracking-wide text-slate-400">Núcleos</dt>
          <dd className="font-semibold">{record.cores.toLocaleString()}</dd>
        </div>
        <div>
          <dt className="text-sm uppercase tracking-wide text-slate-400">RAM</dt>
          <dd className="font-semibold">{record.ram.toLocaleString()} TB</dd>
        </div>
        <div>
          <dt className="text-sm uppercase tracking-wide text-slate-400">Almacenamiento</dt>
          <dd className="font-semibold">{record.storage.toLocaleString()} TB</dd>
        </div>
        <div>
          <dt className="text-sm uppercase tracking-wide text-slate-400">Teraflops</dt>
          <dd className="font-semibold">{record.teraflops}</dd>
        </div>
      </dl>

      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => onEdit(record)}
          className="inline-flex items-center gap-2 rounded-full border border-brand/30 bg-white px-5 py-2 text-sm font-semibold text-brand shadow-sm"
        >
          <svg
            className="h-4 w-4"
            aria-hidden="true"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.8}
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M16.862 4.487a1.5 1.5 0 0 1 2.121 0l.53.53a1.5 1.5 0 0 1 0 2.121L8.75 19.922l-4.243 1.061L5.57 16.74z"
            />
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 5.6l2.65 2.65" />
          </svg>
          Editar
        </button>
        <button
          type="button"
          onClick={() => onDelete(record.id)}
          className="inline-flex items-center gap-2 rounded-full bg-red-500/90 px-5 py-2 text-sm font-semibold text-white shadow hover:bg-red-500"
        >
          <svg
            className="h-4 w-4"
            aria-hidden="true"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.8}
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4.5 7.5h15M9 7.5V5.25h6V7.5M7.5 7.5v11.25A1.5 1.5 0 0 0 9 20.25h6a1.5 1.5 0 0 0 1.5-1.5V7.5"
            />
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 11.25v5.25M13.5 11.25v5.25" />
          </svg>
          Eliminar
        </button>
      </div>
    </article>
  )
}

export default SupercomputerCard

