import React, { useState } from 'react';
import { Layers, CheckCircle2, TrendingUp, Archive } from 'lucide-react';
import { GlassCard } from '@/components/ui/GlassCard';
import { GradientButton } from '@/components/ui/GradientButton';

const variants = [
  { id: 'A', content: "🚀 Revolutionize your marketing with NexoAI. Say goodbye to manual content creation and hello to automated growth. Start your free trial today! #NexoAI", tone: "Excited", score: 94, recommended: true },
  { id: 'B', content: "NexoAI provides advanced automation for modern marketing teams. Increase efficiency and ROI with our comprehensive suite of tools. Learn more.", tone: "Professional", score: 88, recommended: false },
  { id: 'C', content: "Stop wasting time writing copy. NexoAI does it for you in seconds. Don't let your competitors get ahead. Sign up now.", tone: "Urgent", score: 82, recommended: false },
];

export function Variants() {
  const [selectedVariant, setSelectedVariant] = useState<string | null>(null);

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-3xl font-bold font-heading mb-2">Content Variants System</h1>
          <p className="text-muted-foreground">Compare and select the best performing version of your content.</p>
        </div>
        <div className="p-3 bg-indigo-500/10 rounded-xl border border-indigo-500/20 text-indigo-500">
          <Layers className="w-6 h-6" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {variants.map((variant) => (
          <GlassCard 
            key={variant.id} 
            className={`p-6 flex flex-col cursor-pointer transition-all ${selectedVariant === variant.id ? 'ring-2 ring-primary shadow-xl shadow-primary/20' : 'hover:border-primary/50'}`}
            onClick={() => setSelectedVariant(variant.id)}
          >
            <div className="flex justify-between items-start mb-4">
              <span className={`text-xl font-bold font-heading ${variant.recommended ? 'text-primary' : ''}`}>Variant {variant.id}</span>
              {variant.recommended && (
                <span className="px-2 py-1 bg-primary/10 text-primary text-xs font-bold uppercase rounded-md border border-primary/20 flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" /> Recommended
                </span>
              )}
            </div>
            
            <p className="text-sm flex-1 mb-6 leading-relaxed">{variant.content}</p>

            <div className="space-y-4">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Tone:</span>
                <span className="font-medium">{variant.tone}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Pred. Engagement:</span>
                <span className={`font-bold ${variant.score > 90 ? 'text-emerald-500' : 'text-foreground'}`}>{variant.score}/100</span>
              </div>
              
              <div className="pt-4 border-t border-border/50 flex gap-2">
                <GradientButton 
                  variant={selectedVariant === variant.id ? 'primary' : 'outline'} 
                  className="flex-1"
                >
                  <CheckCircle2 className="w-4 h-4 mr-2" /> Select
                </GradientButton>
                <GradientButton variant="ghost" className="px-3" title="Archive">
                  <Archive className="w-4 h-4" />
                </GradientButton>
              </div>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
