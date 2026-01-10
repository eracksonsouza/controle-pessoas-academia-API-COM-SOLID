# 🏋️ GymPass Style API

API RESTful completa para gerenciamento de check-ins em academias, desenvolvida com princípios SOLID, arquitetura em camadas e foco em qualidade de código.

[![Node.js](https://img.shields.io/badge/Node.js-20+-339933?style=flat&logo=node.js&logoColor=white)](https://nodejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9+-3178C6?style=flat&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Fastify](https://img.shields.io/badge/Fastify-5.6+-000000?style=flat&logo=fastify&logoColor=white)](https://fastify.dev/)
[![Prisma](https://img.shields.io/badge/Prisma-7.0-2D3748?style=flat&logo=prisma&logoColor=white)](https://www.prisma.io/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Latest-336791?style=flat&logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![Vitest](https://img.shields.io/badge/Vitest-Latest-729B1B?style=flat&logo=vitest&logoColor=white)](https://vitest.dev/)

---

## 📋 Sumário

- [Sobre o Projeto](#-sobre-o-projeto)
- [Funcionalidades](#-funcionalidades)
- [Tecnologias](#-tecnologias)
- [Pré-requisitos](#-pré-requisitos)
- [Instalação](#-instalação)
- [Configuração](#-configuração)
- [Executando o Projeto](#-executando-o-projeto)
- [Documentação da API](#-documentação-da-api)
- [Testes](#-testes)
- [Estrutura do Projeto](#-estrutura-do-projeto)
- [Scripts Disponíveis](#-scripts-disponíveis)
- [Regras de Negócio](#-regras-de-negócio)
- [Deploy](#-deploy)
- [Contribuindo](#-contribuindo)
- [Licença](#-licença)

---

## 🎯 Sobre o Projeto

Esta API simula o funcionamento de uma aplicação estilo **GymPass**, permitindo que usuários:

- Se cadastrem e façam login com autenticação JWT
- Busquem academias por nome ou proximidade geográfica
- Realizem check-ins em academias (com validação de distância)
- Visualizem seu histórico e métricas de check-ins

Administradores podem:

- Cadastrar novas academias
- Validar check-ins de usuários

O projeto foi desenvolvido aplicando **princípios SOLID**, **design patterns** (Repository, Factory, Use Cases), **testes unitários e E2E**, e **documentação interativa**.

---

## ✨ Funcionalidades

### 👤 Autenticação e Usuários

- ✅ Cadastro de usuário com hash de senha (bcrypt)
- ✅ Autenticação JWT com refresh token
- ✅ Perfil de usuário autenticado
- ✅ Controle de acesso baseado em roles (MEMBER / ADMIN)

### 🏋️ Academias

- ✅ Cadastro de academias (apenas ADMIN)
- ✅ Busca de academias por nome (paginado)
- ✅ Busca de academias próximas baseada em coordenadas GPS (até 10km)

### 📍 Check-ins

- ✅ Realizar check-in em academia (validação de distância máxima de 100m)
- ✅ Validar check-in (apenas ADMIN, até 20 minutos após criação)
- ✅ Histórico de check-ins do usuário (paginado)
- ✅ Métricas: total de check-ins realizados
- ✅ Regra: usuário só pode fazer 1 check-in por dia

---

## 🛠 Tecnologias

### Core

- **[Node.js](https://nodejs.org/)** - Runtime JavaScript
- **[TypeScript](https://www.typescriptlang.org/)** - Superset tipado do JavaScript
- **[Fastify](https://fastify.dev/)** - Framework web performático
- **[Prisma](https://www.prisma.io/)** - ORM moderno para TypeScript

### Autenticação & Segurança

- **[@fastify/jwt](https://github.com/fastify/fastify-jwt)** - Autenticação JWT
- **[@fastify/cookie](https://github.com/fastify/fastify-cookie)** - Gerenciamento de cookies
- **[bcryptjs](https://github.com/dcodeIO/bcrypt.js)** - Hash de senhas

### Validação

- **[Zod](https://zod.dev/)** - Schema validation
- **[zod-to-json-schema](https://github.com/StefanTerdell/zod-to-json-schema)** - Conversão para OpenAPI

### Documentação

- **[@fastify/swagger](https://github.com/fastify/fastify-swagger)** - Geração de spec OpenAPI
- **[@scalar/fastify-api-reference](https://github.com/scalar/scalar)** - UI moderna de documentação

### Testes

- **[Vitest](https://vitest.dev/)** - Framework de testes
- **[@vitest/ui](https://vitest.dev/guide/ui.html)** - Interface visual para testes
- **[Supertest](https://github.com/ladjs/supertest)** - Testes de integração HTTP

### Banco de Dados

- **[PostgreSQL](https://www.postgresql.org/)** - Banco de dados relacional
- **[@prisma/adapter-pg](https://www.prisma.io/docs/orm/overview/databases/postgresql)** - Adapter para PostgreSQL

### DevOps

- **[Docker](https://www.docker.com/)** - Containerização
- **[Docker Compose](https://docs.docker.com/compose/)** - Orquestração de containers

### Utilitários

- **[dayjs](https://day.js.org/)** - Manipulação de datas
- **[dotenv](https://github.com/motdotla/dotenv)** - Variáveis de ambiente
- **[tsx](https://github.com/privatenumber/tsx)** - TypeScript runner
- **[tsup](https://tsup.egoist.dev/)** - Bundler TypeScript

---

## 📦 Pré-requisitos

Antes de começar, certifique-se de ter instalado:

- **[Node.js](https://nodejs.org/)** versão 20 ou superior
- **[npm](https://www.npmjs.com/)** ou **[pnpm](https://pnpm.io/)**
- **[Docker](https://www.docker.com/)** e **[Docker Compose](https://docs.docker.com/compose/)**
- **[Git](https://git-scm.com/)**

---

## 🚀 Instalação

### 1. Clone o repositório

```bash
git clone https://github.com/eracksonsouza/controle-pessoas-academia-API-COM-SOLID.git
cd controle-pessoas-academia-API-COM-SOLID
```

### 2. Instale as dependências

```bash
npm install
```

### 3. Inicie o banco de dados PostgreSQL

```bash
docker compose up -d
```

Isso irá:

- Criar um container PostgreSQL na porta `5432`
- Usuário: `docker` | Senha: `docker`
- Banco: `api-solid`

### 4. Configure as variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto:

```bash
cp .env.example .env
```

Edite o arquivo `.env` com suas configurações:

```env
NODE_ENV=dev

# Auth
JWT_SECRET=sua-chave-secreta-super-segura-aqui

# Database
DATABASE_URL="postgresql://docker:docker@localhost:5432/api-solid?schema=public"
```

> ⚠️ **IMPORTANTE:** Nunca comite o arquivo `.env` com credenciais reais!

### 5. Execute as migrations do banco

```bash
npx prisma migrate deploy
```

### 6. (Opcional) Popule o banco com dados de teste

```bash
npm run seed
```

Isso criará:

- **2 usuários:**
  - Admin: `admin@gympass.com` / `123456`
  - Member: `member@gympass.com` / `123456`
- **5 academias** em diferentes localizações de São Paulo

---

## ⚙️ Configuração

### Variáveis de Ambiente

| Variável       | Descrição                 | Exemplo                               |
| -------------- | ------------------------- | ------------------------------------- |
| `NODE_ENV`     | Ambiente de execução      | `dev` / `production`                  |
| `JWT_SECRET`   | Chave secreta para JWT    | `minha-chave-super-secreta`           |
| `DATABASE_URL` | URL de conexão PostgreSQL | `postgresql://user:pass@host:5432/db` |

### Prisma Studio (GUI do Banco)

Para visualizar e editar dados diretamente:

```bash
npx prisma studio
```

Acesse: http://localhost:5555

---

## 🏃 Executando o Projeto

### Modo Desenvolvimento (com hot reload)

```bash
npm run start:dev
```

Servidor rodando em: **http://localhost:3333**

### Modo Produção

```bash
# Build
npm run build

# Start
npm start
```

---

## 📚 Documentação da API

A API possui documentação interativa gerada automaticamente com **Scalar**.

### Acessando a Documentação

Com o servidor rodando, acesse:

🔗 **http://localhost:3333/docs**

### Recursos da Documentação

- 📖 Visualização de todos os endpoints
- 🧪 Teste de requisições diretamente na interface
- 🔐 Suporte para autenticação Bearer Token
- 📦 Schemas de request/response detalhados
- 🏷️ Endpoints organizados por tags (users, auth, gyms, check-ins)

### Exemplo de Uso: Autenticação

1. **Registre um usuário** via `POST /users`
2. **Faça login** via `POST /sessions` e copie o `token`
3. **Configure o Bearer Token** na seção Authentication
4. **Teste rotas protegidas** (gyms, check-ins, profile)

---

## 🧪 Testes

### Executar todos os testes unitários

```bash
npm test
```

### Executar testes E2E

```bash
npm run test:e2e
```

### Executar testes em modo watch

```bash
npm run test:e2e:watch
```

### Gerar relatório de cobertura

```bash
npm run test:coverage
```

O relatório será gerado em `coverage/index.html`

### Interface visual de testes

```bash
npm run test:ui
```

### Estrutura de Testes

- **Testes Unitários:** `src/services/*.spec.ts`
  - Testam use cases isoladamente
  - Usam repositórios in-memory
- **Testes E2E:** `src/http/controllers/**/*.spec.ts`
  - Testam fluxos completos da API
  - Usam banco de dados de teste

---

## 📁 Estrutura do Projeto

```
03-api-solid/
├── prisma/
│   ├── migrations/           # Histórico de migrations
│   ├── schema.prisma         # Schema do banco de dados
│   └── seed.ts              # Script de seed
├── src/
│   ├── @types/              # Definições de tipos TypeScript
│   ├── env/                 # Validação de variáveis de ambiente
│   ├── http/
│   │   ├── controllers/     # Controllers das rotas
│   │   │   ├── users/       # Rotas de usuários
│   │   │   ├── gyms/        # Rotas de academias
│   │   │   └── check-ins/   # Rotas de check-ins
│   │   └── middlewares/     # Middlewares (auth, roles)
│   ├── lib/                 # Configurações (Prisma, etc)
│   ├── repositories/        # Camada de acesso a dados
│   │   ├── in-memory/       # Repositórios para testes
│   │   └── prisma/          # Repositórios reais (Prisma)
│   ├── services/            # Use cases (regras de negócio)
│   │   ├── errors/          # Erros customizados
│   │   └── factories/       # Factories para injeção de dependência
│   ├── utils/               # Utilitários (cálculo de distância, etc)
│   ├── app.ts               # Configuração do Fastify
│   └── server.ts            # Entry point da aplicação
├── docker-compose.yml       # Configuração do PostgreSQL
├── package.json
├── tsconfig.json
├── vite.config.mts         # Configuração do Vitest
├── TESTING_GUIDE.md        # Guia de testes manuais
└── README.md
```

### Arquitetura em Camadas

```
HTTP (Controllers) → Use Cases (Services) → Repositories → Database
```

- **Controllers:** Recebem requisições, validam dados, chamam use cases
- **Use Cases:** Contêm regras de negócio, independentes de framework
- **Repositories:** Abstraem acesso a dados (facilita testes e troca de DB)
- **Middlewares:** Autenticação, autorização, tratamento de erros

---

## 📜 Scripts Disponíveis

| Script                   | Descrição                                            |
| ------------------------ | ---------------------------------------------------- |
| `npm run start:dev`      | Inicia servidor em modo desenvolvimento (hot reload) |
| `npm start`              | Inicia servidor em modo produção                     |
| `npm run build`          | Compila TypeScript para JavaScript (pasta `build/`)  |
| `npm test`               | Executa testes unitários                             |
| `npm run test:e2e`       | Executa testes E2E                                   |
| `npm run test:e2e:watch` | Executa testes E2E em modo watch                     |
| `npm run test:coverage`  | Gera relatório de cobertura de testes                |
| `npm run test:ui`        | Abre interface visual do Vitest                      |
| `npm run seed`           | Popula banco com dados de teste                      |

---

## 📋 Regras de Negócio

### RN01: Usuários

- ✅ Não deve ser possível se cadastrar com e-mail duplicado
- ✅ Senha deve ter no mínimo 6 caracteres
- ✅ Senha é armazenada com hash bcrypt (não reversível)
- ✅ Usuários podem ser MEMBER ou ADMIN

### RN02: Autenticação

- ✅ Token JWT expira em 10 minutos
- ✅ Refresh token expira em 7 dias
- ✅ Refresh token é armazenado em cookie HttpOnly

### RN03: Academias

- ✅ Apenas ADMINs podem cadastrar academias
- ✅ Latitude deve estar entre -90 e 90
- ✅ Longitude deve estar entre -180 e 180
- ✅ Busca por proximidade usa raio de 10km

### RN04: Check-ins

- ✅ Usuário só pode fazer 1 check-in por dia
- ✅ Usuário deve estar a no máximo 100m da academia
- ✅ Check-in só pode ser validado até 20 minutos após criação
- ✅ Apenas ADMINs podem validar check-ins

---

## 🚢 Deploy

### Usando Docker

```bash
# Build da imagem
docker build -t gympass-api .

# Run container
docker run -p 3333:3333 --env-file .env gympass-api
```

### Variáveis de Ambiente em Produção

Certifique-se de configurar:

```env
NODE_ENV=production
JWT_SECRET=<chave-super-segura-gerada-randomicamente>
DATABASE_URL=<url-do-postgresql-em-producao>
```

### Plataformas Recomendadas

- **[Railway](https://railway.app/)** - Deploy automático com GitHub
- **[Render](https://render.com/)** - Free tier com PostgreSQL incluído
- **[Fly.io](https://fly.io/)** - Deploy global com Dockerfile
- **[Heroku](https://www.heroku.com/)** - Clássico, com add-on PostgreSQL

---

## 🤝 Contribuindo

Contribuições são bem-vindas! Siga os passos:

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/MinhaFeature`)
3. Commit suas mudanças (`git commit -m 'Add: Minha nova feature'`)
4. Push para a branch (`git push origin feature/MinhaFeature`)
5. Abra um Pull Request

### Padrões de Código

- Use **TypeScript** com tipagem estrita
- Siga os **princípios SOLID**
- Escreva **testes** para novas features
- Use **Conventional Commits** (feat, fix, docs, etc)

---

## 📄 Licença

Este projeto está sob a licença **ISC**.

---

## 👨‍💻 Autor

**Erackson Souza**

- GitHub: [@eracksonsouza](https://github.com/eracksonsouza)
- Repositório: [controle-pessoas-academia-API-COM-SOLID](https://github.com/eracksonsouza/controle-pessoas-academia-API-COM-SOLID)

---

## 🙏 Agradecimentos

- [Rocketseat](https://rocketseat.com.br/) - Pela inspiração e conteúdo de qualidade
- Comunidade Node.js e TypeScript

---

<p align="center">
  Feito com ❤️ e ☕ por <a href="https://github.com/eracksonsouza">Erackson Souza</a>
</p>
