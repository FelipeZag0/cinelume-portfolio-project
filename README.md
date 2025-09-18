# CineLume

[cite_start]CineLume é uma aplicação web moderna para descoberta e organização de filmes, projetada para ajudar você a encontrar o filme perfeito para cada ocasião e manter suas listas de "para assistir" sempre organizadas. [cite: 867]

Este projeto foi construído como um portfólio técnico, demonstrando uma stack moderna com Angular e Spring Boot, práticas de CI/CD, containerização com Docker e deploy automatizado.

---

## Stack Tecnológica

* [cite_start]**Frontend:** Angular 17, TypeScript [cite: 879]
* [cite_start]**Backend:** Java 17, Spring Boot 3, Spring Security [cite: 880]
* [cite_start]**Banco de Dados:** PostgreSQL [cite: 881]
* [cite_start]**Infraestrutura:** Docker, Docker Compose [cite: 883]
* [cite_start]**CI/CD:** GitHub Actions [cite: 884]
* [cite_start]**API de Dados:** The Movie Database (TMDb) [cite: 882]

---

## Como Executar Localmente

### Pré-requisitos

* [cite_start][Docker e Docker Compose](https://www.docker.com/products/docker-desktop/) [cite: 886]
* [cite_start]Conta e Chave de API do [The Movie Database (TMDb)](https://www.themoviedb.org/signup) [cite: 887]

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
    * [cite_start]**Frontend (Angular):** [http://localhost:4200](http://localhost:4200) [cite: 898]
    * [cite_start]**Backend (Spring Boot):** [http://localhost:8080](http://localhost:8080) [cite: 899]