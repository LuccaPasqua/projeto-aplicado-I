# 🏗️ Arquitetura do Sistema - AuAu Match

## 📐 Visão Geral

O AuAu Match é uma aplicação full stack moderna construída com arquitetura cliente-servidor, utilizando as melhores práticas de desenvolvimento web.

```
┌─────────────────────────────────────────────────────────────┐
│                        CLIENTE                               │
│  ┌───────────────────────────────────────────────────────┐  │
│  │              React + Vite (Frontend)                  │  │
│  │  - Components (UI)                                    │  │
│  │  - Pages (Rotas)                                      │  │
│  │  - Context (Estado Global)                            │  │
│  │  - Services (API/Socket)                              │  │
│  └───────────────────────────────────────────────────────┘  │
│                           ↕                                  │
│                      HTTP/WebSocket                          │
│                           ↕                                  │
│  ┌───────────────────────────────────────────────────────┐  │
│  │            Node.js + Express (Backend)                │  │
│  │  - Routes (Endpoints)                                 │  │
│  │  - Controllers (Lógica)                               │  │
│  │  - Models (Schemas)                                   │  │
│  │  - Middleware (Auth/Upload)                           │  │
│  └───────────────────────────────────────────────────────┘  │
│                           ↕                                  │
│  ┌───────────────────────────────────────────────────────┐  │
│  │              MongoDB (Banco de Dados)                 │  │
│  │  - Users Collection                                   │  │
│  │  - Dogs Collection                                    │  │
│  │  - Matches Collection                                 │  │
│  │  - Messages Collection                                │  │
│  └───────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

---

## 🎯 Padrões de Arquitetura

### Backend: MVC (Model-View-Controller)

```
backend/
├── models/          # Schemas do MongoDB (Model)
├── controllers/     # Lógica de negócio (Controller)
├── routes/          # Definição de rotas (Router)
├── middleware/      # Interceptadores
├── config/          # Configurações
└── server.js        # Entry point
```

### Frontend: Component-Based Architecture

```
frontend/src/
├── components/      # Componentes reutilizáveis
├── pages/          # Páginas/Rotas
├── context/        # Estado global (Context API)
├── services/       # Comunicação externa
└── App.jsx         # Entry point
```

---

## 🔄 Fluxo de Dados

### 1. Autenticação

```
┌──────────┐      ┌──────────┐      ┌──────────┐      ┌──────────┐
│  Login   │ ───> │   API    │ ───> │   JWT    │ ───> │LocalStore│
│  Form    │      │ Request  │      │  Token   │      │          │
└──────────┘      └──────────┘      └──────────┘      └──────────┘
     │                                                       │
     └───────────────────────────────────────────────────────┘
                    Token em todas as requisições
```

### 2. CRUD de Cachorros

```
┌──────────┐      ┌──────────┐      ┌──────────┐      ┌──────────┐
│Component │ ───> │ Service  │ ───> │Controller│ ───> │  Model   │
│  (UI)    │      │  (API)   │      │ (Logic)  │      │(MongoDB) │
└──────────┘      └──────────┘      └──────────┘      └──────────┘
     ↑                                                       │
     └───────────────────────────────────────────────────────┘
                         Response
```

### 3. Sistema de Match

```
User A                    Server                    User B
  │                         │                         │
  ├─ Like Dog B ──────────> │                         │
  │                         ├─ Check mutual like     │
  │                         │   (Dog B liked Dog A?) │
  │                         │                         │
  │                    ┌────┴────┐                    │
  │                    │  MATCH! │                    │
  │                    └────┬────┘                    │
  │ <─── Match Modal ───────┤                         │
  │                         │ ─── Match Modal ──────> │
```

### 4. Chat em Tempo Real

```
User A                  Socket.IO Server              User B
  │                           │                         │
  ├─ join_chat(matchId) ────> │ <──── join_chat ───────┤
  │                           │                         │
  ├─ send_message ──────────> │                         │
  │                           ├─ save to DB            │
  │                           │                         │
  │                           ├─ emit to room ────────> │
  │ <──── receive_message ────┤                         │
