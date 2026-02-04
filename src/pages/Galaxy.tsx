import { useState, useEffect } from 'react';
import { Bell, Flame, User, Sparkles, Plus, X, Send } from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import { useGalaxyStore } from '../store/galaxyStore';
import BottomNav from '../components/layout/BottomNav';
import GalaxyScene from '../components/galaxy/Canvas/Scene';

export default function Galaxy() {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newDeed, setNewDeed] = useState({ title: '', description: '' });
  
  const { user } = useAuthStore();
  const { star, fetchState, addDeed, isLoading } = useGalaxyStore();

  useEffect(() => {
    fetchState();
  }, [fetchState]);

  const handleSubmitDeed = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDeed.title) return;
    
    const success = await addDeed(newDeed.title, newDeed.description);
    if (success) {
      setShowAddModal(false);
      setNewDeed({ title: '', description: '' });
    }
  };

  const streak = 7; // Mocked for now
  const notifications = [
    { id: 1, text: "Ваша звезда стала ярче!", time: "Только что", type: "star" },
  ];

  return (
    <div className="relative w-full h-screen bg-black overflow-hidden font-sans">
      {/* 3D Scene */}
      <GalaxyScene />
      
      {/* UI Overlay */}
      <div className="absolute inset-0 pointer-events-none z-10">
        {/* Top Header */}
        <div className="absolute top-0 left-0 right-0 p-6 pointer-events-auto bg-linear-to-b from-black/60 to-transparent">
          <div className="flex items-center justify-between max-w-7xl mx-auto">
            <div className="flex items-center gap-4">
              <div className="relative group cursor-pointer">
                <div className="absolute inset-0 rounded-full bg-blue-500 blur-md opacity-40 group-hover:opacity-100 transition-opacity" />
                <div className="relative w-12 h-12 rounded-full border border-white/20 bg-white/5 backdrop-blur-md flex items-center justify-center overflow-hidden">
                  <User className="w-6 h-6 text-white/80" />
                </div>
              </div>
              <div>
                <h3 className="text-white font-medium tracking-wide">{user?.username || 'Путник'}</h3>
                <p className="text-blue-300/70 text-xs uppercase tracking-widest font-bold">Хранитель Света</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur-xl border border-white/10">
                <Flame className="w-4 h-4 text-orange-400" />
                <span className="text-white font-bold">{streak}</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur-xl border border-white/10">
                <Sparkles className="w-4 h-4 text-yellow-400" />
                <span className="text-white font-bold">{Math.floor(star?.intensity || 0)}</span>
              </div>
              <button 
                onClick={() => setShowNotifications(!showNotifications)}
                className="p-2.5 rounded-full bg-white/5 backdrop-blur-xl border border-white/10 hover:bg-white/10 transition-all active:scale-90"
              >
                <Bell className="w-5 h-5 text-white/80" />
              </button>
            </div>
          </div>
        </div>

        {/* Dynamic Center Message */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[150%] text-center pointer-events-none animate-in fade-in slide-in-from-bottom-4 duration-1000">
          <h1 className="text-4xl md:text-5xl font-light text-white mb-2 tracking-tighter opacity-90">
            Звезда твоей доброты
          </h1>
          <p className="text-blue-200/50 text-sm md:text-base tracking-[0.2em] uppercase">
            Сегодня она светит ярче
          </p>
        </div>

        {/* Bottom Actions */}
        <div className="absolute bottom-32 left-0 right-0 flex justify-center pointer-events-auto">
          <button 
            onClick={() => setShowAddModal(true)}
            className="group relative flex items-center gap-3 px-8 py-4 rounded-2xl bg-white text-black font-semibold hover:px-10 transition-all duration-300 shadow-[0_0_40px_rgba(255,255,255,0.3)]"
          >
            <Plus className="w-5 h-5" />
            <span>Сделать доброе дело</span>
            <div className="absolute inset-0 rounded-2xl bg-white blur-xl opacity-0 group-hover:opacity-40 transition-opacity -z-10" />
          </button>
        </div>
      </div>

      {/* Add Deed Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="w-full max-w-lg bg-[#0F1115] border border-white/10 rounded-3xl p-8 shadow-2xl animate-in zoom-in-95 duration-300">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-white">Новая вспышка добра</h2>
              <button onClick={() => setShowAddModal(false)} className="text-white/40 hover:text-white transition-colors">
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <form onSubmit={handleSubmitDeed} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-white/50 mb-2">Название</label>
                <input 
                  type="text" 
                  value={newDeed.title}
                  onChange={e => setNewDeed({...newDeed, title: e.target.value})}
                  placeholder="Что произошло сегодня?"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500/50 transition-colors"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-white/50 mb-2">Описание</label>
                <textarea 
                  value={newDeed.description}
                  onChange={e => setNewDeed({...newDeed, description: e.target.value})}
                  placeholder="Расскажи подробнее, чтобы звезда наполнилась светом..."
                  rows={4}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500/50 transition-colors resize-none"
                />
              </div>
              
              <button 
                type="submit"
                disabled={isLoading}
                className="w-full flex items-center justify-center gap-2 py-4 rounded-xl bg-linear-to-r from-blue-600 to-indigo-600 text-white font-bold hover:opacity-90 transition-opacity disabled:opacity-50"
              >
                {isLoading ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Отправить в космос</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Notifications Overlay */}
      {showNotifications && (
        <div className="fixed top-24 right-6 w-80 z-40 bg-[#0F1115]/80 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-2xl animate-in slide-in-from-right-4 duration-300">
          <div className="p-4 border-b border-white/5">
            <h3 className="font-semibold text-white">Уведомления</h3>
          </div>
          <div className="max-h-80 overflow-y-auto">
            {notifications.map(n => (
              <div key={n.id} className="p-4 border-b border-white/5 hover:bg-white/5 transition-colors">
                <p className="text-sm text-white/80">{n.text}</p>
                <p className="text-xs text-white/40 mt-1">{n.time}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Bottom Navigation */}
      <BottomNav />
    </div>
  );
}
