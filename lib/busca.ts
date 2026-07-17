import { getBlocosDaCategoria, getCategoriasComConteudo, type CategoriaMeta } from "@/lib/categorias";

export interface ResultadoBusca {
  categoria: CategoriaMeta & { count: number };
  blocos: Array<Record<string, unknown>>;
}

function blocoContemTexto(bloco: Record<string, unknown>, termo: string): boolean {
  for (const valor of Object.values(bloco)) {
    if (typeof valor === "string" && valor.toLowerCase().includes(termo)) return true;
    if (Array.isArray(valor)) {
      for (const v of valor) {
        if (typeof v === "string" && v.toLowerCase().includes(termo)) return true;
      }
    }
  }
  return false;
}

/** Busca em TODOS os campos de todos os blocos — genérico, funciona para qualquer tipo futuro (ex.: argumentos). */
export function buscarBlocos(query: string, categoriaSlug?: string | null): ResultadoBusca[] {
  const termo = query.trim().toLowerCase();
  if (!termo) return [];

  const categorias = getCategoriasComConteudo().filter((c) => !categoriaSlug || c.slug === categoriaSlug);
  const resultados: ResultadoBusca[] = [];

  for (const categoria of categorias) {
    const blocos = getBlocosDaCategoria(categoria.slug).filter((b) => blocoContemTexto(b, termo));
    if (blocos.length > 0) resultados.push({ categoria, blocos });
  }

  return resultados;
}
