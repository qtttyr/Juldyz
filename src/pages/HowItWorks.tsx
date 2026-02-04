import { Heart, Zap, Star, MessageSquare, TrendingUp, Sparkles } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Link } from 'react-router-dom';

export default function HowItWorks() {
  const steps = [
    {
      number: '01',
      title: 'Расскажи свою историю',
      description: 'Запиши, сфотографируй или поделись голосовым сообщением о хорошем деле, которое ты сделал.',
      icon: Heart,
      color: 'from-yellow-500 to-yellow-600',
      details: ['Текст до 500 символов', 'Фото или видео', 'Голосовое сообщение', 'Выбор категории'],
    },
    {
      number: '02',
      title: 'ИИ анализирует влияние',
      description: 'Наша система использует искусственный интеллект для анализа масштаба и глубины твоего вклада.',
      icon: Zap,
      color: 'from-green-500 to-green-600',
      details: ['Определение категории', 'Оценка масштаба', 'Выявление влияния', 'Генерация описания'],
    },
    {
      number: '03',
      title: 'Рождение звезды',
      description: 'Твоё добро превращается в уникальную звезду с собственными параметрами и красотой.',
      icon: Star,
      color: 'from-cyan-500 to-cyan-600',
      details: ['Уникальные координаты', 'Яркость по величине', 'Цвет по категории', '3D визуализация'],
    },
    {
      number: '04',
      title: 'Сохранение в галактику',
      description: 'Звезда занимает место в твоём личном созвездии и может быть видима другим пользователям.',
      icon: TrendingUp,
      color: 'from-purple-500 to-purple-600',
      details: ['Сохранение в профиль', 'Добавление в статистику', 'Возможность шарить', 'Получение рейтинга'],
    },
  ];

  return (
    <div className="w-full min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center px-4 py-20 sm:py-32 border-b border-purple-500/20">
        <div className="max-w-3xl mx-auto text-center space-y-6 sm:space-y-8 z-10">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-tight">
            Как это работает
          </h1>
          <p className="text-base sm:text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Четыре простых шага, чтобы превратить твоё добро в прекрасную звезду в твоей личной галактике.
          </p>
        </div>
      </section>

      {/* Steps Section */}
      <section className="py-16 sm:py-24 px-4 border-b border-purple-500/20 bg-background/50">
        <div className="max-w-5xl mx-auto">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            const colorClass = step.color.split(' ')[0].split('-')[1];
            return (
              <div key={idx}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12 items-center mb-12 sm:mb-20">
                  {/* Content */}
                  <div className={idx % 2 === 1 ? 'md:order-2' : ''}>
                    <div className="flex items-center gap-4 mb-4">
                      <div className={`text-3xl sm:text-4xl font-bold bg-gradient-to-r ${step.color} bg-clip-text text-transparent`}>
                        {step.number}
                      </div>
                      <Icon className={`w-8 h-8 text-${colorClass}-400`} />
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3 sm:mb-4">{step.title}</h2>
                    <p className="text-sm sm:text-base text-gray-300 mb-6 sm:mb-8 leading-relaxed">
                      {step.description}
                    </p>
                    <div className="space-y-2">
                      {step.details.map((detail, i) => (
                        <div key={i} className="flex items-center gap-2 text-sm sm:text-base text-gray-400">
                          <div className={`w-2 h-2 bg-${colorClass}-400 rounded-full`}></div>
                          {detail}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Visual */}
                  <div className={idx % 2 === 1 ? 'md:order-1' : ''}>
                    <div className={`p-8 sm:p-12 rounded-xl border border-${colorClass}-500/30 bg-gradient-to-br from-${colorClass}-500/10 to-transparent relative overflow-hidden`}>
                      <div className={`absolute inset-0 bg-gradient-to-r ${step.color} opacity-5`}></div>
                      <Icon className={`w-20 h-20 sm:w-32 sm:h-32 text-${colorClass}-400/50 relative z-10`} />
                      <div className="absolute top-4 right-4 w-20 h-20 bg-gradient-to-r from-transparent to-${colorClass}-500/20 rounded-full blur-2xl"></div>
                    </div>
                  </div>
                </div>

                {/* Arrow */}
                {idx < steps.length - 1 && (
                  <div className="flex justify-center mb-12 sm:mb-20">
                    <div className="w-1 h-16 bg-gradient-to-b from-purple-500/50 to-transparent"></div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Pro Tips Section */}
      <section className="py-16 sm:py-24 px-4 border-b border-purple-500/20">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-white text-center mb-12 sm:mb-16">Советы для лучшего результата</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {[
              {
                title: 'Будь конкретен',
                desc: 'Чем больше деталей, тем лучше ИИ поймёт масштаб твоего вклада.',
                icon: MessageSquare,
              },
              {
                title: 'Один поступок — одна звезда',
                desc: 'Не группируй несколько дел в одно. Каждое заслуживает своей звезды.',
                icon: Star,
              },
              {
                title: 'Поделись своей историей',
                desc: 'Вдохновляй других своим примером. Используй фото и голос для большего влияния.',
                icon: Sparkles,
              },
            ].map((tip, idx) => {
              const Icon = tip.icon;
              return (
                <div key={idx} className="p-6 sm:p-8 rounded-xl border border-purple-500/20 bg-gradient-to-br from-purple-500/10 to-transparent">
                  <Icon className="w-8 h-8 text-purple-400 mb-3" />
                  <h3 className="text-lg sm:text-xl font-bold text-white mb-2">{tip.title}</h3>
                  <p className="text-sm sm:text-base text-gray-400">{tip.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ-like Section */}
      <section className="py-16 sm:py-24 px-4 border-b border-purple-500/20 bg-background/50">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-white text-center mb-12 sm:mb-16">Частые вопросы</h2>
          <div className="space-y-4 sm:space-y-6">
            {[
              {
                q: 'Можно ли отредактировать доброе дело после публикации?',
                a: 'Да, ты можешь отредактировать описание и фото. Параметры звезды останутся теми же.',
              },
              {
                q: 'Что если я создам дело по ошибке?',
                a: 'Можно удалить дело. Оно исчезнет из твоей галактики. Это также скроет его из публичного доступа.',
              },
              {
                q: 'Получу ли я точные координаты своей звезды?',
                a: 'Да! Каждая звезда имеет уникальные координаты (X, Y, Z) в твоей персональной системе.',
              },
              {
                q: 'Можно ли видеть дела других пользователей?',
                a: 'Да, в ленте "Вместе" ты сможешь видеть дела других пользователей и даже ставить лайки.',
              },
            ].map((faq, idx) => (
              <div key={idx} className="p-6 sm:p-8 rounded-xl border border-purple-500/20 bg-gradient-to-br from-purple-500/10 to-transparent">
                <h3 className="text-base sm:text-lg font-bold text-white mb-2 sm:mb-3">{faq.q}</h3>
                <p className="text-sm sm:text-base text-gray-300">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 sm:py-24 px-4 bg-gradient-to-b from-background to-purple-500/10">
        <div className="max-w-3xl mx-auto text-center space-y-6 sm:space-y-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-white">Готов создать свою первую звезду?</h2>
          <p className="text-base sm:text-lg text-gray-300">
            Это займёт всего пару минут. Начни прямо сейчас!
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
            <Link to="/register" className="w-full sm:w-auto">
              <Button size="lg" className="w-full sm:w-auto gap-2 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold">
                Начать Бесплатно
              </Button>
            </Link>
            <Link to="/" className="w-full sm:w-auto">
              <Button variant="outline" size="lg" className="w-full sm:w-auto border-purple-500/50 text-purple-300 hover:border-purple-400">
                Назад на главную
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
