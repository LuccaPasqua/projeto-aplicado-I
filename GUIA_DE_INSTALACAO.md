# 📖 Guia Completo de Instalação - AuAu Match

## 📋 Pré-requisitos

Antes de começar, certifique-se de ter instalado:

### Obrigatórios
- **Node.js** (versão 16 ou superior)
  - Download: https://nodejs.org/
  - Verificar: `node --version`
  
- **npm** (vem com Node.js)
  - Verificar: `npm --version`
  
- **MongoDB** (versão 5 ou superior)
  - Opção 1: Local - https://www.mongodb.com/try/download/community
  - Opção 2: Cloud - https://www.mongodb.com/cloud/atlas (Recomendado)
  - Verificar: `mongod --version`

### Opcionais
- **Git** (para clonar o repositório)
- **MongoDB Compass** (GUI para MongoDB)
- **Postman** (para testar API)

---

## 🚀 Instalação Passo a Passo

### Passo 1: Preparar o Ambiente

#### 1.1 Verificar Node.js
```bash
node --version
# Deve mostrar v16.x.x ou superior
```

#### 1.2 Verificar npm
```bash
npm --version
# Deve mostrar 8.x.x ou superior
```

#### 1.3 Configurar MongoDB

**Opção A: MongoDB Local**

1. Instale o MongoDB Community Server
2. Inicie o serviço:
   ```bash
   # macOS
   brew services start mongodb-community
   
   # Linux
   sudo systemctl start mongod
   
   # Windows
   # Inicie o serviço MongoDB no Services
   ```

3. Verifique se está rodando:
   ```bash
   mongosh
   # Deve conectar sem erros
   ```

**Opção B: MongoDB Atlas (Cloud) - Recomendado**

1. Crie uma conta em https://www.mongodb.com/cloud/atlas
2. Crie um cluster gratuito (M0)
3. Configure:
   - Database Access: Crie um usuário com senha
   - Network Access: Adicione seu IP (ou 0.0.0.0/0 para teste)
4. Copie a connection string:
   ```
   mongodb+srv://usuario:senha@cluster.mongodb.net/auau-match
   ```

---

### Passo 2: Instalar o Backend

#### 2.1 Navegar para a pasta do backend
```bash
cd backend
```

#### 2.2 Instalar dependências
```bash
npm install
```

Isso instalará:
- express (framework web)
- mongoose (ODM para MongoDB)
- cors (CORS middleware)
- dotenv (variáveis de ambiente)
- bcryptjs (criptografia)
- jsonwebtoken (JWT)
- multer (upload de arquivos)
- socket.io (WebSocket)
- express-validator (validação)

#### 2.3 Configurar variáveis de ambiente

Crie o arquivo `.env`:
```bash
cp .env.example .env
```

Edite o arquivo `.env`:
```env
# Servidor
NODE_ENV=development
PORT=5000
FRONTEND_URL=http://localhost:5173

# MongoDB
# Para MongoDB Local:
MONGODB_URI=mongodb://localhost:27017/auau-match

# Para MongoDB Atlas:
# MONGODB_URI=mongodb+srv://usuario:senha@cluster.mongodb.net/auau-match

# JWT
JWT_SECRET=sua_chave_super_secreta_aqui_123456hahaha
JWT_EXPIRE=30d

# Upload
MAX_FILE_SIZE=5242880
UPLOAD_PATH=./uploads
```

**⚠️ IMPORTANTE:** Mude o `JWT_SECRET` para uma chave segura!

Para gerar uma chave segura:
```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

#### 2.4 Criar pasta de uploads
```bash
mkdir -p uploads
```

#### 2.5 Popular banco de dados (opcional)
```bash
npm run seed
```

Isso criará:
- 4 usuários de teste
- 8 cachorros de exemplo
- 1 match
- 3 mensagens

#### 2.6 Testar o backend
```bash
npm run dev
```

Você deve ver:
```
✅ MongoDB conectado: localhost
🐕 Servidor rodando na porta 5000
🌍 Ambiente: development
```

Teste no navegador: http://localhost:5000
Deve mostrar: `{"message":"Bem-vindo ao AuAu Match API 🐕"}`

---

### Passo 3: Instalar o Frontend

**Abra um NOVO terminal** (mantenha o backend rodando)

#### 3.1 Navegar para a pasta do frontend
```bash
cd frontend
```

#### 3.2 Instalar dependências
```bash
npm install
```

Isso instalará:
- react (biblioteca UI)
- react-dom (renderização)
- react-router-dom (roteamento)
- axios (cliente HTTP)
- socket.io-client (WebSocket)
- tailwindcss (CSS)
- react-spring (animações)
- react-hot-toast (notificações)
- lucide-react (ícones)
- vite (build tool)

#### 3.3 Iniciar o frontend
```bash
npm run dev
```

Você deve ver:
```
  VITE v5.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

#### 3.4 Acessar a aplicação

Abra seu navegador em: **http://localhost:5173**

---

## ✅ Verificação da Instalação

### Checklist Completo

