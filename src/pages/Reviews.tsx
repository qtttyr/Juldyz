import { Star, Quote, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';

export default function Reviews() {
  const reviews = [
    {
      id: 1,
      name: 'Мария Кузнецова',
      role: 'Волонтёр',
      avatar: '👩',
      rating: 5,
      text: 'Это приложение полностью изменило то, как я вижу свою доброту. Каждый день, когда я помогаю кому-то, я вспоминаю, что в моей галактике появится новая звезда.',
      highlight: true,
    },
    {
      id: 2,
      name: 'Иван Тарасов',
      role: 'Благотворитель',
      avatar: '👨',
      rating: 5,
      text: 'В отличие от других соцсетей, это приложение чистое и честное. Только настоящая человеческая доброта. Рекомендую всем, кто хочет изменить мир.',
      highlight: true,
    },
    {
      id: 3,
      name: 'Алиса Романова',
      role: 'Учитель',
      avatar: '👩‍🏫',
      rating: 5,
      text: 'Я использую это приложение со своими учениками. Это помогает им видеть ценность своих добрых дел и мотивирует быть лучше.',
      highlight: false,
    },
    {
      id: 4,
      name: 'Дмитрий Зубов',
      role: 'Разработчик',
      avatar: '👨‍💻',
      rating: 5,
      text: 'Реализация просто поразила меня! Дизайн красивый, функционал интуитивный. Будущее за такими приложениями.',
      highlight: false,
    },
    {
      id: 5,
      name: 'Ольга Петрова',
      role: 'Психолог',
      avatar: '👩‍⚕️',
      rating: 5,
      text: 'Это приложение невероятно ценно. Оно помогает людям видеть прямую связь между своими действиями и изменением в мире.',
      highlight: false,
    },
    {
      id: 6,
      name: 'Константин Леонов',
      role: 'Предприниматель',
      avatar: '👨‍💼',
      rating: 5,
      text: 'Это не просто приложение, это движение. Я верю, что Juldyz станет частью культуры добра по всему миру.',
      highlight: false,
    },
  ];

  const highlightedReviews = reviews.filter(r => r.highlight);
  const otherReviews = reviews.filter(r => !r.highlight);

  return (
    <div className="w-full min-h-screen bg-background">
      {/* Hero */}
      <section className="relative min-h-[60vh] flex items-center justify-center px-4 py-20 sm:py-32 border-b border-purple-500/20">
        <div className="max-w-3xl mx-auto text-center space-y-6 sm:space-y-8 z-10">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-tight">
            Отзывы Сообщества
          </h1>
          <p className="text-base sm:text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Истории людей, которые меняют мир через видимую доброту
          </p>
        </div>
      </section>

      {/* Featured */}
      <section className="py-16 sm:py-24 px-4 border-b border-purple-500/20 bg-background/50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-white text-center mb-12 sm:mb-16">Любимые отзывы</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {highlightedReviews.map((review) => (
              <div
                key={review.id}
                className="p-6 sm:p-8 rounded-xl border border-pink-500/30 bg-gradient-to-br from-pink-500/10 to-transparent hover:border-pink-500/50 transition-all hover:scale-105 relative group"
              >
                <Quote className="w-6 h-6 text-pink-400/30 absolute top-4 right-4" />
                <div className="flex gap-1 mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-sm sm:text-base text-gray-300 mb-6 leading-relaxed relative z-10">
                  "{review.text}"
                </p>
                <div className="flex items-center gap-3">
                  <div className="text-2xl">{review.avatar}</div>
                  <div>
                    <p className="font-semibold text-white text-sm sm:text-base">{review.name}</p>
                    <p className="text-xs sm:text-sm text-gray-500">{review.role}</p>
                  </div>
                </div>
                <Heart className="w-5 h-5 text-pink-400 absolute bottom-4 right-4 opacity-50 group-hover:opacity-100 transition-opacity" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* All Reviews */}
      <section className="py-16 sm:py-24 px-4 border-b border-purple-500/20">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-white text-center mb-12 sm:mb-16">Все отзывы</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {otherReviews.map((review) => (
              <div
                key={review.id}
                className="p-6 sm:p-8 rounded-xl border border-purple-500/20 bg-gradient-to-br from-purple-500/10 to-transparent hover:border-purple-500/40 transition-all hover:scale-105"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-sm sm:text-base text-gray-300 mb-6 leading-relaxed line-clamp-3">
                  "{review.text}"
                </p>
                <div className="flex items-center gap-3">
                  <div className="text-2xl">{review.avatar}</div>
                  <div>
                    <p className="font-semibold text-white text-sm sm:text-base">{review.name}</p>
                    <p className="text-xs sm:text-sm text-gray-500">{review.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 sm:py-24 px-4 border-b border-purple-500/20 bg-background/50">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {[
              { number: '847', label: 'Активных пользователей' },
              { number: '4.9', label: 'Средний рейтинг' },
              { number: '2.5K', label: 'Звёзд создано' },
              { number: '156+', label: 'Стран участников' },
            ].map((stat, idx) => (
              <div
                key={idx}
                className="p-6 sm:p-8 rounded-xl border border-purple-500/20 bg-gradient-to-br from-purple-500/10 to-transparent text-center"
              >
                <div className="text-2xl sm:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-300 to-pink-300 mb-2">
                  {stat.number}
                </div>
                <p className="text-xs sm:text-sm text-gray-400">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-24 px-4 bg-gradient-to-b from-background to-purple-500/10">
        <div className="max-w-3xl mx-auto text-center space-y-6 sm:space-y-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Это твоя очередь
          </h2>
          <p className="text-base sm:text-lg text-gray-300">
            Присоединись к сообществу и поделись своей историей добра. Вдохнови других и вместе меняйте мир.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
            <Link to="/register" className="w-full sm:w-auto">
              <Button size="lg" className="w-full sm:w-auto gap-2 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold">
                Начать Свою Галактику
              </Button>
            </Link>
            <Link to="/" className="w-full sm:w-auto">
              <Button variant="outline" size="lg" className="w-full sm:w-auto border-purple-500/50 text-purple-300 hover:border-purple-400">
                На главную
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
