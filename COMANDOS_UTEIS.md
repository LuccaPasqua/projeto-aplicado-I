# 📝 Comandos Úteis - AuAu Match

## 🔧 Comandos de Desenvolvimento

### Backend

```bash
# Navegar para o backend
cd backend

# Instalar dependências
npm install

# Iniciar servidor em modo desenvolvimento (com auto-reload)
npm run dev

# Iniciar servidor em modo produção
npm start

# Popular banco de dados com dados de exemplo
npm run seed

# Limpar uploads
rm -rf uploads/*
```

### Frontend

```bash
# Navegar para o frontend
cd frontend

# Instalar dependências
npm install

# Iniciar servidor de desenvolvimento
npm run dev

# Build para produção
npm run build

# Preview do build de produção
npm run preview
```

## 🗄️ Comandos MongoDB

```bash
# Iniciar MongoDB localmente
mongod

# Acessar MongoDB shell
mongosh

# Conectar ao banco do projeto
mongosh "mongodb://localhost:27017/auau-match"

# Comandos úteis no MongoDB shell
use auau-match                    # Usar banco de dados
show collections                  # Mostrar coleções
db.users.find()                   # Ver todos os usuários
db.dogs.find()                    # Ver todos os cachorros
db.matches.find()                 # Ver todos os matches
db.messages.find()                # Ver todas as mensagens

# Limpar banco de dados
db.users.deleteMany({})
db.dogs.deleteMany({})
db.matches.deleteMany({})
db.messages.deleteMany({})

# Ou limpar tudo de uma vez
db.dropDatabase()
```

## 🧪 Comandos de Teste

```bash
# Testar conexão com API
curl http://localhost:5000/

# Testar endpoint de registro
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Teste","email":"teste@email.com","password":"123456"}'

# Testar endpoint de login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"joao@example.com","password":"123456"}'
```

## 📦 Comandos Git

```bash
# Inicializar repositório
git init

# Adicionar todos os arquivos
git add .

# Commit
git commit -m "Initial commit: AuAu Match completo"

# Adicionar remote
git remote add origin <url-do-repositorio>

# Push
git push -u origin main

# Ver status
git status

# Ver histórico
git log --oneline
```

## 🐳 Docker (Opcional)

Se você quiser usar Docker:

```bash
# Backend Dockerfile
cd backend
docker build -t auau-match-backend .
docker run -p 5000:5000 auau-match-backend

# Frontend Dockerfile
cd frontend
docker build -t auau-match-frontend .
docker run -p 5173:5173 auau-match-frontend

# Docker Compose (para rodar tudo junto)
docker-compose up
docker-compose down
```

## 🔍 Comandos de Debug

```bash
# Ver processos Node rodando
ps aux | grep node

# Matar processo na porta 5000
lsof -ti:5000 | xargs kill -9

# Matar processo na porta 5173
lsof -ti:5173 | xargs kill -9

# Ver logs do MongoDB
tail -f /var/log/mongodb/mongod.log

# Verificar versões
node --version
npm --version
mongod --version
```

## 🧹 Comandos de Limpeza

```bash
# Limpar node_modules e reinstalar
rm -rf node_modules package-lock.json
npm install

# Limpar cache do npm
npm cache clean --force

# Limpar build do frontend
cd frontend
rm -rf dist

# Limpar uploads do backend
cd backend
rm -rf uploads/*
mkdir -p uploads
touch uploads/.gitkeep
```

## 📊 Comandos de Monitoramento

```bash
# Monitorar logs do backend em tempo real
cd backend
npm run dev | tee backend.log

# Monitorar uso de memória
node --max-old-space-size=4096 server.js

# Ver tamanho do banco de dados
mongosh --eval "db.stats()"
```

## 🚀 Comandos de Deploy

```bash
# Build do frontend para produção
cd frontend
npm run build

# Copiar build para servidor
scp -r dist/* user@server:/var/www/auau-match/

# Iniciar backend em produção com PM2
cd backend
npm install -g pm2
pm2 start server.js --name auau-match-api
pm2 save
pm2 startup

# Ver status do PM2
pm2 status
pm2 logs auau-match-api
pm2 restart auau-match-api
```

## 🔐 Comandos de Segurança

```bash
# Gerar JWT Secret seguro
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"

# Verificar vulnerabilidades
npm audit

# Corrigir vulnerabilidades
npm audit fix

# Atualizar dependências
npm update
```

## 📱 Comandos Úteis do Sistema

```bash
# Ver uso de disco
df -h

# Ver uso de memória
free -h

# Ver processos
top

# Verificar conectividade
ping localhost
curl http://localhost:5000
curl http://localhost:5173
```

---

## 🎯 Atalhos Rápidos

### Reiniciar Tudo
```bash
# Terminal 1
cd backend && npm run dev

# Terminal 2
cd frontend && npm run dev
```

### Reset Completo
```bash
# Parar tudo
pkill -f node

# Limpar e reinstalar
cd backend && rm -rf node_modules && npm install
cd frontend && rm -rf node_modules && npm install

# Limpar banco
mongosh auau-match --eval "db.dropDatabase()"

# Popular novamente
cd backend && npm run seed

# Reiniciar
cd backend && npm run dev
cd frontend && npm run dev
```

---

**Dica:** Salve este arquivo como referência rápida! 📌
