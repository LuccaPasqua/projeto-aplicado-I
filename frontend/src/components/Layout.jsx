import { Outlet, Link, useLocation } from 'react-router-dom';
import { Home, Heart, User, Dog } from 'lucide-react';

const Layout = () => {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <Link to="/" className="flex items-center gap-2">
            <Dog className="w-8 h-8 text-primary-500" />
            <h1 className="text-2xl font-bold text-primary-600">AuAu Match</h1>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-6">
        <Outlet />
      </main>

      {/* Bottom Navigation */}
      <nav className="bg-white border-t border-gray-200 sticky bottom-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-around py-3">
            <Link
              to="/"
              className={`flex flex-col items-center gap-1 px-4 py-2 rounded-lg transition-colors ${
                isActive('/') || location.pathname.includes('/discover')
                  ? 'text-primary-600 bg-primary-50' 
                  : 'text-gray-600 hover:text-primary-500'
              }`}
            >
              <Home className="w-6 h-6" />
              <span className="text-xs font-medium">Início</span>
            </Link>

            <Link
              to="/matches"
              className={`flex flex-col items-center gap-1 px-4 py-2 rounded-lg transition-colors ${
                location.pathname.includes('/matches') || location.pathname.includes('/chat')
                  ? 'text-primary-600 bg-primary-50' 
                  : 'text-gray-600 hover:text-primary-500'
              }`}
            >
              <Heart className="w-6 h-6" />
              <span className="text-xs font-medium">Matches</span>
            </Link>

            <Link
              to="/profile"
              className={`flex flex-col items-center gap-1 px-4 py-2 rounded-lg transition-colors ${
                isActive('/profile') 
                  ? 'text-primary-600 bg-primary-50' 
                  : 'text-gray-600 hover:text-primary-500'
              }`}
            >
              <User className="w-6 h-6" />
              <span className="text-xs font-medium">Perfil</span>
            </Link>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Layout;

