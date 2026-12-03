# Sistema Acadêmico Simplificado

Projeto integrado com API REST em Node.js e Express e interface em React com Next.js. Os dados são mantidos em arrays na memória, conforme a proposta da atividade.

## Requisitos

- Node.js e npm instalados.
- Dois terminais abertos na pasta do projeto.

## Como executar

### 1. Iniciar o backend

No primeiro terminal:

```powershell
cd backend
npm.cmd install
npm.cmd run dev
```

A API ficará disponível em `http://localhost:3001`.

### 2. Iniciar o frontend

No segundo terminal, a partir da pasta raiz do projeto:

```powershell
cd frontend
npm.cmd install
npm.cmd run dev
```

Abra `http://localhost:3000` no navegador. Se o PowerShell bloquear `npm.ps1` por causa da política de execução, use `npm.cmd` no lugar de `npm`, por exemplo `npm.cmd run dev`.

## Rotas da API

| Método | Rota | Ação |
| --- | --- | --- |
| GET | `/alunos` | Lista alunos |
| GET | `/alunos/:id` | Busca um aluno pelo ID |
| POST | `/alunos` | Cadastra aluno |
| PUT | `/alunos/:id` | Atualiza aluno |
| DELETE | `/alunos/:id` | Exclui aluno |
| GET | `/cursos` | Lista cursos |
| GET | `/cursos/:id` | Busca curso pelo ID |
| POST | `/cursos` | Cadastra curso |
| GET | `/professores` | Lista professores |
| GET | `/professores/:id` | Busca professor pelo ID |
| POST | `/professores` | Cadastra professor |

## Observação sobre os dados

O backend usa arrays em memória, sem banco de dados. Por isso, novos registros, atualizações e exclusões feitos durante a execução são reiniciados quando o backend é encerrado.

## Tecnologias

- Node.js e Express
- React e Next.js
- API REST com JSON
- `fetch`, `useState`, `useEffect`, componentes, props e `map()`
