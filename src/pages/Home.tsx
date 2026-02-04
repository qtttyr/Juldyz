import { Link } from 'react-router-dom';
import { Star, Sparkles, ArrowRight, Heart, Zap, Rocket, Globe } from 'lucide-react';
import { Button } from '../components/ui/Button';

export default function Home() {
  return (
    <div className="w-full min-h-screen bg-background overflow-hidden">
      {/* Animated Background Stars */}
      <div className="fixed inset-0 pointer-events-none opacity-30">
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
            }}
          />
        ))}
      </div>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4 py-20 sm:py-32">
        <div className="max-w-5xl mx-auto text-center space-y-6 sm:space-y-8 z-10">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 rounded-full bg-purple-500/20 border border-purple-500/40 backdrop-blur-sm hover:border-purple-500/60 transition-colors">
            <Sparkles className="w-4 h-4 text-purple-400" />
            <span className="text-xs sm:text-sm text-purple-300 font-medium">Преврати добро в звёзды</span>
          </div>

          {/* Headline */}
          <div className="space-y-4">
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-white leading-tight tracking-tight">
              Твоя Галактика
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-pink-400 to-purple-400">Добрых Дел</span>
            </h1>

            {/* Subheadline */}
            <p className="text-base sm:text-lg md:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
              Каждое хорошее дело — это звезда в твоём созвездии. Отслеживай свою доброту и смотри, как растёт твоя личная вселенная.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 pt-2 sm:pt-4">
            <Link to="/register" className="w-full sm:w-auto">
              <Button size="lg" className="w-full sm:w-auto gap-2 px-6 sm:px-8 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold">
                Начать Путешествие <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
            <Link to="/how-it-works" className="w-full sm:w-auto">
              <Button variant="outline" size="lg" className="w-full sm:w-auto gap-2 px-6 sm:px-8 border-purple-500/50 text-purple-300 hover:border-purple-400">
                Как это работает
              </Button>
            </Link>
          </div>

          {/* Trust Badges */}
          <div className="pt-4 sm:pt-8 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6 text-xs sm:text-sm text-gray-400">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-400 rounded-full"></div>
              <span>Полностью бесплатно</span>
            </div>
            <div className="hidden sm:flex items-center gap-2">
              <div className="w-1 h-1 bg-gray-600 rounded-full"></div>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
              <span>Без рекламы</span>
            </div>
            <div className="hidden sm:flex items-center gap-2">
              <div className="w-1 h-1 bg-gray-600 rounded-full"></div>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
              <span>AI-анализ</span>
            </div>
          </div>
        </div>

        {/* Floating Elements */}
        <div className="absolute top-20 right-10 w-40 h-40 bg-purple-500/10 rounded-full blur-3xl animate-pulse hidden md:block"></div>
        <div className="absolute bottom-20 left-10 w-40 h-40 bg-pink-500/10 rounded-full blur-3xl animate-pulse hidden md:block"></div>
      </section>

      {/* Features Section */}
      <section className="relative py-16 sm:py-24 px-4 border-t border-purple-500/20 bg-background/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3 sm:mb-4">Как это работает</h2>
            <p className="text-sm sm:text-lg text-gray-400 max-w-2xl mx-auto">
              Три простых шага, чтобы твоё добро стало твоей звездой
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {/* Feature 1 */}
            <div className="group p-6 sm:p-8 rounded-xl border border-purple-500/20 bg-gradient-to-br from-purple-500/10 to-pink-500/10 hover:border-purple-500/40 transition-all hover:scale-105">
              <div className="w-12 h-12 rounded-lg bg-yellow-500/20 flex items-center justify-center mb-4">
                <Heart className="w-6 h-6 text-yellow-400" />
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-white mb-2 sm:mb-3">Расскажи о добром деле</h3>
              <p className="text-sm sm:text-base text-gray-400 mb-4">
                Поделись текстом, голосом или фото. Наш ИИ поймёт масштаб твоей доброты.
              </p>
              <div className="flex items-center gap-2 text-yellow-400 text-xs sm:text-sm font-medium group-hover:gap-3 transition-all">
                Просто и быстро <ArrowRight className="w-4 h-4" />
              </div>
            </div>

            {/* Feature 2 */}
            <div className="group p-6 sm:p-8 rounded-xl border border-green-500/20 bg-gradient-to-br from-green-500/10 to-emerald-500/10 hover:border-green-500/40 transition-all hover:scale-105">
              <div className="w-12 h-12 rounded-lg bg-green-500/20 flex items-center justify-center mb-4">
                <Zap className="w-6 h-6 text-green-400" />
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-white mb-2 sm:mb-3">ИИ анализирует влияние</h3>
              <p className="text-sm sm:text-base text-gray-400 mb-4">
                Система классифицирует твоё дело и оценивает его значимость и охват.
              </p>
              <div className="flex items-center gap-2 text-green-400 text-xs sm:text-sm font-medium group-hover:gap-3 transition-all">
                Умная классификация <ArrowRight className="w-4 h-4" />
              </div>
            </div>

            {/* Feature 3 */}
            <div className="group p-6 sm:p-8 rounded-xl border border-cyan-500/20 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 hover:border-cyan-500/40 transition-all hover:scale-105">
              <div className="w-12 h-12 rounded-lg bg-cyan-500/20 flex items-center justify-center mb-4">
                <Star className="w-6 h-6 text-cyan-400" />
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-white mb-2 sm:mb-3">Рождение звезды</h3>
              <p className="text-sm sm:text-base text-gray-400 mb-4">
                Уникальная звезда появляется в твоей галактике. Смотри, как растёт твоя вселенная.
              </p>
              <div className="flex items-center gap-2 text-cyan-400 text-xs sm:text-sm font-medium group-hover:gap-3 transition-all">
                Визуализируй рост <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 sm:py-24 px-4 border-t border-purple-500/20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3 sm:mb-4">Виды добрых дел</h2>
            <p className="text-sm sm:text-lg text-gray-400">
              Каждый акт доброты имеет своё место в созвездии
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-3 sm:gap-4">
            {/* Category Cards */}
            {[
              { name: 'Щедрость', color: 'from-yellow-500/20 to-yellow-600/10 border-yellow-500/30 text-yellow-300 hover:border-yellow-400' },
              { name: 'Сочувствие', color: 'from-pink-500/20 to-pink-600/10 border-pink-500/30 text-pink-300 hover:border-pink-400' },
              { name: 'Самоконтроль', color: 'from-blue-500/20 to-blue-600/10 border-blue-500/30 text-blue-300 hover:border-blue-400' },
              { name: 'Экология', color: 'from-green-500/20 to-green-600/10 border-green-500/30 text-green-300 hover:border-green-400' },
              { name: 'Поддержка', color: 'from-purple-500/20 to-purple-600/10 border-purple-500/30 text-purple-300 hover:border-purple-400' },
              { name: 'Лидерство', color: 'from-cyan-500/20 to-cyan-600/10 border-cyan-500/30 text-cyan-300 hover:border-cyan-400' },
              { name: 'Забота', color: 'from-red-500/20 to-red-600/10 border-red-500/30 text-red-300 hover:border-red-400' },
              { name: 'Ответственность', color: 'from-orange-500/20 to-orange-600/10 border-orange-500/30 text-orange-300 hover:border-orange-400' },
              { name: 'Сообщество', color: 'from-teal-500/20 to-teal-600/10 border-teal-500/30 text-teal-300 hover:border-teal-400' },
            ].map((category, idx) => (
              <div
                key={idx}
                className={`p-3 sm:p-4 rounded-lg border bg-gradient-to-br ${category.color} font-medium text-xs sm:text-sm text-center transition-all hover:scale-105 cursor-pointer backdrop-blur-sm`}
              >
                {category.name}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 sm:py-24 px-4 border-t border-purple-500/20 bg-background/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3 sm:mb-4">Присоединись к движению</h2>
            <p className="text-sm sm:text-lg text-gray-400">
              Будь частью сообщества, которое меняет мир к лучшему
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {/* Stat 1 */}
            <div className="p-6 sm:p-8 rounded-xl border border-purple-500/20 bg-gradient-to-br from-purple-500/10 to-transparent text-center hover:border-purple-500/40 transition-all">
              <div className="flex items-center justify-center mb-3">
                <Heart className="w-8 h-8 text-yellow-400" />
              </div>
              <div className="text-2xl sm:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-yellow-400 mb-2">
                2.5K+
              </div>
              <p className="text-xs sm:text-sm text-gray-400">Добрых дел записано</p>
            </div>

            {/* Stat 2 */}
            <div className="p-6 sm:p-8 rounded-xl border border-pink-500/20 bg-gradient-to-br from-pink-500/10 to-transparent text-center hover:border-pink-500/40 transition-all">
              <div className="flex items-center justify-center mb-3">
                <Star className="w-8 h-8 text-pink-400" />
              </div>
              <div className="text-2xl sm:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-300 to-pink-400 mb-2">
                847
              </div>
              <p className="text-xs sm:text-sm text-gray-400">Активных созвездий</p>
            </div>

            {/* Stat 3 */}
            <div className="p-6 sm:p-8 rounded-xl border border-cyan-500/20 bg-gradient-to-br from-cyan-500/10 to-transparent text-center hover:border-cyan-500/40 transition-all">
              <div className="flex items-center justify-center mb-3">
                <Globe className="w-8 h-8 text-cyan-400" />
              </div>
              <div className="text-2xl sm:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-cyan-400 mb-2">
                156+
              </div>
              <p className="text-xs sm:text-sm text-gray-400">Стран участников</p>
            </div>

            {/* Stat 4 */}
            <div className="p-6 sm:p-8 rounded-xl border border-green-500/20 bg-gradient-to-br from-green-500/10 to-transparent text-center hover:border-green-500/40 transition-all">
              <div className="flex items-center justify-center mb-3">
                <Rocket className="w-8 h-8 text-green-400" />
              </div>
              <div className="text-2xl sm:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-300 to-green-400 mb-2">
                v0.1.0
              </div>
              <p className="text-xs sm:text-sm text-gray-400">Уже в разработке</p>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof Section */}
      <section className="py-16 sm:py-24 px-4 border-t border-purple-500/20">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3 sm:mb-4">Что говорят люди</h2>
            <p className="text-sm sm:text-lg text-gray-400">
              Истории людей, которые меняют мир
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {/* Testimonial 1 */}
            <div className="p-6 sm:p-8 rounded-xl border border-purple-500/20 bg-gradient-to-br from-purple-500/10 to-transparent hover:border-purple-500/40 transition-all">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-sm sm:text-base text-gray-300 mb-4">
                "Это приложение полностью изменило то, как я вижу свою доброту. Видеть дела как звёзды — это просто волшебно!"
              </p>
              <p className="font-semibold text-white text-sm sm:text-base">Мария К.</p>
              <p className="text-xs sm:text-sm text-gray-500">Волонтёр</p>
            </div>

            {/* Testimonial 2 */}
            <div className="p-6 sm:p-8 rounded-xl border border-pink-500/20 bg-gradient-to-br from-pink-500/10 to-transparent hover:border-pink-500/40 transition-all">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-sm sm:text-base text-gray-300 mb-4">
                "В отличие от других приложений, это чувствуется чистым и честным. Никакого негатива, только настоящая доброта."
              </p>
              <p className="font-semibold text-white text-sm sm:text-base">Иван Т.</p>
              <p className="text-xs sm:text-sm text-gray-500">Руководитель благотворительности</p>
            </div>

            {/* Testimonial 3 */}
            <div className="p-6 sm:p-8 rounded-xl border border-cyan-500/20 bg-gradient-to-br from-cyan-500/10 to-transparent hover:border-cyan-500/40 transition-all">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-sm sm:text-base text-gray-300 mb-4">
                "Самое вдохновляющее приложение из всех, что я использовал. Оно помогло мне стать лучше!"
              </p>
              <p className="font-semibold text-white text-sm sm:text-base">Алиса Р.</p>
              <p className="text-xs sm:text-sm text-gray-500">Преподаватель</p>
            </div>

            {/* Testimonial 4 */}
            <div className="p-6 sm:p-8 rounded-xl border border-green-500/20 bg-gradient-to-br from-green-500/10 to-transparent hover:border-green-500/40 transition-all">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-sm sm:text-base text-gray-300 mb-4">
                "Концепция заинтересовала, но реализация просто поразила! Будущее за приложениями такого уровня."
              </p>
              <p className="font-semibold text-white text-sm sm:text-base">Дмитрий З.</p>
              <p className="text-xs sm:text-sm text-gray-500">Разработчик</p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-16 sm:py-24 px-4 border-t border-purple-500/20 bg-gradient-to-b from-background to-purple-500/10">
        <div className="max-w-3xl mx-auto text-center space-y-6 sm:space-y-8">
          <h2 className="text-3xl sm:text-5xl font-bold text-white">
            Готов зажечь свою вселенную?
          </h2>
          <p className="text-base sm:text-lg text-gray-300">
            Начни отслеживать свою доброту и смотри, как она превращается в красивое созвездие.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
            <Link to="/register" className="w-full sm:w-auto">
              <Button size="lg" className="w-full sm:w-auto gap-2 px-6 sm:px-8 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold">
                Начать Бесплатно <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
            <Link to="/how-it-works" className="w-full sm:w-auto">
              <Button variant="outline" size="lg" className="w-full sm:w-auto px-6 sm:px-8 border-purple-500/50 text-purple-300 hover:border-purple-400">
                Узнать подробнее
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
