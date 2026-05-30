import React from 'react';
import { motion } from 'framer-motion';
import { Activity, Brain, Globe, TrendingUp, Zap, Server } from 'lucide-react';
import { GlassCard } from '@/components/ui/GlassCard';
import { useAppStore } from '@/store';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export function CommandCenter() {
  const { dashboardStats, chartData } = useAppStore();

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold font-heading mb-2">AI Command Center</h1>
          <p className="text-muted-foreground">Global overview of your AI operations and system health.</p>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
          </span>
          <span className="text-emerald-500 font-medium">All Systems Operational</span>
        </div>
      </div>

      {/* Hero Stats Matrix */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <GlassCard className="border-l-4 border-l-primary">
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-sm text-muted-foreground">Active AI Workers</p>
              <h3 className="text-2xl font-bold mt-1">1,024</h3>
            </div>
            <div className="p-2 bg-primary/20 rounded-lg text-primary">
              <Server className="w-5 h-5" />
            </div>
          </div>
          <div className="text-xs text-emerald-500 flex items-center gap-1">
            <TrendingUp className="w-3 h-3" /> +12% from last hour
          </div>
        </GlassCard>

        <GlassCard className="border-l-4 border-l-blue-500">
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-sm text-muted-foreground">NLP Tasks Processed</p>
              <h3 className="text-2xl font-bold mt-1">84.2K</h3>
            </div>
            <div className="p-2 bg-blue-500/20 rounded-lg text-blue-500">
              <Brain className="w-5 h-5" />
            </div>
          </div>
          <div className="text-xs text-emerald-500 flex items-center gap-1">
            <TrendingUp className="w-3 h-3" /> 99.9% accuracy rate
          </div>
        </GlassCard>

        <GlassCard className="border-l-4 border-l-indigo-500">
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-sm text-muted-foreground">Global Reach</p>
              <h3 className="text-2xl font-bold mt-1">2.4M</h3>
            </div>
            <div className="p-2 bg-indigo-500/20 rounded-lg text-indigo-500">
              <Globe className="w-5 h-5" />
            </div>
          </div>
          <div className="text-xs text-emerald-500 flex items-center gap-1">
            <TrendingUp className="w-3 h-3" /> Across 45 platforms
          </div>
        </GlassCard>

        <GlassCard className="border-l-4 border-l-orange-500">
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-sm text-muted-foreground">System Load</p>
              <h3 className="text-2xl font-bold mt-1">42%</h3>
            </div>
            <div className="p-2 bg-orange-500/20 rounded-lg text-orange-500">
              <Activity className="w-5 h-5" />
            </div>
          </div>
          <div className="text-xs text-muted-foreground flex items-center gap-1">
            Optimal performance
          </div>
        </GlassCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <GlassCard className="lg:col-span-2 p-6">
          <h3 className="text-lg font-bold mb-6">Real-time Performance Metrics</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                <XAxis dataKey="name" stroke="#888" tickLine={false} axisLine={false} />
                <YAxis stroke="#888" tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1a1b26', border: '1px solid #2e303a', borderRadius: '8px' }}
                />
                <Line type="monotone" dataKey="engagement" stroke="#8b5cf6" strokeWidth={3} dot={false} />
                <Line type="monotone" dataKey="reach" stroke="#3b82f6" strokeWidth={3} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        <GlassCard className="p-6 flex flex-col">
          <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
            <Zap className="w-5 h-5 text-yellow-500" /> Live AI Activity
          </h3>
          <div className="flex-1 space-y-4 overflow-y-auto pr-2">
            {[1, 2, 3, 4, 5].map((i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="flex gap-3 pb-4 border-b border-border/50 last:border-0"
              >
                <div className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center shrink-0">
                  <Brain className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-sm font-medium">Generated SEO Blog Post</p>
                  <p className="text-xs text-muted-foreground">Topic: Future of AI in Marketing</p>
                  <p className="text-xs text-primary mt-1">0.4s processing time</p>
                </div>
              </motion.div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
