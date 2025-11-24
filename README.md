# Serviço de Streaming de Músicas

Sistema completo de serviço de streaming de músicas implementado em quatro tecnologias diferentes de comunicação remota: **REST**, **SOAP**, **GraphQL** e **gRPC**.

## 📋 Índice

- [Visão Geral](#visão-geral)
- [Modelo de Dados](#modelo-de-dados)
- [Arquitetura do Projeto](#arquitetura-do-projeto)
- [Instalação e Execução](#instalação-e-execução)
- [Documentação das APIs](#documentação-das-apis)
- [Testes de Carga](#testes-de-carga)
- [Análise Comparativa](#análise-comparativa)
- [Exemplos de Uso](#exemplos-de-uso)

## 🎯 Visão Geral

Este projeto implementa um serviço distribuído para gerenciamento de usuários, músicas e playlists, seguindo exatamente o diagrama UML fornecido. O mesmo serviço foi implementado quatro vezes, utilizando diferentes tecnologias de comunicação remota, permitindo uma comparação direta entre elas.

### Funcionalidades

- ✅ CRUD completo para Usuários, Músicas e Playlists
- ✅ Consultas relacionais (playlists por usuário, músicas por playlist, etc.)
- ✅ Validação de integridade referencial
- ✅ Armazenamento em memória (estruturas de dados)
- ✅ Documentação completa para cada tecnologia

## 📊 Modelo de Dados

### Entidades

#### Usuário
- `id`: String (identificador único)
- `nome`: String
- `idade`: Integer
- **Relacionamento**: Possui 0..* playlists

#### Música
- `id`: String (identificador único)
- `nome`: String
- `artista`: String
- **Relacionamento**: Pode estar em 0..* playlists

#### Playlist
- `id`: String (identificador único)
- `nome`: String
- `usuarioId`: String (referência ao usuário)
- `musicasIds`: Array<String> (referências às músicas)
- **Relacionamentos**:
  - Pertence a exatamente 1 usuário (1..1)
  - Contém 0..* músicas (0..*)

### Diagrama de Relacionamentos

```
┌─────────────┐
│  Usuário    │
│  - id       │
│  - nome     │
│  - idade    │
└──────┬──────┘
       │ 1
       │
       │ 0..*
┌──────▼──────┐
│  Playlist   │
│  - id       │
│  - nome     │
│  - usuarioId│
└──────┬──────┘
       │
       │ 0..*
       │
┌──────▼──────┐
│   Música    │
│  - id       │
│  - nome     │
│  - artista  │
└─────────────┘
```

## 🏗️ Arquitetura do Projeto

```
.
├── shared/              # Código compartilhado
│   ├── models.ts       # Modelos de dados e repositório
│   └── utils.ts        # Utilitários
├── rest/               # Implementação REST
│   ├── src/
│   │   └── index.ts
│   ├── openapi.yaml    # Documentação OpenAPI
│   └── package.json
├── soap/               # Implementação SOAP
│   ├── src/
│   │   ├── index.ts
│   │   └── service.ts
│   ├── wsdl.wsdl       # Arquivo WSDL
│   └── package.json
├── graphql/            # Implementação GraphQL
│   ├── src/
│   │   ├── index.ts
│   │   └── schema.ts
│   ├── schema.graphql  # Schema GraphQL
│   └── package.json
├── grpc/               # Implementação gRPC
│   ├── src/
│   │   └── index.ts
│   ├── proto/
│   │   └── streaming.proto  # Arquivo .proto
│   └── package.json
├── tests/              # Testes de carga
│   ├── load-tests.js
│   └── grpc-load-test.sh
└── README.md
```

## 🚀 Instalação e Execução

### Pré-requisitos

- Node.js 18+ e npm
- TypeScript (instalado globalmente ou via npm)
- k6 (para testes de carga): https://k6.io/docs/getting-started/installation/

### Instalação

1. Clone o repositório:
```bash
git clone <url-do-repositorio>
cd "Distribuida 6"
```

2. Instale as dependências de cada serviço:

```bash
# REST
cd rest
npm install
cd ..

# SOAP
cd soap
npm install
cd ..

# GraphQL
cd graphql
npm install
cd ..

# gRPC
cd grpc
npm install
cd ..
```

### Execução

Cada serviço deve ser executado em um terminal separado:

#### REST (Porta 3001)
```bash
cd rest
npm run build
npm start
```

#### SOAP (Porta 3002)
```bash
cd soap
npm run build
npm start
```

#### GraphQL (Porta 3003)
```bash
cd graphql
npm run build
npm start
```

#### gRPC (Porta 3004)
```bash
cd grpc
npm run build
npm start
```

## 📚 Documentação das APIs

### REST API

**Base URL**: `http://localhost:3001`

#### Endpoints Principais

##### Usuários
- `GET /api/usuarios` - Listar todos os usuários
- `GET /api/usuarios/:id` - Obter usuário por ID
- `POST /api/usuarios` - Criar usuário
- `PUT /api/usuarios/:id` - Atualizar usuário
- `DELETE /api/usuarios/:id` - Remover usuário

##### Músicas
- `GET /api/musicas` - Listar todas as músicas
- `GET /api/musicas/:id` - Obter música por ID
- `POST /api/musicas` - Criar música
- `PUT /api/musicas/:id` - Atualizar música
- `DELETE /api/musicas/:id` - Remover música

##### Playlists
- `GET /api/playlists` - Listar todas as playlists
- `GET /api/playlists/:id` - Obter playlist por ID
- `POST /api/playlists` - Criar playlist
- `PUT /api/playlists/:id` - Atualizar playlist
- `DELETE /api/playlists/:id` - Remover playlist
- `GET /api/usuarios/:usuarioId/playlists` - Listar playlists de um usuário
- `GET /api/playlists/:id/musicas` - Listar músicas de uma playlist
- `GET /api/musicas/:musicaId/playlists` - Listar playlists que contêm uma música
- `POST /api/playlists/:id/musicas` - Adicionar música à playlist
- `DELETE /api/playlists/:id/musicas/:musicaId` - Remover música de playlist

**Documentação OpenAPI**: Consulte `rest/openapi.yaml` ou acesse um visualizador OpenAPI online.

### SOAP API

**Base URL**: `http://localhost:3002`
**WSDL**: `http://localhost:3002/wsdl`
**Endpoint SOAP**: `http://localhost:3002/soap`

#### Operações Disponíveis

- `criarUsuario`, `obterUsuario`, `listarUsuarios`, `atualizarUsuario`, `removerUsuario`
- `criarMusica`, `obterMusica`, `listarMusicas`, `atualizarMusica`, `removerMusica`
- `criarPlaylist`, `obterPlaylist`, `listarPlaylists`, `listarPlaylistsPorUsuario`, `listarMusicasPorPlaylist`, `listarPlaylistsPorMusica`, `atualizarPlaylist`, `adicionarMusicaAPlaylist`, `removerMusicaDePlaylist`, `removerPlaylist`

**WSDL**: Consulte `soap/wsdl.wsdl`

### GraphQL API

**Base URL**: `http://localhost:3003`
**GraphiQL**: `http://localhost:3003/graphql`

#### Queries

```graphql
query {
  usuarios { id nome idade }
  musicas { id nome artista }
  playlists { id nome usuarioId }
  playlistsPorUsuario(usuarioId: "id") { id nome }
  musicasPorPlaylist(playlistId: "id") { id nome artista }
  playlistsPorMusica(musicaId: "id") { id nome }
}
```

#### Mutations

```graphql
mutation {
  criarUsuario(input: { nome: "João", idade: 25 }) { id nome }
  criarMusica(input: { nome: "Música", artista: "Artista" }) { id nome }
  criarPlaylist(input: { nome: "Minha Playlist", usuarioId: "id" }) { id nome }
  adicionarMusicaAPlaylist(playlistId: "id", musicaId: "id") { id musicasIds }
}
```

**Schema**: Consulte `graphql/schema.graphql`

### gRPC API

**Endpoint**: `localhost:3004`

#### Serviço: `StreamingMusicasService`

**Métodos RPC**:
- `CriarUsuario`, `ObterUsuario`, `ListarUsuarios`, `AtualizarUsuario`, `RemoverUsuario`
- `CriarMusica`, `ObterMusica`, `ListarMusicas`, `AtualizarMusica`, `RemoverMusica`
- `CriarPlaylist`, `ObterPlaylist`, `ListarPlaylists`, `ListarPlaylistsPorUsuario`, `ListarMusicasPorPlaylist`, `ListarPlaylistsPorMusica`, `AtualizarPlaylist`, `AdicionarMusicaAPlaylist`, `RemoverMusicaDePlaylist`, `RemoverPlaylist`

**Arquivo .proto**: Consulte `grpc/proto/streaming.proto`

## 🧪 Testes de Carga

### Executando Testes com k6

#### REST
```bash
cd tests
k6 run --env TEST_TYPE=rest load-tests.js
```

#### SOAP
```bash
k6 run --env TEST_TYPE=soap load-tests.js
```

#### GraphQL
```bash
k6 run --env TEST_TYPE=graphql load-tests.js
```

#### gRPC (usando ghz)
```bash
# Instale ghz: go install github.com/bojand/ghz@latest
cd tests
chmod +x grpc-load-test.sh
./grpc-load-test.sh
```

### Configuração dos Testes

Os testes estão configurados para:
- **Ramp-up gradual**: 0 → 50 usuários (30s) → 100 usuários (30s)
- **Duração estável**: 50 usuários (1min) → 100 usuários (1min)
- **Ramp-down**: 100 → 0 usuários (30s)
- **Thresholds**:
  - 95% das requisições < 500ms
  - Taxa de erro < 10%

## 📈 Análise Comparativa

### Características das Tecnologias

| Característica | REST | SOAP | GraphQL | gRPC |
|---------------|------|------|---------|------|
| **Protocolo** | HTTP | HTTP/SMTP | HTTP | HTTP/2 |
| **Formato** | JSON/XML | XML | JSON | Protocol Buffers |
| **Overhead** | Baixo | Alto | Médio | Muito Baixo |
| **Tipagem** | Não | Sim (WSDL) | Sim (Schema) | Sim (.proto) |
| **Flexibilidade** | Alta | Baixa | Muito Alta | Média |
| **Cache** | Nativo | Limitado | Limitado | Não |
| **Complexidade** | Baixa | Alta | Média | Média |

### Vantagens e Desvantagens

#### REST
**Vantagens**:
- Simples e fácil de entender
- Suporte nativo a cache HTTP
- Amplamente adotado
- Ferramentas maduras

**Desvantagens**:
- Over-fetching e under-fetching
- Múltiplas requisições para dados relacionados
- Sem tipagem forte

#### SOAP
**Vantagens**:
- Padronização forte (WSDL)
- Suporte a transações
- Segurança robusta (WS-Security)
- Independente de plataforma

**Desvantagens**:
- Overhead XML alto
- Complexidade de implementação
- Menos flexível
- Menos popular atualmente

#### GraphQL
**Vantagens**:
- Query flexível (buscar apenas o necessário)
- Schema tipado
- Uma única requisição para dados relacionados
- Ferramentas excelentes (GraphiQL)

**Desvantagens**:
- Curva de aprendizado
- Cache mais complexo
- Possibilidade de queries complexas (N+1)
- Overhead em queries simples

#### gRPC
**Vantagens**:
- Performance excelente (Protocol Buffers)
- Tipagem forte
- Streaming bidirecional
- Geração automática de código

**Desvantagens**:
- Menos suporte em navegadores
- Requer ferramentas específicas
- Menos legível (binário)
- Menos maduro que REST

### Resultados Esperados dos Testes de Carga

**Nota**: Os resultados reais dependem do ambiente de execução. Em geral:

1. **gRPC**: Melhor performance (menor latência, maior throughput)
2. **REST**: Boa performance, balanceada
3. **GraphQL**: Performance similar ao REST, mas com overhead de parsing
4. **SOAP**: Maior overhead devido ao XML

## 💡 Exemplos de Uso

### REST - Criar Usuário e Playlist

```bash
# Criar usuário
curl -X POST http://localhost:3001/api/usuarios \
  -H "Content-Type: application/json" \
  -d '{"nome":"João Silva","idade":25}'

# Criar música
curl -X POST http://localhost:3001/api/musicas \
  -H "Content-Type: application/json" \
  -d '{"nome":"Bohemian Rhapsody","artista":"Queen"}'

# Criar playlist
curl -X POST http://localhost:3001/api/playlists \
  -H "Content-Type: application/json" \
  -d '{"nome":"Minhas Favoritas","usuarioId":"<id-do-usuario>"}'

# Adicionar música à playlist
curl -X POST http://localhost:3001/api/playlists/<id>/musicas \
  -H "Content-Type: application/json" \
  -d '{"musicaId":"<id-da-musica>"}'
```

### SOAP - Criar Usuário

```xml
POST http://localhost:3002/soap
Content-Type: text/xml

<?xml version="1.0" encoding="UTF-8"?>
<soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
  <soap:Body>
    <criarUsuario xmlns="http://streaming-musicas.com/soap">
      <nome>João Silva</nome>
      <idade>25</idade>
    </criarUsuario>
  </soap:Body>
</soap:Envelope>
```

### GraphQL - Query Completa

```graphql
query {
  usuarios {
    id
    nome
    idade
    playlists {
      id
      nome
      musicas {
        id
        nome
        artista
      }
    }
  }
}
```

### gRPC - Usando grpcurl

```bash
# Listar músicas
grpcurl -plaintext localhost:3004 streaming.StreamingMusicasService/ListarMusicas

# Criar usuário
grpcurl -plaintext -d '{"nome":"João Silva","idade":25}' \
  localhost:3004 streaming.StreamingMusicasService/CriarUsuario
```

## 🔧 Tecnologias Utilizadas

- **Node.js** - Runtime JavaScript
- **TypeScript** - Tipagem estática
- **Express** - Framework web
- **soap** - Biblioteca SOAP para Node.js
- **GraphQL** - Query language e runtime
- **@grpc/grpc-js** - Implementação gRPC para Node.js
- **k6** - Ferramenta de testes de carga
- **ghz** - Ferramenta de testes de carga gRPC

## 📝 Notas de Implementação

### Armazenamento

O sistema utiliza armazenamento em memória através de estruturas `Map` do JavaScript. Todos os dados são perdidos ao reiniciar o serviço. Para persistência, seria necessário implementar:

- Persistência em arquivos JSON
- Banco de dados (PostgreSQL, MongoDB, etc.)
- Cache distribuído (Redis)

### Integridade Referencial

O sistema garante integridade referencial:

- Não permite criar playlist para usuário inexistente
- Não permite adicionar música inexistente a playlist
- Ao remover usuário, todas suas playlists são removidas
- Ao remover música, ela é removida de todas as playlists

### Compartilhamento de Estado

Todas as quatro implementações compartilham o mesmo repositório em memória (`shared/models.ts`), garantindo consistência entre as diferentes APIs quando executadas simultaneamente.

## 📄 Licença

Este projeto foi desenvolvido para fins acadêmicos.

## 👥 Autores

Desenvolvido como parte de um projeto acadêmico sobre Sistemas Distribuídos.

---

**Repositório GitHub**: [Link do repositório]

Para mais informações, consulte a documentação específica de cada tecnologia nas respectivas pastas.

