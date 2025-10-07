# CineLume

[![Deploy](https://img.shields.io/badge/Acessar%20Demo-Vercel-black?style=for-the-badge&logo=vercel)](https://cinelume-portfolio-project.vercel.app/)
[![Build Status](https://img.shields.io/github/actions/workflow/status/FelipeZag0/cinelume-portfolio-project/build.yml?branch=develop&style=for-the-badge&logo=github)](https://github.com/FelipeZag0/cinelume-portfolio-project/actions/workflows/build.yml)
[![License](https://img.shields.io/github/license/FelipeZag0/cinelume-portfolio-project?style=for-the-badge)](./LICENSE)

CineLume é uma aplicação Fullstack para descoberta e organização de filmes. Encontre títulos, assista trailers, salve em listas personalizadas e gerencie tudo com uma experiência fluida e responsiva.

Construído como projeto de portfólio para demonstrar arquitetura limpa, APIs seguras, CI/CD e deploy em nuvem.

---

## Sumário

- [Demo](#demo)
- [Funcionalidades](#funcionalidades)
- [Stack Tecnológica](#stack-tecnológica)
- [Estrutura do Projeto](#estrutura-do-projeto)
- [Instalação e Configuração](#instalação-e-configuração)
  - [Executar com Docker](#executar-com-docker)
  - [Executar Localmente (sem Docker)](#executar-localmente-sem-docker)
- [Uso](#uso)
- [Contribuição](#contribuição)
- [Contato](#contato)
- [Roadmap](#roadmap)

---

## Demo

- App em produção: `https://cinelume-portfolio-project.vercel.app/`
- Backend padrão em desenvolvimento: `http://localhost:8080`

Sugestão: adicione GIFs ou imagens curtas do fluxo principal (login, busca, detalhes, criar lista) na pasta `.github/assets/` e referencie-os abaixo.

## Funcionalidades

- Autenticação com JWT (registro, login, proteção de rotas)
- Descoberta e busca de filmes via TMDb
- Detalhes do filme com trailers e informações chave
- Listas personalizadas (criar, listar, adicionar/remover filmes)
- UI responsiva com carregamento incremental

## Stack Tecnológica

- Frontend: Angular 17, TypeScript, RxJS
  - Badge: ![Angular](https://img.shields.io/badge/Angular-17-E23237?logo=angular&logoColor=white)
- Backend: Java 17, Spring Boot 3, Spring Security, Spring Data JPA
  - Badge: ![Spring](https://img.shields.io/badge/Spring%20Boot-3-6DB33F?logo=springboot&logoColor=white)
- Banco de Dados: PostgreSQL
  - Badge: ![Postgres](https://img.shields.io/badge/PostgreSQL-15-336791?logo=postgresql&logoColor=white)
- Infra/DevOps: Docker, Docker Compose, GitHub Actions, Nginx, Vercel
  - Badges: ![Docker](https://img.shields.io/badge/Docker-2496ED?logo=docker&logoColor=white) ![GitHub Actions](https://img.shields.io/badge/GitHub%20Actions-2088FF?logo=githubactions&logoColor=white) ![Vercel](https://img.shields.io/badge/Vercel-black?logo=vercel)
- Integração Externa: The Movie Database (TMDb)

## Estrutura do Projeto

```text
/home/felipe/cinelume-portfolio-project
├── backend
│  ├── Dockerfile
│  ├── pom.xml
│  └── src/main/java/com/cinelume/... (Spring Boot API)
├── frontend
│  ├── Dockerfile
│  ├── angular.json
│  └── src/app/... (Angular 17 SPA)
├── docker-compose.yml (Postgres + API + UI)
└── README.md
```

Principais portas:
- UI (Nginx): 4200 -> 80
- API (Spring): 8080
- DB (Postgres): 5433 -> 5432

## Instalação e Configuração

### Pré-requisitos

- Docker e Docker Compose
- Conta e chave da API do TMDb

### Variáveis de Ambiente

Necessárias para o backend:
- `JWT_SECRET`: chave longa e segura para assinar tokens
- `TMDB_API_KEY`: chave da API do TMDb
- `SPRING_DATASOURCE_PASSWORD`: senha do Postgres (via `POSTGRES_PASSWORD` no Compose)

### Executar com Docker

1. Clone o repositório:
   ```bash
   git clone https://github.com/FelipeZag0/cinelume-portfolio-project.git
   cd cinelume-portfolio-project
   ```
2. Defina as variáveis (pelo shell ou arquivo `.env`):
   ```bash
   export POSTGRES_PASSWORD="sua_senha_segura"
   export JWT_SECRET="sua-chave-secreta-super-longa"
   export TMDB_API_KEY="sua_chave_tmdb"
   ```
3. Suba os serviços:
   ```bash
   docker-compose up -d --build
   ```
4. Acesse:
   - UI: `http://localhost:4200`
   - API: `http://localhost:8080`

Arquivo relevante (resumo):

```yaml
services:
  postgres:
    image: postgres:15-alpine
    ports: ["5433:5432"]
  backend:
    environment:
      - SPRING_DATASOURCE_URL=jdbc:postgresql://postgres:5432/cinelume_dev
      - SPRING_DATASOURCE_USERNAME=cinelume
      - SPRING_DATASOURCE_PASSWORD=${POSTGRES_PASSWORD}
      - JWT_SECRET=${JWT_SECRET}
      - TMDB_API_KEY=${TMDB_API_KEY}
    ports: ["8080:8080"]
  frontend:
    ports: ["4200:80"]
```

### Executar Localmente (sem Docker)

Banco de Dados (recomendado via container):
```bash
docker run -d --name cinelume-db -e POSTGRES_USER=cinelume -e POSTGRES_PASSWORD=senha \
  -e POSTGRES_DB=cinelume_dev -p 5433:5432 postgres:15-alpine
```

Backend (Java 17 + Maven):
```bash
cd backend
export JWT_SECRET="sua-chave-secreta-super-longa"
export TMDB_API_KEY="sua_chave_tmdb"
export SPRING_DATASOURCE_URL="jdbc:postgresql://localhost:5433/cinelume_dev"
export SPRING_DATASOURCE_USERNAME="cinelume"
export SPRING_DATASOURCE_PASSWORD="senha"
./mvnw spring-boot:run
```

Frontend (Node 18+):
```bash
cd frontend
npm install
npm run start
# abrir http://localhost:4200
```

Nota: também é possível configurar `jwt.secret` e `jwt.expiration` em `backend/src/main/resources/application.properties` para ambiente local.

## Uso

- Acesse a UI, crie sua conta e faça login.
- Busque filmes, veja detalhes e abra o trailer.
- Crie listas e adicione filmes.

Exemplo de saúde da API:
```bash
curl -i http://localhost:8080/actuator/health || true
```

## Contato

- Autor: Felipe Zago
- LinkedIn: https://www.linkedin.com/in/felipezag0/
- GitHub: https://github.com/FelipeZag0/cinelume-portfolio-project
- Email: felipezago29@gmail.com

## Roadmap

- Melhorias de acessibilidade (ARIA, contraste, navegação por teclado)
- Paginação/virtualização de listas grandes
- Internacionalização (i18n)
- Modo offline com caching inteligente
- Testes end-to-end (Cypress/Playwright)
- Observabilidade (logs estruturados, métricas, tracing)

---

## Screenshots (opcional)

| Login | Home | Detalhes | Listas | Trailer |
| --- | --- | --- | --- | --- |
| ![](.github/assets/screenshot-login.png) | ![](.github/assets/screenshot-home.png) | ![](.github/assets/screenshot-detalhes.png) | ![](.github/assets/screenshot-listas.png) | ![](.github/assets/screenshot-trailer.png) |
