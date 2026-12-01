import type { DashboardCompras } from './types'

export function VolumenCompras({ mesas, proveedores }: DashboardCompras) {
  const sinCantidad = mesas.reduce((total, mesa) => total + mesa.sin_cantidad, 0)
  const panel = 'rounded-xl border border-border bg-surface p-5'
  return <div className="grid gap-4 lg:grid-cols-2">
    <section className={panel}>
      <h2 className="font-semibold">Volumen por mesa</h2>
      <p className="my-3 text-sm text-muted">Revisadas incluye las facturas pendientes de cierre y las cerradas.</p>
      <div className="overflow-x-auto"><table className="w-full text-right text-sm tabular-nums">
        <thead className="border-b border-border text-xs text-muted"><tr>
          <th className="py-2 text-left">Mesa</th><th>Asignadas</th><th>Revisadas</th><th>Artículos revisados</th>
        </tr></thead>
        <tbody>{[1,2,3,4,5].map(id => {
          const mesa = mesas.find(row => row.mesa_id === id)
          return <tr key={id} className="border-b border-border">
            <th className="py-3 text-left font-medium">Mesa {id}</th>
            <td>{mesa?.asignadas ?? 0}</td><td>{mesa?.revisadas ?? 0}</td>
            <td>{(mesa?.articulos ?? 0).toLocaleString('es-CO')}</td>
          </tr>
        })}</tbody>
      </table></div>
      {sinCantidad > 0 && <p className="mt-3 text-xs text-muted">Facturas revisadas sin cantidad de artículos registrada: {sinCantidad}.</p>}
    </section>
    <section className={panel}>
      <h2 className="font-semibold">Proveedores con más facturas</h2>
      <p className="my-3 text-sm text-muted">Los diez primeros por facturas asignadas en el período seleccionado.</p>
      {!proveedores.length && <p className="text-sm text-muted">Sin facturas en este período.</p>}
      <ol className="space-y-3">{proveedores.map(p => <li key={p.proveedor_id}>
        <div className="flex justify-between gap-3 text-sm"><span>{p.nombre}</span><strong>{p.facturas}</strong></div>
        <div aria-hidden className="mt-1 h-2 rounded-full bg-subtle"><div className="h-full rounded-full bg-accent" style={{width: (100 * p.facturas / proveedores[0].facturas) + '%'}}/></div>
      </li>)}</ol>
    </section>
  </div>
}
