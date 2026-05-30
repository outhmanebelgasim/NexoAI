import React, { useState } from 'react';
import { Image as ImageIcon, Sparkles, Download, Maximize2 } from 'lucide-react';
import { GlassCard } from '@/components/ui/GlassCard';
import { GradientButton } from '@/components/ui/GradientButton';
import { motion } from 'framer-motion';

export function ImageGenerator() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedImages, setGeneratedImages] = useState<string[]>([]);

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setGeneratedImages([
        "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?w=800&q=80",
        "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&q=80",
        "https://images.unsplash.com/photo-1633519807530-5b128521bc08?w=800&q=80",
        "https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?w=800&q=80",
      ]);
      setIsGenerating(false);
    }, 2500);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold font-heading mb-2">AI Image Generator</h1>
          <p className="text-muted-foreground">Generate stunning visuals for your marketing campaigns.</p>
        </div>
      </div>

      <GlassCard className="p-6 mb-8">
        <div className="flex flex-col md:flex-row gap-4 items-end">
          <div className="flex-1 w-full space-y-1.5">
            <label className="text-sm font-medium">Describe the image you want</label>
            <div className="relative">
              <input 
                type="text" 
                className="w-full bg-background border border-border rounded-lg pl-4 pr-12 py-3 text-sm focus:ring-2 focus:ring-primary focus:outline-none"
                placeholder="A futuristic city with flying cars, cyberpunk style, neon lights, 4k resolution..."
              />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-muted-foreground hover:text-primary transition-colors">
                <Sparkles className="w-5 h-5" />
              </button>
            </div>
          </div>
          
          <div className="w-full md:w-48 space-y-1.5">
            <label className="text-sm font-medium">Style</label>
            <select className="w-full bg-background border border-border rounded-lg p-3 text-sm focus:ring-2 focus:ring-primary focus:outline-none">
              <option>Cyberpunk</option>
              <option>Photorealistic</option>
              <option>3D Render</option>
              <option>Minimalist</option>
              <option>Anime</option>
            </select>
          </div>

          <div className="w-full md:w-48 space-y-1.5">
            <label className="text-sm font-medium">Aspect Ratio</label>
            <select className="w-full bg-background border border-border rounded-lg p-3 text-sm focus:ring-2 focus:ring-primary focus:outline-none">
              <option>16:9 (Landscape)</option>
              <option>1:1 (Square)</option>
              <option>9:16 (Portrait)</option>
            </select>
          </div>

          <GradientButton 
            className="w-full md:w-auto h-[46px] px-8" 
            onClick={handleGenerate}
            isLoading={isGenerating}
          >
            Generate
          </GradientButton>
        </div>
      </GlassCard>

      <div className="space-y-4">
        <h3 className="font-semibold text-lg flex items-center gap-2">
          <ImageIcon className="w-5 h-5 text-primary" /> Generated Gallery
        </h3>
        
        {isGenerating ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="aspect-video bg-muted/50 rounded-xl animate-pulse flex items-center justify-center border border-border/50">
                <ImageIcon className="w-8 h-8 text-muted-foreground/30" />
              </div>
            ))}
          </div>
        ) : generatedImages.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {generatedImages.map((src, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                className="group relative aspect-video rounded-xl overflow-hidden border border-border/50"
              >
                <img src={src} alt="Generated" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3 backdrop-blur-sm">
                  <button className="p-2 bg-white/10 hover:bg-primary rounded-full text-white transition-colors backdrop-blur-md">
                    <Maximize2 className="w-4 h-4" />
                  </button>
                  <button className="p-2 bg-white/10 hover:bg-primary rounded-full text-white transition-colors backdrop-blur-md">
                    <Download className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="h-64 rounded-2xl border border-dashed border-border flex flex-col items-center justify-center text-muted-foreground">
            <ImageIcon className="w-12 h-12 mb-4 opacity-50" />
            <p>Your generated images will appear here.</p>
          </div>
        )}
      </div>
    </div>
  );
}
