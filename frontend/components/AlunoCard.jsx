"use client";

export default function AlunoCard({ aluno, onEdit, onDelete }) {
  return (
    <div className="card">
      <div>
        <span className="card-badge">ID #{aluno.id}</span>
        <h3 className="card-title" style={{ marginTop: "0.5rem" }}>
          {aluno.nome}
        </h3>
        <p className="card-subtitle">
          <strong>Curso:</strong> {aluno.curso}
        </p>
      </div>

      {(onEdit || onDelete) && (
        <div className="card-actions">
          {onEdit && (
            <button
              type="button"
              className="btn btn-warning"
              onClick={() => onEdit(aluno)}
            >
              Editar
            </button>
          )}
          {onDelete && (
            <button
              type="button"
              className="btn btn-danger"
              onClick={() => onDelete(aluno.id)}
            >
              Excluir
            </button>
          )}
        </div>
      )}
    </div>
  );
}
