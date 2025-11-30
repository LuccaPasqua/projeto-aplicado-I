# 📚 Índice Completo do Projeto - AuAu Match

## 📖 Documentação

### Arquivos de Documentação Principal
- **README.md** - Visão geral, tecnologias e instruções básicas
- **GUIA_DE_INSTALACAO.md** - Guia passo a passo completo de instalação
- **QUICK_START.md** - Instalação rápida em 5 minutos
- **FEATURES.md** - Lista detalhada de todas as funcionalidades
- **ARQUITETURA.md** - Arquitetura técnica e padrões de design
- **COMANDOS_UTEIS.md** - Comandos frequentes e úteis
- **INDICE_DO_PROJETO.md** - Este arquivo (índice geral)

---

## 🗂️ Estrutura de Diretórios

```
auau-match/
│
├── 📁 backend/                      # Servidor Node.js
│   ├── 📁 config/                   # Configurações
│   │   └── database.js              # Conexão MongoDB
│   │
│   ├── 📁 controllers/              # Lógica de negócio
│   │   ├── authController.js        # Autenticação
│   │   ├── chatController.js        # Chat/Mensagens
│   │   ├── dogController.js         # CRUD de cachorros
│   │   └── matchController.js       # Sistema de matches
│   │
│   ├── 📁 middleware/               # Interceptadores
│   │   ├── auth.js                  # Verificação JWT
│   │   ├── errorHandler.js          # Tratamento de erros
│   │   └── upload.js                # Upload de arquivos
│   │
│   ├── 📁 models/                   # Schemas MongoDB
│   │   ├── Dog.js                   # Modelo de cachorro
│   │   ├── Match.js                 # Modelo de match
│   │   ├── Message.js               # Modelo de mensagem
│   │   └── User.js                  # Modelo de usuário
│   │
│   ├── 📁 routes/                   # Definição de rotas
│   │   ├── auth.js                  # Rotas de autenticação
│   │   ├── chat.js                  # Rotas de chat
│   │   ├── dogs.js                  # Rotas de cachorros
│   │   └── matches.js               # Rotas de matches
│   │
│   ├── 📁 uploads/                  # Arquivos enviados
│   │   └── .gitkeep                 # Manter pasta no git
│   │
│   ├── .env.example                 # Exemplo de variáveis
│   ├── .gitignore                   # Arquivos ignorados
│   ├── package.json                 # Dependências backend
│   ├── README.md                    # Docs do backend
│   ├── seed.js                      # Popular banco de dados
│   └── server.js                    # Entry point
│
├── 📁 frontend/                     # Aplicação React
│   ├── 📁 public/                   # Arquivos públicos
│   │
│   ├── 📁 src/                      # Código fonte
│   │   ├── 📁 components/           # Componentes reutilizáveis
│   │   │   ├── DogCard.jsx          # Card de cachorro
│   │   │   ├── Layout.jsx           # Layout principal
│   │   │   └── SwipeCard.jsx        # Card de swipe
│   │   │
│   │   ├── 📁 context/              # Estado global
│   │   │   └── AuthContext.jsx      # Contexto de autenticação
│   │   │
│   │   ├── 📁 pages/                # Páginas/Rotas
│   │   │   ├── Chat.jsx             # Página de chat
│   │   │   ├── CreateDog.jsx        # Criar cachorro
│   │   │   ├── Discover.jsx         # Descobrir/Swipe
│   │   │   ├── EditDog.jsx          # Editar cachorro
│   │   │   ├── Home.jsx             # Página inicial
│   │   │   ├── Login.jsx            # Login
│   │   │   ├── Matches.jsx          # Lista de matches
│   │   │   ├── MyDogs.jsx           # Meus cachorros
│   │   │   ├── Profile.jsx          # Perfil do usuário
│   │   │   └── Register.jsx         # Cadastro
│   │   │
│   │   ├── 📁 services/             # Serviços externos
│   │   │   ├── api.js               # Cliente Axios
│   │   │   └── socket.js            # Cliente Socket.IO
│   │   │
│   │   ├── App.jsx                  # Componente raiz
│   │   ├── index.css                # Estilos globais
│   │   └── main.jsx                 # Entry point
│   │
│   ├── .gitignore                   # Arquivos ignorados
│   ├── index.html                   # HTML principal
│   ├── package.json                 # Dependências frontend
│   ├── postcss.config.js            # Config PostCSS
│   ├── README.md                    # Docs do frontend
│   ├── tailwind.config.js           # Config Tailwind
│   └── vite.config.js               # Config Vite
│
└── 📄 Documentação                  # Arquivos de docs (raiz)
    ├── README.md
    ├── GUIA_DE_INSTALACAO.md
    ├── QUICK_START.md
    ├── FEATURES.md
    ├── ARQUITETURA.md
    ├── COMANDOS_UTEIS.md
    └── INDICE_DO_PROJETO.md
```

---

## 🔍 Guia de Navegação por Funcionalidade

