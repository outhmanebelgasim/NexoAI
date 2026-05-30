import React from 'react';
import { Share2, Image as ImageIcon, Hash, Link as LinkIcon, Send } from 'lucide-react';
import { GlassCard } from '@/components/ui/GlassCard';
import { GradientButton } from '@/components/ui/GradientButton';

export function SocialPublisher() {
  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-3xl font-bold font-heading mb-2">Multi-Platform Publisher</h1>
          <p className="text-muted-foreground">Draft and publish content across all your social channels.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-6">
          <GlassCard className="p-6 space-y-6">
            <div>
              <label className="text-sm font-medium mb-3 block">Select Platforms</label>
              <div className="flex flex-wrap gap-3">
                {['LinkedIn', 'Twitter', 'Instagram', 'Facebook', 'TikTok'].map((platform, i) => (
                  <button 
                    key={platform}
                    className={`px-4 py-2 rounded-lg border text-sm font-medium transition-all ${
                      i < 2 
                        ? 'bg-primary/20 border-primary text-primary' 
                        : 'bg-background border-border text-muted-foreground hover:border-primary/50'
                    }`}
                  >
                    {platform}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-sm font-medium mb-1.5 block flex justify-between">
                <span>Post Content</span>
                <span className="text-xs text-muted-foreground">124 / 280 (Twitter)</span>
              </label>
              <textarea 
                className="w-full bg-background border border-border rounded-lg p-3 text-sm focus:ring-2 focus:ring-primary focus:outline-none min-h-[160px] resize-none"
                defaultValue="Excited to announce the launch of NexoAI 4.0! 🚀 We've completely redesigned the engine for 10x faster generation and deeper NLP insights. Try it out today."
              />
              
              <div className="flex gap-2 mt-2">
                <button className="p-2 bg-muted/50 hover:bg-muted border border-border rounded-lg text-muted-foreground transition-colors" title="Add Media">
                  <ImageIcon className="w-4 h-4" />
                </button>
                <button className="p-2 bg-muted/50 hover:bg-muted border border-border rounded-lg text-muted-foreground transition-colors" title="Add Hashtags">
                  <Hash className="w-4 h-4" />
                </button>
                <button className="p-2 bg-muted/50 hover:bg-muted border border-border rounded-lg text-muted-foreground transition-colors" title="Add Link">
                  <LinkIcon className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="pt-4 border-t border-border/50 flex gap-4">
              <GradientButton className="flex-1">
                <Send className="w-4 h-4 mr-2" /> Publish Now
              </GradientButton>
              <GradientButton variant="secondary" className="flex-1">
                Schedule
              </GradientButton>
            </div>
          </GlassCard>
        </div>

        <div className="space-y-6">
          <GlassCard className="p-6 bg-card/40">
            <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
              <Share2 className="w-5 h-5 text-primary" /> Live Previews
            </h3>
            
            <div className="space-y-6">
              {/* LinkedIn Preview */}
              <div className="bg-white text-black p-4 rounded-xl shadow-lg border border-gray-200">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-gray-200 rounded-full"></div>
                  <div>
                    <p className="font-bold text-sm leading-none">NexoAI</p>
                    <p className="text-xs text-gray-500 mt-1">1M Followers • Just now</p>
                  </div>
                </div>
                <p className="text-sm whitespace-pre-wrap">Excited to announce the launch of NexoAI 4.0! 🚀 We've completely redesigned the engine for 10x faster generation and deeper NLP insights. Try it out today.</p>
              </div>

              {/* Twitter Preview */}
              <div className="bg-black text-white p-4 rounded-xl shadow-lg border border-gray-800">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-gray-800 rounded-full"></div>
                  <div>
                    <p className="font-bold text-sm leading-none flex items-center gap-1">NexoAI <span className="text-blue-400">☑</span></p>
                    <p className="text-xs text-gray-500 mt-0.5">@nexoai • 1m</p>
                  </div>
                </div>
                <p className="text-sm whitespace-pre-wrap">Excited to announce the launch of NexoAI 4.0! 🚀 We've completely redesigned the engine for 10x faster generation and deeper NLP insights. Try it out today.</p>
              </div>
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
