"use client";

import { useMemo, useState } from "react";
import type { CategoriaSerializavel } from "@/lib/categorias";
import BlocoListItem from "@/components/BlocoListItem";

interface CategoriaListaProps {
  categoria: CategoriaSerializavel;
  blocos: Array<Record<string, unknown>>;
  campoFiltro?: string;
}

export default function CategoriaLista({ categoria, blocos, campoFiltro }: CategoriaListaProps) {
  const [filtro, setFiltro] = useState<string | null>(null);

  const opcoes = useMemo(() => {
    if (!campoFiltro) return [];
    const vistos = new Set<string>();
    const valores: string[] = [];
    for (const bloco of blocos) {
      const valor = bloco[campoFiltro];
      if (typeof valor === "string" && valor && !vistos.has(valor)) {
        vistos.add(valor);
        valores.push(valor);
      }
    }
    return valores;
  }, [blocos, campoFiltro]);

  const blocosFiltrados = useMemo(() => {
    if (!campoFiltro || !filtro) return blocos;
    return blocos.filter((b) => b[campoFiltro] === filtro);
  }, [blocos, campoFiltro, filtro]);

  return (
    <div>
      {campoFiltro && opcoes.length > 1 && (
        <div className="mb-4 flex flex-wrap gap-2">
          <button
            onClick={() => setFiltro(null)}
            className="rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors"
            style={
              filtro === null
                ? { backgroundColor: categoria.color, borderColor: categoria.color, color: "#fff" }
                : { backgroundColor: "#fff", borderColor: "#E5E7EB", color: "#4B5563" }
            }
          >
            Todos
          </button>
          {opcoes.map((opcao) => (
            <button
              key={opcao}
              onClick={() => setFiltro(opcao)}
              className="rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors"
              style={
                filtro === opcao
                  ? { backgroundColor: categoria.color, borderColor: categoria.color, color: "#fff" }
                  : { backgroundColor: "#fff", borderColor: "#E5E7EB", color: "#4B5563" }
              }
            >
              {opcao}
            </button>
          ))}
        </div>
      )}

      <div className="flex flex-col gap-3">
        {blocosFiltrados.map((bloco) => (
          <BlocoListItem key={String(bloco.id)} bloco={bloco} categoria={categoria} />
        ))}
      </div>
    </div>
  );
}
