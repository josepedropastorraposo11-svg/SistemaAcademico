import express from "express";
import cors from "cors";

const app = express();
const PORT = 3001;


app.use(cors());
app.use(express.json());

const alunos = [
  { id: 1, nome: "Rafael", curso: "Sistemas de Informação" },
  { id: 2, nome: "Noberto", curso: "Análise de Sistemas" }
];

const cursos = [
  { id: 1, nome: "Sistemas de Informação", duracao: "4 anos" },
  { id: 2, nome: "Análise de Sistemas", duracao: "2 anos" }
];

const professores = [
  { id: 1, nome: "Luciano", area: "Front-end & Back-end Frameworks" },
  { id: 2, nome: "Isac", area: "Desenvolvimento Web" }
];

// Função auxiliar para gerar próximo ID único
function gerarProximoId(lista) {
  if (lista.length === 0) return 1;
  return Math.max(...lista.map((item) => item.id)) + 1;
}


// Listar todos os alunos
app.get("/alunos", (req, res) => {
  res.json(alunos);
});

// Buscar aluno por ID
app.get("/alunos/:id", (req, res) => {
  const id = Number(req.params.id);
  const aluno = alunos.find((a) => a.id === id);

  if (!aluno) {
    return res.status(404).json({ mensagem: "Aluno não encontrado." });
  }

  res.json(aluno);
});

// Cadastrar novo aluno
app.post("/alunos", (req, res) => {
  const { nome, curso } = req.body;

  if (!nome || !curso) {
    return res.status(400).json({ mensagem: "Os campos 'nome' e 'curso' são obrigatórios." });
  }

  const novoAluno = {
    id: gerarProximoId(alunos),
    nome,
    curso
  };

  alunos.push(novoAluno);
  res.status(201).json(novoAluno);
});

// Atualizar aluno existente
app.put("/alunos/:id", (req, res) => {
  const id = Number(req.params.id);
  const { nome, curso } = req.body;
  const aluno = alunos.find((a) => a.id === id);

  if (!aluno) {
    return res.status(404).json({ mensagem: "Aluno não encontrado." });
  }

  if (nome !== undefined) aluno.nome = nome;
  if (curso !== undefined) aluno.curso = curso;

  res.json(aluno);
});

// Excluir aluno
app.delete("/alunos/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = alunos.findIndex((a) => a.id === id);

  if (index === -1) {
    return res.status(404).json({ mensagem: "Aluno não encontrado." });
  }

  const [alunoRemovido] = alunos.splice(index, 1);
  res.json({ mensagem: "Aluno removido com sucesso.", aluno: alunoRemovido });
});

// ==========================================
// ROTAS DE CURSOS (GET, GET/:id, POST)
// ==========================================

// Listar todos os cursos
app.get("/cursos", (req, res) => {
  res.json(cursos);
});

// Buscar curso por ID
app.get("/cursos/:id", (req, res) => {
  const id = Number(req.params.id);
  const curso = cursos.find((c) => c.id === id);

  if (!curso) {
    return res.status(404).json({ mensagem: "Curso não encontrado." });
  }

  res.json(curso);
});

// Cadastrar novo curso
app.post("/cursos", (req, res) => {
  const { nome, duracao } = req.body;

  if (!nome || !duracao) {
    return res.status(400).json({ mensagem: "Os campos 'nome' e 'duracao' são obrigatórios." });
  }

  const novoCurso = {
    id: gerarProximoId(cursos),
    nome,
    duracao
  };

  cursos.push(novoCurso);
  res.status(201).json(novoCurso);
});

// ==========================================
// ROTAS DE PROFESSORES (GET, GET/:id, POST)
// ==========================================

// Listar todos os professores
app.get("/professores", (req, res) => {
  res.json(professores);
});

// Buscar professor por ID
app.get("/professores/:id", (req, res) => {
  const id = Number(req.params.id);
  const professor = professores.find((p) => p.id === id);

  if (!professor) {
    return res.status(404).json({ mensagem: "Professor não encontrado." });
  }

  res.json(professor);
});

// Cadastrar novo professor
app.post("/professores", (req, res) => {
  const { nome, area } = req.body;

  if (!nome || !area) {
    return res.status(400).json({ mensagem: "Os campos 'nome' e 'area' são obrigatórios." });
  }

  const novoProfessor = {
    id: gerarProximoId(professores),
    nome,
    area
  };

  professores.push(novoProfessor);
  res.status(201).json(novoProfessor);
});

// Inicialização do servidor
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
