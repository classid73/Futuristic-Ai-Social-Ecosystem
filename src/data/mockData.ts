import type { User, Post, ChatConversation } from '../store/appStore';

export const mockUsers: User[] = [
  { id: 'u1', username: 'nexus_admin', displayName: 'Alex Nexus', avatar: 'https://i.pravatar.cc/150?img=11', bio: 'Building the future of AI-powered social intelligence.', role: 'super_admin', followers: 248500, following: 892, posts: 3247, verified: true, joinedDate: '2022-01-15', aiScore: 98 },
  { id: 'u2', username: 'sarah_chen', displayName: 'Sarah Chen', avatar: 'https://i.pravatar.cc/150?img=5', bio: 'AI researcher & neuroscience enthusiast. PhD @MIT.', role: 'admin', followers: 182300, following: 1240, posts: 2891, verified: true, joinedDate: '2022-03-22', aiScore: 95 },
  { id: 'u3', username: 'dr_marcus', displayName: 'Dr. Marcus Webb', avatar: 'https://i.pravatar.cc/150?img=12', bio: 'Quantum computing pioneer. Pushing the boundaries of computation.', role: 'user', followers: 94200, following: 567, posts: 1203, verified: true, joinedDate: '2022-06-10', aiScore: 91 },
  { id: 'u4', username: 'elena_v', displayName: 'Elena Vasquez', avatar: 'https://i.pravatar.cc/150?img=9', bio: 'Blockchain architect & Web3 visionary. Building decentralized futures.', role: 'user', followers: 67800, following: 2100, posts: 876, verified: false, joinedDate: '2023-01-05', aiScore: 87 },
  { id: 'u5', username: 'tech_oracle', displayName: 'Tech Oracle', avatar: 'https://i.pravatar.cc/150?img=7', bio: 'Predicting tech trends with 94% accuracy since 2020. Follow for insights.', role: 'user', followers: 312000, following: 128, posts: 5621, verified: true, joinedDate: '2021-11-20', aiScore: 99 },
  { id: 'u6', username: 'riya_patel', displayName: 'Riya Patel', avatar: 'https://i.pravatar.cc/150?img=16', bio: 'UX designer crafting tomorrow\'s digital experiences.', role: 'admin', followers: 43200, following: 892, posts: 654, verified: false, joinedDate: '2023-04-12', aiScore: 82 },
  { id: 'u7', username: 'kai_storm', displayName: 'Kai Storm', avatar: 'https://i.pravatar.cc/150?img=18', bio: 'Cybersecurity expert. Zero-trust advocate.', role: 'user', followers: 128900, following: 342, posts: 2340, verified: true, joinedDate: '2022-08-30', aiScore: 93 },
  { id: 'u8', username: 'nova_ai', displayName: 'Nova Intelligence', avatar: 'https://i.pravatar.cc/150?img=20', bio: 'AI-powered insights at your fingertips. Not a bot. (Ok maybe a little).', role: 'user', followers: 892000, following: 12, posts: 12034, verified: true, joinedDate: '2021-05-01', aiScore: 100 },
];

