import { useState, useEffect } from 'react';
import { X, Mic, Camera, Type, Heart, Sparkles, Zap } from 'lucide-react';
import { cn } from '../../lib/utils';

interface CreateStarModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreateStar: (data: StarData) => void;
}

interface StarData {
  type: 'generosity' | 'empathy' | 'self-control' | 'ecology' | 'leadership';
  description: string;
  inputMethod: 'text' | 'voice' | 'photo';
}

const starTypes = [
  {
    id: 'generosity',
    name: 'Щедрость',
    color: 'from-yellow-400 to-amber-500',
    icon: '💛',
    description: 'Благотворительность, подарки, помощь'
  },
  {
    id: 'empathy',
    name: 'Эмпатия',
    color: 'from-pink-400 to-rose-500',
    icon: '💗',
    description: 'Поддержка, выслушивание, забота'
  },
  {
    id: 'self-control',
    name: 'Самоконтроль',
    color: 'from-blue-400 to-cyan-500',
    icon: '💙',
    description: 'Сдержанность, дисциплина, терпение'
  },
  {
    id: 'ecology',
    name: 'Экология',
    color: 'from-green-400 to-emerald-500',
    icon: '💚',
    description: 'Забота о природе, переработка'
  },
  {
    id: 'leadership',
    name: 'Лидерство',
    color: 'from-purple-400 to-indigo-500',
    icon: '💜',
    description: 'Развитие сообщества, помощь в росте'
  }
];

const templates = [
  'Помог другу в трудной ситуации',
  'Сделал комплимент незнакомцу',
  'Пожертвовал в благотворительный фонд',
  'Убрал мусор в парке',
  'Выслушал и поддержал коллегу',
  'Сдержал негативную эмоцию'
];

