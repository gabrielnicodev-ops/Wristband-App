export type HistoryItem = {
  id: string;
  fecha: string;
  paciente: string;
  dni: string;
  tipo: string;   // CODE128 | CODE39 | EAN13 | QR
  valor: string;  // por ej: "DNI 123... FN 01-01-1990"
  hospital: string;
};

export default function History({ items }: { items: HistoryItem[] }) {
  return (
    <div className="card shadow-sm h-100">
      <div className="card-body d-flex flex-column">
        <h2 className="h6 mb-3">Histórico de impresiones</h2>
        <div className="table-responsive">
          <table className="table table-sm align-middle">
            <thead>
              <tr><th>Fecha</th><th>Paciente</th><th>DNI</th><th>Tipo</th><th>Valor</th></tr>
            </thead>
            <tbody>
              {items.map(r => (
                <tr key={r.id}>
                  <td>{r.fecha}</td>
                  <td>{r.paciente}</td>
                  <td>{r.dni}</td>
                  <td>{r.tipo}</td>
                  <td className="text-muted">{r.valor}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-auto small text-muted">* Datos de ejemplo.</div>
      </div>
    </div>
  );
}
