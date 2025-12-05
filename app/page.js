'use client';

import React, { useState } from 'react';
import { 
  LayoutDashboard, Briefcase, FileText, User, Search, Bell, 
  UploadCloud, Sparkles, Loader2
} from 'lucide-react';

export default function JobbSmartApp() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState(null);

  const handleCVUpload = async () => {
    setIsAnalyzing(true);
    setAnalysisResult(null);
    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: "Demo text", jobId: "general" })
      });
      const data = await response.json();
      setAnalysisResult(data);
    } catch (error) {
      alert("Kunde inte analysera CV just nu.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const Dashboard = () => (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <h2 className="text-2xl font-bold text-slate-800 mb-2">Hej Anna! 👋</h2>
        <p className="text-slate-500">Du har 3 nya jobbmatchningar idag.</p>
        <div className="mt-6 flex gap-4">
          <div className="bg-indigo-50 p-4 rounded-xl flex-1 text-center">
            <div className="text-2xl font-bold text-indigo-600">85%</div>
            <div className="text-xs text-indigo-800 font-medium uppercase mt-1">Profilstyrka</div>
          </div>
          <div className="bg-green-50 p-4 rounded-xl flex-1 text-center">
            <div className="text-2xl font-bold text-green-600">12</div>
            <div className="text-xs text-green-800 font-medium uppercase mt-1">Sökta Jobb</div>
          </div>
        </div>
      </div>
    </div>
  );

  const CVTools = () => (
    <div className="space-y-6 animate-in slide-in-from-right duration-300">
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm text-center">
        <div className="w-16 h-16 bg-indigo-50 rounded-full flex items-center justify-center mx-auto mb-4 text-indigo-600">
          {isAnalyzing ? <Loader2 className="animate-spin" size={32} /> : <UploadCloud size={32} />}
        </div>
        <h2 className="text-xl font-bold mb-2">AI CV-Analys</h2>
        <button 
          onClick={handleCVUpload}
          disabled={isAnalyzing}
          className="w-full bg-indigo-600 text-white py-3 rounded-xl font-medium hover:bg-indigo-700 transition-colors disabled:opacity-50"
        >
          {isAnalyzing ? 'Analyserar...' : 'Starta Analys'}
        </button>
      </div>
      {analysisResult && (
        <div className="bg-white p-6 rounded-2xl border border-indigo-100 shadow-sm space-y-4">
          <div className="flex justify-between items-center pb-4 border-b border-slate-100">
            <h3 className="font-bold text-lg">Resultat</h3>
            <span className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-sm font-bold">
              {analysisResult.score}/100
            </span>
          </div>
          <div className="space-y-3">
            {analysisResult.suggestions.map((tip, index) => (
              <div key={index} className="flex gap-3 items-start">
                <Sparkles className="text-amber-500 shrink-0 mt-0.5" size={18} />
                <p className="text-sm text-slate-600">{tip}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 pb-20 md:pb-0 md:pl-64">
      <aside className="hidden md:flex fixed left-0 top-0 h-full w-64 bg-white border-r border-slate-200 flex-col p-6 z-20">
        <div className="flex items-center gap-2 mb-10 text-indigo-600">
          <Sparkles size={24} />
          <span className="text-xl font-bold text-slate-900">JobbSmart</span>
        </div>
        <nav className="space-y-2">
          {['dashboard', 'jobs', 'cv', 'profile'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${activeTab === tab ? 'bg-indigo-50 text-indigo-700' : 'text-slate-600 hover:bg-slate-50'}`}
            >
              {tab === 'dashboard' && <LayoutDashboard size={20} />}
              {tab === 'jobs' && <Briefcase size={20} />}
              {tab === 'cv' && <FileText size={20} />}
              {tab === 'profile' && <User size={20} />}
              <span className="capitalize">{tab}</span>
            </button>
          ))}
        </nav>
      </aside>
      <main className="p-4 md:p-8 max-w-4xl mx-auto">
        {activeTab === 'dashboard' && <Dashboard />}
        {activeTab === 'cv' && <CVTools />}
        {activeTab === 'jobs' && <div className="text-center py-20 text-slate-400">Jobb kommer snart...</div>}
        {activeTab === 'profile' && <div className="text-center py-20 text-slate-400">Profil...</div>}
      </main>
      <nav className="md:hidden fixed bottom-0 left-0 w-full bg-white border-t border-slate-200 flex justify-around p-3 pb-safe z-20">
        <button onClick={() => setActiveTab('dashboard')} className="flex flex-col items-center gap-1 text-slate-600">
          <LayoutDashboard size={24} /><span className="text-[10px]">Hem</span>
        </button>
        <button onClick={() => setActiveTab('cv')} className="flex flex-col items-center gap-1 text-slate-600">
          <FileText size={24} /><span className="text-[10px]">CV</span>
        </button>
      </nav>
    </div>
  );
}