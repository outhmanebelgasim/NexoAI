import React from 'react';
import { Check, X, MessageSquare, Clock } from 'lucide-react';
import { GlassCard } from '@/components/ui/GlassCard';
import { GradientButton } from '@/components/ui/GradientButton';

const approvals = [
  { id: 1, title: "Q3 Launch Campaign", author: "Sarah Chen", platform: "LinkedIn", status: "Pending", time: "2 hours ago", content: "We are thrilled to announce our Q3 product roadmap..." },
  { id: 2, title: "Weekly Newsletter", author: "David Kim", platform: "Email", status: "Pending", time: "5 hours ago", content: "Here's what you missed this week in AI marketing..." },
];

export function Approvals() {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-3xl font-bold font-heading mb-2">Workflow Approvals</h1>
          <p className="text-muted-foreground">Review and approve content before it goes live.</p>
        </div>
        <div className="px-3 py-1 bg-orange-500/10 text-orange-500 rounded-full text-sm font-medium border border-orange-500/20">
          2 Pending
        </div>
      </div>

      <div className="space-y-6">
        {approvals.map((item) => (
          <GlassCard key={item.id} className="p-6">
            <div className="flex justify-between items-start mb-4 border-b border-border/50 pb-4">
              <div>
                <h3 className="text-lg font-bold">{item.title}</h3>
                <p className="text-sm text-muted-foreground flex items-center gap-2 mt-1">
                  <span>By {item.author}</span>
                  <span>•</span>
                  <span>For {item.platform}</span>
                  <span>•</span>
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {item.time}</span>
                </p>
              </div>
              <span className="px-2.5 py-1 bg-orange-500/10 text-orange-500 text-xs font-bold uppercase rounded border border-orange-500/20">
                {item.status}
              </span>
            </div>

            <div className="bg-muted/30 p-4 rounded-xl border border-border/50 mb-6">
              <p className="text-sm">{item.content}</p>
            </div>

            <div className="flex justify-between items-center">
              <button className="text-sm text-muted-foreground hover:text-foreground flex items-center gap-2 transition-colors">
                <MessageSquare className="w-4 h-4" /> Add Feedback
              </button>
              
              <div className="flex gap-3">
                <GradientButton variant="outline" className="text-destructive hover:bg-destructive/10 hover:border-destructive/30">
                  <X className="w-4 h-4 mr-2" /> Reject
                </GradientButton>
                <GradientButton>
                  <Check className="w-4 h-4 mr-2" /> Approve & Schedule
                </GradientButton>
              </div>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
