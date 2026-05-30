import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, ArrowRight } from 'lucide-react';
import { GlassCard } from '@/components/ui/GlassCard';
import { GradientButton } from '@/components/ui/GradientButton';
import { NeonInput } from '@/components/ui/NeonInput';

export function Login() {
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/command-center');
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center relative overflow-hidden p-4">
      {/* Background decorations */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-purple-600/20 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-blue-600/20 blur-[120px] rounded-full pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md z-10"
      >
        <GlassCard className="p-8">
          <div className="text-center mb-8">
            <div className="w-12 h-12 rounded-xl bg-gradient-neon flex items-center justify-center text-white font-bold text-2xl mx-auto mb-4 shadow-lg shadow-primary/30">
              N
            </div>
            <h2 className="text-3xl font-bold font-heading mb-2">Welcome Back</h2>
            <p className="text-muted-foreground">Sign in to your NexoAI workspace</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1">
              <label className="text-sm font-medium pl-1">Email</label>
              <NeonInput 
                type="email" 
                placeholder="alex@example.com" 
                icon={<Mail className="w-4 h-4" />}
                required
              />
            </div>
            
            <div className="space-y-1">
              <div className="flex justify-between pl-1 pr-1">
                <label className="text-sm font-medium">Password</label>
                <a href="#" className="text-xs text-primary hover:underline">Forgot password?</a>
              </div>
              <NeonInput 
                type="password" 
                placeholder="••••••••" 
                icon={<Lock className="w-4 h-4" />}
                required
              />
            </div>

            <GradientButton type="submit" className="w-full mt-6 group">
              Sign In 
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </GradientButton>
          </form>

          <div className="mt-8 text-center text-sm text-muted-foreground">
            Don't have an account? <a href="#" className="text-primary hover:underline font-medium">Request early access</a>
          </div>
        </GlassCard>
      </motion.div>
    </div>
  );
}
