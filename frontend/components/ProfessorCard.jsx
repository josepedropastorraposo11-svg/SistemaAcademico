export default function ProfessorCard({ professor }) {
  return (
    <div className="card">
      <div>
        <span className="card-badge">ID #{professor.id}</span>
        <h3 className="card-title" style={{ marginTop: "0.5rem" }}>
          {professor.nome}
        </h3>
        <p className="card-subtitle">
          <strong>Área:</strong> {professor.area}
        </p>
      </div>
    </div>
  );
}
