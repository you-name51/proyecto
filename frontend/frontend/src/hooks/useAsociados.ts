import { useEffect, useMemo, useState } from "react";
import type { Asociado } from "../types";

const API_URL =
  "https://raw.githubusercontent.com/managerrojo/COAVANCOL-Prueba-T-cnica-/main/IndexAsociados";

export function useAsociados() {
  const [asociados, setAsociados] = useState<Asociado[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filtro, setFiltro] = useState("Todos");
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch(API_URL)
      .then((res) => {
        if (!res.ok) throw new Error("Error al cargar JSON");
        return res.json();
      })
      .then((data: any[]) => {
        const lista: Asociado[] = data.map((item) => ({
          id: item.id ?? String(Math.random()),
          nombre: item.Nombre ?? item.nombre ?? item.name ?? "",
          identificacion: item["Identificación"] ?? item.identificacion ?? item.identification ?? "",
          estado_pipeline: item.estado_pipeline ?? item.estado ?? "",
          aporte_49900_pagado: item.aporte_49900_pagado ?? false,
        }));
        console.log("Lista transformada:", lista.slice(0, 3));
        setAsociados(lista);
      })
      .catch((err: unknown) => {
        if (err instanceof Error) setError(err.message);
      })
      .finally(() => setLoading(false));
  }, []);

  const filtrados = useMemo(() => {
    let lista = [...asociados];

    if (filtro !== "Todos") {
      lista = lista.filter((a) => a.estado_pipeline === filtro);
    }

    if (search.trim()) {
      const q = search.toLowerCase();
      lista = lista.filter(
        (a) =>
          a.nombre.toLowerCase().includes(q) ||
          (a.identificacion ?? "").toLowerCase().includes(q)
      );
    }

    return lista;
  }, [asociados, filtro, search]);

  return {
    asociados: filtrados,
    total: asociados.length,
    filtro,
    setFiltro,
    search,
    setSearch,
    loading,
    error,
  };
};