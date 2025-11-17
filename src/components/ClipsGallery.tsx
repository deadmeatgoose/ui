import { Video, Clock, Mic, Check, Upload, ExternalLink, Play, TrendingUp, Eye, Heart, Share2, Download, Edit, Trash2, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { mockClips, Clip } from '@/lib/mockData';
import { useState } from 'react';

export default function ClipsGallery() {
  const [selectedClips, setSelectedClips] = useState<string[]>([]);
  const [filter, setFilter] = useState<'all' | 'pending' | 'approved' | 'posted'>('all');

  const getStatusColor = (status: Clip['status']) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'approved':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'posted':
        return 'bg-blue-100 text-blue-800 border-blue-200';
    }
  };

  const formatTime = (date: Date) => {
    const minutes = Math.floor((Date.now() - date.getTime()) / 60000);
    if (minutes < 60) return `${minutes}m ago`;
    return `${Math.floor(minutes / 60)}h ago`;
  };

  const filteredClips = filter === 'all' ? mockClips : mockClips.filter(c => c.status === filter);

  const toggleClipSelection = (id: string) => {
    setSelectedClips(prev => 
      prev.includes(id) ? prev.filter(cid => cid !== id) : [...prev, id]
    );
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
          <h1 className="text-5xl font-light text-primary-macos mb-2">Clips Gallery</h1>
          <p className="text-secondary-macos text-lg">AI-captured highlights waiting for your review</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="macos-button flex items-center gap-2">
            <Download className="w-4 h-4" />
            Download All
          </button>
          <button className="premium-button flex items-center gap-2">
            <Upload className="w-4 h-4" />
            Post Selected ({selectedClips.length})
          </button>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2">
        {(['all', 'pending', 'approved', 'posted'] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-6 py-2.5 rounded-xl font-medium text-sm transition-all ${
              filter === f
                ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                : 'macos-button'
            }`}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
            {f !== 'all' && (
              <span className="ml-2 px-2 py-0.5 rounded-full bg-white/20 text-xs">
                {mockClips.filter(c => c.status === f).length}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="macos-card rounded-2xl p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="icon-container bg-purple-50">
              <Video className="w-5 h-5 text-purple-600" />
            </div>
            <TrendingUp className="w-4 h-4 text-green-500" />
          </div>
          <p className="text-2xl font-semibold text-primary-macos mb-1">23</p>
          <p className="text-sm text-secondary-macos">Total Clips</p>
        </div>

        <div className="macos-card rounded-2xl p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="icon-container bg-blue-50">
              <Eye className="w-5 h-5 text-blue-600" />
            </div>
            <TrendingUp className="w-4 h-4 text-green-500" />
          </div>
          <p className="text-2xl font-semibold text-primary-macos mb-1">127K</p>
          <p className="text-sm text-secondary-macos">Total Views</p>
        </div>

        <div className="macos-card rounded-2xl p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="icon-container bg-pink-50">
              <Heart className="w-5 h-5 text-pink-600" />
            </div>
            <TrendingUp className="w-4 h-4 text-green-500" />
          </div>
          <p className="text-2xl font-semibold text-primary-macos mb-1">8.4K</p>
          <p className="text-sm text-secondary-macos">Total Likes</p>
        </div>

        <div className="macos-card rounded-2xl p-6">
          <div className="flex items-center justify-between mb-3">
            <div className="icon-container bg-green-50">
              <Share2 className="w-5 h-5 text-green-600" />
            </div>
            <TrendingUp className="w-4 h-4 text-green-500" />
          </div>
          <p className="text-2xl font-semibold text-primary-macos mb-1">2.1K</p>
          <p className="text-sm text-secondary-macos">Total Shares</p>
        </div>
      </div>

      {/* Clips Grid */}
      <div className="grid grid-cols-1 gap-4">
        {filteredClips.map((clip) => (
          <div 
            key={clip.id} 
            className={`macos-card rounded-2xl overflow-hidden transition-all cursor-pointer ${
              selectedClips.includes(clip.id) ? 'ring-2 ring-purple-500 shadow-xl' : ''
            }`}
            onClick={() => toggleClipSelection(clip.id)}
          >
            <div className="flex flex-col md:flex-row">
              {/* Thumbnail */}
              <div className="relative md:w-80 h-48 md:h-auto flex-shrink-0 overflow-hidden group">
                <img src={clip.thumbnail} alt={clip.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center">
                  <div className="w-20 h-20 rounded-full bg-white/90 flex items-center justify-center transform scale-0 group-hover:scale-100 transition-transform duration-300 shadow-2xl">
                    <Play className="w-10 h-10 text-gray-900 ml-1" />
                  </div>
                </div>
                
                {/* Duration Badge */}
                <div className="absolute bottom-3 right-3 px-3 py-1.5 rounded-lg bg-black/70 backdrop-blur-md text-white text-sm font-semibold shadow-lg">
                  {clip.duration}
                </div>
                
                {/* Voice Command Badge */}
                {clip.type === 'voice-command' && (
                  <div className="absolute top-3 left-3 px-3 py-1.5 rounded-full bg-purple-500/90 backdrop-blur-md flex items-center gap-2 shadow-lg">
                    <Mic className="w-3 h-3 text-white" />
                    <span className="text-xs text-white font-semibold">Voice Captured</span>
                  </div>
                )}

                {/* Selection Indicator */}
                {selectedClips.includes(clip.id) && (
                  <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-purple-500 flex items-center justify-center shadow-lg">
                    <Check className="w-5 h-5 text-white" />
                  </div>
                )}

                {/* Trending Badge */}
                {clip.id === '1' && (
                  <div className="absolute top-3 right-3 px-3 py-1.5 rounded-full bg-gradient-to-r from-orange-500 to-red-500 flex items-center gap-2 shadow-lg animate-pulse">
                    <Star className="w-3 h-3 text-white" />
                    <span className="text-xs text-white font-semibold">Trending</span>
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="flex-1 p-6">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-primary-macos mb-2 hover:text-purple-600 transition-colors">{clip.title}</h3>
                    <div className="flex items-center gap-4 text-sm text-secondary-macos mb-4">
                      <span className="flex items-center gap-1.5">
                        <Video className="w-4 h-4" />
                        {clip.game}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Clock className="w-4 h-4" />
                        {formatTime(clip.timestamp)}
                      </span>
                    </div>
                  </div>
                  <Badge className={`${getStatusColor(clip.status)} border font-semibold`}>
                    {clip.status.toUpperCase()}
                  </Badge>
                </div>

                {/* Engagement Stats */}
                <div className="flex items-center gap-6 mb-4 pb-4 border-b border-gray-200">
                  <div className="flex items-center gap-2">
                    <Eye className="w-4 h-4 text-secondary-macos" />
                    <span className="text-sm font-medium text-primary-macos">12.4K</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Heart className="w-4 h-4 text-pink-500" />
                    <span className="text-sm font-medium text-primary-macos">892</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Share2 className="w-4 h-4 text-secondary-macos" />
                    <span className="text-sm font-medium text-primary-macos">234</span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center gap-2">
                  <button className="macos-button flex items-center gap-2 hover:scale-105">
                    <ExternalLink className="w-4 h-4" />
                    Preview
                  </button>
                  {clip.status === 'pending' && (
                    <>
                      <button className="px-4 py-2 rounded-lg bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white font-medium transition-all flex items-center gap-2 shadow-lg hover:shadow-xl hover:scale-105">
                        <Check className="w-4 h-4" />
                        Approve
                      </button>
                      <button className="px-4 py-2 rounded-lg bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white font-medium transition-all flex items-center gap-2 shadow-lg hover:shadow-xl hover:scale-105">
                        <Edit className="w-4 h-4" />
                        Edit
                      </button>
                    </>
                  )}
                  {clip.status === 'approved' && (
                    <button className="px-4 py-2 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-medium transition-all flex items-center gap-2 shadow-lg hover:shadow-xl hover:scale-105">
                      <Upload className="w-4 h-4" />
                      Post Now
                    </button>
                  )}
                  <button className="icon-container hover:bg-red-50 hover:scale-105">
                    <Trash2 className="w-4 h-4 text-red-500" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Voice Commands Info */}
      <div className="macos-card rounded-3xl p-8 bg-gradient-to-br from-purple-50/50 to-pink-50/50 float">
        <div className="flex items-start gap-4">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center flex-shrink-0 shadow-xl glow">
            <Mic className="w-8 h-8 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="text-2xl font-semibold text-primary-macos mb-3">Voice Commands Active</h3>
            <p className="text-secondary-macos mb-4 text-lg">
              Say "Kazumi, clip this" during your stream to manually capture moments. I'll save the next 15-30 seconds automatically with perfect timing.
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="px-4 py-2 rounded-xl bg-white/60 backdrop-blur-sm border border-purple-200 text-primary-macos font-medium">"Kazumi clip this"</span>
              <span className="px-4 py-2 rounded-xl bg-white/60 backdrop-blur-sm border border-purple-200 text-primary-macos font-medium">"Save that moment"</span>
              <span className="px-4 py-2 rounded-xl bg-white/60 backdrop-blur-sm border border-purple-200 text-primary-macos font-medium">"Record the last 20 seconds"</span>
              <span className="px-4 py-2 rounded-xl bg-white/60 backdrop-blur-sm border border-purple-200 text-primary-macos font-medium">"That was epic, clip it"</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}