```

---

## 🗄️ Modelo de Dados

### User (Usuário)
```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  password: String (hashed),
  phone: String,
  location: {
    city: String,
    state: String,
    coordinates: { lat: Number, lng: Number }
  },
  createdAt: Date
}
```

### Dog (Cachorro)
```javascript
{
  _id: ObjectId,
  owner: ObjectId (ref: User),
  name: String,
  breed: String,
  age: Number,
  gender: Enum ['Macho', 'Fêmea'],
  size: Enum ['Pequeno', 'Médio', 'Grande'],
  bio: String,
  photos: [String],
  vaccinated: Boolean,
  neutered: Boolean,
  lookingFor: Enum ['Amizade', 'Acasalamento', 'Ambos'],
  likes: [ObjectId] (ref: Dog),
  dislikes: [ObjectId] (ref: Dog),
  active: Boolean,
  createdAt: Date
}
```

### Match
```javascript
{
  _id: ObjectId,
  dog1: ObjectId (ref: Dog),
  dog2: ObjectId (ref: Dog),
  status: Enum ['active', 'unmatched'],
  createdAt: Date
}
```

### Message (Mensagem)
```javascript
{
  _id: ObjectId,
  match: ObjectId (ref: Match),
  sender: ObjectId (ref: User),
  content: String,
  read: Boolean,
  createdAt: Date
}
```

---

## 🔐 Segurança

### Camadas de Segurança

```
┌─────────────────────────────────────────────┐
│  1. Frontend Validation                     │
│     - Validação de formulários              │
│     - Tipos de arquivo                      │
│     - Tamanhos                              │
└─────────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────────┐
│  2. Authentication Middleware               │
│     - Verificação de JWT                    │
│     - Validação de token                    │
│     - Extração de usuário                   │
└─────────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────────┐
│  3. Authorization Logic                     │
│     - Verificação de ownership              │
│     - Permissões de acesso                  │
│     - Validação de relacionamentos          │
└─────────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────────┐
│  4. Backend Validation                      │
│     - Mongoose schemas                      │
│     - Express validator                     │
│     - Sanitização de dados                  │
└─────────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────────┐
│  5. Database Level                          │
│     - Índices únicos                        │
│     - Constraints                           │
│     - Hashing de senhas                     │
└─────────────────────────────────────────────┘
```

---

## 🌐 API Design

### RESTful Principles

```
Recurso: Users
POST   /api/auth/register    - Criar usuário
POST   /api/auth/login       - Autenticar
GET    /api/auth/me          - Obter perfil
PUT    /api/auth/me          - Atualizar perfil

Recurso: Dogs
POST   /api/dogs             - Criar cachorro
GET    /api/dogs/my-dogs     - Listar meus cachorros
GET    /api/dogs/:id         - Obter cachorro
PUT    /api/dogs/:id         - Atualizar cachorro
DELETE /api/dogs/:id         - Deletar cachorro
GET    /api/dogs/discover/:dogId  - Descobrir cachorros
POST   /api/dogs/:dogId/swipe     - Like/Dislike

Recurso: Matches
GET    /api/matches/:dogId        - Listar matches
GET    /api/matches/match/:matchId - Obter match
DELETE /api/matches/:matchId      - Desfazer match

Recurso: Chat
GET    /api/chat/:matchId         - Obter mensagens
POST   /api/chat/:matchId         - Enviar mensagem
PUT    /api/chat/:matchId/read    - Marcar como lido
```

### Status Codes

```
200 OK              - Sucesso
201 Created         - Recurso criado
400 Bad Request     - Dados inválidos
401 Unauthorized    - Não autenticado
403 Forbidden       - Sem permissão
404 Not Found       - Recurso não encontrado
500 Server Error    - Erro interno
```

---

## 🔌 WebSocket (Socket.IO)

### Eventos

```javascript
// Cliente → Servidor
socket.emit('join_chat', matchId)
socket.emit('send_message', { matchId, content })

// Servidor → Cliente
socket.on('receive_message', (message) => {})

