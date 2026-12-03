"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import CursoCard from "../../components/CursoCard";

const API_URL = "http://localhost:3001/cursos";

export default function CursosPage() {
  const [cursos, setCursos] = useState([]);
  const [nome, setNome] = useState("");
  const [duracao, setDuracao] = useState("");
  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState("");
  const [sucesso, setSucesso] = useState("");

  async function carregarCursos() {
    try {
      setLoading(true);
      setErro("");
      const response = await fetch(API_URL);
      if (!response.ok) {
        throw new Error("Erro ao buscar cursos na API.");
      }
      const data = await response.json();
      setCursos(data);
    } catch (err) {
      setErro(
        "Não foi possível conectar ao backend (http://localhost:3001). Verifique se o servidor Express está rodando."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    carregarCursos();
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setErro("");
    setSucesso("");

    if (!nome.trim() || !duracao.trim()) {
      setErro("Preencha os campos 'nome' e 'duracao'.");
      return;
    }

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ nome: nome.trim(), duracao: duracao.trim() }),
      });

      const data = await response.json();

      if (!response.ok) {
        setErro(data.mensagem || "Erro ao cadastrar curso.");
        return;
      }

      setSucesso("Curso cadastrado com sucesso!");
      setNome("");
      setDuracao("");
      carregarCursos();
    } catch (err) {
      setErro("Erro de comunicação com o servidor.");
    }
  }

  return (
    <div className="resource-page resource-courses">
      <div className="page-header">
        <h1 className="page-title">Cursos</h1>
        <Link href="/" className="btn btn-secondary">
          ← Voltar para Home
        </Link>
      </div>

      {erro && <div className="alert-error">{erro}</div>}
      {sucesso && <div className="alert-success">{sucesso}</div>}

      <form className="form-box" onSubmit={handleSubmit}>
        <h2>Cadastrar Novo Curso</h2>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="nome">Nome do Curso</label>
            <input
              id="nome"
              type="text"
              placeholder="Ex: Ciência da Computação"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="duracao">Duração</label>
            <input
              id="duracao"
              type="text"
              placeholder="Ex: 4 anos"
              value={duracao}
              onChange={(e) => setDuracao(e.target.value)}
            />
          </div>

          <button type="submit" className="btn btn-primary">
            Cadastrar
          </button>
        </div>
      </form>

      {loading ? (
        <p>Carregando cursos...</p>
      ) : cursos.length === 0 ? (
        <div className="empty-state">Nenhum curso cadastrado no momento.</div>
      ) : (
        <div className="grid">
          {cursos.map((curso) => (
            <CursoCard key={curso.id} curso={curso} />
          ))}
        </div>
      )}
    </div>
  );
}
