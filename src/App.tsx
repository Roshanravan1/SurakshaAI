import React, { useState, useMemo } from 'react';
import { 
  Shield, 
  Lock, 
  Database, 
  Server, 
  FileCheck, 
  AlertTriangle, 
  ChevronRight, 
  ChevronLeft,
  BarChart3,
  Zap,
  CheckCircle2,
  Info
} from 'lucide-react';
import { 
  Radar, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  ResponsiveContainer 
} from 'recharts';
import { motion, AnimatePresence } from 'motion/react';
import Markdown from 'react-markdown';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { ASSESSMENT_QUESTIONS, type AssessmentResult, type RiskItem } from './types';
import { getSecurityAdvice } from './services/gemini';

import { FrameworkContent } from './components/FrameworkContent';
import { WaitlistModal } from './components/WaitlistModal';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export default function App() {
  const [view, setView] = useState<'app' | 'framework'>('app');
  const [step, setStep] = useState<'hero' | 'profile' | 'assessment' | 'results'>('hero');
  const [isWaitlistOpen, setIsWaitlistOpen] = useState(false);
  const [profile, setProfile] = useState({ sector: '', useCase: '', dataSensitivity: 'Medium' });
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [aiAdvice, setAiAdvice] = useState<string | null>(null);
  const [loadingAdvice, setLoadingAdvice] = useState(false);

  const results = useMemo(() => {
    const categories = ['Data', 'Model', 'Infrastructure', 'Compliance'];
    return categories.map(cat => {
      const catQuestions = ASSESSMENT_QUESTIONS.filter(q => q.category === cat);
      const score = catQuestions.reduce((acc, q) => acc + (answers[q.id] || 0), 0);
      return {
        category: cat,
        score,
        fullMark: catQuestions.length * 10
      };
    });
  }, [answers]);

  const handleStart = () => setStep('profile');
  
  const handleProfileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('assessment');
  };

  const handleAnswer = (score: number) => {
    const q = ASSESSMENT_QUESTIONS[currentQuestionIdx];
    setAnswers(prev => ({ ...prev, [q.id]: score }));
    
    if (currentQuestionIdx < ASSESSMENT_QUESTIONS.length - 1) {
      setCurrentQuestionIdx(prev => prev + 1);
    } else {
      handleComplete();
    }
  };

  const handleComplete = async () => {
    setStep('results');
    setLoadingAdvice(true);
    const risks: RiskItem[] = results
      .filter(r => r.score < r.fullMark * 0.6)
      .map(r => ({
        title: `Low ${r.category} Security`,
        description: `Your ${r.category.toLowerCase()} security score is below 60%. This indicates potential vulnerabilities in ${r.category.toLowerCase()} handling.`,
        severity: r.score < r.fullMark * 0.3 ? 'High' : 'Medium'
      }));
    
    const advice = await getSecurityAdvice(profile, risks);
    setAiAdvice(advice || null);
    setLoadingAdvice(false);
  };

  return (
    <div className="min-h-screen bg-[#f8fafc]">
      {/* Navigation */}
      <nav className="border-b border-slate-200 bg-white/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 p-1.5 rounded-lg">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <span className="font-bold text-xl tracking-tight text-slate-900">SurakshaAI</span>
          </div>
          <div className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <button 
              onClick={() => setView('framework')}
              className={cn("hover:text-indigo-600 transition-colors", view === 'framework' && "text-indigo-600")}
            >
              Framework
            </button>
            <button 
              onClick={() => { setView('app'); setStep('hero'); }}
              className={cn("hover:text-indigo-600 transition-colors", view === 'app' && "text-indigo-600")}
            >
              Assessment
            </button>
            <a href="#" className="hover:text-indigo-600 transition-colors">Resources</a>
            <button 
              onClick={() => setIsWaitlistOpen(true)}
              className="bg-slate-900 text-white px-4 py-2 rounded-full hover:bg-slate-800 transition-all"
            >
              Join Waitlist
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <AnimatePresence mode="wait">
          {view === 'framework' ? (
            <FrameworkContent 
              key="framework-view" 
              onJoinWaitlist={() => setIsWaitlistOpen(true)} 
            />
          ) : (
            <>
              {step === 'hero' && (
            <motion.div 
              key="hero"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="text-center max-w-3xl mx-auto py-20"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold uppercase tracking-wider mb-6">
                <Zap className="w-3 h-3" /> Built for Indian Startups
              </div>
              <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 mb-6 tracking-tight leading-tight">
                Secure Your AI. <br />
                <span className="gradient-text">Comply with Confidence.</span>
              </h1>
              <p className="text-xl text-slate-600 mb-10 leading-relaxed">
                The dynamic security framework designed for the next generation of Indian AI startups. 
                Assess risks, ensure DPDP Act compliance, and get AI-powered security roadmaps.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <button 
                  onClick={handleStart}
                  className="w-full sm:w-auto bg-indigo-600 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-indigo-700 shadow-lg shadow-indigo-200 transition-all flex items-center justify-center gap-2"
                >
                  Start Assessment <ChevronRight className="w-5 h-5" />
                </button>
                <button 
                  onClick={() => setView('framework')}
                  className="w-full sm:w-auto bg-white text-slate-900 border border-slate-200 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-slate-50 transition-all"
                >
                  View Framework
                </button>
                <button 
                  onClick={() => setIsWaitlistOpen(true)}
                  className="w-full sm:w-auto bg-slate-900 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-slate-800 transition-all"
                >
                  Join Waitlist
                </button>
              </div>
              
              <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
                {[
                  { icon: Lock, title: "Adversarial Defense", desc: "Protect against prompt injection and model inversion attacks." },
                  { icon: FileCheck, title: "DPDP Compliance", desc: "Stay ahead of India's Digital Personal Data Protection Act." },
                  { icon: Database, title: "Data Governance", desc: "Secure your training pipelines and inference endpoints." }
                ].map((feature, i) => (
                  <div key={i} className="glass-card p-6">
                    <feature.icon className="w-8 h-8 text-indigo-600 mb-4" />
                    <h3 className="font-bold text-lg mb-2">{feature.title}</h3>
                    <p className="text-slate-500 text-sm leading-relaxed">{feature.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {step === 'profile' && (
            <motion.div 
              key="profile"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="max-w-xl mx-auto"
            >
              <div className="glass-card p-8">
                <h2 className="text-2xl font-bold mb-6">Tell us about your Startup</h2>
                <form onSubmit={handleProfileSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Sector</label>
                    <select 
                      required
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                      value={profile.sector}
                      onChange={e => setProfile({...profile, sector: e.target.value})}
                    >
                      <option value="">Select Sector</option>
                      <option value="FinTech">FinTech</option>
                      <option value="HealthTech">HealthTech</option>
                      <option value="EdTech">EdTech</option>
                      <option value="SaaS">Enterprise SaaS</option>
                      <option value="E-commerce">E-commerce</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Primary AI Use Case</label>
                    <input 
                      required
                      type="text"
                      placeholder="e.g. LLM for customer support, Medical imaging diagnosis"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                      value={profile.useCase}
                      onChange={e => setProfile({...profile, useCase: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Data Sensitivity</label>
                    <div className="grid grid-cols-3 gap-3">
                      {['Low', 'Medium', 'High'].map(level => (
                        <button
                          key={level}
                          type="button"
                          onClick={() => setProfile({...profile, dataSensitivity: level})}
                          className={cn(
                            "py-2 rounded-lg font-medium text-sm border transition-all",
                            profile.dataSensitivity === level 
                              ? "bg-indigo-600 text-white border-indigo-600" 
                              : "bg-white text-slate-600 border-slate-200 hover:border-indigo-300"
                          )}
                        >
                          {level}
                        </button>
                      ))}
                    </div>
                  </div>
                  <button 
                    type="submit"
                    className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold hover:bg-slate-800 transition-all"
                  >
                    Continue to Assessment
                  </button>
                </form>
              </div>
            </motion.div>
          )}

          {step === 'assessment' && (
            <motion.div 
              key="assessment"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="max-w-2xl mx-auto"
            >
              <div className="mb-8">
                <div className="flex justify-between items-end mb-2">
                  <span className="text-sm font-bold text-indigo-600 uppercase tracking-wider">
                    {ASSESSMENT_QUESTIONS[currentQuestionIdx].category}
                  </span>
                  <span className="text-sm text-slate-400">
                    Question {currentQuestionIdx + 1} of {ASSESSMENT_QUESTIONS.length}
                  </span>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <motion.div 
                    className="h-full bg-indigo-600"
                    initial={{ width: 0 }}
                    animate={{ width: `${((currentQuestionIdx + 1) / ASSESSMENT_QUESTIONS.length) * 100}%` }}
                  />
                </div>
              </div>

              <div className="glass-card p-8">
                <h3 className="text-2xl font-bold text-slate-900 mb-8 leading-tight">
                  {ASSESSMENT_QUESTIONS[currentQuestionIdx].question}
                </h3>
                <div className="space-y-4">
                  {ASSESSMENT_QUESTIONS[currentQuestionIdx].options.map((option, i) => (
                    <button
                      key={i}
                      onClick={() => handleAnswer(option.score)}
                      className="w-full text-left p-5 rounded-2xl border border-slate-200 hover:border-indigo-500 hover:bg-indigo-50/50 transition-all group flex items-center justify-between"
                    >
                      <span className="font-medium text-slate-700 group-hover:text-indigo-700">{option.label}</span>
                      <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-indigo-500" />
                    </button>
                  ))}
                </div>
              </div>
              
              <button 
                onClick={() => currentQuestionIdx > 0 && setCurrentQuestionIdx(prev => prev - 1)}
                className="mt-6 flex items-center gap-2 text-slate-500 hover:text-slate-800 transition-colors text-sm font-medium"
              >
                <ChevronLeft className="w-4 h-4" /> Previous Question
              </button>
            </motion.div>
          )}

          {step === 'results' && (
            <motion.div 
              key="results"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-8"
            >
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Score Chart */}
                <div className="lg:col-span-1 glass-card p-8 flex flex-col items-center justify-center">
                  <h3 className="font-bold text-lg mb-6 text-center">Security Posture</h3>
                  <div className="w-full h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <RadarChart cx="50%" cy="50%" outerRadius="80%" data={results}>
                        <PolarGrid stroke="#e2e8f0" />
                        <PolarAngleAxis dataKey="category" tick={{ fill: '#64748b', fontSize: 12 }} />
                        <Radar
                          name="Score"
                          dataKey="score"
                          stroke="#4f46e5"
                          fill="#4f46e5"
                          fillOpacity={0.6}
                        />
                      </RadarChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="mt-6 text-center">
                    <div className="text-4xl font-black text-slate-900">
                      {Math.round((results.reduce((a, b) => a + b.score, 0) / (results.length * 10)) * 100)}%
                    </div>
                    <div className="text-sm text-slate-500 font-medium uppercase tracking-widest mt-1">Overall Score</div>
                  </div>
                </div>

                {/* AI Advisor */}
                <div className="lg:col-span-2 glass-card p-8">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <div className="bg-emerald-100 p-2 rounded-lg">
                        <Zap className="w-5 h-5 text-emerald-600" />
                      </div>
                      <h3 className="font-bold text-xl">AI Security Advisor</h3>
                    </div>
                    {loadingAdvice && (
                      <div className="flex items-center gap-2 text-sm text-slate-400 italic">
                        <div className="w-4 h-4 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin" />
                        Analyzing risks...
                      </div>
                    )}
                  </div>
                  
                  <div className="prose prose-slate max-w-none prose-headings:text-slate-900 prose-p:text-slate-600 prose-li:text-slate-600">
                    {aiAdvice ? (
                      <Markdown>{aiAdvice}</Markdown>
                    ) : (
                      <div className="space-y-4">
                        <div className="h-4 bg-slate-100 rounded w-3/4 animate-pulse" />
                        <div className="h-4 bg-slate-100 rounded w-1/2 animate-pulse" />
                        <div className="h-4 bg-slate-100 rounded w-5/6 animate-pulse" />
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Regulatory Context */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-indigo-900 text-white p-8 rounded-3xl relative overflow-hidden">
                  <div className="relative z-10">
                    <div className="flex items-center gap-2 mb-4">
                      <Info className="w-5 h-5 text-indigo-300" />
                      <span className="text-xs font-bold uppercase tracking-widest text-indigo-300">Compliance Spotlight</span>
                    </div>
                    <h3 className="text-2xl font-bold mb-4">DPDP Act 2023 Checklist</h3>
                    <ul className="space-y-3 text-indigo-100">
                      <li className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                        <span>Appoint a Data Protection Officer (DPO) for significant data fiduciaries.</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                        <span>Implement verifiable parental consent for processing children's data.</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                        <span>Establish a robust grievance redressal mechanism.</span>
                      </li>
                    </ul>
                  </div>
                  <div className="absolute -right-10 -bottom-10 opacity-10">
                    <Shield className="w-64 h-64" />
                  </div>
                </div>

                <div className="glass-card p-8">
                  <h3 className="font-bold text-xl mb-6">Immediate Risk Mitigation</h3>
                  <div className="space-y-4">
                    {results.map((r, i) => (
                      <div key={i} className="flex items-center justify-between p-4 rounded-xl bg-slate-50 border border-slate-100">
                        <div className="flex items-center gap-3">
                          {r.category === 'Data' && <Database className="w-5 h-5 text-blue-500" />}
                          {r.category === 'Model' && <Zap className="w-5 h-5 text-amber-500" />}
                          {r.category === 'Infrastructure' && <Server className="w-5 h-5 text-emerald-500" />}
                          {r.category === 'Compliance' && <FileCheck className="w-5 h-5 text-indigo-500" />}
                          <span className="font-semibold">{r.category}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className={cn(
                            "text-xs font-bold px-2 py-1 rounded-md",
                            r.score < r.fullMark * 0.5 ? "bg-red-100 text-red-700" : "bg-emerald-100 text-emerald-700"
                          )}>
                            {r.score < r.fullMark * 0.5 ? 'Action Required' : 'Healthy'}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                  <button 
                    onClick={() => setStep('hero')}
                    className="w-full mt-6 py-3 text-slate-500 hover:text-slate-800 font-medium transition-colors border border-dashed border-slate-300 rounded-xl"
                  >
                    Restart Assessment
                  </button>
                </div>
              </div>
            </motion.div>
          )}
            </>
          )}
        </AnimatePresence>
      </main>

      <footer className="border-t border-slate-200 py-12 bg-white mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-indigo-600" />
            <span className="font-bold text-lg">SurakshaAI</span>
          </div>
          <p className="text-slate-500 text-sm">
            © 2026 SurakshaAI. Tailored for the Indian Startup Ecosystem.
          </p>
          <div className="flex gap-6 text-slate-400">
            <a href="#" className="hover:text-slate-600 transition-colors">Privacy</a>
            <a href="#" className="hover:text-slate-600 transition-colors">Terms</a>
            <a href="#" className="hover:text-slate-600 transition-colors">GitHub</a>
          </div>
        </div>
      </footer>

      <WaitlistModal 
        isOpen={isWaitlistOpen} 
        onClose={() => setIsWaitlistOpen(false)} 
      />
    </div>
  );
}
