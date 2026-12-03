import Link from "next/link";
import "./globals.css";

export const metadata = {
  title: "Sistema Acadêmico Simplificado",
  description: "Portal acadêmico conectado a uma API REST em Node.js e Express.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>
        <header className="navbar">
          <div className="navbar-inner">
            <Link href="/" className="navbar-brand" aria-label="Sistema Acadêmico, página inicial">
              <span className="brand-mark" aria-hidden="true">SA</span>
              <span className="brand-copy">
                <strong>Sistema Acadêmico</strong>
                <small>PORTAL DE GESTÃO</small>
              </span>
            </Link>
            <nav className="navbar-links" aria-label="Navegação principal">
              <Link href="/">Visão geral</Link>
              <Link href="/alunos">Alunos</Link>
              <Link href="/cursos">Cursos</Link>
              <Link href="/professores">Professores</Link>
            </nav>
            <span className="navbar-status"><span /> Sistema integrado</span>
          </div>
        </header>
        <main className="container">{children}</main>
        <footer className="site-footer">
          <div className="footer-inner">
            <span>Sistema Acadêmico Simplificado</span>
            <span>Projeto integrado · React, Next.js e API REST</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
