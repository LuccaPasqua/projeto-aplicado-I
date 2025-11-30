import { useSpring, animated } from '@react-spring/web';
import { useDrag } from '@use-gesture/react';
import { X, Heart, MapPin, Info } from 'lucide-react';

const SwipeCard = ({ dog, onSwipe, style }) => {
  const defaultImage = 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=800&auto=format';
  
  // Check if photo is already a full URL or a relative path
  const getImageUrl = () => {
    if (!dog.photos || dog.photos.length === 0) return defaultImage;
    const photo = dog.photos[0];
    return photo.startsWith('http') ? photo : `http://localhost:5001${photo}`;
  };
  
  const imageUrl = getImageUrl();

  const [{ x, y, rotate }, api] = useSpring(() => ({
    x: 0,
    y: 0,
    rotate: 0,
  }));

  const bind = useDrag(({ active, movement: [mx], direction: [xDir], velocity: [vx] }) => {
    const trigger = vx > 0.2;
    
    if (!active && trigger) {
      const isLike = xDir > 0;
      api.start({
        x: (200 + window.innerWidth) * xDir,
        rotate: xDir * 20,
        config: { friction: 50, tension: 200 }
      });
      setTimeout(() => onSwipe(isLike ? 'like' : 'dislike'), 200);
    } else {
      api.start({
        x: active ? mx : 0,
        y: active ? 0 : 0,
        rotate: active ? mx / 10 : 0,
        config: { friction: 50, tension: active ? 800 : 500 }
      });
    }
  });

  const getBadgeColor = (lookingFor) => {
    switch(lookingFor) {
      case 'Amizade': return 'bg-blue-100 text-blue-800';
      case 'Acasalamento': return 'bg-pink-100 text-pink-800';
      case 'Ambos': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <animated.div
      {...bind()}
      style={{
        x,
        y,
        rotate,
        touchAction: 'none',
        ...style,
      }}
      className="absolute w-full max-w-sm cursor-grab active:cursor-grabbing"
    >
      <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
        {/* Image */}
        <div className="relative h-96">
          <img 
            src={imageUrl} 
            alt={dog.name}
            className="w-full h-full object-cover"
            draggable="false"
          />
          
          {/* Swipe indicators */}
          <animated.div
            style={{
              opacity: x.to((val) => (val > 0 ? val / 100 : 0)),
            }}
            className="absolute top-8 right-8 bg-green-500 text-white px-6 py-3 rounded-full font-bold text-xl transform rotate-12"
          >
            <Heart className="w-8 h-8" fill="currentColor" />
          </animated.div>
          
          <animated.div
            style={{
              opacity: x.to((val) => (val < 0 ? Math.abs(val) / 100 : 0)),
            }}
            className="absolute top-8 left-8 bg-red-500 text-white px-6 py-3 rounded-full font-bold text-xl transform -rotate-12"
          >
            <X className="w-8 h-8" />
          </animated.div>
        </div>

        {/* Info */}
        <div className="p-6">
          <div className="flex justify-between items-start mb-3">
            <div>
              <h2 className="text-3xl font-bold text-gray-900">{dog.name}, {dog.age}</h2>
              <p className="text-gray-600 text-lg">{dog.breed}</p>
            </div>
            <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getBadgeColor(dog.lookingFor)}`}>
              {dog.lookingFor}
            </span>
          </div>

          {dog.bio && (
            <p className="text-gray-700 mb-4">{dog.bio}</p>
          )}

          <div className="space-y-2 mb-4">
            <div className="flex items-center gap-2 text-gray-600">
              <Info className="w-5 h-5" />
              <span>{dog.size} • {dog.gender}</span>
            </div>
            {dog.owner?.location && (
              <div className="flex items-center gap-2 text-gray-600">
                <MapPin className="w-5 h-5" />
                <span>{dog.owner.location.city}, {dog.owner.location.state}</span>
              </div>
            )}
          </div>

          <div className="flex gap-2">
            {dog.vaccinated && (
              <span className="bg-green-100 text-green-700 text-sm px-3 py-1 rounded-full">
                ✓ Vacinado
              </span>
            )}
            {dog.neutered && (
              <span className="bg-indigo-100 text-indigo-700 text-sm px-3 py-1 rounded-full">
                ✓ Castrado
              </span>
            )}
          </div>
        </div>
      </div>
    </animated.div>
  );
};

export default SwipeCard;

