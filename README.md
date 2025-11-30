# 🐕 AuAu Match - Tinder para Cachorros

Um aplicativo full stack completo para conectar cachorros e seus donos, permitindo matches, chat em tempo real e muito mais!

## 📋 Sobre o Projeto

O AuAu Match é uma plataforma que permite que donos de cachorros encontrem companheiros para seus pets, seja para amizade, passeios ou acasalamento. Com uma interface moderna e intuitiva inspirada no Tinder, os usuários podem criar perfis para seus cachorros, dar likes/dislikes e conversar quando houver um match.

## ✨ Funcionalidades

### 🔐 Autenticação
- Registro de usuários
- Login seguro com JWT
- Gerenciamento de perfil

### 🐶 Gestão de Cachorros
- Cadastro de múltiplos cachorros por usuário
- Upload de fotos
- Informações detalhadas (raça, idade, porte, vacinação, etc.)
- Edição e exclusão de perfis

### 💕 Sistema de Match
- Swipe cards estilo Tinder
- Like/Dislike com animações
- Notificação de match em tempo real
- Visualização de todos os matches

### 💬 Chat em Tempo Real
- Mensagens instantâneas via Socket.IO
- Histórico de conversas
- Indicador de mensagens lidas

## 🛠️ Tecnologias Utilizadas

### Backend
- **Node.js** - Runtime JavaScript
- **Express** - Framework web
- **MongoDB** - Banco de dados NoSQL
- **Mongoose** - ODM para MongoDB
- **Socket.IO** - Comunicação em tempo real
- **JWT** - Autenticação
- **Bcrypt** - Criptografia de senhas
- **Multer** - Upload de arquivos

### Frontend
- **React** - Biblioteca UI
- **Vite** - Build tool
- **React Router** - Roteamento
- **Axios** - Cliente HTTP
- **Socket.IO Client** - WebSocket client
- **Tailwind CSS** - Estilização
- **React Spring** - Animações
- **React Hot Toast** - Notificações
- **Lucide React** - Ícones

## 📁 Estrutura do Projeto

```
auau-match/
├── backend/
│   ├── config/
│   │   └── database.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── chatController.js
│   │   ├── dogController.js
│   │   └── matchController.js
│   ├── middleware/
│   │   ├── auth.js
│   │   ├── errorHandler.js
│   │   └── upload.js
│   ├── models/
│   │   ├── Dog.js
│   │   ├── Match.js
│   │   ├── Message.js
│   │   └── User.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── chat.js
│   │   ├── dogs.js
│   │   └── matches.js
│   ├── uploads/
│   ├── .env.example
│   ├── package.json
│   ├── seed.js
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── DogCard.jsx
│   │   │   ├── Layout.jsx
│   │   │   └── SwipeCard.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── pages/
│   │   │   ├── Chat.jsx
│   │   │   ├── CreateDog.jsx
│   │   │   ├── Discover.jsx
│   │   │   ├── EditDog.jsx
│   │   │   ├── Home.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Matches.jsx
│   │   │   ├── MyDogs.jsx
│   │   │   ├── Profile.jsx
│   │   │   └── Register.jsx
│   │   ├── services/
│   │   │   ├── api.js
│   │   │   └── socket.js
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.js
└── README.md
```

## 🚀 Como Executar

### Pré-requisitos

- Node.js (v16 ou superior)
- MongoDB (local ou Atlas)
- npm ou yarn

### 1. Clonar o repositório

```bash
cd auau-match
```

### 2. Configurar o Backend

```bash
cd backend

# Instalar dependências
npm install

# Criar arquivo .env baseado no .env.example
cp .env.example .env

# Editar o .env com suas configurações
# Importante: Configure o MONGODB_URI e JWT_SECRET

# Popular o banco com dados de exemplo (opcional)
npm run seed

# Iniciar o servidor
npm run dev
```

O backend estará rodando em `http://localhost:5000`

### 3. Configurar o Frontend

```bash
cd frontend

# Instalar dependências
npm install

# Iniciar o servidor de desenvolvimento
npm run dev
```

O frontend estará rodando em `http://localhost:5173`

## 🔑 Variáveis de Ambiente

### Backend (.env)

```env
NODE_ENV=development
PORT=5000
FRONTEND_URL=http://localhost:5173

MONGODB_URI=mongodb://localhost:27017/auau-match

JWT_SECRET=sua_chave_secreta_super_segura
JWT_EXPIRE=30d

MAX_FILE_SIZE=5242880
UPLOAD_PATH=./uploads
```

## 👥 Usuários de Teste

Após executar o seed, você pode usar estas credenciais:

- **Email:** joao@example.com | **Senha:** 123456
- **Email:** maria@example.com | **Senha:** 123456
- **Email:** pedro@example.com | **Senha:** 123456
- **Email:** ana@example.com | **Senha:** 123456

## 📱 Funcionalidades Principais

### Tela Inicial
- Visão geral dos cachorros cadastrados
- Estatísticas de likes e matches
- Acesso rápido às principais funcionalidades

### Cadastro de Cachorro
- Formulário completo com validação
- Upload de múltiplas fotos
- Informações sobre vacinação e castração
- Definição do tipo de relacionamento procurado

### Descobrir (Swipe)
- Cards interativos com gestos de swipe
- Animações suaves
- Informações detalhadas de cada cachorro
- Modal de match animado

### Matches
- Lista de todos os matches
- Informações de contato dos donos
- Acesso direto ao chat
- Opção de desfazer match

### Chat
- Mensagens em tempo real
- Interface limpa e moderna
- Indicador de mensagens lidas
- Histórico completo de conversas

### Perfil
- Edição de informações pessoais
- Alteração de senha
- Logout seguro

## 🎨 Design

O projeto utiliza uma paleta de cores moderna e amigável:

- **Primary:** Rosa (#f43f5e)
- **Background:** Gradiente rosa claro
- **UI:** Componentes arredondados e sombras suaves
- **Animações:** Transições suaves e feedback visual

## 🔒 Segurança

- Senhas criptografadas com bcrypt
- Autenticação JWT
- Validação de dados no backend
- Proteção de rotas privadas
- Upload seguro de arquivos

## 📊 API Endpoints

### Autenticação
- `POST /api/auth/register` - Registrar usuário
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Obter perfil
- `PUT /api/auth/me` - Atualizar perfil

### Cachorros
- `POST /api/dogs` - Criar cachorro
- `GET /api/dogs/my-dogs` - Listar meus cachorros
- `GET /api/dogs/:id` - Obter cachorro
- `PUT /api/dogs/:id` - Atualizar cachorro
- `DELETE /api/dogs/:id` - Deletar cachorro
- `GET /api/dogs/discover/:dogId` - Obter cachorros para swipe
- `POST /api/dogs/:dogId/swipe` - Dar like/dislike

### Matches
- `GET /api/matches/:dogId` - Listar matches
- `GET /api/matches/match/:matchId` - Obter match
- `DELETE /api/matches/:matchId` - Desfazer match

### Chat
- `GET /api/chat/:matchId` - Obter mensagens
- `POST /api/chat/:matchId` - Enviar mensagem
- `PUT /api/chat/:matchId/read` - Marcar como lido

## 🤝 Contribuindo

Contribuições são bem-vindas! Sinta-se à vontade para abrir issues e pull requests.

## 📄 Licença

Este projeto está sob a licença MIT.

## 👨‍💻 Autor

Desenvolvido com ❤️ para o SENAI - Projeto Aplicado

---

**AuAu Match** - Conectando cachorros e criando amizades! 🐕💕
