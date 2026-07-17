export interface Tema {
  id: string;
  titulo: string;
  eixo: string;
  contexto: string;
  porque_pode_cair: string;
  palavras_chave: string[];
  recortes: string[];
  teses_possiveis: string[];
  repertorios_compativeis: string[];
  introducoes_compativeis: string[];
  argumentos_compativeis: string[];
  intervencoes_compativeis: string[];
  dica_de_abordagem: string;
}

export interface Repertorio {
  id: string;
  nome: string;
  tipo: string;
  explicacao: string;
  como_usar: string;
  conexoes: string[];
  citacao_chave: string;
  frase_de_aplicacao: string;
  temas_compativeis: string[];
  cuidado_de_uso: string;
}

export interface Introducao {
  id: string;
  tipo: string;
  estrutura: string;
  modelo_pronto: string;
  exemplo_aplicado: string;
  tema_do_exemplo: string;
  elementos: string[];
  quando_usar: string;
}

export interface Argumento {
  id: string;
  nome: string;
  tipo: string;
  como_usar: string;
  modelo_pronto: string;
  exemplo_aplicado: string;
  tema_do_exemplo: string;
  conectivos_recomendados: string[];
  dica_de_fechamento: string;
}

export interface Intervencao {
  id: string;
  nome: string;
  agente: string;
  acao: string;
  meio: string;
  finalidade: string;
  detalhamento: string;
  exemplo_completo: string;
  temas_compativeis: string[];
  nota_competencia_5: string;
}

export interface BlocosData {
  temas: Tema[];
  repertorios: Repertorio[];
  introducoes: Introducao[];
  argumentos: Argumento[];
  intervencoes: Intervencao[];
  // Índice aberto: permite mais um tipo de bloco chegar ao JSON no futuro
  // sem quebrar o contrato existente. O registro de categorias em
  // lib/categorias.ts é quem decide o que fazer com cada chave nova.
  [tipo: string]: unknown[];
}

export type CategoriaTipo = "temas" | "repertorios" | "introducoes" | "argumentos" | "intervencoes" | string;

export type Bloco = Tema | Repertorio | Introducao | Argumento | Intervencao;
