"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import ProfessorCard from "../../components/ProfessorCard";

const API_URL = "http://localhost:3001/professores";

export default function ProfessoresPage() {
  const [professores, setProfessores] = useState([]);
  const [nome, setNome] = useState("");
  const [area, setArea] = useState("");
  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState("");
  const [sucesso, setSucesso] = useState("");

  async function carregarProfessores() {
    try {
      setLoading(true);
      setErro("");
      const response = await fetch(API_URL);
      if (!response.ok) {
        throw new Error("Erro ao buscar professores na API.");
      }
      const data = await response.json();
      setProfessores(data);
    } catch (err) {
      setErro(
        "Não foi possível conectar ao backend (http://localhost:3001). Verifique se o servidor Express está rodando."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    carregarProfessores();
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setErro("");
    setSucesso("");

    if (!nome.trim() || !area.trim()) {
      setErro("Preencha os campos 'nome' e 'area'.");
      return;
    }

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ nome: nome.trim(), area: area.trim() }),
      });

      const data = await response.json();

      if (!response.ok) {
        setErro(data.mensagem || "Erro ao cadastrar professor.");
        return;
      }

      setSucesso("Professor cadastrado com sucesso!");
      setNome("");
      setArea("");
      carregarProfessores();
    } catch (err) {
      setErro("Erro de comunicação com o servidor.");
    }
  }

  return (
    <div className="resource-page resource-teachers">
      <div className="page-header">
        <h1 className="page-title">Professores</h1>
        <Link href="/" className="btn btn-secondary">
          ← Voltar para Home
        </Link>
      </div>

      {erro && <div className="alert-error">{erro}</div>}
      {sucesso && <div className="alert-success">{sucesso}</div>}

      <form className="form-box" onSubmit={handleSubmit}>
        <h2>Cadastrar Novo Professor</h2>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="nome">Nome do Professor</label>
            <input
              id="nome"
              type="text"
              placeholder="Ex: Fernanda"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="area">Área de Atuação</label>
            <input
              id="area"
              type="text"
              placeholder="Ex: Engenharia de Software"
              value={area}
              onChange={(e) => setArea(e.target.value)}
            />
          </div>

          <button type="submit" className="btn btn-primary">
            Cadastrar
          </button>
        </div>
      </form>

      {loading ? (
        <p>Carregando professores...</p>
      ) : professores.length === 0 ? (
        <div className="empty-state">Nenhum professor cadastrado no momento.</div>
      ) : (
        <div className="grid">
          {professores.map((professor) => (
            <ProfessorCard key={professor.id} professor={professor} />
          ))}
        </div>
      )}
    </div>
  );
}
