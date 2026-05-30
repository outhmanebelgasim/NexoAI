import React from 'react';
import { CreditCard, CheckCircle2, Zap } from 'lucide-react';
import { GlassCard } from '@/components/ui/GlassCard';
import { GradientButton } from '@/components/ui/GradientButton';
import { useAppStore } from '@/store';

export function Billing() {
  const { user } = useAppStore();

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-3xl font-bold font-heading mb-2">Billing & Subscriptions</h1>
          <p className="text-muted-foreground">Manage your plan, payment methods, and invoices.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <GlassCard className="lg:col-span-2 p-6 flex flex-col justify-between border-l-4 border-l-primary bg-gradient-to-br from-card to-card/50">
          <div>
            <div className="flex justify-between items-start mb-4">
              <div>
                <p className="text-sm text-muted-foreground font-medium uppercase tracking-wider">Current Plan</p>
                <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-neon mt-1">{user?.plan}</h2>
              </div>
              <span className="px-3 py-1 bg-emerald-500/10 text-emerald-500 text-xs font-bold uppercase rounded-full border border-emerald-500/20 flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" /> Active
              </span>
            </div>
            
            <p className="text-muted-foreground mb-6 max-w-md">You are currently on the Enterprise plan. You have access to all advanced AI models, custom NLP training, and priority support.</p>
          </div>
          
          <div className="flex gap-4">
            <GradientButton>Manage Subscription</GradientButton>
            <GradientButton variant="outline">View Features</GradientButton>
          </div>
        </GlassCard>

        <GlassCard className="p-6">
          <h3 className="font-bold mb-4 flex items-center gap-2">
            <Zap className="w-5 h-5 text-yellow-500" /> AI Usage Quota
          </h3>
          
          <div className="space-y-2 mb-4">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Used</span>
              <span className="font-medium">{user?.quota.used.toLocaleString()} words</span>
            </div>
            <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-neon" 
                style={{ width: `${(user!.quota.used / user!.quota.total) * 100}%` }}
              />
            </div>
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>0</span>
              <span>{user?.quota.total.toLocaleString()} Limit</span>
            </div>
          </div>
          
          <GradientButton variant="outline" className="w-full text-sm h-9">
            Buy Add-on Quota
          </GradientButton>
        </GlassCard>
      </div>

      <h3 className="text-xl font-bold mb-4 mt-8">Payment Methods</h3>
      <GlassCard className="p-6 flex justify-between items-center">
        <div className="flex items-center gap-4">
          <div className="w-12 h-8 bg-muted rounded border border-border flex items-center justify-center">
            <CreditCard className="w-5 h-5 text-muted-foreground" />
          </div>
          <div>
            <p className="font-medium">Visa ending in 4242</p>
            <p className="text-xs text-muted-foreground">Expires 12/28</p>
          </div>
        </div>
        <div className="flex gap-3">
          <button className="text-sm text-primary hover:underline font-medium">Edit</button>
          <button className="text-sm text-destructive hover:underline font-medium">Remove</button>
        </div>
      </GlassCard>
      
      <GradientButton variant="outline" className="mt-4 border-dashed border-border text-muted-foreground hover:text-foreground hover:border-primary/50 w-full h-12">
        + Add New Payment Method
      </GradientButton>
    </div>
  );
}
