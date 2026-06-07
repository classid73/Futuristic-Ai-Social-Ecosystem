import { create } from 'zustand';

export type UserRole = 'super_admin' | 'admin' | 'user';
export type ThemeMode = 'dark' | 'light';

export interface User {
  id: string;
  username: string;
  displayName: string;
  avatar: string;
  bio: string;
  role: UserRole;
  followers: number;
  following: number;
  posts: number;
  verified: boolean;
  joinedDate: string;
  coverImage?: string;
  aiScore: number;
}

export interface Post {
  id: string;
  authorId: string;
  author: User;
  content: string;
  image?: string;
  likes: number;
  reposts: number;
  replies: number;
  views: number;
  liked: boolean;
  reposted: boolean;
  bookmarked: boolean;
  timestamp: string;
  tags: string[];
  aiGenerated?: boolean;
  aiScore: number;
  trending?: boolean;
}

export interface Notification {
  id: string;
  type: 'like' | 'follow' | 'reply' | 'repost' | 'mention' | 'ai_insight' | 'system';
  title: string;
  message: string;
  avatar?: string;
  read: boolean;
  timestamp: string;
  actionUrl?: string;
}

export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  content: string;
  timestamp: string;
  read: boolean;
  type: 'text' | 'image' | 'ai';
}

export interface ChatConversation {
  id: string;
  participant: User;
  lastMessage: string;
  lastMessageTime: string;
  unread: number;
  messages: Message[];
}

interface AppStore {
  themeMode: ThemeMode;
  sidebarOpen: boolean;
  sidebarCollapsed: boolean;
  currentUser: User;
  currentPage: string;
  notifications: Notification[];
  unreadCount: number;
  aiChatOpen: boolean;
  aiMessages: { role: 'user' | 'assistant'; content: string; timestamp: string }[];

  setThemeMode: (mode: ThemeMode) => void;
  toggleTheme: () => void;
  setSidebarOpen: (open: boolean) => void;
  toggleSidebarCollapsed: () => void;
  setCurrentPage: (page: string) => void;
  markNotificationRead: (id: string) => void;
  markAllRead: () => void;
  setAiChatOpen: (open: boolean) => void;
  addAiMessage: (role: 'user' | 'assistant', content: string) => void;
  updateUserRole: (role: UserRole) => void;
}

const mockCurrentUser: User = {
  id: 'u1',
  username: 'nexus_admin',
  displayName: 'Alex Nexus',
  avatar: 'https://i.pravatar.cc/150?img=11',
  bio: 'Building the future of AI-powered social intelligence. Creator of NexusAI. 🚀',
  role: 'super_admin',
  followers: 248500,
  following: 892,
  posts: 3247,
  verified: true,
  joinedDate: '2022-01-15',
  aiScore: 98,
};

const mockNotifications: Notification[] = [
  { id: 'n1', type: 'ai_insight', title: 'AI Trend Alert', message: 'Your post about quantum computing is trending in 3 regions', read: false, timestamp: '2m ago' },
  { id: 'n2', type: 'like', title: 'New Likes', message: 'Sarah Chen and 847 others liked your post', avatar: 'https://i.pravatar.cc/40?img=5', read: false, timestamp: '5m ago' },
  { id: 'n3', type: 'follow', title: 'New Follower', message: 'Dr. Marcus Webb started following you', avatar: 'https://i.pravatar.cc/40?img=12', read: false, timestamp: '12m ago' },
  { id: 'n4', type: 'reply', title: 'New Reply', message: 'Elena Vasquez replied to your thread', avatar: 'https://i.pravatar.cc/40?img=9', read: true, timestamp: '1h ago' },
  { id: 'n5', type: 'mention', title: 'Mentioned You', message: '@nexus_admin was mentioned in a viral post', avatar: 'https://i.pravatar.cc/40?img=7', read: true, timestamp: '2h ago' },
  { id: 'n6', type: 'system', title: 'System Update', message: 'New AI models deployed — performance improved by 34%', read: true, timestamp: '3h ago' },
  { id: 'n7', type: 'repost', title: 'Reposted', message: 'Tech Visionaries reposted your analysis', avatar: 'https://i.pravatar.cc/40?img=15', read: true, timestamp: '5h ago' },
];

export const useAppStore = create<AppStore>((set) => ({
  themeMode: 'dark',
  sidebarOpen: true,
  sidebarCollapsed: false,
  currentUser: mockCurrentUser,
  currentPage: 'home',
  notifications: mockNotifications,
  unreadCount: mockNotifications.filter(n => !n.read).length,
  aiChatOpen: false,
  aiMessages: [
    { role: 'assistant', content: 'Hello Alex! I\'m your NexusAI assistant. I can help you craft posts, analyze trends, generate insights, and manage your platform. What would you like to explore today? 🚀', timestamp: new Date().toISOString() }
  ],

  setThemeMode: (mode) => set({ themeMode: mode }),
  toggleTheme: () => set((s) => ({ themeMode: s.themeMode === 'dark' ? 'light' : 'dark' })),
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
  toggleSidebarCollapsed: () => set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),
  setCurrentPage: (page) => set({ currentPage: page }),
  markNotificationRead: (id) => set((s) => ({
    notifications: s.notifications.map(n => n.id === id ? { ...n, read: true } : n),
    unreadCount: Math.max(0, s.unreadCount - 1),
  })),
  markAllRead: () => set((s) => ({
    notifications: s.notifications.map(n => ({ ...n, read: true })),
    unreadCount: 0,
  })),
  setAiChatOpen: (open) => set({ aiChatOpen: open }),
  addAiMessage: (role, content) => set((s) => ({
    aiMessages: [...s.aiMessages, { role, content, timestamp: new Date().toISOString() }],
  })),
  updateUserRole: (role) => set((s) => ({ currentUser: { ...s.currentUser, role } })),
}));
