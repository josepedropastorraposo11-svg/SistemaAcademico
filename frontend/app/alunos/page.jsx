"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import AlunoCard from "../../components/AlunoCard";

const API_URL = "http://localhost:3001/alunos";

export default function AlunosPage() {
  const [alunos, setAlunos] = useState([]);
  const [nome, setNome] = useState("");
  const [curso, setCurso] = useState("");
  const [editandoId, setEditandoId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState("");
  const [sucesso, setSucesso] = useState("");

  async function carregarAlunos() {
    try {
      setLoading(true);
      setErro("");
      const response = await fetch(API_URL);
      if (!response.ok) {
        throw new Error("Erro ao buscar alunos na API.");
      }
      const data = await response.json();
      setAlunos(data);
    } catch (err) {
      setErro(
        "Não foi possível conectar ao backend (http://localhost:3001). Verifique se o servidor Express está rodando."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    carregarAlunos();
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setErro("");
    setSucesso("");

    if (!nome.trim() || !curso.trim()) {
      setErro("Preencha os campos 'nome' e 'curso'.");
      return;
    }

    try {
      const url = editandoId ? `${API_URL}/${editandoId}` : API_URL;
      const method = editandoId ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ nome: nome.trim(), curso: curso.trim() }),
      });

      const data = await response.json();

      if (!response.ok) {
        setErro(data.mensagem || "Erro ao salvar aluno.");
        return;
      }

      setSucesso(
        editandoId
          ? "Aluno atualizado com sucesso!"
          : "Aluno cadastrado com sucesso!"
      );
      setNome("");
      setCurso("");
      setEditandoId(null);
      carregarAlunos();
    } catch (err) {
      setErro("Erro de comunicação com o servidor.");
    }
  }

  function iniciarEdicao(aluno) {
    setEditandoId(aluno.id);
    setNome(aluno.nome);
    setCurso(aluno.curso);
    setErro("");
    setSucesso("");
  }

  function cancelarEdicao() {
    setEditandoId(null);
    setNome("");
    setCurso("");
    setErro("");
  }

  async function handleExcluir(id) {
    setErro("");
    setSucesso("");

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
      });

      const data = await response.json();

      if (!response.ok) {
        setErro(data.mensagem || "Erro ao excluir aluno.");
        return;
      }

      if (editandoId === id) {
        cancelarEdicao();
      }

      setSucesso(data.mensagem || "Aluno removido com sucesso!");
      carregarAlunos();
    } catch (err) {
      setErro("Erro de comunicação ao tentar excluir o aluno.");
    }
  }

  return (
    <div className="resource-page resource-students">
      <div className="page-header">
        <h1 className="page-title">Alunos</h1>
        <Link href="/" className="btn btn-secondary">
          ← Voltar para Home
        </Link>
      </div>

      {erro && <div className="alert-error">{erro}</div>}
      {sucesso && <div className="alert-success">{sucesso}</div>}

      <form className="form-box" onSubmit={handleSubmit}>
        <h2>{editandoId ? `Editar Aluno #${editandoId}` : "Cadastrar Novo Aluno"}</h2>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="nome">Nome do Aluno</label>
            <input
              id="nome"
              type="text"
              placeholder="Ex: Marina"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="curso">Curso</label>
            <select
              id="curso"
              value={curso}
              onChange={(e) => setCurso(e.target.value)}
            >
              <option value="" disabled>Selecione um curso</option>
              <option value="Sistemas de Informação">Sistemas de Informação</option>
              <option value="Análise de Sistemas">Análise de Sistemas</option>
            </select>
          </div>

          <div style={{ display: "flex", gap: "0.5rem" }}>
            <button type="submit" className="btn btn-primary">
              {editandoId ? "Salvar Alterações" : "Cadastrar"}
            </button>
            {editandoId && (
              <button
                type="button"
                className="btn btn-secondary"
                onClick={cancelarEdicao}
              >
                Cancelar
              </button>
            )}
          </div>
        </div>
      </form>

      {loading ? (
        <p>Carregando alunos...</p>
      ) : alunos.length === 0 ? (
        <div className="empty-state">Nenhum aluno cadastrado no momento.</div>
      ) : (
        <div className="grid">
          {alunos.map((aluno) => (
            <AlunoCard
              key={aluno.id}
              aluno={aluno}
              onEdit={iniciarEdicao}
              onDelete={handleExcluir}
            />
          ))}
        </div>
      )}
    </div>
  );
}
