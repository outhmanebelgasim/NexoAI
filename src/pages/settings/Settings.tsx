import React from 'react';
import { User, Bell, Shield, Key, Globe, Paintbrush } from 'lucide-react';
import { GlassCard } from '@/components/ui/GlassCard';
import { GradientButton } from '@/components/ui/GradientButton';

export function Settings() {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-3xl font-bold font-heading mb-2">Settings</h1>
          <p className="text-muted-foreground">Manage your account preferences and application settings.</p>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        <div className="w-full md:w-64 space-y-1">
          {[
            { name: "Profile", icon: User, active: true },
            { name: "Notifications", icon: Bell },
            { name: "Security", icon: Shield },
            { name: "API Keys", icon: Key },
            { name: "Workspace", icon: Globe },
            { name: "Appearance", icon: Paintbrush },
          ].map((item, i) => (
            <button 
              key={i}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                item.active 
                  ? 'bg-primary/10 text-primary border border-primary/20' 
                  : 'text-muted-foreground hover:bg-muted/50 hover:text-foreground'
              }`}
            >
              <item.icon className="w-4 h-4" />
              {item.name}
            </button>
          ))}
        </div>

        <div className="flex-1 space-y-6">
          <GlassCard className="p-6">
            <h3 className="text-lg font-bold mb-6 border-b border-border/50 pb-4">Personal Information</h3>
            
            <div className="space-y-4 max-w-md">
              <div className="flex items-center gap-4 mb-6">
                <img src="https://i.pravatar.cc/150?u=a042581f4e29026704d" alt="Profile" className="w-16 h-16 rounded-full border-2 border-primary/20" />
                <GradientButton variant="outline" size="sm">Change Avatar</GradientButton>
              </div>

              <div>
                <label className="text-sm font-medium mb-1.5 block">Full Name</label>
                <input type="text" className="w-full bg-background border border-border rounded-lg p-2.5 text-sm" defaultValue="Alex Mercer" />
              </div>
              
              <div>
                <label className="text-sm font-medium mb-1.5 block">Email Address</label>
                <input type="email" className="w-full bg-background border border-border rounded-lg p-2.5 text-sm" defaultValue="alex@nexomarketing.ai" />
              </div>

              <div>
                <label className="text-sm font-medium mb-1.5 block">Job Title</label>
                <input type="text" className="w-full bg-background border border-border rounded-lg p-2.5 text-sm" defaultValue="Head of Growth" />
              </div>

              <div className="pt-4">
                <GradientButton>Save Changes</GradientButton>
              </div>
            </div>
          </GlassCard>

          <GlassCard className="p-6">
            <h3 className="text-lg font-bold mb-6 border-b border-border/50 pb-4">Preferences</h3>
            
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">AI Suggestions</p>
                  <p className="text-sm text-muted-foreground">Receive real-time NLP suggestions while typing.</p>
                </div>
                <div className="w-10 h-6 bg-primary rounded-full relative cursor-pointer shadow-[0_0_10px_rgba(139,92,246,0.3)]">
                  <div className="absolute right-1 top-1 bg-white w-4 h-4 rounded-full"></div>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Auto-save Drafts</p>
                  <p className="text-sm text-muted-foreground">Automatically save generated content to your library.</p>
                </div>
                <div className="w-10 h-6 bg-primary rounded-full relative cursor-pointer shadow-[0_0_10px_rgba(139,92,246,0.3)]">
                  <div className="absolute right-1 top-1 bg-white w-4 h-4 rounded-full"></div>
                </div>
              </div>
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
