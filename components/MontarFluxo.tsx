"use client";

import { useMemo, useState } from "react";
import { ChevronLeft, Check, Copy, RotateCcw } from "lucide-react";
import { getBlocosDaCategoria, getCategoriaPorSlug } from "@/lib/categorias";
import type { Tema, Repertorio, Introducao, Argumento, Intervencao } from "@/data/types";

const TOTAL_PASSOS = 7;

const ROTULOS: Record<number, string> = {
  1: "Escolha o tema",
  2: "Escolha a tese",
  3: "Escolha a introdução",
  4: "Escolha os repertórios",
  5: "Escolha o argumento",
  6: "Escolha a intervenção",
  7: "Seu esqueleto",
};

const CORES = {
  temas: getCategoriaPorSlug("temas")?.color ?? "#2563EB",
  introducoes: getCategoriaPorSlug("introducoes")?.color ?? "#1E3A8A",
  repertorios: getCategoriaPorSlug("repertorios")?.color ?? "#7C3AED",
  argumentos: getCategoriaPorSlug("argumentos")?.color ?? "#EA580C",
  intervencoes: getCategoriaPorSlug("intervencoes")?.color ?? "#16A34A",
};

const TEMAS = getBlocosDaCategoria("temas") as unknown as Tema[];
const REPERTORIOS = getBlocosDaCategoria("repertorios") as unknown as Repertorio[];
const INTRODUCOES = getBlocosDaCategoria("introducoes") as unknown as Introducao[];
const ARGUMENTOS = getBlocosDaCategoria("argumentos") as unknown as Argumento[];
const INTERVENCOES = getBlocosDaCategoria("intervencoes") as unknown as Intervencao[];

interface Escolhas {
  tema: Tema | null;
  tese: string | null;
  introducao: Introducao | null;
  repertorios: Repertorio[];
  argumentos: Argumento[];
  intervencao: Intervencao | null;
}

const ESCOLHAS_VAZIAS: Escolhas = {
  tema: null,
  tese: null,
  introducao: null,
  repertorios: [],
  argumentos: [],
  intervencao: null,
};

function montarTextoEsqueleto(e: Escolhas): string {
  if (!e.tema || !e.tese || !e.introducao || !e.intervencao) return "";
  const linhas = [
    `TEMA: ${e.tema.titulo}`,
    "",
    `TESE: ${e.tese}`,
    "",
    `INTRODUÇÃO (${e.introducao.tipo}):`,
    e.introducao.modelo_pronto,
    "",
    "REPERTÓRIO(S):",
    ...e.repertorios.map((r) => `- ${r.nome}: ${r.frase_de_aplicacao}`),
    "",
    "ARGUMENTO(S):",
    ...e.argumentos.map((a) => `- ${a.nome} (${a.tipo}): ${a.modelo_pronto}`),
    "",
    `INTERVENÇÃO (${e.intervencao.nome}):`,
    e.intervencao.exemplo_completo,
  ];
  return linhas.join("\n");
}

function CardSelecionavel({
  ativo,
  cor,
  onClick,
  children,
}: {
  ativo: boolean;
  cor: string;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex w-full items-start justify-between gap-3 rounded-2xl border p-4 text-left shadow-card transition-colors active:scale-[0.99]"
      style={
        ativo
          ? { borderColor: cor, backgroundColor: `${cor}0D` }
          : { borderColor: "#E5E7EB", backgroundColor: "#fff" }
      }
    >
      <div className="flex-1">{children}</div>
      {ativo && (
        <span
          className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full"
          style={{ backgroundColor: cor }}
        >
          <Check size={13} color="#fff" strokeWidth={3} />
        </span>
      )}
    </button>
  );
}

function CardMultiplaEscolha({
  selecionado,
  bloqueado,
  cor,
  onClick,
  children,
}: {
  selecionado: boolean;
  bloqueado: boolean;
  cor: string;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      disabled={bloqueado}
      onClick={onClick}
      className="flex w-full items-start justify-between gap-3 rounded-2xl border p-4 text-left shadow-card transition-colors active:scale-[0.99] disabled:opacity-40"
      style={
        selecionado
          ? { borderColor: cor, backgroundColor: `${cor}0D` }
          : { borderColor: "#E5E7EB", backgroundColor: "#fff" }
      }
    >
      <div className="flex-1">{children}</div>
      {selecionado && (
        <span
          className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full"
          style={{ backgroundColor: cor }}
        >
          <Check size={13} color="#fff" strokeWidth={3} />
        </span>
      )}
    </button>
  );
}

