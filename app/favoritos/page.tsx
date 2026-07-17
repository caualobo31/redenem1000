"use client";

import { useEffect, useState } from "react";
import { Bookmark } from "lucide-react";
import { getFavoritoIds } from "@/lib/favoritos";
import { getBlocoPorId, type BlocoEncontrado } from "@/lib/categorias";
import BlocoListItem from "@/components/BlocoListItem";

export default function FavoritosPage() {
  const [itens, setItens] = useState<BlocoEncontrado[] | null>(null);

  useEffect(() => {
    const encontrados = getFavoritoIds()
      .map((id) => getBlocoPorId(id))
      .filter((b): b is BlocoEncontrado => Boolean(b));
    setItens(encontrados);
  }, []);

  return (
    <main className="px-4 pb-8 pt-6">
      <h1 className="font-head text-2xl font-extrabold text-ink">Favoritos</h1>
      {itens !== null && (
        <p className="mt-1 text-sm text-ink-2">
          {itens.length} {itens.length === 1 ? "bloco salvo" : "blocos salvos"}
        </p>
      )}

      {itens !== null && itens.length === 0 && (
        <div className="flex flex-col items-center gap-3 pt-16 text-center">
          <Bookmark size={32} className="text-ink-2" />
          <p className="max-w-[260px] text-sm text-ink-2">
            Toque no ícone de favorito em qualquer bloco para salvá-lo aqui.
          </p>
        </div>
      )}

      {itens !== null && itens.length > 0 && (
        <div className="mt-5 flex flex-col gap-3">
          {itens.map(({ bloco, categoria }) => (
            <BlocoListItem key={String(bloco.id)} bloco={bloco} categoria={categoria} />
          ))}
        </div>
      )}
    </main>
  );
}
