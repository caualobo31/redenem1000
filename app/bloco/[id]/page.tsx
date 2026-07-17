import { notFound } from "next/navigation";
import { getBlocoPorId, getTodosOsBlocos } from "@/lib/categorias";
import { classificarBloco, getRelacionados } from "@/lib/bloco";
import CategoryTag from "@/components/CategoryTag";
import FavoritoButton from "@/components/FavoritoButton";
import RegistrarVisita from "@/components/RegistrarVisita";
import CampoBlocoView from "@/components/CampoBlocoView";
import RelacionadoCard from "@/components/RelacionadoCard";

export function generateStaticParams() {
  return getTodosOsBlocos().map(({ bloco }) => ({ id: String(bloco.id) }));
}

export default function BlocoPage({ params }: { params: { id: string } }) {
  const encontrado = getBlocoPorId(params.id);
  if (!encontrado) notFound();

  const { bloco, categoria } = encontrado;
  const classificado = classificarBloco(bloco, categoria.slug);
  const relacionados = getRelacionados(bloco);
  const id = String(bloco.id);
  const numero = id.match(/\d+/)?.[0] ?? id;

  return (
    <main className="px-4 pb-10 pt-6">
      <RegistrarVisita id={id} />

      <div className="flex items-start justify-between gap-3">
        <CategoryTag categoria={categoria} />
        <FavoritoButton id={id} color={categoria.color} />
      </div>

      <p className="mt-4 text-sm font-bold uppercase tracking-wide" style={{ color: categoria.color }}>
        {categoria.nomeSingular} {numero}
      </p>
      <h1 className="mt-1 font-head text-[26px] font-extrabold leading-tight text-ink">{classificado.titulo}</h1>

      {classificado.destaque && (
        <div className="mt-5 rounded-2xl p-4" style={{ backgroundColor: `${categoria.color}14` }}>
          <p className="text-[11px] font-bold uppercase tracking-wide" style={{ color: categoria.color }}>
            {classificado.destaque.label}
          </p>
          <p className="mt-1 text-[16px] font-bold text-ink">{classificado.destaque.valor}</p>
        </div>
      )}

      <div className="mt-4 flex flex-col gap-4">
        {classificado.campos.map((campo) => (
          <CampoBlocoView key={campo.campo} campo={campo} color={categoria.color} />
        ))}
      </div>

      {relacionados.length > 0 && (
        <div className="mt-8">
          <h2 className="font-head text-base font-bold text-ink">Blocos relacionados</h2>
          <div className="mt-3 flex gap-3 overflow-x-auto pb-1">
            {relacionados.map((item) => (
              <RelacionadoCard key={String(item.bloco.id)} item={item} />
            ))}
          </div>
        </div>
      )}
    </main>
  );
}