export default function MontarFluxo() {
  const [passo, setPasso] = useState(1);
  const [escolhas, setEscolhas] = useState<Escolhas>(ESCOLHAS_VAZIAS);

  const introducoesDisponiveis = useMemo(() => {
    if (!escolhas.tema) return [];
    const ids = new Set(escolhas.tema.introducoes_compativeis);
    return INTRODUCOES.filter((i) => ids.has(i.id));
  }, [escolhas.tema]);

  const repertoriosDisponiveis = useMemo(() => {
    if (!escolhas.tema) return [];
    const ids = new Set(escolhas.tema.repertorios_compativeis);
    return REPERTORIOS.filter((r) => ids.has(r.id));
  }, [escolhas.tema]);

  const argumentosDisponiveis = useMemo(() => {
    if (!escolhas.tema) return [];
    const ids = new Set(escolhas.tema.argumentos_compativeis);
    return ARGUMENTOS.filter((a) => ids.has(a.id));
  }, [escolhas.tema]);

  const intervencoesDisponiveis = useMemo(() => {
    if (!escolhas.tema) return [];
    const ids = new Set(escolhas.tema.intervencoes_compativeis);
    return INTERVENCOES.filter((v) => ids.has(v.id));
  }, [escolhas.tema]);

  function escolherTema(tema: Tema) {
    setEscolhas({ ...ESCOLHAS_VAZIAS, tema });
    setPasso(2);
  }

  function escolherTese(tese: string) {
    setEscolhas((e) => ({ ...e, tese, introducao: null, repertorios: [], argumentos: [], intervencao: null }));
    setPasso(3);
  }

  function escolherIntroducao(introducao: Introducao) {
    setEscolhas((e) => ({ ...e, introducao }));
    setPasso(4);
  }

  function alternarRepertorio(repertorio: Repertorio) {
    setEscolhas((e) => {
      const jaEscolhido = e.repertorios.some((r) => r.id === repertorio.id);
      if (jaEscolhido) {
        return { ...e, repertorios: e.repertorios.filter((r) => r.id !== repertorio.id) };
      }
      if (e.repertorios.length >= 2) return e;
      return { ...e, repertorios: [...e.repertorios, repertorio] };
    });
  }

  function alternarArgumento(argumento: Argumento) {
    setEscolhas((e) => {
      const jaEscolhido = e.argumentos.some((a) => a.id === argumento.id);
      if (jaEscolhido) {
        return { ...e, argumentos: e.argumentos.filter((a) => a.id !== argumento.id) };
      }
      if (e.argumentos.length >= 2) return e;
      return { ...e, argumentos: [...e.argumentos, argumento] };
    });
  }

  function escolherIntervencao(intervencao: Intervencao) {
    setEscolhas((e) => ({ ...e, intervencao }));
    setPasso(7);
  }

  function reiniciar() {
    setEscolhas(ESCOLHAS_VAZIAS);
    setPasso(1);
  }

  async function copiarEsqueleto() {
    const texto = montarTextoEsqueleto(escolhas);
    try {
      await navigator.clipboard.writeText(texto);
    } catch {
      // clipboard indisponível — falha silenciosa
    }
  }

  return (
    <main className="flex min-h-[calc(100vh-80px)] flex-col px-4 pb-8 pt-6">
      <div className="flex items-center gap-3">
        {passo > 1 && (
          <button
            type="button"
            onClick={() => setPasso((p) => Math.max(1, p - 1))}
            aria-label="Voltar"
            className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border border-border bg-white"
          >
            <ChevronLeft size={18} />
          </button>
        )}
        <div className="flex-1">
          <div className="flex items-center justify-between text-[11px] font-semibold text-ink-2">
            <span>
              Passo {passo} de {TOTAL_PASSOS}
            </span>
            <span>{ROTULOS[passo]}</span>
          </div>
          <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-bg-alt">
            <div
              className="h-full rounded-full bg-blue transition-all duration-300"
              style={{ width: `${(passo / TOTAL_PASSOS) * 100}%` }}
            />
          </div>
        </div>
      </div>

      <div key={passo} className="mt-5 flex-1 animate-fade-in-up">
        {passo === 1 && (
          <div className="flex flex-col gap-3">
            {TEMAS.map((tema) => (
              <CardSelecionavel
                key={tema.id}
                ativo={escolhas.tema?.id === tema.id}
                cor={CORES.temas}
                onClick={() => escolherTema(tema)}
              >
                <p className="text-xs font-extrabold" style={{ color: CORES.temas }}>
                  {tema.id}
                </p>
                <p className="mt-0.5 font-head text-[15px] font-bold leading-snug text-ink">{tema.titulo}</p>
                <p className="mt-0.5 text-xs text-ink-2">{tema.eixo}</p>
              </CardSelecionavel>
            ))}
          </div>
        )}

        {passo === 2 && escolhas.tema && (
          <div className="flex flex-col gap-3">
            <p className="text-sm text-ink-2">
              Tema: <span className="font-semibold text-ink">{escolhas.tema.titulo}</span>
            </p>
            {escolhas.tema.teses_possiveis.map((tese, i) => (
              <CardSelecionavel key={i} ativo={escolhas.tese === tese} cor={CORES.temas} onClick={() => escolherTese(tese)}>
                <p className="text-[14px] leading-relaxed text-ink">{tese}</p>
              </CardSelecionavel>
            ))}
          </div>
        )}

        {passo === 3 && (
          <div className="flex flex-col gap-3">
            {introducoesDisponiveis.map((intro) => (
              <CardSelecionavel
                key={intro.id}
                ativo={escolhas.introducao?.id === intro.id}
                cor={CORES.introducoes}
                onClick={() => escolherIntroducao(intro)}
              >
                <p className="text-xs font-extrabold" style={{ color: CORES.introducoes }}>
                  {intro.id}
                </p>
                <p className="mt-0.5 font-head text-[15px] font-bold leading-snug text-ink">{intro.tipo}</p>
                <p className="mt-0.5 text-xs text-ink-2">{intro.estrutura}</p>
              </CardSelecionavel>
            ))}
          </div>
        )}

        {passo === 4 && (
          <div className="flex flex-col gap-3">
            <p className="text-xs font-semibold text-ink-2">Selecione até 2 repertórios ({escolhas.repertorios.length}/2)</p>
            {repertoriosDisponiveis.map((rep) => {
              const selecionado = escolhas.repertorios.some((r) => r.id === rep.id);
              const bloqueado = !selecionado && escolhas.repertorios.length >= 2;
              return (
                <CardMultiplaEscolha
                  key={rep.id}
                  selecionado={selecionado}
                  bloqueado={bloqueado}
                  cor={CORES.repertorios}
                  onClick={() => alternarRepertorio(rep)}
                >
                  <p className="text-xs font-extrabold" style={{ color: CORES.repertorios }}>
                    {rep.id}
                  </p>
                  <p className="mt-0.5 font-head text-[15px] font-bold leading-snug text-ink">{rep.nome}</p>
                  <p className="mt-0.5 text-xs text-ink-2">{rep.tipo}</p>
                </CardMultiplaEscolha>
              );
            })}
            <button
              type="button"
              disabled={escolhas.repertorios.length === 0}
              onClick={() => setPasso(5)}
              className="mt-2 rounded-full py-3.5 text-center font-head text-sm font-bold text-white disabled:opacity-40"
              style={{ backgroundColor: CORES.repertorios }}
            >
              Continuar
            </button>
          </div>
        )}

        {passo === 5 && (
          <div className="flex flex-col gap-3">
            <p className="text-xs font-semibold text-ink-2">Selecione até 2 argumentos ({escolhas.argumentos.length}/2)</p>
            {argumentosDisponiveis.map((arg) => {
              const selecionado = escolhas.argumentos.some((a) => a.id === arg.id);
              const bloqueado = !selecionado && escolhas.argumentos.length >= 2;
              return (
                <CardMultiplaEscolha
                  key={arg.id}
                  selecionado={selecionado}
                  bloqueado={bloqueado}
                  cor={CORES.argumentos}
                  onClick={() => alternarArgumento(arg)}
                >
                  <p className="text-xs font-extrabold" style={{ color: CORES.argumentos }}>
                    {arg.id}
                  </p>
                  <p className="mt-0.5 font-head text-[15px] font-bold leading-snug text-ink">{arg.nome}</p>
                  <p className="mt-0.5 text-xs text-ink-2">{arg.tipo}</p>
                </CardMultiplaEscolha>
              );
            })}
            <button
              type="button"
              disabled={escolhas.argumentos.length === 0}
              onClick={() => setPasso(6)}
              className="mt-2 rounded-full py-3.5 text-center font-head text-sm font-bold text-white disabled:opacity-40"
              style={{ backgroundColor: CORES.argumentos }}
            >
              Continuar
            </button>
          </div>
        )}

        {passo === 6 && (
          <div className="flex flex-col gap-3">
            {intervencoesDisponiveis.map((v) => (
              <CardSelecionavel
                key={v.id}
                ativo={escolhas.intervencao?.id === v.id}
                cor={CORES.intervencoes}
                onClick={() => escolherIntervencao(v)}
              >
                <p className="text-xs font-extrabold" style={{ color: CORES.intervencoes }}>
                  {v.id}
                </p>
                <p className="mt-0.5 font-head text-[15px] font-bold leading-snug text-ink">{v.nome}</p>
                <p className="mt-0.5 text-xs text-ink-2">{v.agente}</p>
              </CardSelecionavel>
            ))}
          </div>
        )}

        {passo === 7 && escolhas.tema && escolhas.tese && escolhas.introducao && escolhas.intervencao && (
          <div className="flex flex-col gap-3">
            <div className="rounded-2xl border p-4" style={{ borderColor: `${CORES.temas}33`, backgroundColor: `${CORES.temas}0D` }}>
              <p className="text-[11px] font-bold uppercase tracking-wide" style={{ color: CORES.temas }}>
                Tema
              </p>
              <p className="mt-1 text-[15px] font-bold text-ink">{escolhas.tema.titulo}</p>
            </div>

            <div className="rounded-2xl border p-4" style={{ borderColor: `${CORES.temas}33`, backgroundColor: `${CORES.temas}0D` }}>
              <p className="text-[11px] font-bold uppercase tracking-wide" style={{ color: CORES.temas }}>
                Tese
              </p>
              <p className="mt-1 text-[14px] leading-relaxed text-ink">{escolhas.tese}</p>
            </div>

            <div className="rounded-2xl border p-4" style={{ borderColor: `${CORES.introducoes}33`, backgroundColor: `${CORES.introducoes}0D` }}>
              <p className="text-[11px] font-bold uppercase tracking-wide" style={{ color: CORES.introducoes }}>
                Introdução — {escolhas.introducao.tipo}
              </p>
              <p className="mt-1 text-[14px] leading-relaxed text-ink">{escolhas.introducao.modelo_pronto}</p>
            </div>

            <div className="rounded-2xl border p-4" style={{ borderColor: `${CORES.repertorios}33`, backgroundColor: `${CORES.repertorios}0D` }}>
              <p className="text-[11px] font-bold uppercase tracking-wide" style={{ color: CORES.repertorios }}>
                Repertório{escolhas.repertorios.length > 1 ? "s" : ""}
              </p>
              <div className="mt-1 flex flex-col gap-2">
                {escolhas.repertorios.map((r) => (
                  <p key={r.id} className="text-[14px] leading-relaxed text-ink">
                    <span className="font-bold">{r.nome}:</span> {r.frase_de_aplicacao}
                  </p>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border p-4" style={{ borderColor: `${CORES.argumentos}33`, backgroundColor: `${CORES.argumentos}0D` }}>
              <p className="text-[11px] font-bold uppercase tracking-wide" style={{ color: CORES.argumentos }}>
                Argumento{escolhas.argumentos.length > 1 ? "s" : ""}
              </p>
              <div className="mt-1 flex flex-col gap-2">
                {escolhas.argumentos.map((a) => (
                  <p key={a.id} className="text-[14px] leading-relaxed text-ink">
                    <span className="font-bold">
                      {a.nome} ({a.tipo}):
                    </span>{" "}
                    {a.modelo_pronto}
                  </p>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border p-4" style={{ borderColor: `${CORES.intervencoes}33`, backgroundColor: `${CORES.intervencoes}0D` }}>
              <p className="text-[11px] font-bold uppercase tracking-wide" style={{ color: CORES.intervencoes }}>
                Intervenção — {escolhas.intervencao.nome}
              </p>
              <p className="mt-1 text-[14px] leading-relaxed text-ink">{escolhas.intervencao.exemplo_completo}</p>
            </div>

            <button
              type="button"
              onClick={copiarEsqueleto}
              className="mt-2 flex items-center justify-center gap-2 rounded-full bg-navy py-3.5 text-center font-head text-sm font-bold text-white"
            >
              <Copy size={16} />
              Copiar esqueleto
            </button>
            <button
              type="button"
              onClick={reiniciar}
              className="flex items-center justify-center gap-2 rounded-full border border-border bg-white py-3.5 text-center font-head text-sm font-bold text-ink"
            >
              <RotateCcw size={16} />
              Montar outra redação
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
