export const mockUser = {
  name: "Alex Mercer",
  email: "alex@nexomarketing.ai",
  avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704d",
  plan: "Enterprise",
  quota: {
    used: 42500,
    total: 100000,
  },
  role: "Super Admin",
};

export const mockDashboardStats = {
  contentGenerated: 1248,
  scheduledPosts: 45,
  publishedPosts: 892,
  engagementRate: 4.8,
  aiScore: 94,
  monthlyGrowth: 28.5,
};

export const mockChartData = [
  { name: "Jan", engagement: 4000, reach: 2400 },
  { name: "Feb", engagement: 3000, reach: 1398 },
  { name: "Mar", engagement: 2000, reach: 9800 },
  { name: "Apr", engagement: 2780, reach: 3908 },
  { name: "May", engagement: 1890, reach: 4800 },
  { name: "Jun", engagement: 2390, reach: 3800 },
  { name: "Jul", engagement: 3490, reach: 4300 },
];

export const mockNotifications = [
  { id: 1, title: "Campaign Approved", message: "Summer sale campaign was approved by Sarah.", time: "10m ago", type: "success" },
  { id: 2, title: "Post Failed", message: "Instagram post failed to publish. Retry pending.", time: "1h ago", type: "error" },
  { id: 3, title: "AI Model Updated", message: "NLP model updated to version 4.5. Enjoy better copy!", time: "2h ago", type: "info" },
];
