import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Menu, X, Star, LogOut, User, Home, BookOpen, Info, Heart } from 'lucide-react';
import { useState } from 'react';
import { useAuthStore } from '../../store/authStore';
import Button from '../ui/Button';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { isAuthenticated, user, logout } = useAuthStore();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const navLinks = [
    { to: '/', label: 'Главная', icon: Home },
    { to: '/how-it-works', label: 'Как это работает', icon: BookOpen },
    { to: '/about', label: 'О нас', icon: Info },
    { to: '/reviews', label: 'Отзывы', icon: Heart },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-purple-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity group">
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Star className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
            </div>
            <span className="text-lg sm:text-xl font-bold bg-gradient-to-r from-purple-300 to-pink-300 bg-clip-text text-transparent">Juldyz</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`flex items-center gap-2 text-sm font-medium transition-colors ${
                    isActive(link.to)
                      ? 'text-purple-300 border-b-2 border-purple-500 pb-1'
                      : 'text-gray-400 hover:text-purple-300'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* Auth Buttons */}
          <div className="flex items-center gap-2 sm:gap-4">
            {isAuthenticated ? (
              <>
                {/* Profile & Logout - Desktop */}
                <div className="hidden md:flex items-center gap-3">
                  <Link to="/profile">
                    <Button variant="ghost" size="sm" className="gap-2 text-purple-300 hover:text-purple-200">
                      <User className="w-4 h-4" />
                      {user?.username || 'Профиль'}
                    </Button>
                  </Link>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={handleLogout} 
                    className="gap-2 border-red-500/50 text-red-300 hover:border-red-400"
                  >
                    <LogOut className="w-4 h-4" />
                    Выход
                  </Button>
                </div>

                {/* Profile & Logout - Mobile */}
                <div className="md:hidden flex gap-2">
                  <Link to="/profile">
                    <Button variant="ghost" size="sm" className="text-purple-300">
                      <User className="w-4 h-4" />
                    </Button>
                  </Link>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={handleLogout}
                    className="border-red-500/50 text-red-300"
                  >
                    <LogOut className="w-4 h-4" />
                  </Button>
                </div>
              </>
            ) : (
              <>
                {/* Login/Register - Desktop */}
                <div className="hidden md:flex items-center gap-3">
                  <Link to="/login">
                    <Button variant="outline" size="sm" className="border-purple-500/50 text-purple-300 hover:border-purple-400">
                      Вход
                    </Button>
                  </Link>
                  <Link to="/register">
                    <Button size="sm" className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white">
                      Регистрация
                    </Button>
                  </Link>
                </div>

                {/* Mobile Auth Button */}
                <div className="md:hidden">
                  <Link to="/login">
                    <Button variant="outline" size="sm" className="border-purple-500/50 text-purple-300">
                      Вход
                    </Button>
                  </Link>
                </div>
              </>
            )}

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 hover:bg-purple-500/20 rounded-lg transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? (
                <X className="w-5 h-5 text-purple-300" />
              ) : (
                <Menu className="w-5 h-5 text-purple-300" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden pb-4 space-y-2 border-t border-purple-500/20 pt-4">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive(link.to)
                      ? 'bg-purple-500/20 text-purple-300'
                      : 'text-gray-400 hover:text-purple-300 hover:bg-purple-500/10'
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  <Icon className="w-4 h-4" />
                  {link.label}
                </Link>
              );
            })}

            {isAuthenticated && (
              <>
                <div className="border-t border-purple-500/20 pt-3 mt-3">
                  <Link
                    to="/profile"
                    className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-gray-400 hover:text-purple-300 hover:bg-purple-500/10 transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <User className="w-4 h-4" />
                    Профиль
                  </Link>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleLogout}
                    className="w-full gap-2 mt-2 border-red-500/50 text-red-300 hover:border-red-400"
                  >
                    <LogOut className="w-4 h-4" />
                    Выход
                  </Button>
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