export const mockPosts: Post[] = [
  {
    id: 'p1', authorId: 'u5', author: mockUsers[4],
    content: '🧠 Breaking: Just ran our quantum AI model on 10 years of market data. The pattern recognition is unlike anything I\'ve seen. Traditional ML gets ~78% accuracy. This system? 97.3%. The future of predictive analytics is here.\n\n#QuantumAI #MachineLearning #Innovation',
    likes: 48920, reposts: 12400, replies: 3240, views: 2840000, liked: false, reposted: false, bookmarked: false,
    timestamp: '2m ago', tags: ['QuantumAI', 'MachineLearning', 'Innovation'], aiScore: 99, trending: true,
  },
  {
    id: 'p2', authorId: 'u2', author: mockUsers[1],
    content: 'After 3 years of research, I can finally share: consciousness might be an emergent property of information integration, not substrate. Our experiments with neural networks show striking parallels to human cognition at scale.\n\nThread 🧵👇\n\n#Neuroscience #AI #Consciousness',
    likes: 31200, reposts: 8900, replies: 2100, views: 1920000, liked: true, reposted: false, bookmarked: true,
    timestamp: '18m ago', tags: ['Neuroscience', 'AI', 'Consciousness'], aiScore: 97, trending: true,
  },
  {
    id: 'p3', authorId: 'u3', author: mockUsers[2],
    content: 'Quantum advantage just went mainstream. Our latest benchmark: 127 qubits solving optimization problems in 0.3ms that would take classical computers 10,000 years. The inflection point is not coming — it\'s here. 🔬⚛️\n\n#QuantumComputing #Technology',
    likes: 22800, reposts: 6700, replies: 1890, views: 1340000, liked: false, reposted: true, bookmarked: false,
    timestamp: '45m ago', tags: ['QuantumComputing', 'Technology'], aiScore: 95,
  },
  {
    id: 'p4', authorId: 'u8', author: mockUsers[7],
    content: 'AI Insight of the Day 🤖✨\n\nTop 3 emerging trends my models detected this week:\n1. Neuromorphic chips adoption +340% YoY\n2. Federated learning becoming production standard\n3. AI-human collaboration tools growing faster than pure AI tools\n\nThe narrative is shifting from "AI replacing humans" to "AI amplifying humans"',
    likes: 67300, reposts: 24100, replies: 4500, views: 4200000, liked: true, reposted: true, bookmarked: true,
    timestamp: '1h ago', tags: ['AITrends', 'Technology', 'FutureTech'], aiScore: 100, aiGenerated: true, trending: true,
  },
  {
    id: 'p5', authorId: 'u4', author: mockUsers[3],
    content: 'The Web3 narrative has matured. We\'re past the hype, into the building phase. Projects shipping real products, solving real problems. DeFi TVL is recovering with institutional backing. The infrastructure is ready — we just need the builders. Are you one? 🏗️\n\n#Web3 #Blockchain #DeFi',
    likes: 15600, reposts: 4200, replies: 890, views: 890000, liked: false, reposted: false, bookmarked: false,
    timestamp: '2h ago', tags: ['Web3', 'Blockchain', 'DeFi'], aiScore: 88,
  },
  {
    id: 'p6', authorId: 'u7', author: mockUsers[6],
    content: '⚠️ Security Alert: New zero-day vulnerability detected in popular cloud authentication systems. If you\'re using OAuth 2.0 with certain legacy configurations, you\'re at risk. Thread on mitigation strategies below. Stay safe out there. 🔐\n\n#Cybersecurity #Security #CloudSecurity',
    likes: 89200, reposts: 41000, replies: 6700, views: 5100000, liked: false, reposted: false, bookmarked: true,
    timestamp: '3h ago', tags: ['Cybersecurity', 'Security', 'CloudSecurity'], aiScore: 94, trending: true,
  },
  {
    id: 'p7', authorId: 'u6', author: mockUsers[5],
    content: 'Design philosophy that changed my career:\n\n"The best interface is no interface."\n\nEvery pixel should earn its place. Every interaction should feel inevitable. Stop adding features — start revealing essence.\n\nThe next wave of UX isn\'t minimalism, it\'s intentionalism. 🎨✨\n\n#UXDesign #Design #ProductDesign',
    likes: 28900, reposts: 9800, replies: 1200, views: 1560000, liked: true, reposted: false, bookmarked: false,
    timestamp: '4h ago', tags: ['UXDesign', 'Design', 'ProductDesign'], aiScore: 90,
  },
  {
    id: 'p8', authorId: 'u1', author: mockUsers[0],
    content: 'NexusAI platform milestone: 10M users processed 1B AI-assisted posts this month 🎉\n\nOur AI recommendation engine now achieves:\n• 94% user satisfaction score\n• 2.3x engagement vs traditional algorithms\n• 67% reduction in misinformation reach\n\nThis is what ethical AI at scale looks like. Thank you all for being part of this journey! 🙏\n\n#NexusAI #Milestone #AIEthics',
    likes: 124000, reposts: 48000, replies: 8900, views: 12000000, liked: true, reposted: true, bookmarked: true,
    timestamp: '6h ago', tags: ['NexusAI', 'Milestone', 'AIEthics'], aiScore: 98, trending: true,
  },
];

