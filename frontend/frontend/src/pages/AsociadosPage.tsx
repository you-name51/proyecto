import AsociadosTable from "../components/AsociadosTable";
import { useAsociados } from "../hooks/useAsociados";
import { updateEstadoPipeline } from "../services/api";

const API_URL =
  "https://coavancol-app-backend-tdouz6cffa-uc.a.run.app";

export default function AsociadosPage() {

  // El hook SOLO recibe la URL → no más argumentos
  const {
    asociados,
    loading,
    error,
    filtro,
    setFiltro,
    search,
    setSearch,
    total,
  } = useAsociados();

  async function handleChangeEstado(id: string, nuevoEstado: string) {
    try {
      const res = await updateEstadoPipeline(API_URL, id, nuevoEstado);

      if (!res.ok) {
        alert(" Error: " + (res.message || "Desconocido"));
      } else {
        alert("Estado actualizado correctamente");
      }
    } catch (e) {
      alert(" Error en la petición");
    }
  }

  const estados = [
    "Todos",
    "Prospecto",
    "Expediente en Construcción",
    "Pendiente Jurídico",
    "Pendiente Cierre de Crédito",
  ];

  return (
    <div className="container">
      <h1>Listado de Asociados ({total})</h1>

      <div style={{ margin: "12px 0" }}>
        <label>
          Buscar:{" "}
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Nombre o identificación"
          />
        </label>

        <label style={{ marginLeft: 12 }}>
          Estado:
          <select value={filtro} onChange={(e) => setFiltro(e.target.value)}>
            {estados.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </label>
      </div>

      {loading && <div>Cargando...</div>}
      {error && <div style={{ color: "red" }}>Error: {error}</div>}

      {!loading && !error && (
        <AsociadosTable
          data={asociados}
          onChangeEstado={handleChangeEstado}
        />
      )}
    </div>
  );
};
