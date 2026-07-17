import { getCategoriasComConteudo } from "@/lib/categorias";
import { getTotalExibicao } from "@/lib/contagem-exibicao";
import CategoriaGridCard from "@/components/CategoriaGridCard";

export default function CategoriasPage() {
  const categorias = getCategoriasComConteudo();
  const totalBlocos = getTotalExibicao(categorias);

  return (
    <main className="px-4 pb-8 pt-6">
      <h1 className="font-head text-2xl font-extrabold text-ink">Categorias</h1>
      <p className="mt-1 text-sm text-ink-2">{totalBlocos} blocos organizados em {categorias.length} categorias</p>

      <div className="mt-5 grid grid-cols-2 gap-3">
        {categorias.map((categoria) => (
          <CategoriaGridCard key={categoria.slug} categoria={categoria} />
        ))}
      </div>
    </main>
  );
}
