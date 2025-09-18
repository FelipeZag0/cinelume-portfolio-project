# CineLume

CineLume é uma aplicação web moderna para descoberta e organização de filmes, projetada para ajudar você a encontrar o filme perfeito para cada ocasião e manter suas listas de "para assistir" sempre organizadas.

Este projeto foi construído como um portfólio técnico, demonstrando uma stack moderna com Angular e Spring Boot, práticas de CI/CD, containerização com Docker e deploy automatizado.

---

## Stack Tecnológica

* **Frontend:** Angular 17, TypeScript
* **Backend:** Java 17, Spring Boot 3, Spring Security
* **Banco de Dados:** PostgreSQL
* **Infraestrutura:** Docker, Docker Compose
* **CI/CD:** GitHub Actions
* **API de Dados:** The Movie Database (TMDb)

---

## Como Executar Localmente

### Pré-requisitos

* [Docker e Docker Compose](https://www.docker.com/products/docker-desktop/)
* Conta e Chave de API do [The Movie Database (TMDb)](https://www.themoviedb.org/signup)

### Passos

1.  **Clone o repositório:**
    ```bash
    git clone https://github.com/FelipeZag0/cinelume-portfolio-project.git
    cd cinelume-portfolio-project
    ```

2.  **Configure as variáveis de ambiente:**

    As credenciais e chaves secretas são gerenciadas diretamente no arquivo `docker-compose.yml` para simplificar o ambiente de desenvolvimento local. Abra o arquivo e substitua os valores de placeholder:

    ```yaml
    # Dentro do arquivo docker-compose.yml

    services:
      backend:
        ...
        environment:
          ...
          - JWT_SECRET=sua-chave-secreta-super-longa-e-dificil-de-adivinhar-aqui # <-- SUBSTITUA AQUI
          - TMDB_API_KEY=sua_chave_de_api_do_tmdb_aqui # <-- SUBSTITUA AQUI
    ```

3.  **Inicie a aplicação com Docker Compose:**
    ```bash
    docker-compose up --build
    ```

4.  **Acesse as aplicações:**
    * **Frontend (Angular):** [http://localhost:4200](http://localhost:4200)
    * **Backend (Spring Boot):** [http://localhost:8080](http://localhost:8080)
