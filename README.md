# ✡️ Portal SIAO

API do Portal SIAO — um portal de devocional diário. Projeto de portfólio/estudo construído para praticar Clean Architecture, DDD e Arquitetura Hexagonal em Node.js/TypeScript.

## Sobre o projeto

O Portal SIAO permite que usuários escrevam e publiquem devocionais diários (título, conteúdo e data). O modelo de dados já prevê devocionais sem um usuário associado, deixando espaço para uma futura geração automática via IA — mas essa parte ainda não foi implementada; o foco atual é a fundação da API (arquitetura, domínio, testes).

Funcionalidades futuras (listagem, histórico, categorias, favoritos, compartilhamento, geração por IA) estão descritas em [docs/tasks/DEV-001-create-devotional.md](docs/tasks/DEV-001-create-devotional.md#18-future-improvements).

## Stack

- **Node.js 22** + **TypeScript**
- **Express** (HTTP)
- **TypeORM** + **MySQL 8.4** (persistência)
- **Redis** (cache, uso futuro)
- **Docker** + **Nginx** (build e proxy reverso)
- **Vitest** + **Supertest** (testes)

Arquitetura: Clean Architecture, DDD e Arquitetura Hexagonal. Ver [docs/standards/ARCHITECTURE.md](docs/standards/ARCHITECTURE.md).

## Como rodar a API

### Via Docker (recomendado)

1. Copie o arquivo de variáveis de ambiente:

   ```bash
   cp .env.example .env
   ```

2. Suba os containers (Nginx + Node + MySQL + Redis):

   ```bash
   docker compose up -d --build
   ```

3. A API estará disponível em `http://localhost:8080` (porta do Nginx, configurável via `NGINX_PORT` no `.env`).

4. Para acompanhar os logs da aplicação:

   ```bash
   docker compose logs -f node
   ```

5. Para parar os containers:

   ```bash
   docker compose down
   ```

### Localmente (sem Docker)

Requer Node.js 22+ e acesso a um MySQL/Redis (local ou via `docker compose up -d mysql redis`).

```bash
cp .env.example .env
npm install
npm run dev
```

A API sobe em `http://localhost:3000` (ou na porta definida em `PORT`).

### Scripts disponíveis

| Script | Descrição |
|---|---|
| `npm run dev` | Sobe a API em modo desenvolvimento (hot reload via `tsx watch`) |
| `npm run build` | Compila o TypeScript para `dist/` |
| `npm start` | Roda a versão compilada (`dist/main.js`) |
| `npm run typecheck` | Checa os tipos sem gerar build (`tsc --noEmit`) |
| `npm test` | Roda a suíte de testes (Vitest) |

### Rodando sem Node instalado localmente

Se você não tem Node.js instalado na máquina, use o `docker-compose.override.yml` do projeto — ele já builda o serviço `node` com todas as devDependencies (target `development`) e monta `src/` como volume, então não precisa rebuildar a cada mudança de código:

```bash
docker compose build node
docker compose run --rm --no-deps node npm test
```

O `--no-deps` pula mysql/redis, que não são necessários pois os testes usam um repositório fake em memória.

## Documentação

- [docs/standards/](docs/standards/) — padrões de arquitetura, código, API e testes do projeto.
- [docs/tasks/](docs/tasks/) — tasks de desenvolvimento, seguindo o formato definido em [TASK_STANDARD.md](docs/standards/TASK_STANDARD.md).
