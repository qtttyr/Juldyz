import { useState } from 'react';
import { Heart, MessageCircle, Share2, Bookmark, Users, TrendingUp } from 'lucide-react';
import BottomNav from '../components/layout/BottomNav';
import { cn } from '../lib/utils';

interface Post {
  id: number;
  author: {
    name: string;
    avatar: string;
    level: number;
  };
  content: string;
  starType: string;
  starColor: string;
  timestamp: string;
  likes: number;
  comments: number;
  isLiked: boolean;
  isBookmarked: boolean;
}

const mockPosts: Post[] = [
  {
    id: 1,
    author: {
      name: 'Айнар',
      avatar: '👨‍💼',
      level: 12
    },
    content: 'Сегодня помог коллеге разобраться со сложным проектом. Видеть, как у него загорелись глаза, было бесценно!',
    starType: 'Эмпатия',
    starColor: 'from-pink-400 to-rose-500',
    timestamp: '2 часа назад',
    likes: 24,
    comments: 5,
    isLiked: false,
    isBookmarked: false
  },
  {
    id: 2,
    author: {
      name: 'Динара',
      avatar: '👩‍🎓',
      level: 8
    },
    content: 'Провела субботник в парке рядом с домом. Собрали 12 мешков мусора, но теперь парк стал чистым и уютным!',
    starType: 'Экология',
    starColor: 'from-green-400 to-emerald-500',
    timestamp: '5 часов назад',
    likes: 45,
    comments: 12,
    isLiked: true,
    isBookmarked: false
  },
  {
    id: 3,
    author: {
      name: 'Мирас',
      avatar: '👨‍💻',
      level: 15
    },
    content: 'Пожертвовал в благотворительный фонд помощи детям. Даже небольшая помощь может изменить чью-то жизнь.',
    starType: 'Щедрость',
    starColor: 'from-yellow-400 to-amber-500',
    timestamp: '1 день назад',
    likes: 67,
    comments: 8,
    isLiked: false,
    isBookmarked: true
  }
];

export default function Together() {
  const [posts, setPosts] = useState(mockPosts);
  const [activeTab, setActiveTab] = useState('all');

  const handleLike = (postId: number) => {
    setPosts(posts.map(post => 
      post.id === postId 
        ? { 
            ...post, 
            isLiked: !post.isLiked, 
            likes: post.isLiked ? post.likes - 1 : post.likes + 1 
          }
        : post
    ));
  };

  const handleBookmark = (postId: number) => {
    setPosts(posts.map(post => 
      post.id === postId 
        ? { ...post, isBookmarked: !post.isBookmarked }
        : post
    ));
  };

  const tabs = [
    { id: 'all', label: 'Все', icon: Users },
    { id: 'trending', label: 'Популярное', icon: TrendingUp },
    { id: 'following', label: 'Подписки', icon: Heart }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-purple-900/20 to-slate-900 pb-20">
      {/* Заголовок */}
      <div className="sticky top-0 z-40 bg-background/95 backdrop-blur-xl border-b border-border/20">
        <div className="p-4">
          <h1 className="text-2xl font-bold text-foreground mb-4">Вместе</h1>
          
          {/* Табы */}
          <div className="flex gap-2">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-300",
                    activeTab === tab.id
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground hover:bg-accent"
                  )}
                >
                  <Icon className="w-4 h-4" />
                  <span className="text-sm font-medium">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Лента постов */}
      <div className="p-4 space-y-4">
        {posts.map((post) => (
          <div key={post.id} className="bg-background/80 backdrop-blur-sm rounded-2xl border border-border/20 overflow-hidden">
            {/* Шапка поста */}
            <div className="p-4 border-b border-border/10">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {/* Аватар */}
                  <div className="relative">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-2xl">
                      {post.author.avatar}
                    </div>
                    <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center text-xs font-bold text-white">
                      {post.author.level}
                    </div>
                  </div>
                  
                  {/* Информация об авторе */}
                  <div>
                    <div className="font-semibold text-foreground">{post.author.name}</div>
                    <div className="text-sm text-muted-foreground">{post.timestamp}</div>
                  </div>
                </div>

                {/* Тип звезды */}
                <div className={cn(
                  "px-3 py-1 rounded-full text-xs font-medium text-white",
                  `bg-gradient-to-r ${post.starColor}`
                )}>
                  {post.starType}
                </div>
              </div>
            </div>

            {/* Контент поста */}
            <div className="p-4">
              <p className="text-foreground leading-relaxed">{post.content}</p>
            </div>

            {/* Интерактивные кнопки */}
            <div className="p-4 border-t border-border/10">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  {/* Согреть светом */}
                  <button
                    onClick={() => handleLike(post.id)}
                    className={cn(
                      "flex items-center gap-2 px-3 py-1.5 rounded-full transition-all duration-300",
                      post.isLiked
                        ? "bg-pink-500/20 text-pink-400"
                        : "bg-muted text-muted-foreground hover:bg-pink-500/10 hover:text-pink-400"
                    )}
                  >
                    <Heart className={cn("w-4 h-4", post.isLiked && "fill-current")} />
                    <span className="text-sm font-medium">{post.likes}</span>
                  </button>

                  {/* Комментарии */}
                  <button className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-muted text-muted-foreground hover:bg-accent transition-colors">
                    <MessageCircle className="w-4 h-4" />
                    <span className="text-sm font-medium">{post.comments}</span>
                  </button>

                  {/* Поделиться */}
                  <button className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-muted text-muted-foreground hover:bg-accent transition-colors">
                    <Share2 className="w-4 h-4" />
                  </button>
                </div>

                {/* Сохранить */}
                <button
                  onClick={() => handleBookmark(post.id)}
                  className={cn(
                    "p-2 rounded-full transition-all duration-300",
                    post.isBookmarked
                      ? "bg-yellow-500/20 text-yellow-400"
                      : "bg-muted text-muted-foreground hover:bg-yellow-500/10 hover:text-yellow-400"
                  )}
                >
                  <Bookmark className={cn("w-4 h-4", post.isBookmarked && "fill-current")} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Navigation */}
      <BottomNav />
    </div>
  );
}
