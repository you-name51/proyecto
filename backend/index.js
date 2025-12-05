const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
app.use(cors());
app.use(bodyParser.json());

const STATES = [
  "Prospecto",
  "Expediente en Construcción",
  "Pendiente Jurídico",
  "Pendiente Cierre de Crédito",
  "Pendiente Firma y Litivo",
  "Pendiente Revisión Abogado",
  "Cartera Activa",
  "Desembolsado/Finalizado"
];

const asociadosDB = {
  "abc123": {
    asociadoId: "abc123",
    nombre: "Juan Pérez",
    estado_pipeline: "Prospecto",
    aporte_49900_pagado: false
  },
  "abc124": {
    asociadoId: "abc124",
    nombre: "María Gómez",
    estado_pipeline: "Expediente en Construcción",
    aporte_49900_pagado: true
  }
};

function esTransicionValida(actual, nuevo) {
  const orden = STATES;
  return orden.indexOf(nuevo) >= orden.indexOf(actual);
}

app.post("/updateEstadoPipeline", (req, res) => {
  const { asociadoId, nuevoEstado } = req.body;

  if (!asociadoId || !nuevoEstado)
    return res.status(400).json({ ok: false, message: "Datos incompletos" });

  const asociado = asociadosDB[asociadoId];

  if (!asociado)
    return res.status(404).json({ ok: false, message: "Asociado no encontrado" });

  if (!STATES.includes(nuevoEstado))
    return res.status(400).json({ ok: false, message: "Estado inválido" });

  if (nuevoEstado === "Pendiente Jurídico" && !asociado.aporte_49900_pagado)
    return res.status(400).json({
      ok: false,
      message: "No puede avanzar: no ha pagado el aporte de 49.900",
    });

  if (!esTransicionValida(asociado.estado_pipeline, nuevoEstado))
    return res.status(400).json({
      ok: false,
      message: "Transición no permitida según pipeline",
    });

  asociado.estado_pipeline = nuevoEstado;

  return res.json({ ok: true, asociado });
});

app.listen(4000, () => {
  console.log("Backend funcionando en http://localhost:4000");
});
