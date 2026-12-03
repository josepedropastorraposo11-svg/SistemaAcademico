export default function CursoCard({ curso }) {
  return (
    <div className="card">
      <div>
        <span className="card-badge">ID #{curso.id}</span>
        <h3 className="card-title" style={{ marginTop: "0.5rem" }}>
          {curso.nome}
        </h3>
        <p className="card-subtitle">
          <strong>Duração:</strong> {curso.duracao}
        </p>
      </div>
    </div>
  );
}
