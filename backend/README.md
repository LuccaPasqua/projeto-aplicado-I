# AuAu Match - Backend API

Backend da aplicação AuAu Match, um Tinder para cachorros.

## 🚀 Tecnologias

- Node.js
- Express
- MongoDB com Mongoose
- JWT para autenticação
- Socket.IO para chat em tempo real
- Multer para upload de imagens

## 📋 Pré-requisitos

- Node.js (v18 ou superior)
- MongoDB instalado e rodando localmente ou MongoDB Atlas

## 🔧 Instalação

1. Instale as dependências:
```bash
npm install
```

2. Configure as variáveis de ambiente:
```bash
cp .env.example .env
```

Edite o arquivo `.env` com suas configurações.

3. Inicie o MongoDB (se estiver usando localmente):
```bash
mongod
```

4. Popule o banco com dados de exemplo:
```bash
npm run seed
```

5. Inicie o servidor:
```bash
npm run dev
```

O servidor estará rodando em `http://localhost:5000`

## 📚 API Endpoints

### Autenticação
- `POST /api/auth/register` - Registrar novo usuário
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Obter perfil (requer auth)
- `PUT /api/auth/me` - Atualizar perfil (requer auth)

### Cachorros
- `POST /api/dogs` - Criar perfil de cachorro (requer auth)
- `GET /api/dogs/my-dogs` - Listar meus cachorros (requer auth)
- `GET /api/dogs/:id` - Obter cachorro por ID (requer auth)
- `PUT /api/dogs/:id` - Atualizar cachorro (requer auth)
- `DELETE /api/dogs/:id` - Deletar cachorro (requer auth)
- `GET /api/dogs/discover/:dogId` - Obter cachorros para swipe (requer auth)
- `POST /api/dogs/:dogId/swipe` - Dar like/dislike (requer auth)

### Matches
- `GET /api/matches/:dogId` - Listar matches de um cachorro (requer auth)
- `GET /api/matches/match/:matchId` - Obter match por ID (requer auth)
- `DELETE /api/matches/:matchId` - Desfazer match (requer auth)

### Chat
- `GET /api/chat/:matchId` - Obter mensagens (requer auth)
- `POST /api/chat/:matchId` - Enviar mensagem (requer auth)
- `PUT /api/chat/:matchId/read` - Marcar como lida (requer auth)

## 🔐 Autenticação

Todas as rotas protegidas requerem um token JWT no header:
```
Authorization: Bearer <token>
```

## 📝 Usuário de Teste

Após rodar o seed, você pode usar:
- Email: joao@email.com
- Senha: 123456

