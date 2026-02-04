import { useState } from 'react';
import { Heart, Target, Users, TrendingUp, ArrowRight, Globe } from 'lucide-react';
import BottomNav from '../components/layout/BottomNav';
import { cn } from '../lib/utils';

interface Project {
  id: number;
  title: string;
  organization: string;
  description: string;
  goal: number;
  raised: number;
  category: string;
  categoryColor: string;
  image: string;
  daysLeft: number;
  donors: number;
  featured?: boolean;
}

const mockProjects: Project[] = [
  {
    id: 1,
    title: 'Чистые реки Казахстана',
    organization: 'Эко-Фонд "Зеленая планета"',
    description: 'Очистка рек и озер от мусора, установка перерабатывающих станций в прибрежных городах.',
    goal: 5000000,
    raised: 3200000,
    category: 'Экология',
    categoryColor: 'from-green-400 to-emerald-500',
    image: '🌊',
    daysLeft: 15,
    donors: 234,
    featured: true
  },
  {
    id: 2,
    title: 'Образование для детей из сел',
    organization: 'Фонд "Білім-Берлік"',
    description: 'Обеспечение ноутбуками и доступом к онлайн-образованию детей из отдаленных районов.',
    goal: 3000000,
    raised: 1800000,
    category: 'Образование',
    categoryColor: 'from-blue-400 to-cyan-500',
    image: '💻',
    daysLeft: 22,
    donors: 156
  },
  {
    id: 3,
    title: 'Помощь пожилым людям',
    organization: 'Благотворительный фонд "Мейірім"',
    description: 'Ежемесячная доставка продуктов и лекарств одиноким пожилым людям.',
    goal: 1500000,
    raised: 900000,
    category: 'Социальная помощь',
    categoryColor: 'from-pink-400 to-rose-500',
    image: '❤️',
    daysLeft: 30,
    donors: 89
  },
  {
    id: 4,
    title: 'Приют для бездомных животных',
    organization: 'Фонд "Айналайын"',
    description: 'Строительство современного приюта для бездомных собак и кошек.',
    goal: 2000000,
    raised: 750000,
    category: 'Животные',
    categoryColor: 'from-purple-400 to-indigo-500',
    image: '🐕',
    daysLeft: 45,
    donors: 123
  }
];

const categories = [
  { id: 'all', name: 'Все проекты', icon: Globe },
  { id: 'ecology', name: 'Экология', icon: Target },
  { id: 'education', name: 'Образование', icon: TrendingUp },
  { id: 'social', name: 'Социальная помощь', icon: Users },
  { id: 'animals', name: 'Животные', icon: Heart }
];

export default function Help() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const projects = mockProjects;

  const filteredProjects = selectedCategory === 'all' 
    ? projects 
    : projects.filter(p => p.category.toLowerCase().includes(selectedCategory.toLowerCase()));

  const handleDonate = (projectId: number) => {
    console.log('Donate to project:', projectId);
    // Здесь будет логика открытия модального окна доната
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-purple-900/20 to-slate-900 pb-20">
      {/* Заголовок */}
      <div className="sticky top-0 z-40 bg-background/95 backdrop-blur-xl border-b border-border/20">
        <div className="p-4">
          <h1 className="text-2xl font-bold text-foreground mb-4">Помощь</h1>
          
          {/* Категории */}
          <div className="flex gap-2 overflow-x-auto pb-2">
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={cn(
                    "flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-300 whitespace-nowrap",
                    selectedCategory === category.id
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground hover:bg-accent"
                  )}
                >
                  <Icon className="w-4 h-4" />
                  <span className="text-sm font-medium">{category.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Статистика */}
      <div className="p-4">
        <div className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-2xl p-6 border border-border/20">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-blue-400">12.4M</div>
              <div className="text-xs text-muted-foreground">Собрано тенге</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-green-400">1,247</div>
              <div className="text-xs text-muted-foreground">Доноров</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-purple-400">48</div>
              <div className="text-xs text-muted-foreground">Активных проектов</div>
            </div>
          </div>
        </div>
      </div>

      {/* Проекты */}
      <div className="p-4 space-y-4">
        {filteredProjects.map((project) => (
          <div key={project.id} className={cn(
            "bg-background/80 backdrop-blur-sm rounded-2xl border border-border/20 overflow-hidden",
            project.featured && "ring-2 ring-yellow-400/50"
          )}>
            {/* Избранный значок */}
            {project.featured && (
              <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-xs font-semibold px-3 py-1 text-center">
                ⭐ Избранный проект
              </div>
            )}

            <div className="p-4">
              {/* Шапка проекта */}
              <div className="flex items-start gap-4 mb-4">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center text-3xl">
                  {project.image}
                </div>
                
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground mb-1">{project.title}</h3>
                  <p className="text-sm text-muted-foreground mb-2">{project.organization}</p>
                  
                  {/* Категория */}
                  <div className={cn(
                    "inline-flex px-2 py-1 rounded-full text-xs font-medium text-white",
                    `bg-gradient-to-r ${project.categoryColor}`
                  )}>
                    {project.category}
                  </div>
                </div>
              </div>

              {/* Описание */}
              <p className="text-sm text-foreground/80 mb-4 leading-relaxed">
                {project.description}
              </p>

              {/* Прогресс */}
              <div className="mb-4">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-muted-foreground">
                    Собрано {Math.round((project.raised / project.goal) * 100)}%
                  </span>
                  <span className="text-foreground font-medium">
                    {project.raised.toLocaleString()} ₸ / {project.goal.toLocaleString()} ₸
                  </span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div 
                    className={cn(
                      "h-2 rounded-full transition-all duration-500",
                      `bg-gradient-to-r ${project.categoryColor}`
                    )}
                    style={{ width: `${Math.min((project.raised / project.goal) * 100, 100)}%` }}
                  />
                </div>
              </div>

              {/* Метрики */}
              <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
                <div className="flex items-center gap-4">
                  <span>{project.donors} доноров</span>
                  <span>{project.daysLeft} дней осталось</span>
                </div>
              </div>

              {/* Кнопка доната */}
              <button
                onClick={() => handleDonate(project.id)}
                className={cn(
                  "w-full py-3 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2",
                  "bg-gradient-to-r from-green-400 to-emerald-500 text-white",
                  "hover:shadow-lg hover:shadow-green-500/25 transform hover:scale-[1.02]"
                )}
              >
                <Heart className="w-4 h-4" />
                Помочь проекту
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Navigation */}
      <BottomNav />
    </div>
  );
}
