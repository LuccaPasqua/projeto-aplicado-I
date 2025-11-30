import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { PlusCircle, Sparkles } from 'lucide-react';
import api from '../services/api';
import DogCard from '../components/DogCard';

const Home = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [dogs, setDogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMyDogs();
  }, []);

  const fetchMyDogs = async () => {
    try {
      const response = await api.get('/dogs/my-dogs');
      setDogs(response.data);
    } catch (error) {
      console.error('Erro ao buscar cachorros:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-primary-500 to-pink-500 rounded-2xl p-8 text-white">
        <div className="flex items-center gap-3 mb-3">
          <Sparkles className="w-8 h-8" />
          <h1 className="text-3xl font-bold">Olá, {user?.name}!</h1>
        </div>
        <p className="text-white/90 text-lg">
          Bem-vindo ao AuAu Match! Encontre o par perfeito para seu melhor amigo.
        </p>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
        <button
          onClick={() => navigate('/create-dog')}
          className="w-full text-left group"
        >
          <div className="flex items-center gap-4">
            <div className="bg-primary-100 rounded-full p-4 group-hover:bg-primary-200 transition-colors">
              <PlusCircle className="w-8 h-8 text-primary-600" />
            </div>
            <div>
              <h3 className="font-bold text-lg text-gray-900">Adicionar Cachorro</h3>
              <p className="text-gray-600 text-sm">Cadastre um novo perfil para começar</p>
            </div>
          </div>
        </button>
      </div>

      {/* My Dogs Section */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-gray-900">Meus Cachorros</h2>
          {dogs.length > 0 && (
            <p className="text-sm text-gray-600">
              <Sparkles className="w-4 h-4 inline mr-1" />
              Clique em um cachorro para começar a descobrir
            </p>
          )}
        </div>
        
        {loading ? (
          <div className="flex justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
          </div>
        ) : dogs.length === 0 ? (
          <div className="bg-white rounded-xl p-12 text-center">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <PlusCircle className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              Nenhum cachorro cadastrado
            </h3>
            <p className="text-gray-600 mb-6">
              Adicione seu primeiro cachorro para começar a fazer matches!
            </p>
            <button
              onClick={() => navigate('/create-dog')}
              className="bg-primary-500 hover:bg-primary-600 text-white font-semibold px-8 py-3 rounded-lg transition-colors"
            >
              Adicionar Cachorro
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {dogs.map((dog) => (
              <DogCard
                key={dog._id}
                dog={dog}
                onDiscover={(dog) => navigate(`/discover/${dog._id}`)}
              />

            ))}
          </div>
        )}
      </div>

      {/* Stats Section */}
      {dogs.length > 0 && (
        <div className="bg-white rounded-xl p-6 shadow-md">
          <h3 className="font-bold text-lg text-gray-900 mb-4">Estatísticas</h3>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-3xl font-bold text-primary-500">{dogs.length}</div>
              <div className="text-sm text-gray-600">Cachorros</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-pink-500">
                {dogs.reduce((acc, dog) => acc + (dog.likes?.length || 0), 0)}
              </div>
              <div className="text-sm text-gray-600">Likes dados</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-green-500">
                {dogs.filter(dog => dog.active).length}
              </div>
              <div className="text-sm text-gray-600">Ativos</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;

