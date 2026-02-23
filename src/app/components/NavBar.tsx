import { Link, useNavigate } from 'react-router';
import { Search, Bell, User as UserIcon, Home as HomeIcon, Heart, LogOut, LogIn } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useState } from 'react';

interface NavBarProps {
  activeTab?: 'home' | 'reviews' | 'profile';
}

export function NavBar({ activeTab }: NavBarProps) {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const [showUserMenu, setShowUserMenu] = useState(false);

  const handleSignOut = async () => {
    await signOut();
    setShowUserMenu(false);
    navigate('/login');
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 bg-gradient-to-b from-black to-transparent">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Link to="/" className="text-red-600 font-bold text-3xl">
            NETFLIX
          </Link>
          <div className="hidden md:flex items-center gap-6">
            <Link
              to="/"
              className={`text-sm transition-colors ${
                activeTab === 'home' ? 'text-white font-medium' : 'text-gray-300 hover:text-white'
              }`}
            >
              Browse
            </Link>
            <Link
              to="/reviews"
              className={`text-sm flex items-center gap-2 transition-colors ${
                activeTab === 'reviews' ? 'text-white font-medium' : 'text-gray-300 hover:text-white'
              }`}
            >
              <Heart className="w-4 h-4" />
              Review & Connect
            </Link>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <button className="text-gray-300 hover:text-white transition-colors">
            <Search className="w-5 h-5" />
          </button>
          <button className="text-gray-300 hover:text-white transition-colors relative">
            <Bell className="w-5 h-5" />
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-600 rounded-full"></span>
          </button>
          
          {user ? (
            <div className="relative">
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="text-gray-300 hover:text-white transition-colors flex items-center gap-2"
              >
                <UserIcon className="w-5 h-5" />
                <span className="hidden md:inline text-sm">{user.name}</span>
              </button>
              
              {showUserMenu && (
                <>
                  <div 
                    className="fixed inset-0 z-40" 
                    onClick={() => setShowUserMenu(false)}
                  />
                  <div className="absolute right-0 mt-2 w-48 bg-zinc-900 border border-zinc-800 rounded-lg shadow-xl z-50 overflow-hidden">
                    <Link
                      to="/profile"
                      onClick={() => setShowUserMenu(false)}
                      className="block px-4 py-3 text-sm text-white hover:bg-zinc-800 transition"
                    >
                      View Profile
                    </Link>
                    <button
                      onClick={handleSignOut}
                      className="w-full text-left px-4 py-3 text-sm text-white hover:bg-zinc-800 transition flex items-center gap-2"
                    >
                      <LogOut className="w-4 h-4" />
                      Sign Out
                    </button>
                  </div>
                </>
              )}
            </div>
          ) : (
            <Link
              to="/login"
              className="text-gray-300 hover:text-white transition-colors flex items-center gap-2"
            >
              <LogIn className="w-5 h-5" />
              <span className="hidden md:inline text-sm">Sign In</span>
            </Link>
          )}
        </div>
      </div>
      
      {/* Mobile bottom nav */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-black border-t border-zinc-800 px-4 py-3 flex justify-around z-40">
        <Link
          to="/"
          className={`flex flex-col items-center gap-1 ${
            activeTab === 'home' ? 'text-white' : 'text-gray-400'
          }`}
        >
          <HomeIcon className="w-5 h-5" />
          <span className="text-xs">Browse</span>
        </Link>
        <Link
          to="/reviews"
          className={`flex flex-col items-center gap-1 ${
            activeTab === 'reviews' ? 'text-white' : 'text-gray-400'
          }`}
        >
          <Heart className="w-5 h-5" />
          <span className="text-xs">Reviews</span>
        </Link>
        <Link
          to="/profile"
          className={`flex flex-col items-center gap-1 ${
            activeTab === 'profile' ? 'text-white' : 'text-gray-400'
          }`}
        >
          <UserIcon className="w-5 h-5" />
          <span className="text-xs">Profile</span>
        </Link>
      </div>
    </nav>
  );
}