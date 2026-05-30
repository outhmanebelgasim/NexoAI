import React, { useState } from 'react';
import { Sparkles, Copy, Save, RefreshCw, CheckCircle2 } from 'lucide-react';
import { GlassCard } from '@/components/ui/GlassCard';
import { GradientButton } from '@/components/ui/GradientButton';

export function ContentGenerator() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedText, setGeneratedText] = useState("");

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setGeneratedText("🚀 The future of AI Marketing is here! Discover how NexoAI is revolutionizing the way brands communicate with their audiences. From automated content generation to advanced NLP analysis, we've got you covered. #AI #Marketing #SaaS #Growth");
      setIsGenerating(false);
    }, 1500);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold font-heading mb-2">AI Content Generator</h1>
          <p className="text-muted-foreground">Craft high-converting copy for any platform in seconds.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Input Section */}
        <div className="lg:col-span-1 space-y-6">
          <GlassCard className="p-6 space-y-4">
            <div>
              <label className="text-sm font-medium mb-1.5 block">What do you want to write about?</label>
              <textarea 
                className="w-full bg-background border border-border rounded-lg p-3 text-sm focus:ring-2 focus:ring-primary focus:outline-none min-h-[120px] resize-none"
                placeholder="e.g., A promotional post about our new AI features..."
              />
            </div>
            
            <div>
              <label className="text-sm font-medium mb-1.5 block">Content Type</label>
              <select className="w-full bg-background border border-border rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-primary focus:outline-none">
                <option>Social Media Post</option>
                <option>Blog Article</option>
                <option>Marketing Email</option>
                <option>Ad Copy</option>
                <option>LinkedIn Post</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium mb-1.5 block">Tone</label>
                <select className="w-full bg-background border border-border rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-primary focus:outline-none">
                  <option>Professional</option>
                  <option>Excited</option>
                  <option>Urgent</option>
                  <option>Informative</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium mb-1.5 block">Length</label>
                <select className="w-full bg-background border border-border rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-primary focus:outline-none">
                  <option>Short</option>
                  <option>Medium</option>
                  <option>Long</option>
                </select>
              </div>
            </div>

            <GradientButton 
              className="w-full mt-4" 
              onClick={handleGenerate}
              isLoading={isGenerating}
            >
              {!isGenerating && <Sparkles className="w-4 h-4 mr-2" />}
              Generate Content
            </GradientButton>
          </GlassCard>
        </div>

        {/* Output Section */}
        <div className="lg:col-span-2">
          <GlassCard className="p-6 h-full flex flex-col">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-semibold flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-primary" /> Generated Output
              </h3>
              {generatedText && (
                <div className="flex gap-2">
                  <button className="p-2 hover:bg-muted rounded-md text-muted-foreground transition-colors" title="Copy">
                    <Copy className="w-4 h-4" />
                  </button>
                  <button className="p-2 hover:bg-muted rounded-md text-muted-foreground transition-colors" title="Save Draft">
                    <Save className="w-4 h-4" />
                  </button>
                  <button className="p-2 hover:bg-muted rounded-md text-muted-foreground transition-colors" title="Regenerate">
                    <RefreshCw className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>

            <div className="flex-1 bg-muted/30 border border-border/50 rounded-xl p-6 relative">
              {isGenerating ? (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-muted-foreground">
                  <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin mb-4" />
                  <p className="animate-pulse">AI is crafting your message...</p>
                </div>
              ) : generatedText ? (
                <div className="space-y-6">
                  <p className="text-lg leading-relaxed whitespace-pre-wrap">{generatedText}</p>
                  
                  {/* Analysis Badges */}
                  <div className="flex flex-wrap gap-3 pt-6 border-t border-border/50">
                    <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/10 text-emerald-500 text-xs font-medium border border-emerald-500/20">
                      <CheckCircle2 className="w-3.5 h-3.5" /> AI Score: 98/100
                    </div>
                    <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-blue-500/10 text-blue-500 text-xs font-medium border border-blue-500/20">
                      <CheckCircle2 className="w-3.5 h-3.5" /> SEO Optimized
                    </div>
                    <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-purple-500/10 text-purple-500 text-xs font-medium border border-purple-500/20">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Tone: Excited
                    </div>
                  </div>
                </div>
              ) : (
                <div className="absolute inset-0 flex items-center justify-center text-muted-foreground text-sm">
                  Your generated content will appear here.
                </div>
              )}
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
