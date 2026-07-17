import Link from "next/link";
import { Search, Blocks } from "lucide-react";
import { getCategoriasComConteudo } from "@/lib/categorias";
import { getTotalExibicao } from "@/lib/contagem-exibicao";
import CategoriaGridCard from "@/components/CategoriaGridCard";
import ContinueDeOndeParou from "@/components/ContinueDeOndeParou";

export default function InicioPage() {
  const categorias = getCategoriasComConteudo();
  const totalBlocos = getTotalExibicao(categorias);

  return (
    <main className="px-4 pb-8 pt-6">
      <div className="flex items-center justify-between">
        <h1 className="font-head text-xl font-extrabold leading-tight text-ink">Redação em Blocos Enem</h1>
        <Link
          href="/buscar"
          aria-label="Buscar"
          className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border border-border bg-white shadow-card"
        >
          <Search size={19} className="text-ink" />
        </Link>
      </div>

      <Link
        href="/montar"
        className="mt-5 flex items-center gap-4 rounded-2xl p-5 text-white shadow-card-lg active:scale-[0.99]"
        style={{ background: "linear-gradient(135deg, #1E3A8A 0%, #2563EB 100%)" }}
      >
        <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-white/15">
          <Blocks size={26} />
        </div>
        <div>
          <p className="font-head text-lg font-extrabold">Montar</p>
          <p className="mt-0.5 text-sm text-white/85">Escolha um tema e monte sua redação</p>
        </div>
      </Link>

      <div className="mt-8">
        <div className="flex items-center justify-between">
          <h2 className="font-head text-base font-bold text-ink">Categorias</h2>
          <span className="text-xs font-semibold text-ink-2">{totalBlocos} blocos</span>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-3">
          {categorias.map((categoria) => (
            <CategoriaGridCard key={categoria.slug} categoria={categoria} />
          ))}
        </div>
      </div>

      <ContinueDeOndeParou />
    </main>
  );
}
