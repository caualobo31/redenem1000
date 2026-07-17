"use client";

import { useEffect, useState } from "react";
import { getHistoricoIds } from "@/lib/historico";
import { getBlocoPorId, type BlocoEncontrado } from "@/lib/categorias";
import RelacionadoCard from "@/components/RelacionadoCard";

export default function ContinueDeOndeParou() {
  const [itens, setItens] = useState<BlocoEncontrado[]>([]);

  useEffect(() => {
    const encontrados = getHistoricoIds()
      .map((id) => getBlocoPorId(id))
      .filter((b): b is BlocoEncontrado => Boolean(b));
    setItens(encontrados);
  }, []);

  if (itens.length === 0) return null;

  return (
    <section className="mt-8">
      <h2 className="font-head text-base font-bold text-ink">Continue de onde parou</h2>
      <div className="mt-3 flex gap-3 overflow-x-auto pb-1">
        {itens.map((item) => (
          <RelacionadoCard key={String(item.bloco.id)} item={item} />
        ))}
      </div>
    </section>
  );
}
