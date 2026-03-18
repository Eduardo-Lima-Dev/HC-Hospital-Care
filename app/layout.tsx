import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "HC Hospital Care",
  description: "HC Hospital Care — Termos de Uso e Suporte",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className="min-h-dvh antialiased">
        <div className="mx-auto flex min-h-dvh w-full max-w-5xl flex-col px-5 sm:px-8">
          <header className="flex items-center justify-between py-6">
            <a
              href="/"
              className="group inline-flex items-baseline gap-3 text-hc-graphite"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-hc-green text-hc-offwhite">
                HC
              </span>
              <span className="text-lg font-semibold tracking-tight">
                HC Hospital Care
              </span>
            </a>

            <nav className="flex items-center gap-4 text-sm">
              <a
                href="/termos"
                className="rounded-lg px-3 py-2 text-hc-graphite/80 hover:text-hc-graphite hover:underline"
              >
                Termos
              </a>
              <a
                href="/politicas"
                className="rounded-lg px-3 py-2 text-hc-graphite/80 hover:text-hc-graphite hover:underline"
              >
                Políticas
              </a>
              <a
                href="/suporte"
                className="rounded-lg bg-hc-green-support px-3 py-2 font-medium text-hc-offwhite hover:opacity-95"
              >
                Suporte
              </a>
            </nav>
          </header>

          <main className="flex-1 pb-14">{children}</main>

          <footer className="border-t border-black/10 py-8 text-sm text-hc-graphite/70">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <p>© {new Date().getFullYear()} HC Hospital Care</p>
              <p className="flex items-center gap-2">
                <a className="hover:underline" href="/termos">
                  Termos de Uso
                </a>
                <span aria-hidden="true">•</span>
                <a className="hover:underline" href="/politicas">
                  Política de Privacidade
                </a>
                <span aria-hidden="true">•</span>
                <a className="hover:underline" href="/suporte">
                  Suporte
                </a>
              </p>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
