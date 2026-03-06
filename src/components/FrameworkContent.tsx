import React from 'react';
import { 
  TrendingUp, 
  ShieldCheck, 
  Target, 
  Clock, 
  IndianRupee, 
  Layers, 
  Cpu, 
  Globe, 
  Users, 
  CheckCircle2,
  ArrowRight,
  ExternalLink,
  AlertCircle,
  Database,
  Lock as LockIcon,
  Zap,
  Activity,
  BellRing
} from 'lucide-react';
import { motion } from 'motion/react';
import { ImplementationChecklist } from './ImplementationChecklist';

const Section = ({ title, children, className = "" }: { title: string, children: React.ReactNode, className?: string }) => (
  <section className={`py-12 border-b border-slate-100 ${className}`}>
    <h2 className="text-3xl font-bold text-slate-900 mb-8 tracking-tight">{title}</h2>
    {children}
  </section>
);

const Card = ({ title, children, icon: Icon, color = "indigo" }: { title: string, children: React.ReactNode, icon: any, color?: string }) => (
  <div className="glass-card p-6 h-full">
    <div className={`w-10 h-10 rounded-xl bg-${color}-100 flex items-center justify-center mb-4`}>
      <Icon className={`w-6 h-6 text-${color}-600`} />
    </div>
    <h3 className="font-bold text-lg mb-2 text-slate-900">{title}</h3>
    <div className="text-slate-600 text-sm leading-relaxed">{children}</div>
  </div>
);