// Lifecycle
socket.on('connect', () => {})
socket.on('disconnect', () => {})
```

### Rooms

```
Match ID = Room ID
- Usuários entram na room do match
- Mensagens são enviadas apenas para a room
- Isolamento de conversas
```

---

## 📦 Gerenciamento de Estado

### Frontend State Management

```
┌─────────────────────────────────────────────┐
│  Local State (useState)                     │
│  - Form inputs                              │
│  - UI toggles                               │
│  - Component-specific data                  │
└─────────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────────┐
│  Context API (useContext)                   │
│  - User authentication                      │
│  - Global user data                         │
│  - Auth methods (login/logout)              │
└─────────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────────┐
│  LocalStorage                               │
│  - JWT token                                │
│  - User data (serialized)                   │
│  - Persistence across sessions              │
└─────────────────────────────────────────────┘
```

---

## 🚀 Performance

### Otimizações Implementadas

1. **Database**
   - Índices em campos frequentemente consultados
   - Populate seletivo (apenas campos necessários)
   - Limite de resultados (paginação)

2. **Backend**
   - Compressão de respostas
   - Cache de queries frequentes
   - Conexão persistente com MongoDB

3. **Frontend**
   - Code splitting (React Router)
   - Lazy loading de componentes
   - Otimização de imagens
   - Debounce em inputs

4. **Network**
   - Compressão gzip
   - CDN para assets estáticos
   - HTTP/2 quando disponível

---

## 🧪 Testabilidade

### Estrutura para Testes

```
Backend:
- Unit tests (controllers, models)
- Integration tests (routes)
- E2E tests (API completa)

Frontend:
- Component tests (React Testing Library)
- Integration tests (user flows)
- E2E tests (Cypress/Playwright)
```

---

## 📊 Monitoramento

### Logs

```javascript
// Backend
console.log('✅ Success')
console.error('❌ Error')
console.warn('⚠️  Warning')

// Produção: Winston ou Pino
logger.info('User logged in', { userId })
logger.error('Database error', { error })
```

### Métricas

```
- Request/Response time
- Error rate
- Active users
- Database queries
- Memory usage
- CPU usage
```

---

## 🔄 CI/CD Pipeline (Sugestão)

```
┌──────────┐     ┌──────────┐     ┌──────────┐     ┌──────────┐
│   Git    │ ──> │  Build   │ ──> │   Test   │ ──> │  Deploy  │
│  Push    │     │          │     │          │     │          │
└──────────┘     └──────────┘     └──────────┘     └──────────┘
                      │                 │                 │
                 npm install       npm test         Docker
                 npm build         Lint            Kubernetes
                                  Coverage         Cloud
```

---

## 🌍 Deploy

### Opções de Deploy

**Backend:**
- Heroku
- DigitalOcean
- AWS EC2/ECS
- Google Cloud Run
- Railway

**Frontend:**
- Vercel
- Netlify
- GitHub Pages
- AWS S3 + CloudFront

**Database:**
- MongoDB Atlas
- MongoDB Cloud
- Self-hosted

**File Storage:**
- AWS S3
- Cloudinary
- DigitalOcean Spaces

---

## 🔮 Escalabilidade

### Horizontal Scaling

```
┌─────────────────────────────────────────────┐
│         Load Balancer (Nginx)               │
└─────────────────────────────────────────────┘
         │           │           │
    ┌────┴───┐  ┌────┴───┐  ┌────┴───┐
    │ Node 1 │  │ Node 2 │  │ Node 3 │
    └────┬───┘  └────┬───┘  └────┬───┘
         │           │           │
    ┌────┴───────────┴───────────┴───┐
    │      MongoDB Replica Set       │
    └────────────────────────────────┘
```

### Caching Strategy

```
┌─────────────────────────────────────────────┐
│  Redis Cache                                │
│  - Session data                             │
│  - Frequently accessed data                 │
│  - Rate limiting                            │
└─────────────────────────────────────────────┘
```

---

**Arquitetura sólida e escalável! 🏗️**
