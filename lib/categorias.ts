import { Lightbulb, BookOpen, AlignLeft, Zap, ShieldCheck, type LucideIcon } from "lucide-react";
import blocosRaw from "@/data/blocos.json";
import type { BlocosData } from "@/data/types";

const blocosData = blocosRaw as unknown as BlocosData;

export interface CategoriaMeta {
  /** chave do array em blocos.json (ex.: "temas") */
  chave: string;
  /** segmento da rota /categorias/[tipo] (igual à chave, mantido explícito) */
  slug: string;
  /** prefixo do ID do bloco (ex.: "T") usado para descobrir a categoria a partir de um ID */
  idPrefix: string;
  label: string;
  /** nome no singular, usado no cabeçalho do bloco individual (ex.: "Tema 01") */
  nomeSingular: string;
  /** cor hex da categoria — nunca vira classe Tailwind estática, sempre aplicada via CSS var inline */
  color: string;
  icon: LucideIcon;
}

/**
 * Subconjunto serializável de CategoriaMeta (sem o componente de ícone).
 * Use este tipo sempre que uma categoria precisar cruzar de um Server
 * Component para um Client Component como prop — funções/componentes não
 * são serializáveis nessa fronteira.
 */
export type CategoriaSerializavel = Omit<CategoriaMeta, "icon">;

export function paraSerializavel<T extends CategoriaMeta>(categoria: T): CategoriaSerializavel {
  const { icon, ...resto } = categoria;
  return resto;
}

// Registro de identidade visual por categoria. Uma categoria só aparece na
// interface quando existe pelo menos um bloco daquele tipo em blocos.json —
// ver getCategoriasComConteudo(). Adicionar um novo tipo de bloco ao JSON
// (ex.: "argumentos") não exige tocar em nenhum componente, apenas garantir
// que a entrada correspondente exista aqui.
const REGISTRO: CategoriaMeta[] = [
  { chave: "temas", slug: "temas", idPrefix: "T", label: "Temas prováveis", nomeSingular: "Tema", color: "#2563EB", icon: Lightbulb },
  { chave: "repertorios", slug: "repertorios", idPrefix: "R", label: "Repertórios coringa", nomeSingular: "Repertório", color: "#7C3AED", icon: BookOpen },
  { chave: "introducoes", slug: "introducoes", idPrefix: "I", label: "Introduções modelo", nomeSingular: "Introdução", color: "#1E3A8A", icon: AlignLeft },
  { chave: "argumentos", slug: "argumentos", idPrefix: "A", label: "Argumentos e estruturas", nomeSingular: "Argumento", color: "#EA580C", icon: Zap },
  { chave: "intervencoes", slug: "intervencoes", idPrefix: "V", label: "Propostas de intervenção", nomeSingular: "Intervenção", color: "#16A34A", icon: ShieldCheck },
];

function contagem(chave: string): number {
  const arr = blocosData[chave];
  return Array.isArray(arr) ? arr.length : 0;
}

/** Categorias que têm ao menos um bloco carregado, na ordem do registro, com contagem real. */
export function getCategoriasComConteudo(): Array<CategoriaMeta & { count: number }> {
  return REGISTRO.map((c) => ({ ...c, count: contagem(c.chave) })).filter((c) => c.count > 0);
}

export function getCategoriaPorSlug(slug: string): CategoriaMeta | undefined {
  return REGISTRO.find((c) => c.slug === slug);
}

export function getCategoriaPorIdPrefix(prefix: string): CategoriaMeta | undefined {
  return REGISTRO.find((c) => c.idPrefix === prefix);
}

export function getBlocosDaCategoria(slug: string): Array<Record<string, unknown>> {
  const arr = blocosData[slug];
  return Array.isArray(arr) ? (arr as Array<Record<string, unknown>>) : [];
}

export interface BlocoEncontrado {
  bloco: Record<string, unknown>;
  categoria: CategoriaMeta;
}

export function getBlocoPorId(id: string): BlocoEncontrado | undefined {
  const prefix = id.match(/^[A-Za-z]+/)?.[0];
  if (!prefix) return undefined;
  const categoria = getCategoriaPorIdPrefix(prefix);
  if (!categoria) return undefined;
  const arr = getBlocosDaCategoria(categoria.slug);
  const bloco = arr.find((b) => b.id === id);
  if (!bloco) return undefined;
  return { bloco, categoria };
}

export function getTodosOsBlocos(): BlocoEncontrado[] {
  return getCategoriasComConteudo().flatMap((categoria) =>
    getBlocosDaCategoria(categoria.slug).map((bloco) => ({ bloco, categoria }))
  );
}

// Mapeamento explícito de campo-título e campo-resumo por categoria conhecida.
// Para uma categoria nova (ex.: "argumentos", antes de eu conhecer seu schema
// exato), as funções abaixo caem num heurístico razoável em vez de quebrar.
export const CAMPO_TITULO: Record<string, string> = {
  temas: "titulo",
  repertorios: "nome",
  introducoes: "tipo",
  intervencoes: "nome",
};

const CAMPO_RESUMO: Record<string, string> = {
  temas: "contexto",
  repertorios: "explicacao",
  introducoes: "estrutura",
  intervencoes: "acao",
};

/** Campo usado para filtrar a lista de uma categoria (chips no topo). Só temas e repertórios têm filtro. */
export const CAMPO_FILTRO: Record<string, string> = {
  temas: "eixo",
  repertorios: "tipo",
};

function primeiraStringLonga(bloco: Record<string, unknown>, minLen = 30): string {
  for (const [chave, valor] of Object.entries(bloco)) {
    if (chave === "id") continue;
    if (typeof valor === "string" && valor.length >= minLen) return valor;
  }
  return "";
}

export function getTituloBloco(bloco: Record<string, unknown>, categoriaSlug: string): string {
  const campo = CAMPO_TITULO[categoriaSlug];
  const direto = campo ? bloco[campo] : undefined;
  if (typeof direto === "string" && direto) return direto;
  const titulo = bloco.titulo ?? bloco.nome ?? bloco.tipo;
  if (typeof titulo === "string" && titulo) return titulo;
  return String(bloco.id ?? "");
}

export function getResumoBloco(bloco: Record<string, unknown>, categoriaSlug: string): string {
  const campo = CAMPO_RESUMO[categoriaSlug];
  const direto = campo ? bloco[campo] : undefined;
  if (typeof direto === "string" && direto) return direto;
  for (const nome of ["contexto", "explicacao", "estrutura", "acao", "descricao", "resumo"]) {
    const valor = bloco[nome];
    if (typeof valor === "string" && valor) return valor;
  }
  return primeiraStringLonga(bloco);
}

/** Valores únicos de um campo entre os blocos de uma categoria, na ordem de primeira aparição — usado nos chips de filtro. */
export function getValoresUnicos(categoriaSlug: string, campo: string): string[] {
  const blocos = getBlocosDaCategoria(categoriaSlug);
  const vistos = new Set<string>();
  const valores: string[] = [];
  for (const bloco of blocos) {
    const valor = bloco[campo];
    if (typeof valor === "string" && valor && !vistos.has(valor)) {
      vistos.add(valor);
      valores.push(valor);
    }
  }
  return valores;
}

export { blocosData };