export const mockConversations: ChatConversation[] = [
  {
    id: 'c1', participant: mockUsers[1],
    lastMessage: 'The neural architecture paper looks incredible!', lastMessageTime: '2m ago', unread: 3,
    messages: [
      { id: 'm1', senderId: 'u2', receiverId: 'u1', content: 'Hey Alex! Did you see the latest paper from DeepMind?', timestamp: '10m ago', read: true, type: 'text' },
      { id: 'm2', senderId: 'u1', receiverId: 'u2', content: 'Yes! The attention mechanism improvements are fascinating.', timestamp: '8m ago', read: true, type: 'text' },
      { id: 'm3', senderId: 'u2', receiverId: 'u1', content: 'We should integrate this into NexusAI\'s recommendation system.', timestamp: '5m ago', read: true, type: 'text' },
      { id: 'm4', senderId: 'u2', receiverId: 'u1', content: 'The neural architecture paper looks incredible!', timestamp: '2m ago', read: false, type: 'text' },
    ],
  },
  {
    id: 'c2', participant: mockUsers[4],
    lastMessage: 'The market prediction model is ready for testing', lastMessageTime: '1h ago', unread: 1,
    messages: [
      { id: 'm5', senderId: 'u5', receiverId: 'u1', content: 'Running the quantum optimizer now...', timestamp: '2h ago', read: true, type: 'text' },
      { id: 'm6', senderId: 'u1', receiverId: 'u5', content: 'What\'s the performance metric looking like?', timestamp: '1.5h ago', read: true, type: 'text' },
      { id: 'm7', senderId: 'u5', receiverId: 'u1', content: 'The market prediction model is ready for testing', timestamp: '1h ago', read: false, type: 'text' },
    ],
  },
  {
    id: 'c3', participant: mockUsers[6],
    lastMessage: 'New threat vectors identified in the latest scan', lastMessageTime: '3h ago', unread: 0,
    messages: [
      { id: 'm8', senderId: 'u7', receiverId: 'u1', content: 'Security audit completed for platform infrastructure', timestamp: '4h ago', read: true, type: 'text' },
      { id: 'm9', senderId: 'u1', receiverId: 'u7', content: 'Any critical issues?', timestamp: '3.5h ago', read: true, type: 'text' },
      { id: 'm10', senderId: 'u7', receiverId: 'u1', content: 'New threat vectors identified in the latest scan', timestamp: '3h ago', read: true, type: 'text' },
    ],
  },
  {
    id: 'c4', participant: mockUsers[2],
    lastMessage: 'Quantum decoherence problem might be solved!', lastMessageTime: '1d ago', unread: 0,
    messages: [
      { id: 'm11', senderId: 'u3', receiverId: 'u1', content: 'Quantum decoherence problem might be solved!', timestamp: '1d ago', read: true, type: 'text' },
    ],
  },
];

export const trendingTopics = [
  { tag: 'QuantumAI', posts: 284000, change: '+124%', trending: true },
  { tag: 'NeuralConsciousness', posts: 189000, change: '+89%', trending: true },
  { tag: 'Web3Renaissance', posts: 142000, change: '+67%', trending: true },
  { tag: 'CyberSecurity2025', posts: 98000, change: '+45%', trending: false },
  { tag: 'GreenTech', posts: 76000, change: '+38%', trending: false },
  { tag: 'SpaceX', posts: 234000, change: '+156%', trending: true },
  { tag: 'AIEthics', posts: 167000, change: '+92%', trending: true },
  { tag: 'BlockchainFin', posts: 54000, change: '+21%', trending: false },
];

export const suggestedUsers = mockUsers.slice(1, 5);

export const analyticsData = {
  engagement: [
    { date: 'Jan', likes: 4200, reposts: 1800, replies: 920, views: 84000 },
    { date: 'Feb', likes: 5800, reposts: 2400, replies: 1240, views: 116000 },
    { date: 'Mar', likes: 7200, reposts: 3100, replies: 1580, views: 144000 },
    { date: 'Apr', likes: 6400, reposts: 2800, replies: 1320, views: 128000 },
    { date: 'May', likes: 9800, reposts: 4200, replies: 2100, views: 196000 },
    { date: 'Jun', likes: 12400, reposts: 5600, replies: 2800, views: 248000 },
    { date: 'Jul', likes: 11200, reposts: 4900, replies: 2450, views: 224000 },
    { date: 'Aug', likes: 15600, reposts: 6800, replies: 3400, views: 312000 },
    { date: 'Sep', likes: 18200, reposts: 7900, replies: 3950, views: 364000 },
    { date: 'Oct', likes: 22400, reposts: 9600, replies: 4800, views: 448000 },
    { date: 'Nov', likes: 19800, reposts: 8400, replies: 4200, views: 396000 },
    { date: 'Dec', likes: 28900, reposts: 12400, replies: 6200, views: 578000 },
  ],
  audienceGrowth: [
    { date: 'Jan', followers: 180000 },
    { date: 'Feb', followers: 195000 },
    { date: 'Mar', followers: 208000 },
    { date: 'Apr', followers: 214000 },
    { date: 'May', followers: 225000 },
    { date: 'Jun', followers: 231000 },
    { date: 'Jul', followers: 238000 },
    { date: 'Aug', followers: 242000 },
    { date: 'Sep', followers: 245000 },
    { date: 'Oct', followers: 247000 },
    { date: 'Nov', followers: 248000 },
    { date: 'Dec', followers: 248500 },
  ],
  topicsReach: [
    { topic: 'AI & Tech', value: 42 },
    { topic: 'Innovation', value: 23 },
    { topic: 'Science', value: 18 },
    { topic: 'Business', value: 10 },
    { topic: 'Other', value: 7 },
  ],
};

