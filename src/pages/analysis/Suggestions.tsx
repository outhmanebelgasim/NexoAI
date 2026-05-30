import React from 'react';
import { Lightbulb, Check, X, ArrowRight } from 'lucide-react';
import { GlassCard } from '@/components/ui/GlassCard';
import { GradientButton } from '@/components/ui/GradientButton';

const suggestions = [
  { id: 1, type: "Grammar", before: "Its a great time to start.", after: "It's a great time to start.", reason: "Missing apostrophe in contraction." },
  { id: 2, type: "Tone", before: "Buy our product now.", after: "Unlock your potential with our platform today.", reason: "Original is too aggressive. Suggested version is more value-driven." },
  { id: 3, type: "SEO", before: "This tool helps you write fast.", after: "Our AI writing tool accelerates your content marketing.", reason: "Includes high-value keywords 'AI writing tool' and 'content marketing'." },
];

export function Suggestions() {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-3xl font-bold font-heading mb-2">Improvement Suggestions</h1>
          <p className="text-muted-foreground">AI-driven recommendations to enhance your content.</p>
        </div>
      </div>

      <div className="space-y-6">
        {suggestions.map((suggestion) => (
          <GlassCard key={suggestion.id} className="p-0 overflow-hidden">
            <div className="p-4 border-b border-border/50 flex items-center gap-2 bg-muted/20">
              <Lightbulb className="w-4 h-4 text-primary" />
              <span className="font-semibold text-sm">{suggestion.type} Suggestion</span>
            </div>
            
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-4 items-center mb-6">
                <div className="p-4 rounded-xl bg-destructive/10 border border-destructive/20 text-sm">
                  <span className="text-xs font-bold text-destructive uppercase mb-2 block">Original</span>
                  <p className="line-through opacity-70">{suggestion.before}</p>
                </div>
                
                <div className="hidden md:flex justify-center text-muted-foreground">
                  <ArrowRight className="w-5 h-5" />
                </div>

                <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-sm">
                  <span className="text-xs font-bold text-emerald-500 uppercase mb-2 block">Suggested</span>
                  <p>{suggestion.after}</p>
                </div>
              </div>

              <div className="mb-6">
                <p className="text-sm text-muted-foreground"><strong className="text-foreground">AI Reasoning:</strong> {suggestion.reason}</p>
              </div>

              <div className="flex gap-3">
                <GradientButton className="flex-1">
                  <Check className="w-4 h-4 mr-2" /> Accept Change
                </GradientButton>
                <GradientButton variant="outline" className="flex-1">
                  <X className="w-4 h-4 mr-2" /> Ignore
                </GradientButton>
              </div>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
