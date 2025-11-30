# 🐕 AuAu Match - Frontend

Frontend da aplicação AuAu Match, desenvolvido com React, Vite e TailwindCSS.

## 🚀 Tecnologias

- **React 18** - Biblioteca para construção de interfaces
- **Vite** - Build tool rápido e moderno
- **React Router DOM** - Roteamento
- **Axios** - Cliente HTTP
- **Socket.IO Client** - Comunicação em tempo real
- **TailwindCSS** - Framework CSS utilitário
- **React Spring** - Biblioteca de animações
- **@use-gesture/react** - Gestos (swipe)
- **React Hot Toast** - Notificações
- **Lucide React** - Ícones

## 📦 Instalação

```bash
npm install
```

## 🔧 Desenvolvimento

```bash
npm run dev
```

Acesse http://localhost:5173

## 🏗️ Build

```bash
npm run build
```

Os arquivos otimizados serão gerados na pasta `dist/`.

## 📁 Estrutura

```
src/
├── components/       # Componentes reutilizáveis
├── context/          # Context API (AuthContext)
├── pages/            # Páginas da aplicação
├── services/         # Serviços (API, Socket)
├── App.jsx           # Componente raiz
├── index.css         # Estilos globais
└── main.jsx          # Entry point
```

## 🎨 Páginas

- **Login** - Autenticação de usuário
- **Register** - Cadastro de novo usuário
- **Home** - Dashboard principal
- **MyDogs** - Lista de cachorros do usuário
- **CreateDog** - Cadastro de novo cachorro
- **EditDog** - Edição de cachorro
- **Discover** - Interface de swipe
- **Matches** - Lista de matches
- **Chat** - Chat em tempo real
- **Profile** - Perfil do usuário

## 🔐 Autenticação

O sistema de autenticação é gerenciado pelo `AuthContext` e utiliza JWT tokens armazenados no localStorage.

## 🌐 API

Configure o endpoint da API em `src/services/api.js`:

```javascript
const api = axios.create({
  baseURL: 'http://localhost:5000/api'
});
```

## 🎯 Funcionalidades

- ✅ Sistema de autenticação completo
- ✅ CRUD de cachorros
- ✅ Interface de swipe animada
- ✅ Sistema de matches
- ✅ Chat em tempo real
- ✅ Upload de imagens
- ✅ Perfil de usuário editável
- ✅ Design responsivo

## 🎨 Tema

O tema utiliza cores personalizadas definidas em `tailwind.config.js`:

```javascript
colors: {
  primary: {
    500: '#f43f5e',
    600: '#e11d48',
    // ...
  }
}
```

## 📱 Responsividade

A aplicação é totalmente responsiva e funciona bem em:
- 📱 Mobile
- 💻 Tablet
- 🖥️ Desktop

## 🔄 Socket.IO

O chat utiliza Socket.IO para comunicação em tempo real. Configure o endpoint em `src/services/socket.js`:

```javascript
const SOCKET_URL = 'http://localhost:5000';
```

## 🐛 Debug

Para debugar, abra o console do navegador. Todas as chamadas de API são logadas automaticamente.

## 📝 Notas

- Certifique-se de que o backend esteja rodando antes de iniciar o frontend
- As imagens dos cachorros são servidas pelo backend em `/uploads`
- O token JWT é armazenado no localStorage

## 🤝 Contribuindo

Veja o README principal para instruções de contribuição.