export interface MedicineItem {
  id: string;
  name: string;
  category: string;
  stock: number;
  unit: string;
  reorderLevel: number;
  expiryDate: string;
  supplier: string;
  price: number;
  status: 'in_stock' | 'low_stock' | 'out_of_stock' | 'expired';
}

export const medicineInventory: MedicineItem[] = [
  { id: 'm1', name: 'Amoxicillin 500mg', category: 'Antibiotic', stock: 1240, unit: 'Capsules', reorderLevel: 200, expiryDate: '2026-08-15', supplier: 'PharmaCorp', price: 0.45, status: 'in_stock' },
  { id: 'm2', name: 'Metformin 850mg', category: 'Antidiabetic', stock: 89, unit: 'Tablets', reorderLevel: 100, expiryDate: '2026-12-01', supplier: 'MediSupply', price: 0.23, status: 'low_stock' },
  { id: 'm3', name: 'Atorvastatin 20mg', category: 'Cardiovascular', stock: 0, unit: 'Tablets', reorderLevel: 150, expiryDate: '2025-09-30', supplier: 'CardioMed', price: 0.67, status: 'out_of_stock' },
  { id: 'm4', name: 'Lisinopril 10mg', category: 'Antihypertensive', stock: 567, unit: 'Tablets', reorderLevel: 100, expiryDate: '2026-06-20', supplier: 'PharmaCorp', price: 0.18, status: 'in_stock' },
  { id: 'm5', name: 'Sertraline 50mg', category: 'Antidepressant', stock: 234, unit: 'Tablets', reorderLevel: 80, expiryDate: '2024-12-31', supplier: 'NeuroPharma', price: 0.89, status: 'expired' },
  { id: 'm6', name: 'Omeprazole 20mg', category: 'Proton Pump Inhibitor', stock: 892, unit: 'Capsules', reorderLevel: 200, expiryDate: '2027-03-15', supplier: 'GastroMed', price: 0.34, status: 'in_stock' },
  { id: 'm7', name: 'Salbutamol Inhaler', category: 'Bronchodilator', stock: 45, unit: 'Units', reorderLevel: 50, expiryDate: '2026-11-28', supplier: 'RespiCare', price: 8.50, status: 'low_stock' },
  { id: 'm8', name: 'Amlodipine 5mg', category: 'Cardiovascular', stock: 1456, unit: 'Tablets', reorderLevel: 200, expiryDate: '2027-01-10', supplier: 'CardioMed', price: 0.12, status: 'in_stock' },
  { id: 'm9', name: 'Paracetamol 500mg', category: 'Analgesic', stock: 3200, unit: 'Tablets', reorderLevel: 500, expiryDate: '2027-06-30', supplier: 'GeneriMed', price: 0.08, status: 'in_stock' },
  { id: 'm10', name: 'Insulin Glargine', category: 'Antidiabetic', stock: 12, unit: 'Vials', reorderLevel: 20, expiryDate: '2026-04-15', supplier: 'DiabetaCare', price: 45.00, status: 'low_stock' },
];

export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: string;
  condition: string;
  doctor: string;
  appointmentDate: string;
  appointmentTime: string;
  status: 'scheduled' | 'completed' | 'cancelled' | 'in_progress';
  priority: 'low' | 'medium' | 'high' | 'critical';
  avatar: string;
}

