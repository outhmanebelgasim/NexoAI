import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles, Zap, Globe, LayoutDashboard, TerminalSquare } from 'lucide-react';
import { GradientButton } from '@/components/ui/GradientButton';
import { GlassCard } from '@/components/ui/GlassCard';

export function Landing() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-purple-600/20 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-blue-600/20 blur-[120px] rounded-full pointer-events-none" />

      {/* Navbar */}
      <nav className="border-b border-border/50 glass sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-neon flex items-center justify-center text-white font-bold">
              N
            </div>
            <span className="font-heading font-bold text-xl tracking-tight">NexoAI</span>
          </div>
          <div className="hidden md:flex gap-8 text-sm font-medium text-muted-foreground">
            <a href="#features" className="hover:text-foreground transition-colors">Features</a>
            <a href="#workflow" className="hover:text-foreground transition-colors">Workflow</a>
            <a href="#pricing" className="hover:text-foreground transition-colors">Pricing</a>
          </div>
          <div className="flex gap-4">
            <GradientButton variant="ghost" onClick={() => navigate('/login')}>Sign In</GradientButton>
            <GradientButton onClick={() => navigate('/login')}>Get Started</GradientButton>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-6 pt-24 pb-32 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm mb-8">
            <Sparkles className="w-4 h-4" />
            <span>NexoAI 4.0 is now available</span>
          </div>
          
          <h1 className="text-6xl md:text-8xl font-bold font-heading leading-tight mb-8">
            The futuristic <span className="text-transparent bg-clip-text bg-gradient-neon">AI Marketing OS</span>
          </h1>
          
          <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">
            Generate, analyze, and publish high-converting content across all platforms with our advanced AI suite.
          </p>
          
          <div className="flex justify-center gap-4">
            <GradientButton size="lg" onClick={() => navigate('/login')} className="text-lg px-8">
              Start Free Trial
            </GradientButton>
            <GradientButton variant="outline" size="lg" className="text-lg px-8">
              Book Demo
            </GradientButton>
          </div>
        </motion.div>

        {/* Demo Cards Section */}
        <div className="mt-32 grid md:grid-cols-3 gap-8 text-left">
          <GlassCard hoverEffect>
            <TerminalSquare className="w-8 h-8 text-primary mb-4" />
            <h3 className="text-xl font-bold mb-2">AI Content Generator</h3>
            <p className="text-muted-foreground">Generate SEO-optimized blog posts, social media copy, and email campaigns in seconds.</p>
          </GlassCard>
          
          <GlassCard hoverEffect>
            <LayoutDashboard className="w-8 h-8 text-blue-500 mb-4" />
            <h3 className="text-xl font-bold mb-2">Advanced Analytics</h3>
            <p className="text-muted-foreground">Track engagement, predict virality, and analyze tone with our NLP engines.</p>
          </GlassCard>
          
          <GlassCard hoverEffect>
            <Globe className="w-8 h-8 text-indigo-500 mb-4" />
            <h3 className="text-xl font-bold mb-2">Multi-Platform Publishing</h3>
            <p className="text-muted-foreground">Schedule and auto-publish content directly to LinkedIn, Twitter, Instagram, and more.</p>
          </GlassCard>
        </div>
      </main>
    </div>
  );
}
