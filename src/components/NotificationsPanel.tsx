import { AlertCircle, CheckCircle, Info, AlertTriangle, X, Zap, TrendingUp, Award, Bell } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { mockNotifications, Notification } from '@/lib/mockData';
import { useState } from 'react';

export default function NotificationsPanel() {
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications);

  const getIcon = (type: Notification['type']) => {
    switch (type) {
      case 'error':
        return <AlertCircle className="w-6 h-6 text-red-500" />;
      case 'warning':
        return <AlertTriangle className="w-6 h-6 text-yellow-500" />;
      case 'success':
        return <CheckCircle className="w-6 h-6 text-green-500" />;
      case 'info':
        return <Info className="w-6 h-6 text-blue-500" />;
    }
  };

  const getColor = (type: Notification['type']) => {
    switch (type) {
      case 'error':
        return 'from-red-50/80 to-red-100/50 border-red-200';
      case 'warning':
        return 'from-yellow-50/80 to-yellow-100/50 border-yellow-200';
      case 'success':
        return 'from-green-50/80 to-green-100/50 border-green-200';
      case 'info':
        return 'from-blue-50/80 to-blue-100/50 border-blue-200';
    }
  };

  const formatTime = (date: Date) => {
    const minutes = Math.floor((Date.now() - date.getTime()) / 60000);
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    return `${Math.floor(minutes / 60)}h ago`;
  };

  const dismissNotification = (id: string) => {
    setNotifications(notifications.filter((n) => n.id !== id));
  };

  const dismissAll = () => {
    setNotifications([]);
  };

  return (
    <div className="space-y-8 fade-in">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <div className="traffic-lights mb-4">
            <div className="traffic-light red"></div>
            <div className="traffic-light yellow"></div>
            <div className="traffic-light green"></div>
          </div>
          <div className="flex items-center gap-4 mb-2">
            <h1 className="text-5xl font-light text-primary-macos">Notifications</h1>
            {notifications.length > 0 && (
              <div className="px-4 py-2 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold shadow-lg">
                {notifications.length} New
              </div>
            )}
          </div>
          <p className="text-secondary-macos text-lg">Real-time alerts and system updates</p>
        </div>
        {notifications.length > 0 && (
          <button 
            onClick={dismissAll}
            className="macos-button flex items-center gap-2"
          >
            <CheckCircle className="w-4 h-4" />
            Clear All
          </button>
        )}
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="macos-card rounded-2xl p-6 card-3d">
          <div className="flex items-center justify-between mb-3">
            <div className="icon-container bg-green-50">
              <CheckCircle className="w-5 h-5 text-green-600" />
            </div>
            <TrendingUp className="w-4 h-4 text-green-500" />
          </div>
          <p className="text-2xl font-semibold text-primary-macos mb-1">98.5%</p>
          <p className="text-sm text-secondary-macos">System Health</p>
        </div>

        <div className="macos-card rounded-2xl p-6 card-3d">
          <div className="flex items-center justify-between mb-3">
            <div className="icon-container bg-blue-50">
              <Zap className="w-5 h-5 text-blue-600" />
            </div>
            <Badge className="macos-badge">Active</Badge>
          </div>
          <p className="text-2xl font-semibold text-primary-macos mb-1">12</p>
          <p className="text-sm text-secondary-macos">Auto-Fixes Today</p>
        </div>

        <div className="macos-card rounded-2xl p-6 card-3d">
          <div className="flex items-center justify-between mb-3">
            <div className="icon-container bg-purple-50">
              <Bell className="w-5 h-5 text-purple-600" />
            </div>
            <span className="text-xs text-purple-600 font-semibold">Real-time</span>
          </div>
          <p className="text-2xl font-semibold text-primary-macos mb-1">24/7</p>
          <p className="text-sm text-secondary-macos">Monitoring</p>
        </div>
      </div>

      {/* Notifications List */}
      {notifications.length > 0 ? (
        <div className="space-y-3">
          {notifications.map((notification) => (
            <div key={notification.id} className={`macos-card rounded-2xl p-6 bg-gradient-to-r ${getColor(notification.type)} border hover:shadow-lg transition-all`}>
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 mt-1 w-12 h-12 rounded-xl bg-white/70 backdrop-blur-sm flex items-center justify-center shadow-md">
                  {getIcon(notification.type)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="font-semibold text-primary-macos text-lg">{notification.title}</h3>
                    <button
                      onClick={() => dismissNotification(notification.id)}
                      className="text-secondary-macos hover:text-primary-macos transition-colors p-2 hover:bg-white/50 rounded-lg flex-shrink-0"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                  <p className="text-sm text-secondary-macos mb-3 leading-relaxed">{notification.message}</p>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-secondary-macos font-medium">{formatTime(notification.timestamp)}</span>
                    {notification.action && (
                      <button className="px-3 py-1.5 rounded-lg bg-white/70 hover:bg-white transition-all text-xs font-semibold text-primary-macos border border-gray-200 hover:shadow-md">
                        {notification.action}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* All Caught Up */
        <div className="macos-card rounded-3xl p-16 text-center">
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center mx-auto mb-6 shadow-2xl float">
            <CheckCircle className="w-12 h-12 text-white" />
          </div>
          <h3 className="text-3xl font-semibold text-primary-macos mb-3">All Caught Up!</h3>
          <p className="text-secondary-macos text-lg max-w-md mx-auto">
            Kazumi is actively monitoring your stream. You'll be notified immediately of any issues or important updates.
          </p>
        </div>
      )}

      {/* System Status */}
      <div className="macos-card rounded-3xl p-8 bg-gradient-to-br from-green-50/50 to-emerald-50/50">
        <div className="flex items-start gap-4">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center flex-shrink-0 shadow-xl">
            <Zap className="w-8 h-8 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="text-2xl font-semibold text-primary-macos mb-3">Smart Monitoring Active</h3>
            <p className="text-secondary-macos text-lg mb-4">
              Kazumi continuously monitors your stream quality, connection stability, and audio levels. Any issues are automatically detected and fixed before they impact your viewers.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="flex items-center gap-3 p-4 bg-white/60 rounded-xl border border-green-200">
                <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="font-semibold text-primary-macos">Connection Monitor</p>
                  <p className="text-xs text-secondary-macos">Stable • 12ms latency</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 bg-white/60 rounded-xl border border-green-200">
                <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="font-semibold text-primary-macos">Audio Quality</p>
                  <p className="text-xs text-secondary-macos">Optimal • Auto-adjusted</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}