### 🔐 Autenticação

**Backend:**
- Controller: `backend/controllers/authController.js`
- Routes: `backend/routes/auth.js`
- Model: `backend/models/User.js`
- Middleware: `backend/middleware/auth.js`

**Frontend:**
- Context: `frontend/src/context/AuthContext.jsx`
- Pages: `frontend/src/pages/Login.jsx`, `Register.jsx`, `Profile.jsx`
- Service: `frontend/src/services/api.js`

### 🐕 Gestão de Cachorros

**Backend:**
- Controller: `backend/controllers/dogController.js`
- Routes: `backend/routes/dogs.js`
- Model: `backend/models/Dog.js`
- Middleware: `backend/middleware/upload.js`

**Frontend:**
- Pages: `frontend/src/pages/MyDogs.jsx`, `CreateDog.jsx`, `EditDog.jsx`
- Component: `frontend/src/components/DogCard.jsx`

### 💕 Sistema de Match

**Backend:**
- Controller: `backend/controllers/matchController.js`
- Routes: `backend/routes/matches.js`
- Model: `backend/models/Match.js`
- Logic: Dentro de `dogController.js` (swipe)

**Frontend:**
- Pages: `frontend/src/pages/Discover.jsx`, `Matches.jsx`
- Component: `frontend/src/components/SwipeCard.jsx`

### 💬 Chat em Tempo Real

**Backend:**
- Controller: `backend/controllers/chatController.js`
- Routes: `backend/routes/chat.js`
- Model: `backend/models/Message.js`
- Socket: `backend/server.js` (configuração Socket.IO)

**Frontend:**
- Page: `frontend/src/pages/Chat.jsx`
- Service: `frontend/src/services/socket.js`

---

## 📦 Dependências

### Backend (package.json)

```json
{
  "dependencies": {
    "express": "^4.18.2",           // Framework web
    "mongoose": "^8.0.3",           // ODM MongoDB
    "cors": "^2.8.5",               // CORS middleware
    "dotenv": "^16.3.1",            // Variáveis de ambiente
    "bcryptjs": "^2.4.3",           // Hash de senhas
    "jsonwebtoken": "^9.0.2",       // JWT
    "multer": "^1.4.5-lts.1",       // Upload de arquivos
    "express-validator": "^7.0.1",  // Validação
    "socket.io": "^4.6.1"           // WebSocket
  },
  "devDependencies": {
    "nodemon": "^3.0.2"             // Auto-reload
  }
}
```

### Frontend (package.json)

```json
{
  "dependencies": {
    "react": "^18.2.0",                    // Biblioteca UI
    "react-dom": "^18.2.0",                // Renderização
    "react-router-dom": "^6.20.1",         // Roteamento
    "axios": "^1.6.2",                     // Cliente HTTP
    "socket.io-client": "^4.6.1",          // WebSocket client
    "react-spring": "^9.7.3",              // Animações
    "@use-gesture/react": "^10.3.0",       // Gestos
    "lucide-react": "^0.294.0",            // Ícones
    "react-hot-toast": "^2.4.1"            // Notificações
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.2.1",      // Plugin Vite
    "vite": "^5.0.8",                      // Build tool
    "autoprefixer": "^10.4.16",            // PostCSS
    "postcss": "^8.4.32",                  // PostCSS
    "tailwindcss": "^3.3.6"                // CSS framework
  }
}
```

---

## 🎯 Fluxos Principais

### Fluxo de Autenticação
1. Usuário preenche formulário → `Login.jsx` ou `Register.jsx`
2. Dados enviados para API → `AuthContext.jsx` → `api.js`
3. Backend valida → `authController.js`
4. Gera JWT → retorna token + dados
5. Frontend salva no localStorage → atualiza contexto
6. Usuário autenticado → acesso às rotas protegidas

### Fluxo de Match
1. Usuário entra em Discover → `Discover.jsx`
2. Carrega cachorros disponíveis → `dogController.js` (getDiscoverDogs)
3. Usuário dá swipe → `SwipeCard.jsx`
4. Envia like/dislike → `dogController.js` (swipeDog)
5. Backend verifica match mútuo
6. Se match → cria registro em `Match` collection
7. Retorna resultado → mostra modal de match

### Fluxo de Chat
1. Usuário clica em chat de um match → `Chat.jsx`
2. Conecta ao Socket.IO → `socket.js`
3. Entra na room do match → `join_chat`
4. Carrega histórico → `chatController.js` (getMessages)
5. Envia mensagem → `chatController.js` (sendMessage)
6. Socket emite para a room → ambos recebem
7. Mensagem salva no banco → `Message` collection

---

## 🔑 Variáveis de Ambiente

### Backend (.env)

