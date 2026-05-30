import React, { useState } from 'react';
import { Video, Play, FastForward, CheckSquare, Plus } from 'lucide-react';
import { GlassCard } from '@/components/ui/GlassCard';
import { GradientButton } from '@/components/ui/GradientButton';
import { motion } from 'framer-motion';

export function VideoGenerator() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [scriptReady, setScriptReady] = useState(false);

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setScriptReady(true);
      setIsGenerating(false);
    }, 2000);
  };

  const scenes = [
    { id: 1, duration: "3s", type: "Hook", text: "Are you still writing marketing emails by hand? Stop right now.", visual: "Person looking frustrated at laptop, red cross overlay." },
    { id: 2, duration: "5s", type: "Problem", text: "It takes hours, and the open rates are terrible.", visual: "Clock spinning fast, graph going down." },
    { id: 3, duration: "7s", type: "Solution", text: "Meet NexoAI. The futuristic marketing OS that writes high-converting copy in seconds.", visual: "Screen recording of NexoAI dashboard generating content fast." },
    { id: 4, duration: "3s", type: "CTA", text: "Click the link below to get 50% off your first month.", visual: "Text overlay '50% OFF' with animated arrow pointing down." },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold font-heading mb-2">AI Video Script Generator</h1>
          <p className="text-muted-foreground">Generate viral TikTok, Reels, and YouTube Shorts scripts.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-4 space-y-6">
          <GlassCard className="p-6 space-y-4">
            <h3 className="font-semibold text-lg border-b border-border/50 pb-2 mb-4">Script Parameters</h3>
            
            <div>
              <label className="text-sm font-medium mb-1.5 block">Topic / Product</label>
              <input type="text" className="w-full bg-background border border-border rounded-lg p-2.5 text-sm" placeholder="e.g. NexoAI Marketing Tool" />
            </div>

            <div>
              <label className="text-sm font-medium mb-1.5 block">Target Platform</label>
              <select className="w-full bg-background border border-border rounded-lg p-2.5 text-sm">
                <option>TikTok</option>
                <option>Instagram Reels</option>
                <option>YouTube Shorts</option>
              </select>
            </div>

            <div>
              <label className="text-sm font-medium mb-1.5 block">Vibe</label>
              <select className="w-full bg-background border border-border rounded-lg p-2.5 text-sm">
                <option>Energetic & Fast</option>
                <option>Educational</option>
                <option>Storytelling</option>
                <option>Humorous</option>
              </select>
            </div>

            <div>
              <label className="text-sm font-medium mb-1.5 block">Target Duration</label>
              <select className="w-full bg-background border border-border rounded-lg p-2.5 text-sm">
                <option>15-30 Seconds</option>
                <option>30-60 Seconds</option>
                <option>60+ Seconds</option>
              </select>
            </div>

            <GradientButton className="w-full mt-4" onClick={handleGenerate} isLoading={isGenerating}>
              Generate Script & Storyboard
            </GradientButton>
          </GlassCard>
        </div>

        <div className="lg:col-span-8">
          <GlassCard className="p-6 h-full">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-semibold text-lg flex items-center gap-2">
                <Video className="w-5 h-5 text-primary" /> Storyboard Breakdown
              </h3>
              {scriptReady && (
                <div className="flex gap-2">
                  <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium border border-primary/20">
                    Est. Length: 18s
                  </span>
                </div>
              )}
            </div>

            {!scriptReady && !isGenerating ? (
              <div className="h-[400px] flex flex-col items-center justify-center text-muted-foreground border border-dashed border-border rounded-xl bg-muted/20">
                <FastForward className="w-12 h-12 mb-4 opacity-50" />
                <p>Fill out the parameters and generate your viral script.</p>
              </div>
            ) : isGenerating ? (
              <div className="h-[400px] flex flex-col items-center justify-center text-muted-foreground">
                <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin mb-4" />
                <p className="animate-pulse">Analyzing viral trends and writing script...</p>
              </div>
            ) : (
              <div className="space-y-4">
                {scenes.map((scene, index) => (
                  <motion.div 
                    key={scene.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex gap-4 p-4 rounded-xl bg-muted/30 border border-border/50 relative overflow-hidden group hover:border-primary/50 transition-colors"
                  >
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-neon" />
                    
                    <div className="w-24 shrink-0 flex flex-col items-center justify-center bg-background rounded-lg border border-border p-2">
                      <span className="text-xs text-muted-foreground font-medium uppercase">{scene.type}</span>
                      <span className="text-lg font-bold">{scene.duration}</span>
                    </div>

                    <div className="flex-1 space-y-2">
                      <div>
                        <span className="text-xs font-semibold text-primary uppercase tracking-wider">Voiceover</span>
                        <p className="text-sm font-medium">"{scene.text}"</p>
                      </div>
                      <div>
                        <span className="text-xs font-semibold text-blue-400 uppercase tracking-wider">Visuals</span>
                        <p className="text-sm text-muted-foreground">{scene.visual}</p>
                      </div>
                    </div>

                    <div className="shrink-0 flex items-start gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-1.5 hover:bg-background rounded-md text-muted-foreground hover:text-foreground">
                        <CheckSquare className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                ))}

                <button className="w-full py-4 border border-dashed border-border rounded-xl text-muted-foreground hover:text-foreground hover:border-primary/50 hover:bg-primary/5 transition-all flex items-center justify-center gap-2">
                  <Plus className="w-4 h-4" /> Add Custom Scene
                </button>
              </div>
            )}
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
