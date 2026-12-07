# Classificados IPT

## 📋 Visão Geral do Projeto

Aplicação Web do tipo Single Page Application (SPA) desenvolvida em React para publicação e consulta de anúncios classificados.

- **Frontoffice (Área Pública):** qualquer visitante pode pesquisar anúncios, filtrar por categoria, ver os detalhes dos artigos e consultar o perfil dos vendedores. Os utilizadores com sessão iniciada podem ainda guardar anúncios nos favoritos (likes).
- **Backoffice (Dashboard Privada):** área protegida por autenticação (username e password) onde cada utilizador gere os seus anúncios, favoritos e mensagens, e personaliza o seu perfil.


## 🛠️ Tecnologias

| Camada | Tecnologia |
| ---    |        --- |
| Frontend | React 19, Vite, React Router 7, lucide-react (ícones) |
| API (backend) | Cloudflare Workers (projeto `auth-api`, em repositório/pasta separado) |
| Base de dados | Cloudflare D1 (SQLite) |
| Sessão | Context API + `localStorage` |

A API deixou de usar Google Sheets + Sheety devido há quantidade de requests disponibilizados na versão de grátis ser insuficiente.
O frontend fala diretamente com o Worker através do `fetch`, usando o URL definido em `VITE_AUTH_WORKER_URL`.


## 🗄️ Modelo de Dados (Cloudflare D1)

- **utilizadores:** id, nome, username, passwordHash (SHA-256 com salt), foto, bio, curso, contacto (handle do Instagram), contactoVisivel
- **categorias:** id, nome (ex: Eletrónica, Mobiliário, Desporto, Roupa, Gaming)
- **anuncios:** id, titulo, descricao, preco, imagem (URL), categoriaId, userId, visualizacoes (a coluna `likes` já não é usada, os likes são calculados a partir de `favoritos`)
- **favoritos:** userId, anuncioId (chave primária composta)

O esquema completo está em `auth-api/schema.sql`.


## 🔌 Rotas da API (Worker)

| Método | Rota | Descrição |
| --- | --- | --- |
| GET | `/categorias` | Lista as categorias |
| GET | `/anuncios?userId=` | Lista os anúncios (com `gostou` se houver `userId`) |
| POST | `/anuncios` | Cria um anúncio |
| POST | `/anuncios/:id/like` | Adiciona ou remove o anúncio dos favoritos |
| POST | `/anuncios/:id/view` | Regista uma visualização (não conta a do dono) |
| GET | `/favoritos?userId=` | Lista os anúncios favoritos do utilizador |
| POST | `/register` | Cria uma conta |
| POST | `/login` | Inicia sessão |
| GET | `/perfil/:username` | Perfil público (o contacto só aparece se estiver visível) |
| POST | `/perfil` | Atualiza o perfil |
| POST | `/perfil/password` | Altera a password |



## ✅ Tasklist de Desenvolvimento

### Fase 1: Configuração Inicial e Dados

- [x] Inicializar o projeto React com Vite.
- [x] Criar repositório no GitHub (e adicionar pauloagsantos caso seja privado).
- [x] Configurar o roteamento da SPA (react-router-dom) e a estrutura base de pastas.
- [x] Criar a base de dados (Cloudflare D1) com utilizadores, categorias, anuncios e favoritos.
- [x] Criar o Worker com os endpoints da API e testá-los.

### Fase 2: Solução Básica (Meta: até 14 valores)

- [x] Serviço de API: funções para consumir os endpoints do Worker (`fetch`).
- [x] Autenticação: páginas de Registo e Login, com sessão guardada em Context/localStorage e rotas protegidas.
- [ ] CRUD no Backoffice:
  - [ ] Listar anúncios do utilizador autenticado.
  - [x] Formulário para criar novo anúncio (com URL de imagem).
  - [ ] Formulário/Modal para editar anúncio existente.
  - [ ] Botão para apagar anúncio (com confirmação).
- [ ] Frontoffice (Consulta):
  - [x] Página inicial com listagem pública de todos os anúncios (card com imagem, título e preço).
  - [x] Pesquisa em tempo real por título.
  - [ ] Paginação (segmentação dos resultados por páginas).
  - [x] Página de detalhe de um anúncio individual.
- [x] Responsividade: layout adaptado a computador e smartphone (Flexbox / Grid / Media Queries).

### Fase 3: Solução Intermédia (Meta: até 16 valores)

- [x] Associar cada anúncio a uma Categoria (`categoriaId`) na criação.
- [x] Mostrar o nome da categoria nos cards e na página de detalhe.
- [x] Filtro por categoria no Frontoffice (em conjunto com a pesquisa).
- [ ] (Opcional) Gerir categorias no Backoffice.

### Fase 4: Solução Avançada e Funcionalidades Extra (Meta: até 18+ valores)

- [x] Like / Favoritos no detalhe do anúncio, guardado na base de dados e com contador atualizado.
- [ ] Página de favoritos na Dashboard (a API `GET /favoritos` já existe).
- [ ] Mensagens / perguntas ao vendedor no detalhe do anúncio (em desenvolvimento).
- [x] Contador de visualizações incrementado ao abrir o detalhe do anúncio.
- [ ] Resumo de estatísticas na dashboard do vendedor (total de anúncios, visualizações e likes).
- [x] Personalização do perfil: foto, bio, curso, Instagram (com opção de o esconder), perfil público e alteração de password.
