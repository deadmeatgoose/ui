import { Pin, Search, Shield, MoreVertical, Ban, Flag, CheckCircle, AlertTriangle, Sparkles, TrendingUp, MessageCircle, Users, Filter } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { mockChatMessages, ChatMessage } from '@/lib/mockData';
import { useState } from 'react';

export default function ChatModeration() {
  const [messages, setMessages] = useState<ChatMessage[]>(mockChatMessages);
  const [searchQuery, setSearchQuery] = useState('');
  const [autoModEnabled, setAutoModEnabled] = useState(true);

  const togglePin = (id: string) => {
    setMessages(
      messages.map((msg) => (msg.id === id ? { ...msg, isPinned: !msg.isPinned } : msg))
    );
  };

  const formatTime = (date: Date) => {
    const minutes = Math.floor((Date.now() - date.getTime()) / 60000);
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    return `${Math.floor(minutes / 60)}h ago`;
  };

  const filteredMessages = messages.filter(
    (msg) =>
      msg.message.toLowerCase().includes(searchQuery.toLowerCase()) ||
      msg.username.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const pinnedMessages = filteredMessages.filter((msg) => msg.isPinned);
  const regularMessages = filteredMessages.filter((msg) => !msg.isPinned);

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
          <h1 className="text-5xl font-light text-primary-macos mb-2">Chat Moderation</h1>
          <p className="text-secondary-macos text-lg">AI-powered chat management and moderation</p>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setAutoModEnabled(!autoModEnabled)}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all shadow-lg ${
              autoModEnabled 
                ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white hover:shadow-xl' 
                : 'macos-button'
            }`}
          >
            <Shield className="w-5 h-5" />
            Auto-Mod {autoModEnabled ? 'ON' : 'OFF'}
          </button>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="macos-card rounded-2xl p-6 card-3d">
          <div className="flex items-center justify-between mb-3">
            <div className="icon-container bg-blue-50">
              <MessageCircle className="w-5 h-5 text-blue-600" />
            </div>
            <TrendingUp className="w-4 h-4 text-green-500" />
          </div>
          <p className="text-2xl font-semibold text-primary-macos mb-1">2.3K</p>
          <p className="text-sm text-secondary-macos">Messages/min</p>
        </div>

        <div className="macos-card rounded-2xl p-6 card-3d">
          <div className="flex items-center justify-between mb-3">
            <div className="icon-container bg-green-50">
              <CheckCircle className="w-5 h-5 text-green-600" />
            </div>
            <Badge className="macos-badge">98%</Badge>
          </div>
          <p className="text-2xl font-semibold text-primary-macos mb-1">Clean</p>
          <p className="text-sm text-secondary-macos">Chat Quality</p>
        </div>

        <div className="macos-card rounded-2xl p-6 card-3d">
          <div className="flex items-center justify-between mb-3">
            <div className="icon-container bg-yellow-50">
              <AlertTriangle className="w-5 h-5 text-yellow-600" />
            </div>
            <span className="text-xs text-yellow-600 font-semibold">12 today</span>
          </div>
          <p className="text-2xl font-semibold text-primary-macos mb-1">Auto-Blocked</p>
          <p className="text-sm text-secondary-macos">Spam Messages</p>
        </div>

        <div className="macos-card rounded-2xl p-6 card-3d">
          <div className="flex items-center justify-between mb-3">
            <div className="icon-container bg-purple-50">
              <Users className="w-5 h-5 text-purple-600" />
            </div>
            <TrendingUp className="w-4 h-4 text-green-500" />
          </div>
          <p className="text-2xl font-semibold text-primary-macos mb-1">340</p>
          <p className="text-sm text-secondary-macos">Active Chatters</p>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="flex items-center gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-secondary-macos" />
          <Input
            placeholder="Search messages or users..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-12 h-12 macos-search border-0 text-primary-macos placeholder:text-secondary-macos text-base"
          />
        </div>
        <button className="macos-button h-12 flex items-center gap-2 px-6">
          <Filter className="w-4 h-4" />
          Filters
        </button>
      </div>

      {/* Pinned Messages */}
      {pinnedMessages.length > 0 && (
        <div className="macos-card rounded-2xl overflow-hidden">
          <div className="p-6 border-b border-gray-200 bg-gradient-to-r from-purple-50/50 to-pink-50/50">
            <h3 className="text-primary-macos font-semibold flex items-center gap-3 text-lg">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center shadow-lg">
                <Pin className="w-5 h-5 text-white" />
              </div>
              Pinned Messages
              <Badge className="macos-badge">{pinnedMessages.length}</Badge>
            </h3>
          </div>
          <div className="p-6 space-y-3">
            {pinnedMessages.map((message) => (
              <div
                key={message.id}
                className="p-5 bg-white/50 rounded-xl hover:bg-white/70 transition-all hover:shadow-md border border-purple-100"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-400 to-pink-500 flex items-center justify-center text-white font-bold text-sm">
                        {message.username.charAt(0).toUpperCase()}
                      </div>
                      <span className="font-semibold text-primary-macos">{message.username}</span>
                      <span className="text-xs text-secondary-macos">{formatTime(message.timestamp)}</span>
                      {message.isImportant && (
                        <Badge className="bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs border-0 shadow-md">
                          Important
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-secondary-macos leading-relaxed">{message.message}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => togglePin(message.id)}
                      className="icon-container bg-purple-50 hover:bg-purple-100"
                    >
                      <Pin className="w-4 h-4 text-purple-600" />
                    </button>
                    <button className="icon-container hover:bg-gray-100">
                      <MoreVertical className="w-4 h-4 text-secondary-macos" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Recent Messages */}
      <div className="macos-card rounded-2xl overflow-hidden">
        <div className="p-6 border-b border-gray-200 flex items-center justify-between">
          <h3 className="text-primary-macos font-semibold text-lg">Live Chat Feed</h3>
          <div className="live-indicator">
            <div className="live-dot"></div>
            LIVE
          </div>
        </div>
        <div className="p-6 space-y-3 max-h-[600px] overflow-y-auto">
          {regularMessages.map((message) => (
            <div key={message.id} className="p-5 bg-white/30 rounded-xl hover:bg-white/50 transition-all group border border-transparent hover:border-gray-200">
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-cyan-500 flex items-center justify-center text-white font-bold text-sm">
                      {message.username.charAt(0).toUpperCase()}
                    </div>
                    <span className="font-semibold text-primary-macos">{message.username}</span>
                    <span className="text-xs text-secondary-macos">{formatTime(message.timestamp)}</span>
                  </div>
                  <p className="text-sm text-secondary-macos leading-relaxed">{message.message}</p>
                </div>
                <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => togglePin(message.id)}
                    className="icon-container hover:bg-purple-50"
                    title="Pin message"
                  >
                    <Pin className="w-4 h-4 text-secondary-macos hover:text-purple-600" />
                  </button>
                  <button className="icon-container hover:bg-red-50" title="Flag message">
                    <Flag className="w-4 h-4 text-secondary-macos hover:text-red-600" />
                  </button>
                  <button className="icon-container hover:bg-gray-100" title="More options">
                    <MoreVertical className="w-4 h-4 text-secondary-macos" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* AI Moderation Info */}
      <div className="macos-card rounded-3xl p-8 bg-gradient-to-br from-blue-50/50 to-purple-50/50 float">
        <div className="flex items-start gap-4">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center flex-shrink-0 shadow-xl glow">
            <Sparkles className="w-8 h-8 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="text-2xl font-semibold text-primary-macos mb-3">AI Moderation Active</h3>
            <p className="text-secondary-macos text-lg mb-4">
              Kazumi is automatically filtering spam, inappropriate content, and highlighting important messages. You can focus on streaming while I handle the chat moderation.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="p-4 bg-white/60 rounded-xl border border-blue-200">
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span className="font-semibold text-primary-macos">Spam Detection</span>
                </div>
                <p className="text-sm text-secondary-macos">99.8% accuracy</p>
              </div>
              <div className="p-4 bg-white/60 rounded-xl border border-purple-200">
                <div className="flex items-center gap-2 mb-2">
                  <Shield className="w-5 h-5 text-purple-500" />
                  <span className="font-semibold text-primary-macos">Toxicity Filter</span>
                </div>
                <p className="text-sm text-secondary-macos">Real-time blocking</p>
              </div>
              <div className="p-4 bg-white/60 rounded-xl border border-pink-200">
                <div className="flex items-center gap-2 mb-2">
                  <Sparkles className="w-5 h-5 text-pink-500" />
                  <span className="font-semibold text-primary-macos">Smart Highlights</span>
                </div>
                <p className="text-sm text-secondary-macos">Important messages</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}