import React from 'react';
import { ShieldAlert, Server, Activity, AlertTriangle, Cpu } from 'lucide-react';
import { GlassCard } from '@/components/ui/GlassCard';

export function Admin() {
  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-3xl font-bold font-heading mb-2 flex items-center gap-3">
            <ShieldAlert className="w-8 h-8 text-destructive" />
            Super Admin Console
          </h1>
          <p className="text-muted-foreground">System-level controls and platform health monitoring.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <GlassCard className="border-l-4 border-l-destructive">
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-sm text-muted-foreground">Active Incidents</p>
              <h3 className="text-2xl font-bold mt-1 text-destructive">0</h3>
            </div>
            <div className="p-2 bg-destructive/10 rounded-lg text-destructive">
              <AlertTriangle className="w-5 h-5" />
            </div>
          </div>
        </GlassCard>

        <GlassCard className="border-l-4 border-l-emerald-500">
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-sm text-muted-foreground">API Health</p>
              <h3 className="text-2xl font-bold mt-1 text-emerald-500">99.99%</h3>
            </div>
            <div className="p-2 bg-emerald-500/10 rounded-lg text-emerald-500">
              <Activity className="w-5 h-5" />
            </div>
          </div>
        </GlassCard>

        <GlassCard className="border-l-4 border-l-blue-500">
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-sm text-muted-foreground">Total Users</p>
              <h3 className="text-2xl font-bold mt-1">124.5K</h3>
            </div>
            <div className="p-2 bg-blue-500/10 rounded-lg text-blue-500">
              <Server className="w-5 h-5" />
            </div>
          </div>
        </GlassCard>

        <GlassCard className="border-l-4 border-l-purple-500">
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-sm text-muted-foreground">GPU Utilization</p>
              <h3 className="text-2xl font-bold mt-1">78%</h3>
            </div>
            <div className="p-2 bg-purple-500/10 rounded-lg text-purple-500">
              <Cpu className="w-5 h-5" />
            </div>
          </div>
        </GlassCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        <GlassCard className="p-6 bg-destructive/5 border-destructive/20">
          <h3 className="text-lg font-bold mb-4 text-destructive flex items-center gap-2">
            <AlertTriangle className="w-5 h-5" /> Danger Zone
          </h3>
          <p className="text-sm text-muted-foreground mb-6">These actions affect the global state of the platform. Use with extreme caution.</p>
          
          <div className="space-y-4">
            <div className="flex justify-between items-center p-4 border border-destructive/20 rounded-lg bg-background">
              <div>
                <p className="font-bold text-sm">Purge Cache</p>
                <p className="text-xs text-muted-foreground">Clears global Redis cache</p>
              </div>
              <button className="px-4 py-2 bg-destructive/10 text-destructive hover:bg-destructive hover:text-white rounded-md text-sm font-medium transition-colors border border-destructive/20">
                Purge
              </button>
            </div>
            <div className="flex justify-between items-center p-4 border border-destructive/20 rounded-lg bg-background">
              <div>
                <p className="font-bold text-sm">Maintenance Mode</p>
                <p className="text-xs text-muted-foreground">Locks out all non-admin users</p>
              </div>
              <button className="px-4 py-2 bg-destructive/10 text-destructive hover:bg-destructive hover:text-white rounded-md text-sm font-medium transition-colors border border-destructive/20">
                Enable
              </button>
            </div>
          </div>
        </GlassCard>

        <GlassCard className="p-6">
          <h3 className="text-lg font-bold mb-4">System Logs (Live)</h3>
          <div className="bg-[#0d1117] rounded-xl p-4 font-mono text-xs text-muted-foreground h-[250px] overflow-y-auto border border-border shadow-inner">
            <p><span className="text-blue-400">[INFO]</span> 2026-05-30T16:21:00Z - NLP Model v4.5 loaded successfully.</p>
            <p><span className="text-blue-400">[INFO]</span> 2026-05-30T16:21:05Z - Worker 42 initialized.</p>
            <p><span className="text-yellow-400">[WARN]</span> 2026-05-30T16:21:12Z - High latency on external API (Twitter).</p>
            <p><span className="text-blue-400">[INFO]</span> 2026-05-30T16:22:00Z - DB Backup completed (14.2GB).</p>
            <p><span className="text-blue-400">[INFO]</span> 2026-05-30T16:22:34Z - User 'alex@nexomarketing.ai' logged in.</p>
            <p className="animate-pulse">_</p>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
