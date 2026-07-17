const CHAVE = "redacao-em-blocos:historico";
const LIMITE = 20;

function ler(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const bruto = window.localStorage.getItem(CHAVE);
    return bruto ? (JSON.parse(bruto) as string[]) : [];
  } catch {
    return [];
  }
}

export function getHistoricoIds(): string[] {
  return ler();
}

export function registrarVisita(id: string): void {
  try {
    const atuais = ler().filter((x) => x !== id);
    const novos = [id, ...atuais].slice(0, LIMITE);
    window.localStorage.setItem(CHAVE, JSON.stringify(novos));
  } catch {
    // localStorage indisponível — falha silenciosa
  }
}
