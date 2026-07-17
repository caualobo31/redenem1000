import Link from "next/link";
import type { BlocoEncontrado } from "@/lib/categorias";
import { getTituloBloco } from "@/lib/categorias";

export default function RelacionadoCard({ item }: { item: BlocoEncontrado }) {
  const { bloco, categoria } = item;
  const titulo = getTituloBloco(bloco, categoria.slug);

  return (
    <Link
      href={`/bloco/${bloco.id}`}
      className="flex w-[168px] flex-shrink-0 flex-col gap-2 rounded-2xl border p-3.5 active:scale-[0.98]"
      style={{ borderColor: `${categoria.color}33`, backgroundColor: `${categoria.color}0D` }}
    >
      <span className="text-[10px] font-bold uppercase tracking-wide" style={{ color: categoria.color }}>
        {categoria.label}
      </span>
      <span className="font-head text-xs font-extrabold" style={{ color: categoria.color }}>
        {String(bloco.id)}
      </span>
      <p className="line-clamp-3 text-[13px] font-semibold leading-snug text-ink">{titulo}</p>
    </Link>
  );
}
