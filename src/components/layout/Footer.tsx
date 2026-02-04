import { Link } from 'react-router-dom';
import { Star, Instagram } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-purple-500/20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 sm:gap-12 mb-8 sm:mb-12">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                <Star className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold bg-gradient-to-r from-purple-300 to-pink-300 bg-clip-text text-transparent">Juldyz</span>
            </div>
            <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
              Преврати свою доброту в видимые звёзды. Создавай свою личную галактику и вдохновляй других людей.
            </p>
          </div>

          {/* Навигация */}
          <div className="flex flex-col gap-3">
            <h3 className="font-semibold text-white text-sm">Навигация</h3>
            <Link to="/" className="text-xs sm:text-sm text-gray-400 hover:text-purple-300 transition-colors">
              Главная
            </Link>
            <Link to="/how-it-works" className="text-xs sm:text-sm text-gray-400 hover:text-purple-300 transition-colors">
              Как это работает
            </Link>
            <Link to="/about" className="text-xs sm:text-sm text-gray-400 hover:text-purple-300 transition-colors">
              О нас
            </Link>
            <Link to="/reviews" className="text-xs sm:text-sm text-gray-400 hover:text-purple-300 transition-colors">
              Отзывы
            </Link>
          </div>

          {/* Информация */}
          <div className="flex flex-col gap-3">
            <h3 className="font-semibold text-white text-sm">Информация</h3>
            <a href="#" className="text-xs sm:text-sm text-gray-400 hover:text-purple-300 transition-colors">
              Политика конфиденциальности
            </a>
            <a href="#" className="text-xs sm:text-sm text-gray-400 hover:text-purple-300 transition-colors">
              Условия использования
            </a>
            <a href="#" className="text-xs sm:text-sm text-gray-400 hover:text-purple-300 transition-colors">
              Блог
            </a>
            <a href="#" className="text-xs sm:text-sm text-gray-400 hover:text-purple-300 transition-colors">
              Поддержка
            </a>
          </div>

          {/* Социальные сети */}
          <div className="flex flex-col gap-3">
            <h3 className="font-semibold text-white text-sm">Следи за нами</h3>
            <a 
              href="https://instagram.com/juldyz" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-xs sm:text-sm text-gray-400 hover:text-pink-400 transition-colors"
            >
              <Instagram className="w-4 h-4" />
              Instagram
            </a>
            <p className="text-xs text-gray-500 mt-2">
              Скоро: Telegram, YouTube
            </p>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-purple-500/20 pt-8 sm:pt-12">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-xs sm:text-sm text-gray-500 text-center sm:text-left">
              © {currentYear} Juldyz. Все права защищены. ✨
            </p>
            <div className="flex items-center gap-2 text-xs text-gray-600">
              <span>Сделано с</span>
              <span className="text-pink-400">❤</span>
              <span>для добра</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
