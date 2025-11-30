# 🚀 Guia Rápido de Instalação - AuAu Match

## Instalação Rápida (5 minutos)

### 1️⃣ Instalar Dependências

```bash
# Backend
cd backend
npm install

# Frontend (em outro terminal)
cd frontend
npm install
```

### 2️⃣ Configurar MongoDB

**Opção A: MongoDB Local**
```bash
# Certifique-se que o MongoDB está rodando
mongod
```

**Opção B: MongoDB Atlas (Cloud)**
1. Crie uma conta em https://www.mongodb.com/cloud/atlas
2. Crie um cluster gratuito
3. Copie a connection string

### 3️⃣ Configurar Variáveis de Ambiente

```bash
cd backend
cp .env.example .env
```

Edite o arquivo `.env`:
```env
MONGODB_URI=mongodb://localhost:27017/auau-match
# ou sua connection string do Atlas

JWT_SECRET=mude_esta_chave_secreta_123456
```

### 4️⃣ Popular Banco de Dados (Opcional)

```bash
cd backend
npm run seed
```

Isso criará:
- 4 usuários de teste
- 8 cachorros
- 1 match de exemplo
- Mensagens de teste

### 5️⃣ Iniciar Aplicação

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

### 6️⃣ Acessar Aplicação

Abra seu navegador em: **http://localhost:5173**

### 🔑 Login de Teste

Use qualquer uma destas contas:
- **Email:** joao@example.com | **Senha:** 123456
- **Email:** maria@example.com | **Senha:** 123456

---

## ✅ Checklist de Instalação

- [ ] Node.js instalado (v16+)
- [ ] MongoDB rodando
- [ ] Dependências do backend instaladas
- [ ] Dependências do frontend instaladas
- [ ] Arquivo .env configurado
- [ ] Banco populado com seed
- [ ] Backend rodando na porta 5000
- [ ] Frontend rodando na porta 5173

## 🐛 Problemas Comuns

### Erro: "Cannot connect to MongoDB"
- Verifique se o MongoDB está rodando
- Confirme a MONGODB_URI no .env

### Erro: "Port 5000 already in use"
- Mude a porta no .env: `PORT=5001`
- Atualize o frontend em `src/services/api.js`

### Erro: "Module not found"
- Execute `npm install` novamente
- Delete `node_modules` e `package-lock.json`, depois `npm install`

## 📚 Próximos Passos

1. Explore a aplicação com os dados de teste
2. Crie seu próprio usuário
3. Cadastre seus cachorros
4. Comece a dar matches!

## 💡 Dicas

- Use o **seed** para ter dados de teste rapidamente
- O chat funciona em tempo real - abra em duas abas para testar
- Fotos são salvas em `backend/uploads/`
- Logs do servidor aparecem no terminal do backend

---

**Pronto para começar! 🎉**
