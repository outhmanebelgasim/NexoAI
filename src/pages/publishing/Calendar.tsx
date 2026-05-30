import React from 'react';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, Clock, MoreHorizontal } from 'lucide-react';
import { GlassCard } from '@/components/ui/GlassCard';

export function Calendar() {
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const dates = Array.from({ length: 35 }, (_, i) => i - 2); // Simple calendar generation

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-3xl font-bold font-heading mb-2">Content Calendar</h1>
          <p className="text-muted-foreground">Drag, drop, and schedule your campaigns across all platforms.</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 bg-muted/50 border border-border p-1 rounded-lg">
            <button className="p-1.5 hover:bg-background rounded-md transition-colors">
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="text-sm font-medium px-2">May 2026</span>
            <button className="p-1.5 hover:bg-background rounded-md transition-colors">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <GlassCard className="p-0 overflow-hidden">
        <div className="grid grid-cols-7 border-b border-border/50 bg-muted/20">
          {days.map((day) => (
            <div key={day} className="py-3 text-center text-xs font-semibold text-muted-foreground uppercase tracking-wider border-r border-border/50 last:border-0">
              {day}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-7 grid-rows-5">
          {dates.map((date, i) => (
            <div 
              key={i} 
              className={`min-h-[120px] p-2 border-r border-b border-border/50 ${date <= 0 || date > 31 ? 'bg-muted/10 text-muted-foreground/30' : 'hover:bg-muted/5 transition-colors'} ${date === 30 ? 'bg-primary/5' : ''}`}
            >
              <div className="flex justify-between items-start mb-2">
                <span className={`text-sm font-medium ${date === 30 ? 'bg-primary text-primary-foreground w-6 h-6 rounded-full flex items-center justify-center' : ''}`}>
                  {date > 0 && date <= 31 ? date : (date <= 0 ? 30 + date : date - 31)}
                </span>
                {date === 30 && <span className="w-2 h-2 rounded-full bg-emerald-500 mt-2 mr-1"></span>}
              </div>
              
              {/* Sample Scheduled Items */}
              {date === 15 && (
                <div className="text-xs p-1.5 mb-1 bg-blue-500/20 text-blue-400 border border-blue-500/30 rounded cursor-pointer hover:bg-blue-500/30">
                  <div className="font-semibold truncate">Q3 Announcement</div>
                  <div className="flex items-center gap-1 mt-1 opacity-80"><Clock className="w-3 h-3" /> 10:00 AM</div>
                </div>
              )}
              {date === 30 && (
                <>
                  <div className="text-xs p-1.5 mb-1 bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded cursor-pointer hover:bg-emerald-500/30">
                    <div className="font-semibold truncate">Summer Sale Promo</div>
                    <div className="flex items-center gap-1 mt-1 opacity-80"><Clock className="w-3 h-3" /> 09:00 AM</div>
                  </div>
                  <div className="text-xs p-1.5 mb-1 bg-purple-500/20 text-purple-400 border border-purple-500/30 rounded cursor-pointer hover:bg-purple-500/30">
                    <div className="font-semibold truncate">Product Update Thread</div>
                    <div className="flex items-center gap-1 mt-1 opacity-80"><Clock className="w-3 h-3" /> 02:30 PM</div>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}
