import { Heart, Star, Users, Zap, Globe, Shield } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Link } from 'react-router-dom';

export default function About() {
  return (
    <div className="w-full min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center justify-center px-4 py-20 sm:py-32 border-b border-purple-500/20">
        <div className="max-w-3xl mx-auto text-center space-y-6 sm:space-y-8 z-10">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-tight">
            О нас: Миссия Добра
          </h1>
          <p className="text-base sm:text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Juldyz — это не просто приложение. Это движение, которое трансформирует повседневную доброту в видимое, осязаемое искусство.
          </p>
        </div>
      </section>

      {/* Vision Section */}
      <section className="py-16 sm:py-24 px-4 border-b border-purple-500/20 bg-background/50">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl sm:text-4xl font-bold text-white">Наша Видение</h2>
              <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
                Мы верим, что доброта — это не что-то невидимое и эфемерное. Каждый акт сочувствия, каждый момент щедрости, каждый шаг поддержки — это звезда в твоём личном небе.
              </p>
              <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
                В мире, где часто видны только худшие примеры, мы создали пространство для того, чтобы добро стало видимым, ценимым и разделённым с другими.
              </p>
            </div>
            <div className="p-8 rounded-xl border border-purple-500/20 bg-gradient-to-br from-purple-500/10 to-transparent">
              <Heart className="w-16 h-16 text-purple-400 mb-4" />
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-3">Галактика Доброты</h3>
              <p className="text-sm sm:text-base text-gray-400">
                Каждая звезда — это твой вклад в лучший мир. Вместе мы создаём созвездие надежды и вдохновения.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 sm:py-24 px-4 border-b border-purple-500/20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-white text-center mb-12 sm:mb-16">Наши Ценности</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {[
              {
                icon: Heart,
                title: 'Аутентичность',
                desc: 'Мы верим в настоящую доброту. Никакого фейка, только искренние дела.',
                color: 'from-pink-500 to-pink-600',
              },
              {
                icon: Star,
                title: 'Видимость',
                desc: 'Добро должно быть видимым. Мы превращаем его в прекрасное искусство.',
                color: 'from-yellow-500 to-yellow-600',
              },
              {
                icon: Users,
                title: 'Сообщество',
                desc: 'Вместе сильнее. Мы создаём пространство для общей позитивной энергии.',
                color: 'from-cyan-500 to-cyan-600',
              },
              {
                icon: Zap,
                title: 'Инновация',
                desc: 'ИИ помогает нам лучше понять и оценить масштаб твоей доброты.',
                color: 'from-green-500 to-green-600',
              },
              {
                icon: Globe,
                title: 'Доступность',
                desc: 'Полностью бесплатно для всех. Доброта не должна иметь ценника.',
                color: 'from-blue-500 to-blue-600',
              },
              {
                icon: Shield,
                title: 'Безопасность',
                desc: 'Твои данные в безопасности. Нет рекламы, нет манипуляций.',
                color: 'from-purple-500 to-purple-600',
              },
            ].map((value, idx) => {
              const Icon = value.icon;
              return (
                <div key={idx} className={`p-6 sm:p-8 rounded-xl border border-${value.color.split('-')[1]}-500/20 bg-gradient-to-br from-${value.color.split('-')[1]}-500/10 to-transparent`}>
                  <Icon className={`w-8 h-8 mb-4 text-${value.color.split('-')[1]}-400`} />
                  <h3 className="text-lg sm:text-xl font-bold text-white mb-2">{value.title}</h3>
                  <p className="text-sm sm:text-base text-gray-400">{value.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Section */}
      <section className="py-16 sm:py-24 px-4 border-b border-purple-500/20 bg-background/50">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-white text-center mb-12 sm:mb-16">Почему мы это делаем</h2>
          <div className="space-y-6 sm:space-y-8">
            <div className="p-6 sm:p-8 rounded-xl border border-purple-500/20 bg-gradient-to-br from-purple-500/10 to-transparent">
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-3">Проблема</h3>
              <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
                В сегодняшнем мире негатив легче заметить, чем позитив. Социальные сети часто показывают худшее в людях. Добро остаётся незаметным, недооценённым.
              </p>
            </div>
            <div className="p-6 sm:p-8 rounded-xl border border-pink-500/20 bg-gradient-to-br from-pink-500/10 to-transparent">
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-3">Решение</h3>
              <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
                Juldyz создаёт альтернативную реальность. Здесь твои добрые дела не исчезают в ленте — они становятся частью твоей личной галактики, видимым доказательством того, что ты делаешь мир лучше.
              </p>
            </div>
            <div className="p-6 sm:p-8 rounded-xl border border-cyan-500/20 bg-gradient-to-br from-cyan-500/10 to-transparent">
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-3">Результат</h3>
              <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
                Люди становятся более мотивированными быть добрыми. Сообщество чувствует позитивную энергию. Вместе мы создаём культуру добра, которая заразительна и вдохновляет.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 sm:py-24 px-4 bg-gradient-to-b from-background to-purple-500/10">
        <div className="max-w-3xl mx-auto text-center space-y-6 sm:space-y-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-white">Присоединись к нам</h2>
          <p className="text-base sm:text-lg text-gray-300">
            Будь частью глобального движения, которое меняет мир через видимую доброту.
          </p>
          <Link to="/register">
            <Button size="lg" className="gap-2 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold">
              Начать Сейчас
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