export const FrameworkContent = ({ onJoinWaitlist }: { onJoinWaitlist: () => void }) => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-5xl mx-auto pb-20"
    >
      {/* Hero Section */}
      <div className="py-16 text-center border-b border-slate-100">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold uppercase tracking-wider mb-6">
          Official Framework v1.0
        </div>
        <h1 className="text-4xl md:text-6xl font-black text-slate-900 mb-6 tracking-tighter leading-none">
          Indian AI Security Framework <br />
          <span className="text-indigo-600">for Startups (IASFS)</span>
        </h1>
        <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
          A comprehensive, phased approach designed to balance security rigor with startup agility in the Indian ecosystem.
        </p>
      </div>

      {/* Executive Summary */}
      <Section title="Executive Summary">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
          <div className="space-y-4 text-slate-600 leading-relaxed">
            <p>
              Indian AI startups operate in a complex environment where 92% face limited resources and 87% lack security expertise. Traditional frameworks like ISO 27001 are often too complex.
            </p>
            <p>
              The IASFS bridges this gap by providing a practical, phased approach that integrates with NITI Aayog principles and the DPDP Act 2023.
            </p>
          </div>
          <div className="bg-slate-900 rounded-3xl p-8 text-white">
            <h4 className="font-bold text-indigo-400 uppercase tracking-widest text-xs mb-4">Key Benefits</h4>
            <ul className="space-y-3">
              {[
                "₹7.0 Lakhs total investment over 18 months",
                "300-400% ROI through cost avoidance",
                "95% compliance coverage across 10 components",
                "Aligned with NITI Aayog & DPDP Act"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-sm">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* Landscape Analysis */}
      <Section title="Current Landscape Analysis">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card title="Resource Constraints" icon={IndianRupee} color="amber">
            92% of Indian AI startups face limited financial resources for dedicated security teams.
          </Card>
          <Card title="Talent Shortage" icon={Users} color="blue">
            88% struggle with a shortage of specialized AI security talent in the domestic market.
          </Card>
          <Card title="Expertise Gap" icon={AlertCircle} color="red">
            87% lack the internal security expertise to navigate complex global frameworks.
          </Card>
        </div>
      </Section>

      {/* Maturity Model */}
      <Section title="Five-Level Maturity Model">
        <div className="space-y-4">
          {[
            { level: "Level 1: Foundation", time: "Months 1-3", desc: "Basic awareness, leadership commitment, and foundational policies." },
            { level: "Level 2: Implementation", time: "Months 4-6", desc: "Core security controls, incident response, and data classification." },
            { level: "Level 3: Advanced Controls", time: "Months 7-12", desc: "Advanced AI security measures and comprehensive compliance." },
            { level: "Level 4: Optimization", time: "Months 13-18", desc: "Strategic integration, continuous improvement, and operational excellence." },
            { level: "Level 5: Innovation Leadership", time: "Ongoing", desc: "Leading industry standards and proactive threat hunting." }
          ].map((item, i) => (
            <div key={i} className="flex gap-6 p-6 rounded-2xl bg-white border border-slate-100 hover:border-indigo-200 transition-all">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-indigo-50 flex items-center justify-center font-bold text-indigo-600">
                {i + 1}
              </div>
              <div>
                <div className="flex items-center gap-3 mb-1">
                  <h4 className="font-bold text-slate-900">{item.level}</h4>
                  <span className="text-xs font-medium px-2 py-0.5 bg-slate-100 text-slate-500 rounded-full">{item.time}</span>
                </div>
                <p className="text-slate-600 text-sm">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Core Components */}
      <Section title="Ten Core Components">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h4 className="text-xs font-bold text-red-600 uppercase tracking-widest mb-4 flex items-center gap-2">
              <Target className="w-4 h-4" /> Critical Priority
            </h4>
            <ul className="space-y-4">
              {[
                { t: "Governance & Leadership", d: "Establishing security culture and accountability." },
                { t: "Risk Assessment", d: "Identifying and mitigating AI-specific risks." },
                { t: "Data Security & Privacy", d: "Protecting sensitive data used in AI systems." }
              ].map((item, i) => (
                <li key={i} className="p-4 rounded-xl bg-red-50/50 border border-red-100">
                  <span className="font-bold text-slate-900 block mb-1">{item.t}</span>
                  <span className="text-sm text-slate-600">{item.d}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-bold text-amber-600 uppercase tracking-widest mb-4 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4" /> High Priority
            </h4>
            <ul className="space-y-4">
              {[
                { t: "AI Model Security", d: "Securing models against adversarial attacks." },
                { t: "Infrastructure Security", d: "Protecting cloud and on-premises environments." },
                { t: "Incident Response", d: "Preparing for and managing security incidents." },
                { t: "Continuous Monitoring", d: "Real-time security posture assessment." }
              ].map((item, i) => (
                <li key={i} className="p-4 rounded-xl bg-amber-50/50 border border-amber-100">
                  <span className="font-bold text-slate-900 block mb-1">{item.t}</span>
                  <span className="text-sm text-slate-600">{item.d}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* Implementation Roadmap */}
      <Section title="18-Month Implementation Roadmap">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="relative border-l-2 border-indigo-100 ml-4 pl-8 space-y-12">
            {[
              { phase: "Phase 1: Foundation", cost: "₹50,000", team: "2", coverage: "25%", focus: "Leadership commitment, basic policies, and initial risk assessment." },
              { phase: "Phase 2: Security Implementation", cost: "₹1.50 Lakhs", team: "4", coverage: "60%", focus: "Core security controls and incident response capabilities." },
              { phase: "Phase 3: Advanced Controls", cost: "₹3.00 Lakhs", team: "6", coverage: "85%", focus: "Advanced AI security measures and peak investment phase." },
              { phase: "Phase 4: Integration", cost: "₹2.00 Lakhs", team: "5", coverage: "95%", focus: "Strategic integration and transition to operational excellence." }
            ].map((phase, i) => (
              <div key={i} className="relative">
                <div className="absolute -left-[41px] top-0 w-4 h-4 rounded-full bg-indigo-600 border-4 border-white shadow-sm" />
                <div className="glass-card p-6">
                  <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                    <h4 className="text-xl font-bold text-slate-900">{phase.phase}</h4>
                    <div className="flex gap-2">
                      <span className="text-xs font-bold px-2 py-1 bg-indigo-50 text-indigo-700 rounded-md">Cost: {phase.cost}</span>
                      <span className="text-xs font-bold px-2 py-1 bg-emerald-50 text-emerald-700 rounded-md">Coverage: {phase.coverage}</span>
                    </div>
                  </div>
                  <p className="text-slate-600 mb-4">{phase.focus}</p>
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
                    <Users className="w-3 h-3" /> Team Size: {phase.team} Members
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div>
            <ImplementationChecklist />
          </div>
        </div>
      </Section>

      {/* Case Study: RoblockSec */}
      <Section title="Case Study: RoblockSec">
        <div className="bg-slate-900 rounded-[2rem] p-8 md:p-12 text-white relative overflow-hidden">
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-[10px] font-bold uppercase tracking-widest mb-6 border border-indigo-500/30">
                <Activity className="w-3 h-3" /> AI Cybersecurity Startup
              </div>
              <h3 className="text-4xl font-black mb-6 tracking-tight">RoblockSec</h3>
              <p className="text-slate-400 text-lg leading-relaxed mb-8">
                RoblockSec is an Indian AI cybersecurity startup specializing in automated threat detection for blockchain networks. 
                With high data sensitivity and complex LLM-based analysis, they implemented IASFS to secure their scaling operations.
              </p>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                  <div className="text-xs font-bold text-indigo-400 uppercase tracking-widest mb-1">Status</div>
                  <div className="text-xl font-bold">Phase 2</div>
                </div>
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                  <div className="text-xs font-bold text-emerald-400 uppercase tracking-widest mb-1">Compliance</div>
                  <div className="text-xl font-bold">65% DPDPA</div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-bold text-indigo-400 uppercase tracking-widest text-xs mb-4">Implementation Highlights</h4>
              {[
                { t: "Adversarial Defense", d: "Deployed automated red-teaming for their threat-analysis LLMs.", icon: Zap },
                { t: "Sovereign Cloud", d: "Migrated critical inference nodes to India-based data centers.", icon: Globe },
                { t: "Data Anonymization", d: "Implemented differential privacy for blockchain transaction data.", icon: LockIcon },
                { t: "Incident Response", d: "Established a 24/7 AI-monitored SOC for rapid containment.", icon: BellRing }
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all">
                  <div className="p-2 rounded-lg bg-indigo-500/20 text-indigo-400">
                    <item.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-bold text-sm mb-1">{item.t}</div>
                    <div className="text-xs text-slate-400 leading-relaxed">{item.d}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="absolute -right-20 -bottom-20 opacity-5 pointer-events-none">
            <ShieldCheck className="w-[500px] h-[500px]" />
          </div>
        </div>
      </Section>

      {/* Investment Analysis */}
      <Section title="Investment & ROI Analysis">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <h4 className="font-bold text-slate-900 mb-4">Cost Distribution (₹7.0 Lakhs Total)</h4>
            {[
              { label: "Technology Infrastructure", val: "₹5.0L" },
              { label: "Audit & Certification", val: "₹4.0L" },
              { label: "Security Software", val: "₹3.5L" },
              { label: "Consulting Services", val: "₹3.0L" },
              { label: "Personnel Training", val: "₹2.5L" }
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-between">
                <span className="text-sm text-slate-600">{item.label}</span>
                <span className="font-mono font-bold text-slate-900">{item.val}</span>
              </div>
            ))}
          </div>
          <div className="bg-emerald-50 rounded-3xl p-8 border border-emerald-100">
            <TrendingUp className="w-10 h-10 text-emerald-600 mb-4" />
            <h4 className="text-xl font-bold text-emerald-900 mb-2">Expected ROI</h4>
            <p className="text-emerald-800 text-sm leading-relaxed mb-6">
              Total investment of ₹7.0 lakhs over 18 months delivers a 3-year ROI of 300-400% through cost avoidance of security breaches (avg ₹10+ lakhs).
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/50 p-3 rounded-xl">
                <div className="text-xs text-emerald-600 font-bold uppercase">Break-even</div>
                <div className="text-lg font-black text-emerald-900">12-15 Mo</div>
              </div>
              <div className="bg-white/50 p-3 rounded-xl">
                <div className="text-xs text-emerald-600 font-bold uppercase">3-Year ROI</div>
                <div className="text-lg font-black text-emerald-900">400%</div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Technology Stack */}
      <Section title="Recommended Technology Stack">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass-card p-6 border-t-4 border-t-emerald-500">
            <h4 className="font-bold mb-4 flex items-center gap-2">
              <Globe className="w-4 h-4 text-emerald-600" /> Open Source
            </h4>
            <ul className="space-y-2 text-sm text-slate-600">
              <li>• OWASP ZAP (AppSec)</li>
              <li>• Wazuh (SIEM)</li>
              <li>• OpenVAS (Vulnerability)</li>
              <li>• MISP (Threat Intel)</li>
            </ul>
          </div>
          <div className="glass-card p-6 border-t-4 border-t-blue-500">
            <h4 className="font-bold mb-4 flex items-center gap-2">
              <Layers className="w-4 h-4 text-blue-600" /> Commercial
            </h4>
            <ul className="space-y-2 text-sm text-slate-600">
              <li>• AWS Security Hub</li>
              <li>• Microsoft Defender</li>
              <li>• Snyk (Code Security)</li>
              <li>• CrowdStrike Falcon</li>
            </ul>
          </div>
          <div className="glass-card p-6 border-t-4 border-t-orange-500">
            <h4 className="font-bold mb-4 flex items-center gap-2">
              <Cpu className="w-4 h-4 text-orange-600" /> Indian Vendors
            </h4>
            <ul className="space-y-2 text-sm text-slate-600">
              <li>• Quick Heal (Endpoint)</li>
              <li>• Seclore (Data Protection)</li>
              <li>• Subex (Fraud Mgmt)</li>
              <li>• AppKnox (Mobile Security)</li>
            </ul>
          </div>
        </div>
      </Section>

      {/* Immediate Actions */}
      <Section title="Immediate Action Steps" className="border-none">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-8 rounded-3xl bg-indigo-50 border border-indigo-100">
            <h4 className="text-indigo-900 font-bold text-xl mb-4">Week 1 Priority</h4>
            <ul className="space-y-4">
              {[
                "Secure leadership commitment for AI security investment.",
                "Conduct rapid assessment of current maturity level.",
                "Assign security responsibility to a designated team member.",
                "Implement quick wins like password policies and MFA."
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-indigo-800">
                  <div className="w-5 h-5 rounded-full bg-indigo-200 flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">
                    {i + 1}
                  </div>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="p-8 rounded-3xl bg-slate-900 text-white">
            <h4 className="text-white font-bold text-xl mb-4">First Month Goals</h4>
            <ul className="space-y-4">
              {[
                "Develop AI Security Charter with clear governance structure.",
                "Complete initial risk assessment using provided methodologies.",
                "Draft foundational security policies for data handling.",
                "Establish security team structure with defined roles."
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-slate-300">
                  <div className="w-5 h-5 rounded-full bg-slate-800 flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">
                    {i + 1}
                  </div>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <div className="mt-12 p-8 glass-card bg-indigo-600 text-white text-center">
        <h3 className="text-2xl font-bold mb-4">Ready to secure your startup?</h3>
        <p className="mb-8 text-indigo-100">Download the full IASFS technical documentation and templates.</p>
        <button 
          onClick={onJoinWaitlist}
          className="bg-white text-indigo-600 px-8 py-3 rounded-xl font-bold hover:bg-indigo-50 transition-all flex items-center gap-2 mx-auto"
        >
          Download Framework PDF <ExternalLink className="w-4 h-4" />
        </button>
      </div>
    </motion.div>
  );
};
