import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, X, Heart, RotateCcw, Sparkles } from 'lucide-react';
import { useSpring, animated } from '@react-spring/web';
import api from '../services/api';
import toast from 'react-hot-toast';
import SwipeCard from '../components/SwipeCard';

const Discover = () => {
  const { dogId } = useParams();
  const navigate = useNavigate();
  const [currentDog, setCurrentDog] = useState(null);
  const [dogs, setDogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [matchModal, setMatchModal] = useState(null);

  useEffect(() => {
    fetchCurrentDog();
    fetchDogs();
  }, [dogId]);

  const fetchCurrentDog = async () => {
    try {
      const response = await api.get(`/dogs/${dogId}`);
      setCurrentDog(response.data);
    } catch (error) {
      toast.error('Erro ao carregar cachorro');
      navigate('/');
    }
  };

  const fetchDogs = async () => {
    try {
      const response = await api.get(`/dogs/discover/${dogId}`);
      setDogs(response.data);
    } catch (error) {
      toast.error('Erro ao carregar cachorros');
    } finally {
      setLoading(false);
    }
  };

  const handleSwipe = async (action) => {
    if (currentIndex >= dogs.length) return;

    const targetDog = dogs[currentIndex];

    try {
      const response = await api.post(`/dogs/${dogId}/swipe`, {
        targetDogId: targetDog._id,
        action
      });

      if (response.data.match) {
        setMatchModal({
          matchId: response.data.matchId,
          dog: targetDog
        });
      } else if (action === 'like') {
        toast.success('Like enviado! 💕');
      }

      setCurrentIndex(prev => prev + 1);
    } catch (error) {
      toast.error('Erro ao processar swipe');
    }
  };

  const handleLike = () => handleSwipe('like');
  const handleDislike = () => handleSwipe('dislike');

  const closeMatchModal = () => {
    setMatchModal(null);
  };

  const goToChat = () => {
    if (matchModal) {
      navigate(`/chat/${matchModal.matchId}`);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto">
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900"
        >
          <ArrowLeft className="w-5 h-5" />
          Voltar
        </button>
        {currentDog && (
          <h2 className="text-lg font-semibold text-gray-900">
            Descobrir com {currentDog.name}
          </h2>
        )}
      </div>

      {/* Cards Container */}
      <div className="relative h-[600px] flex items-center justify-center mb-8">
        {currentIndex >= dogs.length ? (
          <div className="text-center">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <RotateCcw className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">
              Acabaram os cachorros!
            </h3>
            <p className="text-gray-600 mb-6">
              Volte mais tarde para ver novos perfis.
            </p>
            <button
              onClick={() => navigate('/')}
              className="bg-primary-500 hover:bg-primary-600 text-white font-semibold px-8 py-3 rounded-lg transition-colors"
            >
              Voltar para Início
            </button>
          </div>
        ) : (
          <>
            {dogs.slice(currentIndex, currentIndex + 3).map((dog, index) => (
              <SwipeCard
                key={dog._id}
                dog={dog}
                onSwipe={handleSwipe}
                style={{
                  zIndex: 10 - index,
                  scale: 1 - index * 0.05,
                  y: index * 10,
                  opacity: 1 - index * 0.3,
                }}
              />
            ))}
          </>
        )}
      </div>

      {/* Action Buttons */}
      {currentIndex < dogs.length && (
        <div className="flex justify-center gap-6">
          <button
            onClick={handleDislike}
            className="w-16 h-16 bg-white hover:bg-red-50 rounded-full shadow-lg flex items-center justify-center transition-colors group"
          >
            <X className="w-10 h-10 text-red-500 group-hover:scale-110 transition-transform" />
          </button>

          <button
            onClick={handleLike}
            className="w-20 h-20 bg-primary-500 hover:bg-primary-600 rounded-full shadow-lg flex items-center justify-center transition-colors group"
          >
            <Heart className="w-10 h-10 text-white group-hover:scale-110 transition-transform" fill="white" />
          </button>
        </div>
      )}

      {/* Match Modal */}
      {matchModal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <animated.div
            style={useSpring({
              from: { scale: 0, opacity: 0 },
              to: { scale: 1, opacity: 1 },
            })}
            className="bg-white rounded-3xl p-8 max-w-md w-full text-center"
          >
            <div className="mb-6">
              <Sparkles className="w-16 h-16 text-primary-500 mx-auto mb-4" />
              <h2 className="text-4xl font-bold text-gray-900 mb-2">
                É um Match! 🎉
              </h2>
              <p className="text-gray-600">
                Você e {matchModal.dog.name} deram match!
              </p>
            </div>

            <div className="flex gap-4 mb-6">
              <div className="flex-1">
                <div className="w-full h-32 bg-gray-200 rounded-lg overflow-hidden">
                  <img
                    src={currentDog?.photos?.[0] 
                      ? (currentDog.photos[0].startsWith('http') ? currentDog.photos[0] : `http://localhost:5001${currentDog.photos[0]}`)
                      : 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=300'}
                    alt={currentDog?.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="font-semibold text-gray-900 mt-2">{currentDog?.name}</p>
              </div>

              <div className="flex items-center">
                <Heart className="w-8 h-8 text-primary-500" fill="currentColor" />
              </div>

              <div className="flex-1">
                <div className="w-full h-32 bg-gray-200 rounded-lg overflow-hidden">
                  <img
                    src={matchModal.dog.photos?.[0] 
                      ? (matchModal.dog.photos[0].startsWith('http') ? matchModal.dog.photos[0] : `http://localhost:5001${matchModal.dog.photos[0]}`)
                      : 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=300'}
                    alt={matchModal.dog.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="font-semibold text-gray-900 mt-2">{matchModal.dog.name}</p>
              </div>
            </div>

            <div className="space-y-3">
              <button
                onClick={goToChat}
                className="w-full bg-primary-500 hover:bg-primary-600 text-white font-semibold py-3 rounded-lg transition-colors"
              >
                Enviar Mensagem
              </button>
              <button
                onClick={closeMatchModal}
                className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-3 rounded-lg transition-colors"
              >
                Continuar Explorando
              </button>
            </div>
          </animated.div>
        </div>
      )}
    </div>
  );
};

export default Discover;

