import { notFound } from "next/navigation";
import { CAMPO_FILTRO, getBlocosDaCategoria, getCategoriaPorSlug, getCategoriasComConteudo, paraSerializavel } from "@/lib/categorias";
import CategoriaLista from "@/components/CategoriaLista";

export function generateStaticParams() {
  return getCategoriasComConteudo().map((c) => ({ tipo: c.slug }));
}

export default function CategoriaTipoPage({ params }: { params: { tipo: string } }) {
  const categoria = getCategoriaPorSlug(params.tipo);
  const blocos = categoria ? getBlocosDaCategoria(categoria.slug) : [];

  if (!categoria || blocos.length === 0) notFound();

  const Icon = categoria.icon;

  return (
    <main className="px-4 pb-8 pt-6">
      <div className="flex items-center gap-3">
        <div
          className="flex h-11 w-11 items-center justify-center rounded-xl"
          style={{ backgroundColor: `${categoria.color}1A`, color: categoria.color }}
        >
          <Icon size={22} strokeWidth={2.2} />
        </div>
        <div>
          <h1 className="font-head text-xl font-extrabold text-ink">{categoria.label}</h1>
          <p className="text-xs font-semibold text-ink-2">{blocos.length} {blocos.length === 1 ? "bloco" : "blocos"}</p>
        </div>
      </div>

      <div className="mt-5">
        <CategoriaLista categoria={paraSerializavel(categoria)} blocos={blocos} campoFiltro={CAMPO_FILTRO[categoria.slug]} />
      </div>
    </main>
  );
}
