import { CAMPO_TITULO, getBlocoPorId, getTituloBloco, getTodosOsBlocos, type BlocoEncontrado } from "@/lib/categorias";

// Campo usado no card de destaque (fundo tintado, logo abaixo do título) —
// "o campo de identificação do bloco". Se a categoria não estiver aqui,
// cai no heurístico de resolverCampoDestaque().
const CAMPO_DESTAQUE: Record<string, string> = {
  temas: "eixo",
  repertorios: "tipo",
  introducoes: "estrutura",
  intervencoes: "agente",
  argumentos: "tipo",
};

// Conteúdo "mais copiável" do bloco — card âmbar com borda dourada.
const CAMPOS_DESTACADOS = new Set([
  "citacao_chave",
  "frase_de_aplicacao",
  "modelo_pronto",
  "exemplo_aplicado",
  "exemplo_completo",
]);

// Diferencial de qualidade / alerta de uso — card cinza-azulado com ícone de aviso.
const CAMPOS_AVISO = new Set(["cuidado_de_uso", "nota_competencia_5"]);

const LABELS: Record<string, string> = {
  contexto: "Contexto",
  porque_pode_cair: "Por que pode cair",
  dica_de_abordagem: "Dica de abordagem",
  explicacao: "Explicação",
  como_usar: "Como usar",
  quando_usar: "Quando usar",
  estrutura: "Estrutura",
  acao: "Ação",
  meio: "Meio",
  finalidade: "Finalidade",
  detalhamento: "Detalhamento",
  agente: "Agente",
  eixo: "Eixo temático",
  tipo: "Tipo",
  palavras_chave: "Palavras-chave",
  recortes: "Recortes possíveis",
  teses_possiveis: "Teses possíveis",
  conexoes: "Conexões possíveis",
  elementos: "Elementos",
  citacao_chave: "Citação-chave",
  frase_de_aplicacao: "Frase de aplicação",
  modelo_pronto: "Modelo pronto",
  exemplo_aplicado: "Exemplo aplicado",
  exemplo_completo: "Exemplo completo",
  cuidado_de_uso: "Cuidado de uso",
  nota_competencia_5: "Nota sobre a Competência 5",
  tema_do_exemplo: "Tema do exemplo",
};

function humanizarLabel(campo: string): string {
  return LABELS[campo] ?? campo.replace(/_/g, " ").replace(/^./, (c) => c.toUpperCase());
}

function resolverCampoTitulo(bloco: Record<string, unknown>, categoriaSlug: string): string | undefined {
  const campo = CAMPO_TITULO[categoriaSlug];
  if (campo && typeof bloco[campo] === "string" && bloco[campo]) return campo;
  for (const c of ["titulo", "nome", "tipo"]) {
    if (typeof bloco[c] === "string" && bloco[c]) return c;
  }
  return undefined;
}

function resolverCampoDestaque(bloco: Record<string, unknown>, categoriaSlug: string, campoTitulo?: string): string | undefined {
  const campo = CAMPO_DESTAQUE[categoriaSlug];
  if (campo && campo !== campoTitulo && typeof bloco[campo] === "string" && bloco[campo]) return campo;
  for (const c of ["tipo", "eixo", "agente"]) {
    if (c !== campoTitulo && typeof bloco[c] === "string" && bloco[c]) return c;
  }
  return undefined;
}

export type CampoRenderizado =
  | { kind: "chips"; campo: string; label: string; valores: string[] }
  | { kind: "lista"; campo: string; label: string; valores: string[] }
  | { kind: "texto"; campo: string; label: string; valor: string }
  | { kind: "referencia"; campo: string; label: string; alvo: BlocoEncontrado }
  | { kind: "destacado"; campo: string; label: string; valor: string }
  | { kind: "aviso"; campo: string; label: string; valor: string };

export interface BlocoClassificado {
  id: string;
  titulo: string;
  destaque?: { label: string; valor: string };
  campos: CampoRenderizado[];
}

/**
 * Classifica os campos de um bloco por NOME e FORMATO do valor, não por tipo
 * de bloco — assim um novo tipo (ex.: "argumentos") já renderiza de forma
 * correta desde que reaproveite as convenções de nome usadas nos 4 tipos
 * existentes (citacao_chave, cuidado_de_uso, campos *_compativeis etc.).
 */
export function classificarBloco(bloco: Record<string, unknown>, categoriaSlug: string): BlocoClassificado {
  const id = String(bloco.id ?? "");
  const campoTitulo = resolverCampoTitulo(bloco, categoriaSlug);
  const campoDestaque = resolverCampoDestaque(bloco, categoriaSlug, campoTitulo);
  const titulo = getTituloBloco(bloco, categoriaSlug);
  const destaque = campoDestaque
    ? { label: humanizarLabel(campoDestaque), valor: String(bloco[campoDestaque]) }
    : undefined;

  const campos: CampoRenderizado[] = [];

  for (const [campo, valor] of Object.entries(bloco)) {
    if (campo === "id" || campo === campoTitulo || campo === campoDestaque) continue;
    if (campo.endsWith("_compativeis")) continue; // alimenta "Blocos relacionados", não é campo de texto

    if (Array.isArray(valor) && valor.every((v) => typeof v === "string")) {
      const label = humanizarLabel(campo);
      if (campo === "palavras_chave") {
        campos.push({ kind: "chips", campo, label, valores: valor });
      } else {
        campos.push({ kind: "lista", campo, label, valores: valor });
      }
      continue;
    }

    if (typeof valor === "string" && valor) {
      const label = humanizarLabel(campo);
      if (CAMPOS_DESTACADOS.has(campo)) {
        campos.push({ kind: "destacado", campo, label, valor });
      } else if (CAMPOS_AVISO.has(campo)) {
        campos.push({ kind: "aviso", campo, label, valor });
      } else {
        const alvo = getBlocoPorId(valor);
        if (alvo) {
          campos.push({ kind: "referencia", campo, label, alvo });
        } else {
          campos.push({ kind: "texto", campo, label, valor });
        }
      }
    }
  }

  return { id, titulo, destaque, campos };
}

/**
 * Blocos relacionados a partir de QUALQUER campo terminado em "_compativeis",
 * nos dois sentidos: os IDs que este bloco referencia (forward) e os blocos
 * de outras categorias que referenciam este bloco de volta (reverse) — é
 * assim que Introdução e Intervenção mostram temas relacionados mesmo sem
 * ter um campo temas_compativeis apontando pra fora.
 */
export function getRelacionados(bloco: Record<string, unknown>): BlocoEncontrado[] {
  const meuId = String(bloco.id ?? "");
  const ids = new Set<string>();

  for (const [campo, valor] of Object.entries(bloco)) {
    if (campo.endsWith("_compativeis") && Array.isArray(valor)) {
      for (const v of valor) if (typeof v === "string") ids.add(v);
    }
  }

  for (const { bloco: outro } of getTodosOsBlocos()) {
    if (outro.id === meuId) continue;
    for (const [campo, valor] of Object.entries(outro)) {
      if (campo.endsWith("_compativeis") && Array.isArray(valor) && valor.includes(meuId)) {
        ids.add(String(outro.id));
      }
    }
  }

  return [...ids]
    .map((id) => getBlocoPorId(id))
    .filter((b): b is BlocoEncontrado => Boolean(b));
}
