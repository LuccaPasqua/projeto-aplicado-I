import { MapPin, Heart, Info, Sparkles, Edit } from 'lucide-react';

const DogCard = ({ dog, onDiscover, onEdit, showActions = false }) => {
  const defaultImage = 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=500&auto=format';
  
  // Check if photo is already a full URL or a relative path
  const getImageUrl = () => {
    if (!dog.photos || dog.photos.length === 0) return defaultImage;
    const photo = dog.photos[0];
    return photo.startsWith('http') ? photo : `http://localhost:5001${photo}`;
  };
  
  const imageUrl = getImageUrl();

  const getBadgeColor = (lookingFor) => {
    switch(lookingFor) {
      case 'Amizade': return 'bg-blue-100 text-blue-800';
      case 'Acasalamento': return 'bg-pink-100 text-pink-800';
      case 'Ambos': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div 
      className="bg-white rounded-2xl shadow-lg overflow-hidden cursor-pointer hover:shadow-xl transition-shadow animate-fadeIn"
      onClick={() => onDiscover?.(dog)}
    >

      <div className="relative h-64">
        <img 
          src={imageUrl} 
          alt={dog.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-4 right-4 bg-white rounded-full p-2 shadow-md">
          <Heart className="w-5 h-5 text-primary-500" />
        </div>
      </div>
      
      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h3 className="text-xl font-bold text-gray-900">{dog.name}, {dog.age}</h3>
            <p className="text-gray-600 text-sm">{dog.breed}</p>
          </div>
          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getBadgeColor(dog.lookingFor)}`}>
            {dog.lookingFor}
          </span>
        </div>

        {dog.bio && (
          <p className="text-gray-700 text-sm mb-3 line-clamp-2">{dog.bio}</p>
        )}

        <div className="flex items-center gap-4 text-sm text-gray-500">
          <div className="flex items-center gap-1">
            <Info className="w-4 h-4" />
            <span>{dog.size} • {dog.gender}</span>
          </div>
          {dog.owner?.location && (
            <div className="flex items-center gap-1">
              <MapPin className="w-4 h-4" />
              <span>{dog.owner.location.city}</span>
            </div>
          )}
        </div>

        <div className="flex gap-2 mt-3">
          {dog.vaccinated && (
            <span className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full">
              Vacinado
            </span>
          )}
          {dog.neutered && (
            <span className="bg-indigo-100 text-indigo-700 text-xs px-2 py-1 rounded-full">
              Castrado
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default DogCard;

