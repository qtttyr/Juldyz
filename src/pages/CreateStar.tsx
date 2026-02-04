import { useState } from 'react';
import CreateStarModal from '../components/deed/CreateStarModal';
import BottomNav from '../components/layout/BottomNav';

interface StarData {
  type: 'generosity' | 'empathy' | 'self-control' | 'ecology' | 'leadership';
  description: string;
  inputMethod: 'text' | 'voice' | 'photo';
}

export default function CreateStar() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleCreateStar = (data: StarData) => {
    console.log('Создана звезда:', data);
    // Здесь будет логика сохранения в базу данных
    // и обновление галактики
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-purple-900 to-slate-900">
      {/* Фоновые звезды */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 4}s`,
              opacity: Math.random() * 0.8 + 0.2
            }}
          />
        ))}
      </div>

      {/* Основной контент */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen p-8">
        <div className="text-center max-w-md">
          {/* Иконка с анимацией */}
          <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 mb-8 shadow-2xl shadow-yellow-500/30 animate-pulse">
            <svg className="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
            </svg>
          </div>

          <h1 className="text-4xl font-bold text-white mb-4">
            Создайте звезду
          </h1>
          
          <p className="text-xl text-white/80 mb-8">
            Каждое доброе дело освещает чью-то жизнь
          </p>

          {/* Кнопка создания звезды */}
          <button
            onClick={() => setIsModalOpen(true)}
            className="px-8 py-4 bg-gradient-to-r from-yellow-400 to-orange-500 text-white font-semibold rounded-full shadow-lg shadow-yellow-500/25 hover:shadow-xl hover:shadow-yellow-500/30 transition-all duration-300 transform hover:scale-105"
          >
            Зажечь новую звезду
          </button>

          {/* Статистика */}
          <div className="mt-12 grid grid-cols-3 gap-4">
            <div className="text-center">
              <div className="text-3xl font-bold text-yellow-400">127</div>
              <div className="text-sm text-white/60">Звезд создано</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-pink-400">42</div>
              <div className="text-sm text-white/60">Дней подряд</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-400">89%</div>
              <div className="text-sm text-white/60">Эмпатия</div>
            </div>
          </div>
        </div>
      </div>

      {/* Модальное окно */}
      <CreateStarModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onCreateStar={handleCreateStar}
      />

      {/* Bottom Navigation */}
      <BottomNav />
    </div>
  );
}
