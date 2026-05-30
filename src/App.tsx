import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppLayout } from './components/layout/AppLayout';
import { useAppStore } from './store';

import { Landing } from './pages/Landing';
import { Login } from './pages/Login';

import { CommandCenter } from './pages/CommandCenter';
import { Dashboard } from './pages/Dashboard';
import { ContentGenerator } from './pages/generators/ContentGenerator';
import { ImageGenerator } from './pages/generators/ImageGenerator';
import { VideoGenerator } from './pages/generators/VideoGenerator';
import { NLPAnalysis } from './pages/analysis/NLPAnalysis';
import { Suggestions } from './pages/analysis/Suggestions';
import { Variants } from './pages/analysis/Variants';
import { SocialPublisher } from './pages/publishing/SocialPublisher';
import { Calendar } from './pages/publishing/Calendar';
import { Analytics } from './pages/management/Analytics';
import { Team } from './pages/management/Team';
import { Approvals } from './pages/management/Approvals';
import { Billing } from './pages/management/Billing';
import { Settings } from './pages/settings/Settings';
import { Admin } from './pages/admin/Admin';

// Placeholder Pages
const NotFound = () => <div className="text-2xl font-bold">404 - Not Found</div>;

function App() {
  const { theme } = useAppStore();

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        
        <Route path="/" element={<AppLayout />}>
          <Route path="command-center" element={<CommandCenter />} />
          <Route path="dashboard" element={<Dashboard />} />
          
          <Route path="generators">
            <Route path="content" element={<ContentGenerator />} />
            <Route path="image" element={<ImageGenerator />} />
            <Route path="video" element={<VideoGenerator />} />
          </Route>
          
          <Route path="analysis">
            <Route path="nlp" element={<NLPAnalysis />} />
            <Route path="suggestions" element={<Suggestions />} />
            <Route path="variants" element={<Variants />} />
          </Route>

          <Route path="publishing">
            <Route path="social" element={<SocialPublisher />} />
            <Route path="calendar" element={<Calendar />} />
          </Route>

          <Route path="management">
            <Route path="analytics" element={<Analytics />} />
            <Route path="team" element={<Team />} />
            <Route path="approvals" element={<Approvals />} />
            <Route path="billing" element={<Billing />} />
          </Route>

          <Route path="settings" element={<Settings />} />
          <Route path="admin" element={<Admin />} />
          
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