```env
# Servidor
NODE_ENV=development              # Ambiente (development/production)
PORT=5000                         # Porta do servidor
FRONTEND_URL=http://localhost:5173 # URL do frontend (CORS)

# Banco de Dados
MONGODB_URI=mongodb://localhost:27017/auau-match  # Connection string

# Autenticação
JWT_SECRET=chave_secreta          # Chave para assinar JWT
JWT_EXPIRE=30d                    # Tempo de expiração do token

# Upload
MAX_FILE_SIZE=5242880             # 5MB em bytes
UPLOAD_PATH=./uploads             # Pasta de uploads
```

---

## 🚀 Scripts Disponíveis

### Backend

```bash
npm start          # Inicia servidor (produção)
npm run dev        # Inicia com nodemon (desenvolvimento)
npm run seed       # Popula banco com dados de teste
```

### Frontend

```bash
npm run dev        # Inicia servidor de desenvolvimento
npm run build      # Build para produção
npm run preview    # Preview do build
```

---

## 📊 Coleções do MongoDB

### users
- Armazena dados dos usuários
- Campos: name, email, password (hash), phone, location
- Índice: email (unique)

### dogs
- Armazena perfis de cachorros
- Campos: owner, name, breed, age, gender, size, bio, photos, etc.
- Índices: owner
- Referências: owner → users._id

### matches
- Armazena matches entre cachorros
- Campos: dog1, dog2, status, createdAt
- Índices: dog1 + dog2 (unique)
- Referências: dog1 → dogs._id, dog2 → dogs._id

### messages
- Armazena mensagens do chat
- Campos: match, sender, content, read, createdAt
- Índices: match + createdAt
- Referências: match → matches._id, sender → users._id

---

## 🎨 Paleta de Cores

```css
/* Primary Colors */
--primary-50: #fff1f2
--primary-100: #ffe4e6
--primary-200: #fecdd3
--primary-300: #fda4af
--primary-400: #fb7185
--primary-500: #f43f5e  /* Cor principal */
--primary-600: #e11d48
--primary-700: #be123c
--primary-800: #9f1239
--primary-900: #881337

/* Background */
background: linear-gradient(135deg, #fdf2f8 0%, #fce7f3 100%)
```

---

## 📱 Rotas do Frontend

```
/                    → Home (protegida)
/login               → Login (pública)
/register            → Cadastro (pública)
/my-dogs             → Meus Cachorros (protegida)
/create-dog          → Criar Cachorro (protegida)
/edit-dog/:id        → Editar Cachorro (protegida)
/discover/:dogId     → Descobrir/Swipe (protegida)
/matches/:dogId      → Lista de Matches (protegida)
/chat/:matchId       → Chat (protegida)
/profile             → Perfil (protegida)
```

---

## 🔌 Endpoints da API

### Auth
- `POST /api/auth/register` - Registrar
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Perfil (protegido)
- `PUT /api/auth/me` - Atualizar perfil (protegido)

### Dogs
- `POST /api/dogs` - Criar (protegido)
- `GET /api/dogs/my-dogs` - Listar meus (protegido)
- `GET /api/dogs/:id` - Obter (protegido)
- `PUT /api/dogs/:id` - Atualizar (protegido)
- `DELETE /api/dogs/:id` - Deletar (protegido)
- `GET /api/dogs/discover/:dogId` - Descobrir (protegido)
- `POST /api/dogs/:dogId/swipe` - Swipe (protegido)

### Matches
- `GET /api/matches/:dogId` - Listar (protegido)
- `GET /api/matches/match/:matchId` - Obter (protegido)
- `DELETE /api/matches/:matchId` - Desfazer (protegido)

### Chat
- `GET /api/chat/:matchId` - Mensagens (protegido)
- `POST /api/chat/:matchId` - Enviar (protegido)
- `PUT /api/chat/:matchId/read` - Marcar lido (protegido)

---

## 📚 Recursos de Aprendizado

### Tecnologias Principais
- **React:** https://react.dev/
- **Node.js:** https://nodejs.org/docs/
- **Express:** https://expressjs.com/
- **MongoDB:** https://www.mongodb.com/docs/
- **Socket.IO:** https://socket.io/docs/
- **Tailwind CSS:** https://tailwindcss.com/docs

### Tutoriais Relacionados
- React Router: https://reactrouter.com/
- Mongoose: https://mongoosejs.com/docs/
- JWT: https://jwt.io/introduction
- Multer: https://github.com/expressjs/multer

---

## ✅ Checklist de Desenvolvimento

### Funcionalidades Implementadas
- [x] Autenticação completa
- [x] CRUD de cachorros
- [x] Upload de fotos
- [x] Sistema de swipe
- [x] Detecção de match
- [x] Chat em tempo real
- [x] Perfil de usuário
- [x] Responsividade
- [x] Animações
- [x] Validações

### Próximas Features (Sugestões)
- [ ] Filtros avançados
- [ ] Geolocalização
- [ ] Notificações push
- [ ] Modo escuro
- [ ] Múltiplas fotos (carrossel)
- [ ] Sistema de avaliações
- [ ] Agendamento de encontros

---

**Índice completo do projeto! Use como referência rápida. 📖**
