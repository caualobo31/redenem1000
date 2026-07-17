const CHAVE = "redacao-em-blocos:favoritos";

function ler(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const bruto = window.localStorage.getItem(CHAVE);
    return bruto ? (JSON.parse(bruto) as string[]) : [];
  } catch {
    return [];
  }
}

function escrever(ids: string[]): void {
  try {
    window.localStorage.setItem(CHAVE, JSON.stringify(ids));
  } catch {
    // localStorage indisponível (modo privado, quota etc.) — falha silenciosa
  }
}

export function getFavoritoIds(): string[] {
  return ler();
}

export function isFavorito(id: string): boolean {
  return ler().includes(id);
}

export function toggleFavorito(id: string): boolean {
  const atuais = ler();
  const jaTem = atuais.includes(id);
  const novos = jaTem ? atuais.filter((x) => x !== id) : [id, ...atuais];
  escrever(novos);
  return !jaTem;
}
