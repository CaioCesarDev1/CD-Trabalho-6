# Exemplos Práticos de Uso

Este arquivo contém exemplos práticos de como usar cada uma das quatro APIs implementadas.

## 🔵 REST API

### Criar Usuário
```bash
curl.exe -X POST http://localhost:3001/api/usuarios -H "Content-Type: application/json" -d "{\"nome\":\"João Silva\",\"idade\":25}"
```

**Resposta:**
```json
{
  "id": "                                                   ",
  "nome": "João Silva",
  "idade": 25
}
```

### Listar Todos os Usuários
```bash
curl http://localhost:3001/api/usuarios
```

### Criar Música
```bash
curl.exe -X POST http://localhost:3001/api/musicas -H "Content-Type: application/json" -d "{\"nome\":\"Bohemian Rhapsody\",\"artista\":\"Queen\"}"
```

### Criar Playlist
```bash
curl -X POST http://localhost:3001/api/playlists \
  -H "Content-Type: application/json" \
  -d '{"nome":"Minhas Favoritas","usuarioId":"<id-do-usuario>"}'
```

### Adicionar Música à Playlist
```bash
curl -X POST http://localhost:3001/api/playlists/<id-playlist>/musicas \
  -H "Content-Type: application/json" \
  -d '{"musicaId":"<id-da-musica>"}'
```

### Listar Playlists de um Usuário
```bash
curl http://localhost:3001/api/usuarios/<id-usuario>/playlists
```

### Listar Músicas de uma Playlist
```bash
curl http://localhost:3001/api/playlists/<id-playlist>/musicas
```

---

## 🟢 SOAP API

### Criar Usuário
```bash
curl -X POST http://localhost:3002/soap \
  -H "Content-Type: text/xml; charset=utf-8" \
  -d '<?xml version="1.0" encoding="UTF-8"?>
<soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
  <soap:Body>
    <criarUsuario xmlns="http://streaming-musicas.com/soap">
      <nome>João Silva</nome>
      <idade>25</idade>
    </criarUsuario>
  </soap:Body>
</soap:Envelope>'
```

### Listar Usuários
```bash
curl -X POST http://localhost:3002/soap \
  -H "Content-Type: text/xml; charset=utf-8" \
  -d '<?xml version="1.0" encoding="UTF-8"?>
<soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
  <soap:Body>
    <listarUsuarios xmlns="http://streaming-musicas.com/soap"/>
  </soap:Body>
</soap:Envelope>'
```

### Listar Músicas
```bash
curl -X POST http://localhost:3002/soap \
  -H "Content-Type: text/xml; charset=utf-8" \
  -d '<?xml version="1.0" encoding="UTF-8"?>
<soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
  <soap:Body>
    <listarMusicas xmlns="http://streaming-musicas.com/soap"/>
  </soap:Body>
</soap:Envelope>'
```

### Criar Playlist
```bash
curl -X POST http://localhost:3002/soap \
  -H "Content-Type: text/xml; charset=utf-8" \
  -d '<?xml version="1.0" encoding="UTF-8"?>
<soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
  <soap:Body>
    <criarPlaylist xmlns="http://streaming-musicas.com/soap">
      <nome>Minhas Favoritas</nome>
      <usuarioId>ID_DO_USUARIO</usuarioId>
    </criarPlaylist>
  </soap:Body>
</soap:Envelope>'
```

**Nota**: Para facilitar testes SOAP, use ferramentas como:
- **Postman** (com suporte SOAP)
- **SoapUI**
- **Insomnia**

---

## 🟣 GraphQL API

### Acessar GraphiQL
Abra no navegador: http://localhost:3003/graphql

### Criar Usuário
```graphql
mutation {
  criarUsuario(input: {
    nome: "João Silva"
    idade: 25
  }) {
    id
    nome
    idade
  }
}
```

### Listar Todos os Usuários
```graphql
query {
  usuarios {
    id
    nome
    idade
  }
}
```

### Criar Música
```graphql
mutation {
  criarMusica(input: {
    nome: "Bohemian Rhapsody"
    artista: "Queen"
  }) {
    id
    nome
    artista
  }
}
```

### Criar Playlist
```graphql
mutation {
  criarPlaylist(input: {
    nome: "Minhas Favoritas"
    usuarioId: "ID_DO_USUARIO"
  }) {
    id
    nome
    usuarioId
  }
}
```

### Query Completa com Relacionamentos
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

### Adicionar Música à Playlist
```graphql
mutation {
  adicionarMusicaAPlaylist(
    playlistId: "ID_DA_PLAYLIST"
    musicaId: "ID_DA_MUSICA"
  ) {
    id
    nome
    musicasIds
    musicas {
      id
      nome
      artista
    }
  }
}
```

### Listar Playlists de um Usuário
```graphql
query {
  playlistsPorUsuario(usuarioId: "ID_DO_USUARIO") {
    id
    nome
    musicas {
      id
      nome
      artista
    }
  }
}
```

### Listar Músicas de uma Playlist
```graphql
query {
  musicasPorPlaylist(playlistId: "ID_DA_PLAYLIST") {
    id
    nome
    artista
  }
}
```

### Via cURL (HTTP POST)
```bash
curl -X POST http://localhost:3003/graphql \
  -H "Content-Type: application/json" \
  -d '{
    "query": "query { usuarios { id nome idade } }"
  }'
```

