import { LayoutDashboard, Video, MessageSquare, Bell, Settings, Sparkles, TrendingUp, Users, Zap } from 'lucide-react';
import { useState } from 'react';

interface SidebarProps {
  currentPage: string;
  onPageChange: (page: string) => void;
}

export default function Sidebar({ currentPage, onPageChange }: SidebarProps) {
  const [notifications] = useState(3);

  const menuItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard', badge: null },
    { id: 'clips', icon: Video, label: 'Clips', badge: '8' },
    { id: 'chat', icon: MessageSquare, label: 'Chat', badge: null },
    { id: 'notifications', icon: Bell, label: 'Notifications', badge: notifications.toString() },
    { id: 'settings', icon: Settings, label: 'Settings', badge: null },
  ];

  return (
    <div className="fixed left-0 top-0 h-screen w-20 bg-gradient-to-b from-gray-900 to-gray-800 flex flex-col items-center py-6 shadow-2xl z-50 slide-in">
      {/* Logo */}
      <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center mb-8 cursor-pointer hover:scale-110 transition-transform shadow-lg glow">
        <Sparkles className="w-6 h-6 text-white" />
      </div>

      {/* Menu Items */}
      <nav className="flex-1 flex flex-col gap-2 w-full px-3">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentPage === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => onPageChange(item.id)}
              className={`sidebar-item relative w-full h-14 rounded-2xl flex items-center justify-center transition-all duration-300 group ${
                isActive
                  ? 'bg-white/10 shadow-lg'
                  : 'hover:bg-white/5'
              }`}
              title={item.label}
            >
              <Icon
                className={`w-6 h-6 transition-all duration-300 ${
                  isActive
                    ? 'text-white scale-110'
                    : 'text-gray-400 group-hover:text-white group-hover:scale-105'
                }`}
              />
              {item.badge && (
                <div className="notification-badge">
                  {item.badge}
                </div>
              )}
            </button>
          );
        })}
      </nav>

      {/* Bottom Stats */}
      <div className="w-full px-3 space-y-2">
        <div className="w-full h-14 rounded-2xl bg-gradient-to-br from-green-500/20 to-emerald-500/20 flex flex-col items-center justify-center cursor-pointer hover:scale-105 transition-transform border border-green-500/30">
          <TrendingUp className="w-5 h-5 text-green-400 mb-1" />
          <span className="text-xs text-green-400 font-bold">+12%</span>
        </div>
        
        <div className="w-full h-14 rounded-2xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex flex-col items-center justify-center cursor-pointer hover:scale-105 transition-transform border border-purple-500/30">
          <Users className="w-5 h-5 text-purple-400 mb-1" />
          <span className="text-xs text-purple-400 font-bold">340</span>
        </div>
      </div>

      {/* Premium Upgrade Button */}
      <button className="mt-4 w-14 h-14 rounded-2xl bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center hover:scale-110 transition-transform shadow-xl cursor-pointer relative overflow-hidden group">
        <Zap className="w-6 h-6 text-white relative z-10" />
        <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
      </button>
    </div>
  );
}