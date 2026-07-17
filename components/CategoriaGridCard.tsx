import Link from "next/link";
import type { CategoriaMeta } from "@/lib/categorias";
import { getContagemExibicao } from "@/lib/contagem-exibicao";

interface CategoriaGridCardProps {
  categoria: CategoriaMeta & { count: number };
}

export default function CategoriaGridCard({ categoria }: CategoriaGridCardProps) {
  const Icon = categoria.icon;
  const count = getContagemExibicao(categoria);

  return (
    <Link
      href={`/categorias/${categoria.slug}`}
      className="flex flex-col gap-3 rounded-2xl border border-border bg-white p-4 shadow-card transition-transform active:scale-[0.98]"
    >
      <div
        className="flex h-11 w-11 items-center justify-center rounded-xl"
        style={{ backgroundColor: `${categoria.color}1A`, color: categoria.color }}
      >
        <Icon size={22} strokeWidth={2.2} />
      </div>
      <div>
        <p className="font-head text-sm font-bold leading-tight text-ink">{categoria.label}</p>
        <p className="mt-1 text-xs font-semibold" style={{ color: categoria.color }}>
          {count} {count === 1 ? "bloco" : "blocos"}
        </p>
      </div>
    </Link>
  );
}