---

## 🟡 gRPC API

### Usando grpcurl

**Instalação do grpcurl:**
```bash
# Windows (via Chocolatey)
choco install grpcurl

# Linux/Mac
go install github.com/fullstorydev/grpcurl/cmd/grpcurl@latest
```

### Listar Músicas
```bash
grpcurl -plaintext localhost:3004 streaming.StreamingMusicasService/ListarMusicas
```

### Criar Usuário
```bash
grpcurl -plaintext \
  -d '{"nome":"João Silva","idade":25}' \
  localhost:3004 streaming.StreamingMusicasService/CriarUsuario
```

### Criar Música
```bash
grpcurl -plaintext \
  -d '{"nome":"Bohemian Rhapsody","artista":"Queen"}' \
  localhost:3004 streaming.StreamingMusicasService/CriarMusica
```

### Criar Playlist
```bash
grpcurl -plaintext \
  -d '{"nome":"Minhas Favoritas","usuarioId":"ID_DO_USUARIO"}' \
  localhost:3004 streaming.StreamingMusicasService/CriarPlaylist
```

### Listar Playlists de um Usuário
```bash
grpcurl -plaintext \
  -d '{"usuarioId":"ID_DO_USUARIO"}' \
  localhost:3004 streaming.StreamingMusicasService/ListarPlaylistsPorUsuario
```

### Adicionar Música à Playlist
```bash
grpcurl -plaintext \
  -d '{"playlistId":"ID_DA_PLAYLIST","musicaId":"ID_DA_MUSICA"}' \
  localhost:3004 streaming.StreamingMusicasService/AdicionarMusicaAPlaylist
```

### Listar Todos os Métodos Disponíveis
```bash
grpcurl -plaintext localhost:3004 list streaming.StreamingMusicasService
```

### Descrever um Método
```bash
grpcurl -plaintext localhost:3004 describe streaming.StreamingMusicasService.CriarUsuario
```

---

## 🔄 Fluxo Completo de Exemplo

### 1. Criar um Usuário (REST)
```bash
USUARIO_ID=$(curl -s -X POST http://localhost:3001/api/usuarios \
  -H "Content-Type: application/json" \
  -d '{"nome":"Maria Santos","idade":30}' | jq -r '.id')
echo "Usuário criado: $USUARIO_ID"
```

### 2. Criar Músicas (REST)
```bash
MUSICA1_ID=$(curl -s -X POST http://localhost:3001/api/musicas \
  -H "Content-Type: application/json" \
  -d '{"nome":"Imagine","artista":"John Lennon"}' | jq -r '.id')

MUSICA2_ID=$(curl -s -X POST http://localhost:3001/api/musicas \
  -H "Content-Type: application/json" \
  -d '{"nome":"Hotel California","artista":"Eagles"}' | jq -r '.id')
```

### 3. Criar Playlist (GraphQL)
```graphql
mutation {
  criarPlaylist(input: {
    nome: "Músicas Clássicas"
    usuarioId: "USUARIO_ID_AQUI"
  }) {
    id
    nome
  }
}
```

### 4. Adicionar Músicas à Playlist (REST)
```bash
curl -X POST http://localhost:3001/api/playlists/PLAYLIST_ID/musicas \
  -H "Content-Type: application/json" \
  -d "{\"musicaId\":\"$MUSICA1_ID\"}"

curl -X POST http://localhost:3001/api/playlists/PLAYLIST_ID/musicas \
  -H "Content-Type: application/json" \
  -d "{\"musicaId\":\"$MUSICA2_ID\"}"
```

### 5. Consultar Playlist Completa (GraphQL)
```graphql
query {
  playlist(id: "PLAYLIST_ID_AQUI") {
    id
    nome
    usuario {
      nome
      idade
    }
    musicas {
      id
      nome
      artista
    }
  }
}
```

---

## 🛠️ Ferramentas Recomendadas

### REST
- **Postman** - https://www.postman.com/
- **Insomnia** - https://insomnia.rest/
- **cURL** - Linha de comando

### SOAP
- **SoapUI** - https://www.soapui.org/
- **Postman** (com suporte SOAP)
- **Insomnia**

### GraphQL
- **GraphiQL** (já incluído) - http://localhost:3003/graphql
- **Altair GraphQL Client** - https://altairgraphql.dev/
- **Insomnia** (com suporte GraphQL)

### gRPC
- **grpcurl** - https://github.com/fullstorydev/grpcurl
- **BloomRPC** - https://github.com/uw-labs/bloomrpc
- **Postman** (com suporte gRPC)

---

## 📝 Notas

1. **IDs**: Substitua `ID_DO_USUARIO`, `ID_DA_MUSICA`, `ID_DA_PLAYLIST` pelos IDs reais retornados pelas operações de criação.

2. **jq**: Para processar JSON no bash, instale `jq`:
   ```bash
   # Windows (Chocolatey)
   choco install jq
   
   # Linux
   sudo apt-get install jq
   
   # Mac
   brew install jq
   ```

3. **Testes**: Sempre teste as operações de criação antes de usar os IDs em outras operações.

4. **Erros**: Se receber erros 404, verifique se os IDs estão corretos e se os recursos foram criados.

