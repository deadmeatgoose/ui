import { Settings, User, Bell, Shield, Palette, Zap, Globe, HelpCircle, LogOut, ChevronRight, Check, Sparkles } from 'lucide-react';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { useState } from 'react';

export default function SettingsPanel() {
  const [settings, setSettings] = useState({
    autoClip: true,
    voiceCommands: true,
    notifications: true,
    darkMode: false,
    autoModeration: true,
    streamQuality: 'high',
    language: 'en',
  });

  const toggleSetting = (key: string) => {
    setSettings((prev) => ({ ...prev, [key]: !prev[key as keyof typeof prev] }));
  };

  const settingsSections = [
    {
      title: 'AI Features',
      icon: Sparkles,
      items: [
        {
          key: 'autoClip',
          label: 'Auto Clip Detection',
          description: 'Automatically capture highlight moments',
          badge: 'Premium',
        },
        {
          key: 'voiceCommands',
          label: 'Voice Commands',
          description: 'Control Kazumi with your voice',
          badge: 'Beta',
        },
        {
          key: 'autoModeration',
          label: 'Auto Moderation',
          description: 'AI-powered chat filtering',
          badge: null,
        },
      ],
    },
    {
      title: 'Notifications',
      icon: Bell,
      items: [
        {
          key: 'notifications',
          label: 'Push Notifications',
          description: 'Get alerts for important events',
          badge: null,
        },
      ],
    },
    {
      title: 'Appearance',
      icon: Palette,
      items: [
        {
          key: 'darkMode',
          label: 'Dark Mode',
          description: 'Switch to dark theme',
          badge: null,
        },
      ],
    },
  ];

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
          <h1 className="text-5xl font-light text-primary-macos mb-2">Settings</h1>
          <p className="text-secondary-macos text-lg">Customize your Kazumi AI experience</p>
        </div>
      </div>

      {/* Profile Card */}
      <div className="macos-card rounded-3xl p-8 bg-gradient-to-br from-purple-50/50 to-pink-50/50 border border-purple-100">
        <div className="flex items-center gap-6">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white text-3xl font-bold shadow-xl">
            K
          </div>
          <div className="flex-1">
            <h3 className="text-2xl font-semibold text-primary-macos mb-1">Kazumi AI Assistant</h3>
            <p className="text-secondary-macos mb-3">Premium Plan • Active since Nov 2024</p>
            <div className="flex items-center gap-2">
              <Badge className="bg-gradient-to-r from-purple-500 to-pink-500 text-white border-0 shadow-md">
                Premium
              </Badge>
              <Badge className="macos-badge">
                <Check className="w-3 h-3 mr-1" />
                Verified
              </Badge>
            </div>
          </div>
          <button className="macos-button flex items-center gap-2">
            <User className="w-4 h-4" />
            Edit Profile
          </button>
        </div>
      </div>

      {/* Settings Sections */}
      {settingsSections.map((section) => {
        const Icon = section.icon;
        return (
          <div key={section.title} className="macos-card rounded-2xl overflow-hidden">
            <div className="p-6 border-b border-gray-200 bg-gradient-to-r from-gray-50/50 to-white">
              <h3 className="text-primary-macos font-semibold flex items-center gap-3 text-lg">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center shadow-lg">
                  <Icon className="w-5 h-5 text-white" />
                </div>
                {section.title}
              </h3>
            </div>
            <div className="p-6 space-y-4">
              {section.items.map((item) => (
                <div
                  key={item.key}
                  className="flex items-center justify-between p-5 bg-white/50 rounded-xl hover:bg-white/70 transition-all border border-transparent hover:border-gray-200"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1">
                      <h4 className="font-semibold text-primary-macos">{item.label}</h4>
                      {item.badge && (
                        <Badge className={`text-xs ${
                          item.badge === 'Premium'
                            ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-white border-0 shadow-md'
                            : 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white border-0 shadow-md'
                        }`}>
                          {item.badge}
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-secondary-macos">{item.description}</p>
                  </div>
                  <Switch
                    checked={settings[item.key as keyof typeof settings] as boolean}
                    onCheckedChange={() => toggleSetting(item.key)}
                    className="data-[state=checked]:bg-gradient-to-r data-[state=checked]:from-purple-500 data-[state=checked]:to-pink-500"
                  />
                </div>
              ))}
            </div>
          </div>
        );
      })}

      {/* Quick Actions */}
      <div className="macos-card rounded-2xl overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-primary-macos font-semibold text-lg">Quick Actions</h3>
        </div>
        <div className="p-6 space-y-2">
          {[
            { icon: Shield, label: 'Privacy & Security', color: 'from-green-500 to-emerald-500' },
            { icon: Zap, label: 'Performance', color: 'from-yellow-500 to-orange-500' },
            { icon: Globe, label: 'Language & Region', color: 'from-blue-500 to-cyan-500' },
            { icon: HelpCircle, label: 'Help & Support', color: 'from-purple-500 to-pink-500' },
          ].map((action) => {
            const Icon = action.icon;
            return (
              <button
                key={action.label}
                className="w-full flex items-center justify-between p-5 bg-white/30 rounded-xl hover:bg-white/50 transition-all group border border-transparent hover:border-gray-200"
              >
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${action.color} flex items-center justify-center shadow-lg`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <span className="font-semibold text-primary-macos">{action.label}</span>
                </div>
                <ChevronRight className="w-5 h-5 text-secondary-macos group-hover:text-primary-macos transition-colors" />
              </button>
            );
          })}
        </div>
      </div>

      {/* Danger Zone */}
      <div className="macos-card rounded-2xl overflow-hidden border-red-200">
        <div className="p-6 border-b border-red-200 bg-gradient-to-r from-red-50/50 to-white">
          <h3 className="text-red-600 font-semibold text-lg">Danger Zone</h3>
        </div>
        <div className="p-6">
          <button className="w-full flex items-center justify-between p-5 bg-red-50/50 rounded-xl hover:bg-red-100/50 transition-all group border border-red-200">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-red-500 to-pink-500 flex items-center justify-center shadow-lg">
                <LogOut className="w-6 h-6 text-white" />
              </div>
              <div className="text-left">
                <span className="font-semibold text-red-600 block">Sign Out</span>
                <span className="text-sm text-red-500">Log out from your account</span>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-red-500 group-hover:text-red-600 transition-colors" />
          </button>
        </div>
      </div>

      {/* Version Info */}
      <div className="text-center py-6">
        <p className="text-secondary-macos text-sm mb-2">Kazumi AI Assistant</p>
        <p className="text-secondary-macos text-xs">Version 2.0.0 • Built with ❤️ by MGX</p>
      </div>
    </div>
  );
}