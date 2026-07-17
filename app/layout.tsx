import type { Metadata } from "next";
import { Poppins, Inter } from "next/font/google";
import BottomNav from "@/components/BottomNav";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Redação em Blocos Enem",
  description: "Biblioteca de blocos prontos para montar redações do Enem.",
};

// Ponto único de acesso ao conteúdo do app. Quando a autenticação entrar,
// a checagem de sessão é feita aqui — nenhuma outra rota deve reimplementá-la.
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${poppins.variable} ${inter.variable}`}>
      <body className="min-h-screen bg-bg font-body text-ink antialiased">
        <div className="mx-auto min-h-screen max-w-[480px] bg-bg pb-20">{children}</div>
        <BottomNav />
      </body>
    </html>
  );
}
