import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MessageCircle, Heart, X, ArrowLeft } from 'lucide-react';
import api from '../services/api';
import toast from 'react-hot-toast';

const Matches = () => {
  const { dogId } = useParams();
  const navigate = useNavigate();
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentDog, setCurrentDog] = useState(null);
  const [myDogs, setMyDogs] = useState([]);
  const [selectedDogId, setSelectedDogId] = useState(dogId);

  useEffect(() => {
    fetchMyDogs();
  }, []);

  useEffect(() => {
    if (selectedDogId) {
      fetchMatches(selectedDogId);
      fetchCurrentDog(selectedDogId);
    }
  }, [selectedDogId]);

  const fetchMyDogs = async () => {
    try {
      const response = await api.get('/dogs/my-dogs');
      setMyDogs(response.data);
      if (!dogId && response.data.length > 0) {
        setSelectedDogId(response.data[0]._id);
      }
    } catch (error) {
      console.error('Erro ao buscar cachorros:', error);
    }
  };

  const fetchCurrentDog = async (id) => {
    try {
      const response = await api.get(`/dogs/${id}`);
      setCurrentDog(response.data);
    } catch (error) {
      console.error('Erro ao carregar cachorro:', error);
    }
  };

  const fetchMatches = async (id) => {
    setLoading(true);
    try {
      const response = await api.get(`/matches/${id}`);
      setMatches(response.data);
    } catch (error) {
      toast.error('Erro ao carregar matches');
    } finally {
      setLoading(false);
    }
  };

  const handleUnmatch = async (matchId) => {
    if (!window.confirm('Tem certeza que deseja desfazer este match?')) {
      return;
    }

    try {
      await api.delete(`/matches/${matchId}`);
      toast.success('Match desfeito');
      fetchMatches(selectedDogId);
    } catch (error) {
      toast.error('Erro ao desfazer match');
    }
  };

  const getMatchedDog = (match) => {
    if (!currentDog) return null;
    return match.dog1._id === currentDog._id ? match.dog2 : match.dog1;
  };

  const defaultImage = 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&auto=format';

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Matches</h1>
      </div>

      {/* Dog Selector */}
      {myDogs.length > 1 && (
        <div className="bg-white rounded-xl p-4 shadow-md">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Ver matches de:
          </label>
          <select
            value={selectedDogId || ''}
            onChange={(e) => setSelectedDogId(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
          >
            {myDogs.map(dog => (
              <option key={dog._id} value={dog._id}>
                {dog.name}
              </option>
            ))}
          </select>
        </div>
      )}

      {loading ? (
        <div className="flex justify-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
        </div>
      ) : matches.length === 0 ? (
        <div className="bg-white rounded-xl p-12 text-center">
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Heart className="w-12 h-12 text-gray-400" />
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">
            Nenhum match ainda
          </h3>
          <p className="text-gray-600 mb-6">
            Comece a dar likes para encontrar matches!
          </p>
          {currentDog && (
            <button
              onClick={() => navigate(`/discover/${currentDog._id}`)}
              className="bg-primary-500 hover:bg-primary-600 text-white font-semibold px-8 py-3 rounded-lg transition-colors"
            >
              Começar a Explorar
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {matches.map((match) => {
            const matchedDog = getMatchedDog(match);
            if (!matchedDog) return null;

            // Check if photo is already a full URL or a relative path
            const getImageUrl = () => {
              if (!matchedDog.photos || matchedDog.photos.length === 0) return defaultImage;
              const photo = matchedDog.photos[0];
              return photo.startsWith('http') ? photo : `http://localhost:5001${photo}`;
            };
            
            const imageUrl = getImageUrl();

            return (
              <div key={match._id} className="bg-white rounded-xl shadow-md overflow-hidden group">
                <div className="relative h-48">
                  <img
                    src={imageUrl}
                    alt={matchedDog.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-2 right-2">
                    <button
                      onClick={() => handleUnmatch(match._id)}
                      className="bg-red-500 hover:bg-red-600 text-white p-2 rounded-full shadow-lg transition-colors"
                      title="Desfazer match"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="p-5">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">
                        {matchedDog.name}, {matchedDog.age}
                      </h3>
                      <p className="text-gray-600 text-sm">{matchedDog.breed}</p>
                    </div>
                    <Heart className="w-6 h-6 text-primary-500" fill="currentColor" />
                  </div>

                  {matchedDog.bio && (
                    <p className="text-gray-700 text-sm mb-3 line-clamp-2">
                      {matchedDog.bio}
                    </p>
                  )}

                  {matchedDog.owner && (
                    <div className="mb-4 p-3 bg-gray-50 rounded-lg">
                      <p className="text-sm text-gray-600">
                        <span className="font-semibold">Dono:</span> {matchedDog.owner.name}
                      </p>
                      {matchedDog.owner.phone && (
                        <p className="text-sm text-gray-600">
                          <span className="font-semibold">Tel:</span> {matchedDog.owner.phone}
                        </p>
                      )}
                      {matchedDog.owner.location && (
                        <p className="text-sm text-gray-600">
                          <span className="font-semibold">Local:</span> {matchedDog.owner.location.city}
                        </p>
                      )}
                    </div>
                  )}

                  <button
                    onClick={() => navigate(`/chat/${match._id}`)}
                    className="w-full bg-primary-500 hover:bg-primary-600 text-white font-semibold py-2 rounded-lg flex items-center justify-center gap-2 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Chat
                  </button>

                  <p className="text-xs text-gray-500 text-center mt-2">
                    Match em {new Date(match.createdAt).toLocaleDateString('pt-BR')}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Matches;