export default function CreateStarModal({ isOpen, onClose, onCreateStar }: CreateStarModalProps) {
  const [selectedType, setSelectedType] = useState<string>('empathy');
  const [inputMethod, setInputMethod] = useState<'text' | 'voice' | 'photo'>('text');
  const [description, setDescription] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setSelectedType('empathy');
      setInputMethod('text');
      setDescription('');
      setIsProcessing(false);
      setShowSuccess(false);
    }
  }, [isOpen]);

  const handleSubmit = async () => {
    if (!description.trim()) return;

    setIsProcessing(true);
    
    // Имитация AI-обработки
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsProcessing(false);
    setShowSuccess(true);
    
    // Создаем звезду
    onCreateStar({
      type: selectedType as StarData['type'],
      description,
      inputMethod
    });

    // Закрываем модальное окно через успех
    setTimeout(() => {
      onClose();
    }, 2000);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Фон с эффектом "взлета в космос" */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-blue-900/40 to-purple-900/40 backdrop-blur-xl" />
      
      {/* Анимированные частицы */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 3}s`
            }}
          />
        ))}
      </div>

      {/* Модальное окно */}
      <div className="relative w-full max-w-md">
        <div className="bg-background/95 backdrop-blur-2xl rounded-3xl border border-border/20 shadow-2xl overflow-hidden">
          {/* Заголовок */}
          <div className="relative p-6 border-b border-border/20">
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-accent/50 transition-colors"
            >
              <X className="w-5 h-5 text-muted-foreground" />
            </button>
            
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 mb-4">
                <Sparkles className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-foreground mb-2">
                Зажечь звезду
              </h2>
              <p className="text-muted-foreground">
                Расскажите о своем добром деле
              </p>
            </div>
          </div>

          {/* Контент */}
          <div className="p-6 space-y-6">
            {/* Выбор типа звезды */}
            <div>
              <h3 className="text-sm font-semibold text-foreground mb-3">Тип звезды</h3>
              <div className="grid grid-cols-2 gap-2">
                {starTypes.map((type) => (
                  <button
                    key={type.id}
                    onClick={() => setSelectedType(type.id)}
                    className={cn(
                      "p-3 rounded-xl border transition-all duration-300 text-left",
                      selectedType === type.id
                        ? "border-primary bg-primary/10 shadow-lg shadow-primary/20"
                        : "border-border hover:border-primary/50 hover:bg-accent/30"
                    )}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-lg">{type.icon}</span>
                      <span className="font-medium text-sm">{type.name}</span>
                    </div>
                    <p className="text-xs text-muted-foreground">{type.description}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Способ ввода */}
            <div>
              <h3 className="text-sm font-semibold text-foreground mb-3">Как рассказать?</h3>
              <div className="flex gap-2">
                <button
                  onClick={() => setInputMethod('text')}
                  className={cn(
                    "flex-1 p-3 rounded-xl border transition-all duration-300 flex flex-col items-center gap-2",
                    inputMethod === 'text'
                      ? "border-primary bg-primary/10"
                      : "border-border hover:border-primary/50"
                  )}
                >
                  <Type className="w-5 h-5" />
                  <span className="text-sm">Текст</span>
                </button>
                <button
                  onClick={() => setInputMethod('voice')}
                  className={cn(
                    "flex-1 p-3 rounded-xl border transition-all duration-300 flex flex-col items-center gap-2",
                    inputMethod === 'voice'
                      ? "border-primary bg-primary/10"
                      : "border-border hover:border-primary/50"
                  )}
                >
                  <Mic className="w-5 h-5" />
                  <span className="text-sm">Голос</span>
                </button>
                <button
                  onClick={() => setInputMethod('photo')}
                  className={cn(
                    "flex-1 p-3 rounded-xl border transition-all duration-300 flex flex-col items-center gap-2",
                    inputMethod === 'photo'
                      ? "border-primary bg-primary/10"
                      : "border-border hover:border-primary/50"
                  )}
                >
                  <Camera className="w-5 h-5" />
                  <span className="text-sm">Фото</span>
                </button>
              </div>
            </div>

            {/* Описание */}
            {inputMethod === 'text' && (
              <div>
                <h3 className="text-sm font-semibold text-foreground mb-3">Опишите ваш поступок</h3>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Расскажите, что хорошего вы сделали сегодня..."
                  className="w-full p-3 rounded-xl border border-border bg-background resize-none h-24 focus:border-primary focus:outline-none transition-colors"
                />
                
                {/* Шаблоны */}
                <div className="mt-3">
                  <p className="text-xs text-muted-foreground mb-2">Быстрые шаблоны:</p>
                  <div className="flex flex-wrap gap-2">
                    {templates.map((template, index) => (
                      <button
                        key={index}
                        onClick={() => setDescription(template)}
                        className="px-3 py-1 text-xs rounded-full bg-accent/50 hover:bg-accent transition-colors"
                      >
                        {template}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {inputMethod === 'voice' && (
              <div className="text-center py-8">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-red-400 to-pink-500 mb-4 animate-pulse">
                  <Mic className="w-10 h-10 text-white" />
                </div>
                <p className="text-muted-foreground">Нажмите и говорите</p>
              </div>
            )}

            {inputMethod === 'photo' && (
              <div className="text-center py-8">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 mb-4">
                  <Camera className="w-10 h-10 text-white" />
                </div>
                <p className="text-muted-foreground">Добавьте фото подтверждения</p>
              </div>
            )}
          </div>

          {/* Кнопка действия */}
          <div className="p-6 border-t border-border/20">
            {!showSuccess ? (
              <button
                onClick={handleSubmit}
                disabled={!description.trim() || isProcessing}
                className={cn(
                  "w-full py-4 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2",
                  description.trim() && !isProcessing
                    ? "bg-gradient-to-r from-yellow-400 to-orange-500 text-white shadow-lg shadow-yellow-500/25 hover:shadow-xl hover:shadow-yellow-500/30"
                    : "bg-muted text-muted-foreground cursor-not-allowed"
                )}
              >
                {isProcessing ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>AI анализирует...</span>
                  </>
                ) : (
                  <>
                    <Zap className="w-5 h-5" />
                    <span>Зажечь звезду</span>
                  </>
                )}
              </button>
            ) : (
              <div className="text-center py-4">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-green-400 to-emerald-500 mb-3">
                  <Heart className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-1">
                  Звезда зажглась! ✨
                </h3>
                <p className="text-muted-foreground">
                  Ваше доброе дело теперь сияет в галактике
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
