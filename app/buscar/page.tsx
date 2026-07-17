"use client";

import { useMemo, useState } from "react";
import { Search, SearchX } from "lucide-react";
import { getCategoriasComConteudo } from "@/lib/categorias";
import { buscarBlocos } from "@/lib/busca";
import BlocoListItem from "@/components/BlocoListItem";

export default function BuscarPage() {
  const [query, setQuery] = useState("");
  const [categoriaSlug, setCategoriaSlug] = useState<string | null>(null);

  const categorias = useMemo(() => getCategoriasComConteudo(), []);
  const resultados = useMemo(() => buscarBlocos(query, categoriaSlug), [query, categoriaSlug]);
  const totalResultados = resultados.reduce((soma, r) => soma + r.blocos.length, 0);

  return (
    <main className="px-4 pb-8 pt-6">
      <h1 className="font-head text-2xl font-extrabold text-ink">Buscar</h1>

      <div className="relative mt-4">
        <Search size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink-2" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Buscar temas, repertórios, introduções..."
          className="w-full rounded-full border border-border bg-white py-3 pl-11 pr-4 text-sm text-ink shadow-card outline-none focus:border-blue"
        />
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <button
          onClick={() => setCategoriaSlug(null)}
          className="rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors"
          style={
            categoriaSlug === null
              ? { backgroundColor: "#111827", borderColor: "#111827", color: "#fff" }
              : { backgroundColor: "#fff", borderColor: "#E5E7EB", color: "#4B5563" }
          }
        >
          Todos
        </button>
        {categorias.map((categoria) => (
          <button
            key={categoria.slug}
            onClick={() => setCategoriaSlug(categoria.slug)}
            className="rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors"
            style={
              categoriaSlug === categoria.slug
                ? { backgroundColor: categoria.color, borderColor: categoria.color, color: "#fff" }
                : { backgroundColor: "#fff", borderColor: "#E5E7EB", color: "#4B5563" }
            }
          >
            {categoria.label}
          </button>
        ))}
      </div>

      <div className="mt-6">
        {query.trim() === "" && (
          <div className="flex flex-col items-center gap-3 pt-16 text-center">
            <Search size={32} className="text-ink-2" />
            <p className="text-sm text-ink-2">Digite para buscar em todos os blocos da biblioteca.</p>
          </div>
        )}

        {query.trim() !== "" && totalResultados === 0 && (
          <div className="flex flex-col items-center gap-3 pt-16 text-center">
            <SearchX size={32} className="text-ink-2" />
            <p className="text-sm text-ink-2">Nenhum resultado para &quot;{query}&quot;.</p>
          </div>
        )}

        {query.trim() !== "" && totalResultados > 0 && (
          <div className="flex flex-col gap-6">
            {resultados.map(({ categoria, blocos }) => (
              <section key={categoria.slug}>
                <div className="mb-3 flex items-center justify-between">
                  <h2 className="font-head text-sm font-bold text-ink">{categoria.label}</h2>
                  <span className="text-xs font-semibold" style={{ color: categoria.color }}>
                    {blocos.length}
                  </span>
                </div>
                <div className="flex flex-col gap-3">
                  {blocos.map((bloco) => (
                    <BlocoListItem key={String(bloco.id)} bloco={bloco} categoria={categoria} />
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
