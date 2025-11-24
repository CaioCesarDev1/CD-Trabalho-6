# Guia Rápido de Instalação

## Pré-requisitos

1. **Node.js 18+** instalado
   - Verifique: `node --version`
   - Download: https://nodejs.org/

2. **npm** (vem com Node.js)
   - Verifique: `npm --version`

3. **TypeScript** (opcional, mas recomendado)
   - Instale globalmente: `npm install -g typescript`

## Instalação Passo a Passo

### 1. Clone/Navegue até o projeto
```bash
cd "Distribuida 6"
```

### 2. Instale as dependências de cada serviço

Execute os seguintes comandos em sequência:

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

### 3. Compile os serviços TypeScript

```bash
# REST
cd rest
npm run build
cd ..

# SOAP
cd soap
npm run build
cd ..

# GraphQL
cd graphql
npm run build
cd ..

# gRPC
cd grpc
npm run build
cd ..
```

## Execução

Abra **4 terminais separados** e execute cada serviço:

### Terminal 1 - REST
```bash
cd rest
npm start
```
Serviço rodando em: http://localhost:3001

### Terminal 2 - SOAP
```bash
cd soap
npm start
```
Serviço rodando em: http://localhost:3002
WSDL: http://localhost:3002/wsdl

### Terminal 3 - GraphQL
```bash
cd graphql
npm start
```
Serviço rodando em: http://localhost:3003
GraphiQL: http://localhost:3003/graphql

### Terminal 4 - gRPC
```bash
cd grpc
npm start
```
Serviço rodando em: localhost:3004

## Testes Rápidos

### REST
```bash
curl http://localhost:3001/api/usuarios
```

### GraphQL
Acesse http://localhost:3003/graphql no navegador e execute:
```graphql
query {
  usuarios {
    id
    nome
    idade
  }
}
```

## Problemas Comuns

### Erro: "Cannot find module"
**Solução**: Execute `npm install` na pasta do serviço específico

### Erro: "Port already in use"
**Solução**: Pare outros processos usando as portas 3001-3004 ou altere as portas nos arquivos `src/index.ts`

### Erro de compilação TypeScript
**Solução**: 
1. Verifique se TypeScript está instalado: `tsc --version`
2. Se não estiver, instale: `npm install -g typescript`
3. Ou use: `npx tsc` em vez de `tsc`

## Próximos Passos

Após todos os serviços estarem rodando, consulte o `README.md` principal para:
- Documentação completa das APIs
- Exemplos de uso
- Testes de carga
- Análise comparativa

