import Link from "next/link";
import type { CategoriaSerializavel } from "@/lib/categorias";
import { getResumoBloco, getTituloBloco } from "@/lib/categorias";

interface BlocoListItemProps {
  bloco: Record<string, unknown>;
  categoria: CategoriaSerializavel;
}

export default function BlocoListItem({ bloco, categoria }: BlocoListItemProps) {
  const id = String(bloco.id ?? "");
  const titulo = getTituloBloco(bloco, categoria.slug);
  const resumo = getResumoBloco(bloco, categoria.slug);

  return (
    <Link
      href={`/bloco/${id}`}
      className="flex flex-col gap-2 rounded-2xl border border-border bg-white p-4 shadow-card active:scale-[0.99]"
    >
      <div className="flex items-center gap-2">
        <span className="font-head text-xs font-extrabold" style={{ color: categoria.color }}>
          {id}
        </span>
        <span
          className="h-1 w-1 rounded-full"
          style={{ backgroundColor: categoria.color }}
          aria-hidden
        />
        <span className="text-[11px] font-semibold uppercase tracking-wide text-ink-2">{categoria.label}</span>
      </div>
      <p className="font-head text-[15px] font-bold leading-snug text-ink">{titulo}</p>
      <p className="line-clamp-2 text-[13px] leading-snug text-ink-2">{resumo}</p>
    </Link>
  );
}
