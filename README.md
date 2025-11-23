# 🎮 Sistema de Leads - Node.js & MongoDB

Uma API REST desenvolvida com Node.js, Express e MongoDB para gerenciamento de leads com identificação automática de estado por DDD.

## 🚀 Tecnologias Utilizadas

- **Node.js** - Runtime JavaScript
- **Express.js** - Framework web
- **MongoDB Atlas** - Banco de dados NoSQL em nuvem
- **Mongoose** - ODM para MongoDB
- **ES6 Modules** - Sintaxe moderna de módulos
- **dotenv** - Gerenciamento de variáveis de ambiente

## 📋 Funcionalidades

- ✅ **CRUD de Leads** - Criar e listar leads
- ✅ **Validação de dados** - Nome e telefone obrigatórios
- ✅ **Tratamento inteligente de telefone** - Adiciona código do país (55) automaticamente
- ✅ **Identificação automática de estado** - Detecta UF através do DDD
- ✅ **Validação de telefone** - Aceita apenas números entre 10-14 dígitos
- ✅ **Prevenção de duplicatas** - Telefones únicos no banco de dados
- ✅ **Rastreamento de origem** - Campo opcional para identificar fonte do lead
- ✅ **Arquitetura em camadas** - Separação entre Controllers, Services e Models
- ✅ **Tratamento robusto de erros** - Responses padronizados e informativos
- ✅ **Conexão robusta** - Configuração DNS otimizada para MongoDB Atlas

## 🏗️ Arquitetura do Projeto

```
📦 Projeto completo Node-Express/
├── 📁 controllers/
│   └── leadsController.js    # Controladores das rotas
├── 📁 models/
│   └── model.js              # Schema Mongoose para leads
├── 📁 routers/
│   └── leadsRoutes.js        # Definição de rotas da API
├── 📁 services/
│   └── leadService.js        # Lógica de negócio
├── 📁 utils/
│   ├── dddEstado.js          # Mapeamento DDD → Estado
│   └── tratamentoNumero.js   # Tratamento e validação de telefone
├── 📄 server.js              # Servidor principal
├── 📄 package.json           # Dependências e scripts
├── 📄 .env                   # Variáveis de ambiente
└── 📄 README.md              # Documentação
```

### Arquitetura em Camadas

O projeto segue o padrão **MVC** (Model-View-Controller) adaptado para APIs:

- **Routes** → Define os endpoints e mapeia para controllers
- **Controllers** → Recebe requisições e delega para services
- **Services** → Contém a lógica de negócio
- **Models** → Define estrutura de dados (Mongoose Schema)
- **Utils** → Funções auxiliares reutilizáveis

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
| `GET` | `/leads` | Lista todos os leads | - |
| `POST` | `/leads` | Cria um novo lead | `{nome, telefone, origem?}` |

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
    "telefone": "5511987654321",
    "origem": "Facebook",
    "estado": "SP",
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
    "telefone": "(21) 99999-8888",
    "origem": "Instagram"
  }'
```

**Resposta:**
```json
{
  "message": "Criado com sucesso",
  "novoLead": {
    "_id": "507f1f77bcf86cd799439012",
    "nome": "Maria Santos",
    "telefone": "5521999998888",
    "origem": "Instagram",
    "estado": "RJ",
    "__v": 0
  }
}
```

## 🔧 Recursos Técnicos

### Tratamento Inteligente de Telefone

O sistema automaticamente:
1. **Remove caracteres especiais** (parênteses, hífens, espaços)
2. **Adiciona código do país** (55) se não estiver presente
3. **Valida o tamanho** (10-14 dígitos)
4. **Identifica o estado** através do DDD

```javascript
// Exemplo de tratamento
Input:  "(21) 99999-8888"
Output: "5521999998888"
Estado: "RJ"
```

### Identificação Automática de Estado

Mapeamento completo de todos os DDDs brasileiros para seus respectivos estados:

```javascript
// Exemplos de DDDs
"11" → "SP"  |  "21" → "RJ"  |  "31" → "MG"
"41" → "PR"  |  "51" → "RS"  |  "61" → "DF"
"71" → "BA"  |  "81" → "PE"  |  "85" → "CE"
// ... e todos os outros DDDs do Brasil
```

### Tratamento de DNS
O projeto inclui configuração automática de DNS público para resolver problemas de conectividade com MongoDB Atlas:

```javascript
// Configuração DNS (Google + Cloudflare)
dns.setServers(['8.8.8.8', '1.1.1.1']);
```

### Validações Implementadas
- **Nome**: Campo obrigatório
- **Telefone**: Campo obrigatório, único, apenas números, entre 10-14 dígitos
- **Origem**: Campo opcional para rastreamento
- **Duplicatas**: Sistema impede cadastro de telefones duplicados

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
| `400` | Bad Request | Dados inválidos, obrigatórios ausentes ou telefone duplicado |
| `500` | Server Error | Erro interno do servidor |

### Exemplos de Erros

**Telefone duplicado:**
```json
{
  "message": "Já existe um lead cadastrado com esse telefone!"
}
```

**Campos obrigatórios faltando:**
```json
{
  "message": "Nome e telefone são obrigatórios"
}
```

**Telefone inválido:**
```json
{
  "message": "O número deve possuir entre 10 e 14 números"
}
```

## 📊 Schema do Banco de Dados

### Collection: `leads`
```javascript
{
  _id: ObjectId,           // ID automático do MongoDB
  nome: String,            // Nome do lead (obrigatório)
  telefone: String,        // Telefone com código do país (obrigatório, único)
  origem: String,          // Fonte do lead: Facebook, Instagram, etc. (opcional)
  estado: String,          // UF identificada pelo DDD (auto-preenchido)
  __v: Number             // Versionamento do Mongoose
}
```

### Exemplo de documento
```json
{
  "_id": "674c8a9f1234567890abcdef",
  "nome": "Carlos Oliveira",
  "telefone": "5511987654321",
  "origem": "WhatsApp",
  "estado": "SP",
  "__v": 0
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

## 🔍 Roadmap - Próximos Passos

- [ ] Implementar endpoints de UPDATE e DELETE
- [ ] Adicionar autenticação JWT
- [ ] Implementar paginação nas listagens
- [ ] Criar filtros por estado e origem
- [ ] Adicionar testes unitários e de integração
- [ ] Documentação com Swagger/OpenAPI
- [ ] Rate limiting para proteção da API
- [ ] Logs estruturados (Winston/Pino)
- [ ] Webhooks para notificações
- [ ] Dashboard de analytics

---

> **Nota:** Este projeto está sendo desenvolvido para resolução de um problema real de controle de leads de empresas e aproveitando para estudo de Node.js, Express e MongoDB. Inclui soluções para problemas comuns de conectividade DNS com MongoDB Atlas.
