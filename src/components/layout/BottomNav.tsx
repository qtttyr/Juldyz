import { useLocation, useNavigate } from 'react-router-dom';
import { Home, Users, Plus, Heart, User } from 'lucide-react';
import { cn } from '../../lib/utils';

interface BottomNavProps {
  className?: string;
}

const navItems = [
  {
    id: 'galaxy',
    label: 'Галактика',
    icon: Home,
    path: '/galaxy',
    color: 'text-blue-400'
  },
  {
    id: 'together',
    label: 'Вместе',
    icon: Users,
    path: '/together',
    color: 'text-purple-400'
  },
  {
    id: 'create',
    label: 'Зажечь звезду',
    icon: Plus,
    path: '/create',
    color: 'text-yellow-400',
    isCenter: true
  },
  {
    id: 'help',
    label: 'Помощь',
    icon: Heart,
    path: '/help',
    color: 'text-green-400'
  },
  {
    id: 'profile',
    label: 'Я',
    icon: User,
    path: '/profile',
    color: 'text-pink-400'
  }
];

export default function BottomNav({ className }: BottomNavProps) {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <div className={cn(
      "fixed bottom-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-xl border-t border-border/20",
      "dark:bg-background/90 dark:border-border/10",
      className
    )}>
      <div className="relative">
        {/* Градиентная полоска сверху для эффекта свечения */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-pink-500/20" />
        
        <div className="flex items-center justify-around py-2 px-4">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;
            
            return (
              <button
                key={item.id}
                onClick={() => navigate(item.path)}
                className={cn(
                  "flex flex-col items-center justify-center py-2 px-3 rounded-xl transition-all duration-300 relative",
                  item.isCenter && "relative -mt-6",
                  isActive 
                    ? "text-primary" 
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {/* Центральная кнопка с особым стилем */}
                {item.isCenter ? (
                  <div className="relative">
                    {/* Свечение вокруг кнопки */}
                    <div className={cn(
                      "absolute inset-0 rounded-full blur-lg opacity-60 animate-pulse",
                      isActive ? "bg-yellow-400" : "bg-yellow-500/30"
                    )} />
                    
                    {/* Кнопка */}
                    <div className={cn(
                      "relative w-14 h-14 rounded-full flex items-center justify-center transition-all duration-300",
                      isActive 
                        ? "bg-gradient-to-br from-yellow-400 to-orange-500 text-white shadow-lg shadow-yellow-500/25" 
                        : "bg-gradient-to-br from-yellow-500/20 to-orange-500/20 text-yellow-400 border border-yellow-400/30"
                    )}>
                      <Icon className="w-6 h-6" />
                    </div>
                    
                    {/* Подпись */}
                    <span className="absolute -bottom-5 text-xs font-medium whitespace-nowrap">
                      {item.label}
                    </span>
                  </div>
                ) : (
                  <>
                    {/* Обычная кнопка */}
                    <div className="relative">
                      {isActive && (
                        <div className="absolute inset-0 rounded-lg bg-primary/20 blur-sm" />
                      )}
                      <Icon className={cn(
                        "w-5 h-5 relative transition-transform duration-300",
                        isActive && "scale-110"
                      )} />
                    </div>
                    <span className="text-xs mt-1 font-medium">
                      {item.label}
                    </span>
                  </>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
