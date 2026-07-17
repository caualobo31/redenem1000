"use client";

import { useEffect, useState } from "react";
import { Bookmark } from "lucide-react";
import { isFavorito, toggleFavorito } from "@/lib/favoritos";

export default function FavoritoButton({ id, color }: { id: string; color: string }) {
  const [ativo, setAtivo] = useState(false);

  useEffect(() => {
    setAtivo(isFavorito(id));
  }, [id]);

  return (
    <button
      type="button"
      aria-label={ativo ? "Remover dos favoritos" : "Adicionar aos favoritos"}
      aria-pressed={ativo}
      onClick={() => setAtivo(toggleFavorito(id))}
      className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-white active:scale-95"
    >
      <Bookmark
        size={20}
        strokeWidth={2.2}
        color={ativo ? color : "#4B5563"}
        fill={ativo ? color : "none"}
      />
    </button>
  );
}
