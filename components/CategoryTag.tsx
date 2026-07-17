import type { CategoriaMeta } from "@/lib/categorias";

interface CategoryTagProps {
  categoria: CategoriaMeta;
  size?: "sm" | "md";
}

export default function CategoryTag({ categoria, size = "sm" }: CategoryTagProps) {
  const Icon = categoria.icon;
  const padding = size === "sm" ? "px-2.5 py-1" : "px-3.5 py-1.5";
  const textSize = size === "sm" ? "text-[11px]" : "text-xs";
  const iconSize = size === "sm" ? 12 : 14;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full font-bold uppercase tracking-wide ${padding} ${textSize}`}
      style={{ backgroundColor: `${categoria.color}1A`, color: categoria.color }}
    >
      <Icon size={iconSize} strokeWidth={2.5} />
      {categoria.label}
    </span>
  );
}
