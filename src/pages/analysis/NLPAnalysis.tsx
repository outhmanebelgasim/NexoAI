import React from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';
import { BrainCircuit, Activity, ThumbsUp, AlertCircle } from 'lucide-react';
import { GlassCard } from '@/components/ui/GlassCard';

const nlpData = [
  { subject: 'Positivity', A: 120, fullMark: 150 },
  { subject: 'Urgency', A: 98, fullMark: 150 },
  { subject: 'Clarity', A: 140, fullMark: 150 },
  { subject: 'Emotion', A: 85, fullMark: 150 },
  { subject: 'SEO Score', A: 130, fullMark: 150 },
  { subject: 'CTA Strength', A: 110, fullMark: 150 },
];

export function NLPAnalysis() {
  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-3xl font-bold font-heading mb-2">NLP Analysis Center</h1>
          <p className="text-muted-foreground">Advanced sentiment, tone, and entity extraction.</p>
        </div>
        <div className="p-3 bg-primary/10 rounded-xl border border-primary/20 text-primary">
          <BrainCircuit className="w-6 h-6" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <GlassCard className="lg:col-span-2 p-6">
          <h3 className="text-lg font-bold mb-4">Text Analysis Profile</h3>
          <div className="h-[400px] w-full bg-muted/20 rounded-xl border border-border/50">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={nlpData}>
                <PolarGrid stroke="#333" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#888', fontSize: 12 }} />
                <PolarRadiusAxis angle={30} domain={[0, 150]} tick={false} axisLine={false} />
                <Radar name="Content" dataKey="A" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.4} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        <div className="space-y-6">
          <GlassCard className="p-6">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <Activity className="w-5 h-5 text-blue-500" /> Overall Score
            </h3>
            <div className="flex items-end gap-2 mb-4">
              <span className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-neon">92</span>
              <span className="text-muted-foreground pb-1">/ 100</span>
            </div>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Sentiment</span>
                <span className="text-emerald-500 font-medium">Highly Positive</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Reading Level</span>
                <span>8th Grade</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Target Audience Match</span>
                <span className="text-emerald-500">95%</span>
              </div>
            </div>
          </GlassCard>

          <GlassCard className="p-6">
            <h3 className="text-lg font-bold mb-4">Extracted Entities</h3>
            <div className="flex flex-wrap gap-2">
              {['AI Marketing', 'NexoAI', 'Automation', 'Q3 Goals', 'SaaS', 'Revenue'].map((tag, i) => (
                <span key={i} className="px-3 py-1 bg-muted rounded-full text-xs border border-border/50">
                  {tag}
                </span>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
        <GlassCard className="p-6 border-l-4 border-l-emerald-500">
          <h4 className="font-bold mb-2 flex items-center gap-2">
            <ThumbsUp className="w-4 h-4 text-emerald-500" /> Strengths
          </h4>
          <ul className="text-sm space-y-2 text-muted-foreground">
            <li>• Strong call to action in the final paragraph.</li>
            <li>• Excellent use of emotional triggers.</li>
            <li>• Good readability and sentence variation.</li>
          </ul>
        </GlassCard>
        
        <GlassCard className="p-6 border-l-4 border-l-orange-500">
          <h4 className="font-bold mb-2 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-orange-500" /> Areas to Improve
          </h4>
          <ul className="text-sm space-y-2 text-muted-foreground">
            <li>• Keyword density for "AI Marketing" is slightly low (1.2%).</li>
            <li>• Paragraph 2 is a bit too long for optimal mobile reading.</li>
          </ul>
        </GlassCard>
      </div>
    </div>
  );
}
