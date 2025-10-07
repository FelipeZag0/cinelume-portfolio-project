# CineLume

[![Deploy](https://img.shields.io/badge/Acessar%20Demo-Vercel-black?style=for-the-badge&logo=vercel)](https://cinelume-portfolio-project.vercel.app/)
[![Build Status](https://img.shields.io/github/actions/workflow/status/FelipeZag0/cinelume-portfolio-project/build.yml?branch=develop&style=for-the-badge&logo=github)](https://github.com/FelipeZag0/cinelume-portfolio-project/actions/workflows/build.yml)

CineLume é uma aplicação web moderna para descoberta e organização de filmes, projetada para ajudar você a encontrar o filme perfeito para cada ocasião e manter suas listas de "para assistir" sempre organizadas.

Este projeto foi construído como um portfólio técnico, demonstrando uma stack moderna com Angular e Spring Boot, práticas de CI/CD, containerização com Docker e deploy automatizado em nuvem.

---

## ✨ Features

* **Autenticação de Usuários:** Sistema seguro de registro e login com JSON Web Tokens (JWT).
* **Catálogo de Filmes:** Integração com a API do The Movie Database (TMDb) para buscar filmes populares, pesquisar por título e ver detalhes.
* **Listas Personalizadas:** Crie, nomeie e gerencie suas próprias listas de filmes (ex: "Para Assistir", "Favoritos").
* **Design Responsivo:** Interface construída com Angular que se adapta a desktops e dispositivos móveis.

---

## 📸 Screenshots

| Login                                      | Home                                   | Detalhes do Filme                            | Minhas Listas                                | 🎬 Trailer                                   |
| ------------------------------------------ | -------------------------------------- | --------------------------------------------- | --------------------------------------------- | --------------------------------------------- |
| ![](./.github/assets/screenshot-login.png) | ![](./.github/assets/screenshot-home.png) | ![](./.github/assets/screenshot-detalhes.png) | ![](./.github/assets/screenshot-listas.png)   | ![](./.github/assets/screenshot-trailer.png)  |

---


## 🛠️ Stack Tecnológica

* **Frontend:** Angular 17, TypeScript, RxJS
* **Backend:** Java 17, Spring Boot 3, Spring Security, Spring Data JPA
* **Banco de Dados:** PostgreSQL
* **Infraestrutura:** Docker, Docker Compose
* **CI/CD:** GitHub Actions
* **Cloud:** Deploy do Frontend no Vercel, Deploy do Backend e Banco de Dados no Render/Aiven.
* **API de Dados:** The Movie Database (TMDb)

---

## 🚀 Como Executar Localmente

### Pré-requisitos

* [Docker e Docker Compose](https://www.docker.com/products/docker-desktop/)
* Conta e Chave de API do [The Movie Database (TMDb)](https://www.themoviedb.org/signup)

### Passos

1.  **Clone o repositório:**
    ```bash
    git clone [https://github.com/FelipeZag0/cinelume-portfolio-project.git](https://github.com/FelipeZag0/cinelume-portfolio-project.git)
    cd cinelume-portfolio-project
    ```

2.  **Configure as variáveis de ambiente:**

    No arquivo `docker-compose.yml`, substitua os valores de placeholder pelas suas chaves secretas:

    ```yaml
    # Dentro do arquivo docker-compose.yml
    services:
      backend:
        ...
        environment:
          - JWT_SECRET=sua-chave-secreta-super-longa-e-dificil-de-adivinhar-aqui # <-- SUBSTITUA AQUI
          - TMDB_API_KEY=sua_chave_de_api_do_tmdb_aqui # <-- SUBSTITUA AQUI
    ```

3.  **Inicie a aplicação com Docker Compose:**

    Este comando irá construir as imagens (se necessário) e iniciar todos os contêineres em segundo plano.

    ```bash
    docker-compose up -d --build
    ```

4.  **Acesse a aplicação:**
    * Frontend estará disponível em: `http://localhost:4200`
    * Backend (API) estará disponível em: `http://localhost:8080`