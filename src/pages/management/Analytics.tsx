import React from 'react';
import { GlassCard } from '@/components/ui/GlassCard';
import { useAppStore } from '@/store';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { Download, TrendingUp, Users, Eye, MousePointerClick } from 'lucide-react';
import { GradientButton } from '@/components/ui/GradientButton';

export function Analytics() {
  const { chartData } = useAppStore();

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-3xl font-bold font-heading mb-2">Advanced Analytics</h1>
          <p className="text-muted-foreground">Deep dive into your content performance and AI ROI.</p>
        </div>
        <GradientButton variant="outline">
          <Download className="w-4 h-4 mr-2" /> Export Report
        </GradientButton>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <GlassCard className="p-6">
          <div className="flex justify-between items-start mb-4">
            <p className="text-sm text-muted-foreground font-medium">Total Impressions</p>
            <Eye className="w-4 h-4 text-primary" />
          </div>
          <h3 className="text-3xl font-bold mb-1">1.2M</h3>
          <p className="text-xs text-emerald-500 flex items-center gap-1"><TrendingUp className="w-3 h-3" /> +24% this month</p>
        </GlassCard>

        <GlassCard className="p-6">
          <div className="flex justify-between items-start mb-4">
            <p className="text-sm text-muted-foreground font-medium">Engagement Rate</p>
            <Users className="w-4 h-4 text-blue-500" />
          </div>
          <h3 className="text-3xl font-bold mb-1">4.8%</h3>
          <p className="text-xs text-emerald-500 flex items-center gap-1"><TrendingUp className="w-3 h-3" /> +1.2% this month</p>
        </GlassCard>

        <GlassCard className="p-6">
          <div className="flex justify-between items-start mb-4">
            <p className="text-sm text-muted-foreground font-medium">Click-Through Rate</p>
            <MousePointerClick className="w-4 h-4 text-indigo-500" />
          </div>
          <h3 className="text-3xl font-bold mb-1">2.1%</h3>
          <p className="text-xs text-emerald-500 flex items-center gap-1"><TrendingUp className="w-3 h-3" /> +0.5% this month</p>
        </GlassCard>

        <GlassCard className="p-6">
          <div className="flex justify-between items-start mb-4">
            <p className="text-sm text-muted-foreground font-medium">AI Content ROI</p>
            <TrendingUp className="w-4 h-4 text-emerald-500" />
          </div>
          <h3 className="text-3xl font-bold mb-1">345%</h3>
          <p className="text-xs text-muted-foreground flex items-center gap-1">Estimated value generated</p>
        </GlassCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <GlassCard className="p-6">
          <h3 className="text-lg font-bold mb-6">Audience Engagement Trends</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorEngagement" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                <XAxis dataKey="name" stroke="#888" tickLine={false} axisLine={false} />
                <YAxis stroke="#888" tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ backgroundColor: '#1a1b26', border: '1px solid #2e303a', borderRadius: '8px' }} />
                <Area type="monotone" dataKey="engagement" stroke="#8b5cf6" fillOpacity={1} fill="url(#colorEngagement)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        <GlassCard className="p-6">
          <h3 className="text-lg font-bold mb-6">Platform Performance</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData.slice(0, 4)}>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                <XAxis dataKey="name" stroke="#888" tickLine={false} axisLine={false} />
                <YAxis stroke="#888" tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ backgroundColor: '#1a1b26', border: '1px solid #2e303a', borderRadius: '8px' }} cursor={{ fill: 'transparent' }} />
                <Bar dataKey="reach" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
