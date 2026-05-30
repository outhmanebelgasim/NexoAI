import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  PenTool, 
  Image as ImageIcon, 
  Video, 
  BrainCircuit, 
  Sparkles, 
  Layers, 
  Share2, 
  Calendar, 
  BarChart3, 
  Users, 
  CheckSquare, 
  CreditCard, 
  Settings, 
  ShieldAlert, 
  TerminalSquare 
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

const navItems = [
  { group: 'Overview', items: [
    { name: 'Command Center', icon: TerminalSquare, path: '/command-center' },
    { name: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
  ]},
  { group: 'AI Generators', items: [
    { name: 'Content', icon: PenTool, path: '/generators/content' },
    { name: 'Images', icon: ImageIcon, path: '/generators/image' },
    { name: 'Video Scripts', icon: Video, path: '/generators/video' },
  ]},
  { group: 'Analysis & Optimization', items: [
    { name: 'NLP Analysis', icon: BrainCircuit, path: '/analysis/nlp' },
    { name: 'Suggestions', icon: Sparkles, path: '/analysis/suggestions' },
    { name: 'Variants', icon: Layers, path: '/analysis/variants' },
  ]},
  { group: 'Publishing', items: [
    { name: 'Social Publisher', icon: Share2, path: '/publishing/social' },
    { name: 'Calendar', icon: Calendar, path: '/publishing/calendar' },
  ]},
  { group: 'Management', items: [
    { name: 'Analytics', icon: BarChart3, path: '/management/analytics' },
    { name: 'Team', icon: Users, path: '/management/team' },
    { name: 'Approvals', icon: CheckSquare, path: '/management/approvals' },
    { name: 'Billing', icon: CreditCard, path: '/management/billing' },
  ]},
  { group: 'System', items: [
    { name: 'Settings', icon: Settings, path: '/settings' },
    { name: 'Admin', icon: ShieldAlert, path: '/admin' },
  ]}
];

export function Sidebar() {
  return (
    <aside className="w-64 h-screen border-r border-border glass flex flex-col fixed left-0 top-0 z-40">
      <div className="p-6 flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-gradient-neon flex items-center justify-center text-white font-bold">
          N
        </div>
        <span className="font-heading font-bold text-xl tracking-tight">NexoAI</span>
      </div>
      
      <div className="flex-1 overflow-y-auto py-4 px-3 space-y-6">
        {navItems.map((group, i) => (
          <div key={i}>
            <h3 className="px-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
              {group.group}
            </h3>
            <div className="space-y-1">
              {group.items.map((item, j) => (
                <NavLink
                  key={j}
                  to={item.path}
                  className={({ isActive }) => cn(
                    "flex items-center gap-3 px-3 py-2 rounded-md transition-all duration-200 group text-sm font-medium relative overflow-hidden",
                    isActive ? "text-primary bg-primary/10" : "text-muted-foreground hover:text-foreground hover:bg-muted"
                  )}
                >
                  {({ isActive }) => (
                    <>
                      {isActive && (
                        <motion.div 
                          layoutId="sidebar-active" 
                          className="absolute left-0 top-0 bottom-0 w-1 bg-primary rounded-r-md"
                        />
                      )}
                      <item.icon className={cn("w-4 h-4", isActive ? "text-primary" : "text-muted-foreground group-hover:text-foreground")} />
                      {item.name}
                    </>
                  )}
                </NavLink>
              ))}
            </div>
          </div>
        ))}
      </div>
    </aside>
  );
}
