import { Link } from 'react-router';
import { Search, Bell, User as UserIcon, Home as HomeIcon, Heart } from 'lucide-react';

interface NavBarProps {
  activeTab?: 'home' | 'reviews' | 'profile';
}

export function NavBar({ activeTab }: NavBarProps) {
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
          <Link
            to="/profile"
            className={`text-gray-300 hover:text-white transition-colors flex items-center gap-2 ${
              activeTab === 'profile' ? 'text-white' : ''
            }`}
          >
            <UserIcon className="w-5 h-5" />
            <span className="hidden md:inline text-sm">Profile</span>
          </Link>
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