export const patients: Patient[] = [
  { id: 'pat1', name: 'James Morrison', age: 54, gender: 'Male', condition: 'Hypertension', doctor: 'Dr. Sarah Chen', appointmentDate: '2025-01-20', appointmentTime: '09:00', status: 'scheduled', priority: 'high', avatar: 'https://i.pravatar.cc/40?img=33' },
  { id: 'pat2', name: 'Lisa Hamilton', age: 38, gender: 'Female', condition: 'Type 2 Diabetes', doctor: 'Dr. Marcus Webb', appointmentDate: '2025-01-20', appointmentTime: '09:30', status: 'in_progress', priority: 'medium', avatar: 'https://i.pravatar.cc/40?img=44' },
  { id: 'pat3', name: 'Robert Chen', age: 67, gender: 'Male', condition: 'Cardiac Arrhythmia', doctor: 'Dr. Sarah Chen', appointmentDate: '2025-01-20', appointmentTime: '10:00', status: 'scheduled', priority: 'critical', avatar: 'https://i.pravatar.cc/40?img=55' },
  { id: 'pat4', name: 'Amara Osei', age: 29, gender: 'Female', condition: 'Asthma', doctor: 'Dr. Alex Nexus', appointmentDate: '2025-01-19', appointmentTime: '14:00', status: 'completed', priority: 'low', avatar: 'https://i.pravatar.cc/40?img=66' },
  { id: 'pat5', name: 'David Kumar', age: 45, gender: 'Male', condition: 'Depression & Anxiety', doctor: 'Dr. Elena Vasquez', appointmentDate: '2025-01-19', appointmentTime: '15:30', status: 'completed', priority: 'medium', avatar: 'https://i.pravatar.cc/40?img=77' },
  { id: 'pat6', name: 'Sophie Williams', age: 72, gender: 'Female', condition: 'Osteoporosis', doctor: 'Dr. Marcus Webb', appointmentDate: '2025-01-21', appointmentTime: '11:00', status: 'scheduled', priority: 'medium', avatar: 'https://i.pravatar.cc/40?img=88' },
  { id: 'pat7', name: 'Miguel Santos', age: 31, gender: 'Male', condition: 'Sports Injury', doctor: 'Dr. Kai Storm', appointmentDate: '2025-01-21', appointmentTime: '13:00', status: 'cancelled', priority: 'low', avatar: 'https://i.pravatar.cc/40?img=22' },
];

export interface LabReport {
  id: string;
  patientName: string;
  testType: string;
  date: string;
  status: 'pending' | 'processing' | 'completed' | 'critical';
  result?: string;
  referenceRange?: string;
  value?: number;
  unit?: string;
  normalMin?: number;
  normalMax?: number;
  aiFlag?: string;
}

export const labReports: LabReport[] = [
  { id: 'lr1', patientName: 'James Morrison', testType: 'Complete Blood Count', date: '2025-01-19', status: 'completed', result: 'Abnormal', referenceRange: '4.5-11.0', value: 14.2, unit: '×10³/µL', normalMin: 4.5, normalMax: 11.0, aiFlag: 'Elevated WBC — possible infection' },
  { id: 'lr2', patientName: 'Lisa Hamilton', testType: 'HbA1c', date: '2025-01-19', status: 'completed', result: 'High', referenceRange: '<5.7%', value: 8.4, unit: '%', normalMin: 4, normalMax: 5.7, aiFlag: 'Poor glycemic control — adjust medication' },
  { id: 'lr3', patientName: 'Robert Chen', testType: 'ECG Analysis', date: '2025-01-20', status: 'critical', result: 'Critical', aiFlag: 'Irregular QRS complex detected — immediate review required' },
  { id: 'lr4', patientName: 'Amara Osei', testType: 'Spirometry', date: '2025-01-18', status: 'completed', result: 'Normal', referenceRange: '>80%', value: 85, unit: '% FEV1', normalMin: 80, normalMax: 100 },
  { id: 'lr5', patientName: 'David Kumar', testType: 'Cortisol Level', date: '2025-01-19', status: 'completed', result: 'Elevated', referenceRange: '6-23 µg/dL', value: 28.5, unit: 'µg/dL', normalMin: 6, normalMax: 23, aiFlag: 'Elevated cortisol consistent with chronic stress' },
  { id: 'lr6', patientName: 'Sophie Williams', testType: 'Bone Density Scan', date: '2025-01-20', status: 'processing' },
  { id: 'lr7', patientName: 'New Patient', testType: 'Lipid Panel', date: '2025-01-20', status: 'pending' },
];

export const calendarEvents = [
  { id: 'e1', title: 'AI Platform Review', date: '2025-01-20', time: '09:00', type: 'meeting', color: '#6C63FF' },
  { id: 'e2', title: 'Team Standup', date: '2025-01-20', time: '10:00', type: 'standup', color: '#00E5A0' },
  { id: 'e3', title: 'Q1 Analytics Report', date: '2025-01-21', time: '14:00', type: 'deadline', color: '#FF6B9D' },
  { id: 'e4', title: 'Investor Presentation', date: '2025-01-22', time: '11:00', type: 'presentation', color: '#FFB800' },
  { id: 'e5', title: 'Security Audit', date: '2025-01-23', time: '09:00', type: 'audit', color: '#FF4D6A' },
  { id: 'e6', title: 'NexusAI v3.0 Launch', date: '2025-01-24', time: '12:00', type: 'launch', color: '#00C9FF' },
  { id: 'e7', title: 'Board Meeting', date: '2025-01-27', time: '15:00', type: 'meeting', color: '#6C63FF' },
];