- [ ] Node.js instalado e funcionando
- [ ] MongoDB rodando (local ou Atlas)
- [ ] Backend: dependências instaladas
- [ ] Backend: arquivo .env configurado
- [ ] Backend: pasta uploads criada
- [ ] Backend: servidor rodando na porta 5000
- [ ] Backend: API respondendo em http://localhost:5000
- [ ] Frontend: dependências instaladas
- [ ] Frontend: servidor rodando na porta 5173
- [ ] Frontend: aplicação abrindo no navegador
- [ ] Banco de dados populado (se executou seed)

### Teste Rápido

1. **Abra http://localhost:5173**
2. **Clique em "Cadastre-se"**
3. **Preencha o formulário e crie uma conta**
4. **Você deve ser redirecionado para a home**
5. **Clique em "Adicionar Cachorro"**
6. **Cadastre um cachorro**
7. **Sucesso! ✅**

---

## 🐛 Solução de Problemas

### Problema: "Cannot connect to MongoDB"

**Solução:**
```bash
# Verifique se o MongoDB está rodando
mongosh

# Se não estiver, inicie:
# macOS
brew services start mongodb-community

# Linux
sudo systemctl start mongod

# Windows
# Inicie o serviço MongoDB
```

### Problema: "Port 5000 already in use"

**Solução:**
```bash
# Encontre o processo usando a porta
lsof -ti:5000

# Mate o processo
kill -9 $(lsof -ti:5000)

# Ou mude a porta no .env
PORT=5001
```

### Problema: "Port 5173 already in use"

**Solução:**
```bash
# Mate o processo
kill -9 $(lsof -ti:5173)

# Ou o Vite oferecerá outra porta automaticamente
```

### Problema: "Module not found"

**Solução:**
```bash
# Delete node_modules e reinstale
rm -rf node_modules package-lock.json
npm install
```

### Problema: "JWT malformed" ou "Invalid token"

**Solução:**
```bash
# Limpe o localStorage no navegador
# Console do navegador (F12):
localStorage.clear()

# Ou faça logout e login novamente
```

### Problema: "Cannot upload images"

**Solução:**
```bash
# Verifique se a pasta uploads existe
cd backend
ls -la uploads

# Se não existir, crie:
mkdir uploads

# Verifique permissões
chmod 755 uploads
```

### Problema: "CORS error"

**Solução:**
Verifique se o `FRONTEND_URL` no `.env` está correto:
```env
FRONTEND_URL=http://localhost:5173
```

### Problema: "Seed não funciona"

**Solução:**
```bash
# Verifique a conexão com MongoDB
mongosh auau-match

# Execute o seed com mais logs
cd backend
node seed.js
```

---

## 🔧 Configurações Avançadas

### Mudar Portas

**Backend:**
```env
# .env
PORT=3000
```

**Frontend:**
```javascript
// vite.config.js
export default defineConfig({
  server: {
    port: 3001
  }
})
```

### Configurar MongoDB Atlas

1. **Connection String:**
   ```env
   MONGODB_URI=mongodb+srv://usuario:senha@cluster.mongodb.net/auau-match?retryWrites=true&w=majority
   ```

2. **Whitelist de IP:**
   - Vá em Network Access
   - Add IP Address
   - Para desenvolvimento: `0.0.0.0/0` (permite todos)
   - Para produção: Adicione IPs específicos

3. **Database User:**
   - Vá em Database Access
   - Add New Database User
   - Crie usuário e senha
   - Dê permissões de Read/Write

### Variáveis de Ambiente de Produção

```env
NODE_ENV=production
PORT=5000
FRONTEND_URL=https://seu-dominio.com
MONGODB_URI=mongodb+srv://...
JWT_SECRET=chave_super_segura_gerada
JWT_EXPIRE=7d
```

---

## 📚 Próximos Passos

Após a instalação bem-sucedida:

1. **Explore a aplicação** com os dados do seed
2. **Leia a documentação** em `FEATURES.md`
3. **Entenda a arquitetura** em `ARQUITETURA.md`
4. **Veja comandos úteis** em `COMANDOS_UTEIS.md`
5. **Comece a desenvolver!**

---

## 🆘 Precisa de Ajuda?

### Recursos
- **README.md** - Visão geral do projeto
- **FEATURES.md** - Lista completa de funcionalidades
- **ARQUITETURA.md** - Detalhes técnicos
- **COMANDOS_UTEIS.md** - Comandos frequentes

### Logs Úteis

**Backend:**
```bash
cd backend
npm run dev
# Observe os logs no terminal
```

**Frontend:**
```bash
cd frontend
npm run dev
# Observe os logs no terminal
```

**MongoDB:**
```bash
# Ver dados
mongosh auau-match
db.users.find()
db.dogs.find()
```

---

## ✨ Instalação Concluída!

Se você chegou até aqui e tudo está funcionando:

🎉 **Parabéns!** Você instalou com sucesso o AuAu Match!

Agora você pode:
- ✅ Criar usuários
- ✅ Cadastrar cachorros
- ✅ Dar matches
- ✅ Conversar no chat
- ✅ E muito mais!

**Divirta-se desenvolvendo! 🐕💕**
