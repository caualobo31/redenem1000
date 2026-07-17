/**
 * TEMPORÁRIO — apenas para gravação de criativos, antes do conteúdo final
 * (lotes completos) estar pronto no blocos.json. Sobrescreve SÓ o número
 * exibido nos cards de categoria (Home e /categorias) — não mexe na lista
 * real de blocos de cada categoria, nem em buscar/favoritos/bloco individual.
 *
 * Remover este arquivo e os dois pontos que o importam
 * (components/CategoriaGridCard.tsx e as somas em app/page.tsx e
 * app/categorias/page.tsx) quando o conteúdo completo estiver no JSON e as
 * contagens reais baterem com estes números.
 */
export const CONTAGEM_EXIBICAO_MARKETING: Record<string, number> = {
  temas: 50,
  repertorios: 120,
  introducoes: 20,
  argumentos: 30,
  intervencoes: 30,
};

export function getContagemExibicao(categoria: { slug: string; count: number }): number {
  return CONTAGEM_EXIBICAO_MARKETING[categoria.slug] ?? categoria.count;
}

export function getTotalExibicao(categorias: Array<{ slug: string; count: number }>): number {
  return categorias.reduce((soma, c) => soma + getContagemExibicao(c), 0);
}
