import type { Asociado } from "../types";

type Props = {
  data: Asociado[];
  onChangeEstado: (id: string, nuevoEstado: string) => Promise<void>;
};

const STATES = [
  "Prospecto",
  "Expediente en Construcción",
  "Pendiente Jurídico",
  "Pendiente Cierre de Crédito",
  "Pendiente Firma y Litivo",
  "Pendiente Revisión Abogado",
  "Cartera Activa",
  "Desembolsado/Finalizado",
];

export default function AsociadosTable({ data, onChangeEstado }: Props) {
    console.log("Primer asociado:", data[0]);


  return (
    <table>
      <thead>
        <tr>
          <th>Nombre</th>
          <th>Identificación</th>
          <th>Estado Pipeline</th>
          <th>Cambiar Estado</th>
        </tr>
      </thead>

      <tbody>
        {data.length === 0 ? (
          <tr>
            <td colSpan={4}>No hay datos</td>
          </tr>
        ) : (
          data.map((a) => (
            <tr key={a.id}>
              <td>{a.nombre}</td>
              <td>{a.identificacion ?? "-"}</td>
              <td>{a.estado_pipeline}</td>
              <td>
                <select
                  value={a.estado_pipeline}
                  onChange={(e) => onChangeEstado(a.id, e.target.value)}
                >
                  <option value="">-- cambiar --</option>
                  {STATES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  );
};

