# 🎮 Sistema de Leads - Node.js & MongoDB

Uma API REST moderna desenvolvida com Node.js, Express e MongoDB para gerenciamento de leads/jogadores.

## 🚀 Tecnologias Utilizadas

- **Node.js** - Runtime JavaScript
- **Express.js** - Framework web minimalista
- **MongoDB Atlas** - Banco de dados NoSQL em nuvem
- **Mongoose** - ODM para MongoDB
- **ES6 Modules** - Sintaxe moderna de módulos
- **dotenv** - Gerenciamento de variáveis de ambiente

## 📋 Funcionalidades

- ✅ **CRUD de Leads** - Criar e listar leads
- ✅ **Validação de dados** - Nome e telefone obrigatórios
- ✅ **Tratamento de telefone** - Remove caracteres especiais automaticamente
- ✅ **Validação de telefone** - Aceita apenas números entre 10-14 dígitos
- ✅ **Tratamento de erros** - Responses padronizados
- ✅ **Conexão robusta** - Configuração DNS otimizada para MongoDB Atlas

## 🏗️ Arquitetura do Projeto

```
📦 Projeto completo Node-Express/
├── 📁 models/
│   └── model.js          # Schema Mongoose para leads
├── 📁 routers/
│   └── leadsRoutes.js    # Rotas da API
├── 📁 controllers/
│   └── (vazio - futuras implementações)
├── 📄 server.js          # Servidor principal
├── 📄 package.json       # Dependências e scripts
├── 📄 .env               # Variáveis de ambiente
└── 📄 README.md          # Documentação
```

## ⚙️ Configuração e Instalação

### Pré-requisitos

- Node.js >= 16.0.0
- NPM ou Yarn
- Conta no MongoDB Atlas

### 1. Clone o repositório

```bash
git clone <url-do-repositorio>
cd "Projeto completo Node-Express"
```

### 2. Instale as dependências

```bash
npm install
```

### 3. Configure as variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto:

```env
PORT=3000
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/database?retryWrites=true&w=majority&appName=Cluster0
```

### 4. Execute o servidor

```bash
# Modo desenvolvimento
npm start

# Ou diretamente
node server.js
```

O servidor estará disponível em: `http://localhost:3000`

## 📡 API Endpoints

### Base URL: `http://localhost:3000`

| Método | Endpoint | Descrição | Body |
|--------|----------|-----------|------|
| `GET` | `/` | Página inicial | - |
| `GET` | `/leads` | Lista todos os leads | - |
| `POST` | `/leads` | Cria um novo lead | `{nome, telefone}` |

### Exemplos de Uso

#### 1. Listar todos os leads
```bash
curl -X GET http://localhost:3000/leads
```

**Resposta:**
```json
[
  {
    "_id": "507f1f77bcf86cd799439011",
    "nome": "João Silva",
    "telefone": "11987654321",
    "__v": 0
  }
]
```

#### 2. Criar um novo lead
```bash
curl -X POST http://localhost:3000/leads \
  -H "Content-Type: application/json" \
  -d '{
    "nome": "Maria Santos",
    "telefone": "(11) 99999-8888"
  }'
```

**Resposta:**
```json
{
  "message": "Criado com sucesso",
  "novoLead": {
    "_id": "507f1f77bcf86cd799439012",
    "nome": "Maria Santos",
    "telefone": "11999998888",
    "__v": 0
  }
}
```

## 🔧 Recursos Técnicos

### Tratamento de DNS
O projeto inclui configuração automática de DNS público para resolver problemas de conectividade com MongoDB Atlas:

```javascript
// Configuração DNS (Google + Cloudflare)
dns.setServers(['8.8.8.8', '1.1.1.1']);
```

### Validações Implementadas
- **Nome**: Campo obrigatório
- **Telefone**: Campo obrigatório, apenas números, entre 10-14 dígitos
- **Sanitização**: Remove caracteres especiais do telefone automaticamente

### Configurações de Timeout
```javascript
{
  serverSelectionTimeoutMS: 5000,    // 5s para seleção do servidor
  socketTimeoutMS: 45000,            // 45s timeout de inatividade  
  family: 4                          // Força IPv4
}
```

## 🚨 Tratamento de Erros

| Código | Descrição | Quando Ocorre |
|--------|-----------|---------------|
| `200` | Sucesso | Operação realizada com sucesso |
| `201` | Criado | Lead criado com sucesso |
| `400` | Bad Request | Dados inválidos ou obrigatórios ausentes |
| `500` | Server Error | Erro interno do servidor |

## 📊 Schema do Banco de Dados

### Collection: `leads`
```javascript
{
  _id: ObjectId,           // ID automático do MongoDB
  nome: String,            // Nome do lead (obrigatório)
  telefone: String,        // Telefone limpo, só números (obrigatório)
  __v: Number             // Versionamento do Mongoose
}
```

## 🛠️ Scripts Disponíveis

```bash
# Iniciar servidor
npm start

# Executar em desenvolvimento com nodemon (se instalado)
npm run dev
```

## 📦 Dependências

### Produção
- `express: ^5.1.0` - Framework web
- `mongoose: ^8.20.0` - ODM MongoDB
- `dotenv: ^17.2.3` - Variáveis de ambiente
- `mongodb: ^7.0.0` - Driver MongoDB

## 🤝 Contribuição

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/nova-feature`)
3. Commit suas mudanças (`git commit -am 'Adiciona nova feature'`)
4. Push para a branch (`git push origin feature/nova-feature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença ISC.

## 👨‍💻 Autor

Desenvolvido com ❤️ por Hugo Ragelli

---

## 🔍 Próximos Passos

- [ ] Implementar controllers separados
- [ ] Adicionar autenticação JWT
- [ ] Criar middleware de validação
- [ ] Implementar paginação
- [ ] Adicionar testes unitários
- [ ] Documentação com Swagger
- [ ] Rate limiting
- [ ] Logs estruturados

---

> **Nota:** Este projeto foi desenvolvido como estudo de Node.js, Express e MongoDB. Inclui soluções para problemas comuns de conectividade DNS com MongoDB Atlas.