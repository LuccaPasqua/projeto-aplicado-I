import { useEffect, useState, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Send } from 'lucide-react';
import api from '../services/api';
import { getSocket, connectSocket, disconnectSocket } from '../services/socket';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

const Chat = () => {
  const { matchId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [match, setMatch] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const messagesEndRef = useRef(null);
  const socketRef = useRef(null);

  useEffect(() => {
    if (matchId) {
      fetchMatch();
      fetchMessages();
      setupSocket();
    }

    return () => {
      if (socketRef.current) {
        socketRef.current.off('receive_message');
        disconnectSocket();
      }
    };
  }, [matchId]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const setupSocket = () => {
    connectSocket();
    const socket = getSocket();
    socketRef.current = socket;

    socket.emit('join_chat', matchId);

    socket.on('receive_message', (message) => {
      setMessages(prev => [...prev, message]);
      console.log(message)
    });
  };

  useEffect(()=> {
    console.log(messages);
  }, [ messages ]);

  const fetchMatch = async () => {
    try {
      const response = await api.get(`/matches/match/${matchId}`);
      setMatch(response.data);
    } catch (error) {
      toast.error('Erro ao carregar match');
      navigate('/matches');
    }
  };

  const fetchMessages = async () => {
    try {
      const response = await api.get(`/chat/${matchId}`);
      setMessages(response.data);
      
      // Marcar como lidas
      await api.put(`/chat/${matchId}/read`);
    } catch (error) {
      console.error('Erro ao carregar mensagens:', error);
    } finally {
      setLoading(false);
    }
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    try {
      await api.post(`/chat/${matchId}`, {
        content: newMessage
      });

      setNewMessage('');
    } catch (error) {
      toast.error('Erro ao enviar mensagem');
    }
  };

  const getMatchedDog = () => {
    if (!match) return null;
    
    // Retorna o cachorro que não é do usuário atual
    const dog1Owner = match.dog1.owner._id || match.dog1.owner;
    const dog2Owner = match.dog2.owner._id || match.dog2.owner;
    
    return dog1Owner === user._id ? match.dog2 : match.dog1;
  };

  const matchedDog = getMatchedDog();

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
      </div>
    );
  }

  const defaultImage = 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=100&auto=format';
  const dogImage = matchedDog?.photos?.[0]
    ? (matchedDog.photos[0].startsWith('http') ? matchedDog.photos[0] : `http://localhost:5001${matchedDog.photos[0]}`)
    : defaultImage;

  return (
    <div className="max-w-3xl mx-auto h-[calc(100vh-12rem)] flex flex-col">
      {/* Header */}
      <div className="bg-white rounded-t-2xl shadow-md p-4 flex items-center gap-4">
        <button
          onClick={() => navigate(-1)}
          className="text-gray-600 hover:text-gray-900"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
        
        {matchedDog && (
          <>
            <img
              src={dogImage}
              alt={matchedDog.name}
              className="w-12 h-12 rounded-full object-cover"
            />
            <div className="flex-1">
              <h2 className="font-bold text-gray-900">{matchedDog.name}</h2>
              <p className="text-sm text-gray-600">
                {matchedDog.owner?.name || 'Usuário'}
              </p>
            </div>
          </>
        )}
      </div>

      {/* Messages */}
      <div className="flex-1 bg-gray-50 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500">
              Nenhuma mensagem ainda. Seja o primeiro a enviar uma mensagem! 💬
            </p>
          </div>
        ) : (
          messages.map((message) => {
            const isMyMessage = message.sender._id === user._id;
            
            return (
              <div
                key={message._id}
                className={`flex ${isMyMessage ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[70%] rounded-2xl px-4 py-2 ${
                      isMyMessage
                      ? 'bg-primary-500 text-white'
                      : 'bg-white text-gray-900'
                  }`}
                >
                  {!isMyMessage && (
                    <p className="text-xs font-semibold mb-1 opacity-70">
                      {message.sender.name}
                    </p>
                  )}
                  <p className="break-words">{message.content}</p>
                  <p
                    className={`text-xs mt-1 ${
                      isMyMessage ? 'text-white/70' : 'text-gray-500'
                    }`}
                  >
                    {new Date(message.createdAt).toLocaleTimeString('pt-BR', {
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </p>
                </div>
              </div>
            );
          })
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <form
        onSubmit={handleSendMessage}
        className="bg-white rounded-b-2xl shadow-md p-4 flex gap-3"
      >
        <input
          type="text"
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          placeholder="Digite sua mensagem..."
          className="flex-1 px-4 py-3 border border-gray-300 rounded-full focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
        />
        <button
          type="submit"
          disabled={!newMessage.trim()}
          className="bg-primary-500 hover:bg-primary-600 text-white p-3 rounded-full transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Send className="w-6 h-6" />
        </button>
      </form>
    </div>
  );
};

export default Chat;

