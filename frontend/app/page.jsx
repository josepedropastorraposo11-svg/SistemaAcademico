import Link from "next/link";

const areas = [
  {
    numero: "01",
    titulo: "Alunos",
    descricao: "Consulte os estudantes e mantenha os cadastros atualizados.",
    href: "/alunos",
    acao: "Abrir alunos",
    classe: "area-students",
  },
  {
    numero: "02",
    titulo: "Cursos",
    descricao: "Veja as formações oferecidas e suas respectivas durações.",
    href: "/cursos",
    acao: "Explorar cursos",
    classe: "area-courses",
  },
  {
    numero: "03",
    titulo: "Professores",
    descricao: "Encontre os docentes e conheça suas áreas de atuação.",
    href: "/professores",
    acao: "Ver professores",
    classe: "area-teachers",
  },
];

export default function HomePage() {
  return (
    <div className="home-page">
      <section className="home-hero" aria-labelledby="home-title">
        <div className="hero-copy">
          <span className="eyebrow"><span /> PORTAL ACADÊMICO</span>
          <h1 id="home-title">Organização acadêmica, <em>em um só lugar.</em></h1>
          <p>
            Um espaço simples para acompanhar alunos, cursos e professores.
            Escolha uma área para começar.
          </p>
          <Link href="/alunos" className="btn btn-primary hero-action">
            Acessar cadastros <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="hero-orbit orbit-one" />
          <div className="hero-orbit orbit-two" />
          <div className="hero-book"><span>SA</span><small>APRENDER<br />CONECTAR<br />AVANÇAR</small></div>
          <span className="hero-dot dot-one" />
          <span className="hero-dot dot-two" />
        </div>
      </section>

      <section className="areas-section" aria-labelledby="areas-title">
        <div className="section-heading">
          <div>
            <span className="eyebrow">NAVEGAÇÃO</span>
            <h2 id="areas-title">O que você procura?</h2>
          </div>
          <span className="section-caption">3 áreas do sistema</span>
        </div>

        <div className="home-grid">
          {areas.map((area) => (
            <Link href={area.href} className={`area-card ${area.classe}`} key={area.href}>
              <div className="area-card-top">
                <span className="area-number">{area.numero}</span>
                <span className="area-arrow" aria-hidden="true">↗</span>
              </div>
              <div>
                <h3>{area.titulo}</h3>
                <p>{area.descricao}</p>
              </div>
              <span className="area-link-label">{area.acao}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="connection-note" aria-label="Conexão do sistema">
        <span className="connection-icon" aria-hidden="true">↔</span>
        <div>
          <strong>Dados conectados à API</strong>
          <p>As informações exibidas vêm do backend acadêmico em Node.js e Express.</p>
        </div>
        <span className="connection-badge"><span /> API REST</span>
      </section>
    </div>
  );
}
