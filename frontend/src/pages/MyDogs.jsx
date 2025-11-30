import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PlusCircle, Edit, Trash2, Heart } from 'lucide-react';
import api from '../services/api';
import toast from 'react-hot-toast';

const MyDogs = () => {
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
      toast.error('Erro ao carregar cachorros');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Tem certeza que deseja excluir este cachorro?')) {
      return;
    }

    try {
      await api.delete(`/dogs/${id}`);
      toast.success('Cachorro excluído com sucesso!');
      fetchMyDogs();
    } catch (error) {
      toast.error('Erro ao excluir cachorro');
    }
  };

  const defaultImage = 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&auto=format';

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">Meus Cachorros</h1>
        <button
          onClick={() => navigate('/create-dog')}
          className="bg-primary-500 hover:bg-primary-600 text-white font-semibold px-6 py-3 rounded-lg flex items-center gap-2 transition-colors"
        >
          <PlusCircle className="w-5 h-5" />
          Adicionar
        </button>
      </div>

      {dogs.length === 0 ? (
        <div className="bg-white rounded-xl p-12 text-center">
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <PlusCircle className="w-12 h-12 text-gray-400" />
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">
            Nenhum cachorro cadastrado
          </h3>
          <p className="text-gray-600 mb-6">
            Adicione seu primeiro cachorro para começar!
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
          {dogs.map((dog) => {
            const imageUrl = dog.photos && dog.photos.length > 0 
              ? (dog.photos[0].startsWith('http') ? dog.photos[0] : `http://localhost:5001${dog.photos[0]}`)
              : defaultImage;

            return (
              <div key={dog._id} className="bg-white rounded-xl shadow-md overflow-hidden group">
                <div className="relative h-48">
                  <img 
                    src={imageUrl} 
                    alt={dog.name}
                    className="w-full h-full object-cover"
                  />
                  {!dog.active && (
                    <div className="absolute top-2 left-2 bg-gray-900/80 text-white text-xs px-2 py-1 rounded">
                      Inativo
                    </div>
                  )}
                </div>

                <div className="p-5">
                  <h3 className="text-xl font-bold text-gray-900 mb-1">
                    {dog.name}, {dog.age}
                  </h3>
                  <p className="text-gray-600 text-sm mb-3">{dog.breed}</p>

                  {dog.bio && (
                    <p className="text-gray-700 text-sm mb-4 line-clamp-2">{dog.bio}</p>
                  )}

                  <div className="flex items-center gap-2 mb-4">
                    <span className="bg-primary-100 text-primary-700 text-xs px-2 py-1 rounded">
                      {dog.lookingFor}
                    </span>
                    <span className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded">
                      {dog.size}
                    </span>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => navigate(`/discover/${dog._id}`)}
                      className="flex-1 bg-primary-500 hover:bg-primary-600 text-white font-semibold py-2 rounded-lg flex items-center justify-center gap-2 transition-colors"
                    >
                      <Heart className="w-4 h-4" />
                      Matches
                    </button>
                    <button
                      onClick={() => navigate(`/edit-dog/${dog._id}`)}
                      className="bg-blue-500 hover:bg-blue-600 text-white p-2 rounded-lg transition-colors"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(dog._id)}
                      className="bg-red-500 hover:bg-red-600 text-white p-2 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default MyDogs;

