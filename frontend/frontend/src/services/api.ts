export async function updateEstadoPipeline(apiUrl: string, asociadoId: string, nuevoEstado: string) {
  const res = await fetch(apiUrl + "/updateEstadoPipeline", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ asociadoId, nuevoEstado })
  });
  return res.json();
}
