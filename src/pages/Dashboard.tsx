import React from 'react';
import { Users, FileText, Send, Percent } from 'lucide-react';
import { GlassCard } from '@/components/ui/GlassCard';
import { useAppStore } from '@/store';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export function Dashboard() {
  const { dashboardStats, chartData, user } = useAppStore();

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 bg-card/40 p-6 rounded-2xl border border-border">
        <div>
          <h1 className="text-2xl font-bold font-heading mb-1">Welcome back, {user?.name}</h1>
          <p className="text-muted-foreground">Here is what's happening with your campaigns today.</p>
        </div>
        <div className="flex flex-col items-end">
          <p className="text-sm text-muted-foreground mb-1">AI Quota Usage</p>
          <div className="flex items-center gap-3 w-48">
            <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-neon" 
                style={{ width: `${(user!.quota.used / user!.quota.total) * 100}%` }}
              />
            </div>
            <span className="text-sm font-medium">{Math.round((user!.quota.used / user!.quota.total) * 100)}%</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <GlassCard>
          <div className="flex items-center gap-4">
            <div className="p-3 bg-primary/20 rounded-xl text-primary">
              <FileText className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Generated Content</p>
              <h3 className="text-2xl font-bold">{dashboardStats.contentGenerated.toLocaleString()}</h3>
            </div>
          </div>
        </GlassCard>

        <GlassCard>
          <div className="flex items-center gap-4">
            <div className="p-3 bg-blue-500/20 rounded-xl text-blue-500">
              <Send className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Scheduled Posts</p>
              <h3 className="text-2xl font-bold">{dashboardStats.scheduledPosts.toLocaleString()}</h3>
            </div>
          </div>
        </GlassCard>

        <GlassCard>
          <div className="flex items-center gap-4">
            <div className="p-3 bg-indigo-500/20 rounded-xl text-indigo-500">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Published Posts</p>
              <h3 className="text-2xl font-bold">{dashboardStats.publishedPosts.toLocaleString()}</h3>
            </div>
          </div>
        </GlassCard>

        <GlassCard>
          <div className="flex items-center gap-4">
            <div className="p-3 bg-emerald-500/20 rounded-xl text-emerald-500">
              <Percent className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Avg. Engagement</p>
              <h3 className="text-2xl font-bold">{dashboardStats.engagementRate}%</h3>
            </div>
          </div>
        </GlassCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <GlassCard className="p-6">
          <h3 className="text-lg font-bold mb-6">Audience Growth</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                <XAxis dataKey="name" stroke="#888" tickLine={false} axisLine={false} />
                <YAxis stroke="#888" tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1a1b26', border: '1px solid #2e303a', borderRadius: '8px' }}
                  cursor={{ fill: 'transparent' }}
                />
                <Bar dataKey="engagement" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        <GlassCard className="p-6">
          <h3 className="text-lg font-bold mb-6">Upcoming Campaigns</h3>
          <div className="space-y-4">
            {['Product Launch', 'Summer Sale', 'Webinar Promo', 'Weekly Newsletter'].map((item, i) => (
              <div key={i} className="flex justify-between items-center p-4 rounded-xl bg-muted/30 border border-border/50">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-card border border-border flex items-center justify-center font-bold text-sm">
                    {item.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-medium">{item}</h4>
                    <p className="text-xs text-muted-foreground">Scheduled for {['Tomorrow', 'Next Week', 'Friday', 'Monday'][i]}</p>
                  </div>
                </div>
                <span className="text-xs px-2 py-1 bg-blue-500/10 text-blue-500 rounded border border-blue-500/20">
                  Ready
                </span>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
