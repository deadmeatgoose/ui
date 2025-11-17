import { Activity, Users, Wifi, Mic, Server, TrendingUp, ArrowRight, Sparkles, Zap, Clock, Video, MessageSquare, Heart, Eye, Target, Award, Flame } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { mockStreamStats } from '@/lib/mockData';
import { useState, useEffect } from 'react';

export default function Dashboard() {
  const stats = mockStreamStats;
  const [liveViewers, setLiveViewers] = useState(stats.viewers);
  const [streamTime, setStreamTime] = useState(0);

  // Simulate real-time viewer count changes
  useEffect(() => {
    const interval = setInterval(() => {
      setLiveViewers((prev) => {
        const change = Math.floor(Math.random() * 10) - 4;
        return Math.max(stats.viewers - 20, Math.min(stats.viewers + 20, prev + change));
      });
    }, 3000);
    return () => clearInterval(interval);
  }, [stats.viewers]);

  // Stream timer
  useEffect(() => {
    const interval = setInterval(() => {
      setStreamTime((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="space-y-8 fade-in">
      {/* Header with Live Status */}
      <div className="flex items-start justify-between">
        <div>
          <div className="traffic-lights mb-4">
            <div className="traffic-light red"></div>
            <div className="traffic-light yellow"></div>
            <div className="traffic-light green"></div>
          </div>
          <div className="flex items-center gap-4 mb-2">
            <h1 className="text-5xl font-light text-primary-macos">Dashboard</h1>
            <div className="live-indicator">
              <div className="live-dot"></div>
              LIVE
            </div>
          </div>
          <p className="text-secondary-macos text-lg">Real-time streaming analytics and performance</p>
        </div>
        <div className="text-right">
          <div className="text-3xl font-light text-primary-macos mb-1">{formatTime(streamTime)}</div>
          <p className="text-sm text-secondary-macos">Stream Duration</p>
        </div>
      </div>

      {/* Hero Stats Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Live Viewers with Animation */}
        <div className="macos-card rounded-3xl p-8 gradient-card relative overflow-hidden">
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-4">
              <div className="icon-container bg-purple-100">
                <Eye className="w-5 h-5 text-purple-600" />
              </div>
              <div className="flex items-center gap-1 text-green-500 text-sm font-semibold">
                <TrendingUp className="w-4 h-4" />
                <span>+12%</span>
              </div>
            </div>
            <p className="text-secondary-macos text-sm font-medium mb-2">Live Viewers</p>
            <div className="stat-number mb-2">{liveViewers}</div>
            <div className="flex items-center gap-2">
              <div className="h-1 flex-1 bg-purple-200 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full" style={{ width: '68%' }}></div>
              </div>
              <span className="text-xs text-secondary-macos">68% retention</span>
            </div>
          </div>
        </div>

        {/* Engagement Rate */}
        <div className="macos-card rounded-3xl p-8 card-3d">
          <div className="flex items-center justify-between mb-4">
            <div className="icon-container bg-pink-100">
              <Heart className="w-5 h-5 text-pink-600" />
            </div>
            <Badge className="macos-badge">Excellent</Badge>
          </div>
          <p className="text-secondary-macos text-sm font-medium mb-2">Engagement Rate</p>
          <div className="stat-number mb-2">94%</div>
          <div className="flex items-center gap-2 text-sm text-secondary-macos">
            <MessageSquare className="w-4 h-4" />
            <span>2.3K messages/min</span>
          </div>
        </div>

        {/* AI Highlights Captured */}
        <div className="macos-card rounded-3xl p-8 glow">
          <div className="flex items-center justify-between mb-4">
            <div className="icon-container bg-blue-100">
              <Sparkles className="w-5 h-5 text-blue-600" />
            </div>
            <div className="flex items-center gap-1 text-blue-500 text-sm font-semibold">
              <Zap className="w-4 h-4" />
              <span>Auto</span>
            </div>
          </div>
          <p className="text-secondary-macos text-sm font-medium mb-2">Highlights Today</p>
          <div className="stat-number mb-2">23</div>
          <p className="text-xs text-secondary-macos">8 pending review • 15 posted</p>
        </div>
      </div>

      {/* Stream Health Monitor */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Technical Stats */}
        <div className="macos-card rounded-3xl p-8">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold text-primary-macos">Stream Health</h3>
            <div className="status-dot"></div>
          </div>
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="icon-container bg-green-50">
                  <Wifi className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="text-primary-macos font-medium">Bitrate</p>
                  <p className="text-xs text-secondary-macos">Optimal</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-primary-macos font-semibold">{stats.bitrate}</p>
                <p className="text-xs text-green-600">kbps</p>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="icon-container bg-blue-50">
                  <Video className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-primary-macos font-medium">Frame Rate</p>
                  <p className="text-xs text-secondary-macos">Stable</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-primary-macos font-semibold">{stats.fps}</p>
                <p className="text-xs text-blue-600">FPS</p>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="icon-container bg-purple-50">
                  <Mic className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <p className="text-primary-macos font-medium">Audio Level</p>
                  <p className="text-xs text-secondary-macos">Perfect</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-primary-macos font-semibold">{stats.micLevel}%</p>
                <Progress value={stats.micLevel} className="w-20 h-1 mt-1" />
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="icon-container bg-orange-50">
                  <Server className="w-5 h-5 text-orange-600" />
                </div>
                <div>
                  <p className="text-primary-macos font-medium">Server</p>
                  <p className="text-xs text-secondary-macos">US-West-2</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-primary-macos font-semibold">{stats.serverStatus}</p>
                <p className="text-xs text-green-600">12ms latency</p>
              </div>
            </div>
          </div>
        </div>

        {/* Performance Chart */}
        <div className="macos-card rounded-3xl p-8">
          <h3 className="text-xl font-semibold text-primary-macos mb-6">Viewer Trends</h3>
          <div className="flex items-end justify-between h-48 gap-2">
            {[65, 78, 82, 90, 85, 92, 88, 95, 98, 94, 96, 100].map((height, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-2">
                <div
                  className="w-full bg-gradient-to-t from-purple-500 to-pink-500 rounded-t-lg chart-bar cursor-pointer"
                  style={{ height: `${height}%` }}
                  title={`${height} viewers`}
                ></div>
                <span className="text-xs text-secondary-macos">{i + 1}h</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions & Achievements */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Quick Actions */}
        <div className="macos-card rounded-3xl p-8">
          <h3 className="text-xl font-semibold text-primary-macos mb-6">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-3">
            <button className="macos-button flex flex-col items-center gap-2 p-6 hover:scale-105">
              <Video className="w-6 h-6 text-purple-600" />
              <span className="text-sm font-medium">Start Clip</span>
            </button>
            <button className="macos-button flex flex-col items-center gap-2 p-6 hover:scale-105">
              <MessageSquare className="w-6 h-6 text-blue-600" />
              <span className="text-sm font-medium">Pin Message</span>
            </button>
            <button className="macos-button flex flex-col items-center gap-2 p-6 hover:scale-105">
              <Target className="w-6 h-6 text-green-600" />
              <span className="text-sm font-medium">Set Goal</span>
            </button>
            <button className="macos-button flex flex-col items-center gap-2 p-6 hover:scale-105">
              <Zap className="w-6 h-6 text-yellow-600" />
              <span className="text-sm font-medium">Boost Stream</span>
            </button>
          </div>
        </div>

        {/* Today's Achievements */}
        <div className="macos-card rounded-3xl p-8">
          <h3 className="text-xl font-semibold text-primary-macos mb-6">Today's Achievements</h3>
          <div className="space-y-4">
            <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center flex-shrink-0">
                <Flame className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <p className="font-semibold text-primary-macos">10 Hour Streak!</p>
                <p className="text-xs text-secondary-macos">Streamed for 10 hours this week</p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-400 to-pink-500 flex items-center justify-center flex-shrink-0">
                <Award className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <p className="font-semibold text-primary-macos">Viral Moment</p>
                <p className="text-xs text-secondary-macos">Your clip got 50K+ views!</p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-400 to-cyan-500 flex items-center justify-center flex-shrink-0">
                <Users className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <p className="font-semibold text-primary-macos">Community Growth</p>
                <p className="text-xs text-secondary-macos">+127 new followers today</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* AI Insights */}
      <div className="macos-card rounded-3xl p-8 bg-gradient-to-br from-purple-50/50 to-pink-50/50 float">
        <div className="flex items-start gap-4">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center flex-shrink-0 shadow-xl">
            <Sparkles className="w-8 h-8 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="text-2xl font-semibold text-primary-macos mb-3">Kazumi's AI Insights</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-white text-xs font-bold">✓</span>
                </div>
                <p className="text-secondary-macos">
                  <span className="font-semibold text-primary-macos">Peak engagement detected</span> - Your viewers are most active between 7-9 PM. Consider streaming during these hours more often.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-white text-xs font-bold">i</span>
                </div>
                <p className="text-secondary-macos">
                  <span className="font-semibold text-primary-macos">Content suggestion</span> - Gameplay clips with voice reactions get 3x more engagement than silent clips.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-purple-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-white text-xs font-bold">★</span>
                </div>
                <p className="text-secondary-macos">
                  <span className="font-semibold text-primary-macos">Trending opportunity</span> - The game you're playing is trending. Post highlights now for maximum visibility!
                </p>
              </div>
            </div>
            <button className="premium-button mt-6">
              View Full Analytics Report
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}