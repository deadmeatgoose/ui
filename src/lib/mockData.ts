export interface StreamStats {
  viewers: number;
  uptime: string;
  bitrate: number;
  fps: number;
  micLevel: number;
  serverStatus: 'healthy' | 'warning' | 'critical';
}

export interface Notification {
  id: string;
  type: 'warning' | 'error' | 'success' | 'info';
  title: string;
  message: string;
  timestamp: Date;
  action?: string;
}

export interface Clip {
  id: string;
  thumbnail: string;
  title: string;
  duration: string;
  timestamp: Date;
  game: string;
  type: 'auto' | 'voice-command';
  status: 'pending' | 'approved' | 'posted';
}

export interface ChatMessage {
  id: string;
  username: string;
  message: string;
  timestamp: Date;
  isPinned: boolean;
  isImportant: boolean;
}

export const mockStreamStats: StreamStats = {
  viewers: 60,
  uptime: '2h 34m',
  bitrate: 6000,
  fps: 60,
  micLevel: 75,
  serverStatus: 'healthy'
};

export const mockNotifications: Notification[] = [
  {
    id: '1',
    type: 'warning',
    title: 'Low Mic Level Detected',
    message: 'Your microphone volume is at 45%. Adjusting to optimal level.',
    timestamp: new Date(Date.now() - 5 * 60000),
    action: 'Auto-adjusted'
  },
  {
    id: '2',
    type: 'error',
    title: 'Bitrate Drop',
    message: 'Network instability detected. Consider switching to ethernet or reducing quality.',
    timestamp: new Date(Date.now() - 15 * 60000),
    action: 'View Details'
  },
  {
    id: '3',
    type: 'success',
    title: 'Stream Optimized',
    message: 'All settings adjusted for optimal streaming quality.',
    timestamp: new Date(Date.now() - 30 * 60000)
  },
  {
    id: '4',
    type: 'info',
    title: 'Highlight Detected',
    message: 'Triple kill captured! Clip saved to gallery.',
    timestamp: new Date(Date.now() - 45 * 60000)
  }
];

export const mockClips: Clip[] = [
  {
    id: '1',
    thumbnail: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&h=225&fit=crop',
    title: 'Triple Kill - League of Legends',
    duration: '0:23',
    timestamp: new Date(Date.now() - 45 * 60000),
    game: 'League of Legends',
    type: 'auto',
    status: 'pending'
  },
  {
    id: '2',
    thumbnail: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400&h=225&fit=crop',
    title: 'Rage Moment - Crash Out',
    duration: '0:15',
    timestamp: new Date(Date.now() - 60 * 60000),
    game: 'League of Legends',
    type: 'auto',
    status: 'pending'
  },
  {
    id: '3',
    thumbnail: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=400&h=225&fit=crop',
    title: 'Team Wipe - Voice Command',
    duration: '0:18',
    timestamp: new Date(Date.now() - 90 * 60000),
    game: 'League of Legends',
    type: 'voice-command',
    status: 'approved'
  },
  {
    id: '4',
    thumbnail: 'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=400&h=225&fit=crop',
    title: 'Epic Save',
    duration: '0:12',
    timestamp: new Date(Date.now() - 120 * 60000),
    game: 'League of Legends',
    type: 'auto',
    status: 'posted'
  }
];

export const mockChatMessages: ChatMessage[] = [
  {
    id: '1',
    username: 'GamerPro123',
    message: 'Yoooh this kill looked like when TenZ clutched in the Valorant finals!',
    timestamp: new Date(Date.now() - 2 * 60000),
    isPinned: true,
    isImportant: true
  },
  {
    id: '2',
    username: 'StreamFan99',
    message: 'Can you show us your settings?',
    timestamp: new Date(Date.now() - 5 * 60000),
    isPinned: false,
    isImportant: false
  },
  {
    id: '3',
    username: 'NoobMaster',
    message: 'That was insane! How did you do that?',
    timestamp: new Date(Date.now() - 8 * 60000),
    isPinned: false,
    isImportant: false
  },
  {
    id: '4',
    username: 'ModTeam',
    message: 'Remember to follow the channel rules everyone!',
    timestamp: new Date(Date.now() - 10 * 60000),
    isPinned: true,
    isImportant: false
  }
];