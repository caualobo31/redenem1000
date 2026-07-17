import Link from "next/link";
import { AlertCircle } from "lucide-react";
import type { CampoRenderizado } from "@/lib/bloco";
import { getTituloBloco } from "@/lib/categorias";

function CampoLabel({ children, color }: { children: React.ReactNode; color: string }) {
  return (
    <p className="mb-2 text-[11px] font-bold uppercase tracking-wide" style={{ color }}>
      {children}
    </p>
  );
}

export default function CampoBlocoView({ campo, color }: { campo: CampoRenderizado; color: string }) {
  if (campo.kind === "texto") {
    return (
      <div className="rounded-2xl border border-border bg-white p-4 shadow-card">
        <CampoLabel color={color}>{campo.label}</CampoLabel>
        <p className="text-[15px] leading-relaxed text-ink">{campo.valor}</p>
      </div>
    );
  }

  if (campo.kind === "chips") {
    return (
      <div className="rounded-2xl border border-border bg-white p-4 shadow-card">
        <CampoLabel color={color}>{campo.label}</CampoLabel>
        <div className="flex flex-wrap gap-2">
          {campo.valores.map((valor) => (
            <span
              key={valor}
              className="rounded-full px-3 py-1 text-xs font-semibold"
              style={{ backgroundColor: `${color}1A`, color }}
            >
              {valor}
            </span>
          ))}
        </div>
      </div>
    );
  }

  if (campo.kind === "lista") {
    return (
      <div className="rounded-2xl border border-border bg-white p-4 shadow-card">
        <CampoLabel color={color}>{campo.label}</CampoLabel>
        <ul className="flex flex-col gap-2.5">
          {campo.valores.map((valor, i) => (
            <li key={i} className="flex gap-2.5 text-[14px] leading-snug text-ink">
              <span className="mt-[7px] h-1.5 w-1.5 flex-shrink-0 rounded-full" style={{ backgroundColor: color }} aria-hidden />
              <span>{valor}</span>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  if (campo.kind === "destacado") {
    return (
      <div className="rounded-2xl border-l-4 bg-[#FFFBEB] p-4" style={{ borderLeftColor: "#FBBF24" }}>
        <CampoLabel color="#92600B">{campo.label}</CampoLabel>
        <p className="text-[15px] font-medium leading-relaxed text-ink">{campo.valor}</p>
      </div>
    );
  }

  if (campo.kind === "aviso") {
    return (
      <div className="flex gap-3 rounded-2xl bg-bg-alt p-4">
        <AlertCircle size={18} className="mt-0.5 flex-shrink-0 text-ink-2" />
        <div className="flex-1">
          <CampoLabel color="#4B5563">{campo.label}</CampoLabel>
          <p className="text-[14px] leading-relaxed text-ink-2">{campo.valor}</p>
        </div>
      </div>
    );
  }

  // referencia
  const alvoTitulo = getTituloBloco(campo.alvo.bloco, campo.alvo.categoria.slug);
  return (
    <Link
      href={`/bloco/${campo.alvo.bloco.id}`}
      className="flex items-center justify-between rounded-2xl border border-border bg-white p-4 shadow-card active:scale-[0.99]"
    >
      <div>
        <CampoLabel color={color}>{campo.label}</CampoLabel>
        <p className="text-[14px] font-semibold text-ink">{alvoTitulo}</p>
      </div>
      <span className="text-xs font-bold" style={{ color: campo.alvo.categoria.color }}>
        {String(campo.alvo.bloco.id)}
      </span>
    </Link>
  );
}
