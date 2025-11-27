import type { Supercomputer } from '../../types'
import SupercomputerCard from './SupercomputerCard'

interface SupercomputerListProps {
  items: Supercomputer[]
  loading: boolean
  onReload: () => void
  onEdit: (record: Supercomputer) => void
  onDelete: (id?: number) => void
}

function SupercomputerList({ items, loading, onReload, onEdit, onDelete }: SupercomputerListProps) {
  const renderContent = () => {
    if (loading) {
      return (
        <p className="rounded-2xl bg-brand-light/60 px-4 py-3 text-sm font-semibold text-brand-dark">
          Cargando datos…
        </p>
      )
    }

    if (items.length === 0) {
      return (
        <p className="rounded-2xl bg-slate-100 px-4 py-3 text-sm font-semibold text-slate-600">
          Aún no hay registros. Agrega la primera entrada.
        </p>
      )
    }

    return (
      <div className="grid gap-4 sm:grid-cols-2">
        {items.map((record) => (
          <SupercomputerCard key={record.id} record={record} onEdit={onEdit} onDelete={onDelete} />
        ))}
      </div>
    )
  }

  return (
    <section className="rounded-3xl bg-white/90 p-6 shadow-panel backdrop-blur">
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-brand">Inventario</p>
          <h2 className="text-xl font-semibold text-brand-dark">Supercomputadoras registradas</h2>
        </div>
        <button
          type="button"
          onClick={onReload}
          className="text-sm font-semibold text-brand underline-offset-4 hover:underline"
        >
          Recargar
        </button>
      </div>
      {renderContent()}
    </section>
  )
}

export default SupercomputerList

