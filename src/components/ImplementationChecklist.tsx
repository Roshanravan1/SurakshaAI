import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  CheckSquare, 
  Square, 
  ChevronDown, 
  ChevronUp, 
  ShieldCheck, 
  AlertTriangle, 
  Lock, 
  Cpu, 
  Cloud, 
  BellRing,
  Calendar
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface ChecklistItem {
  title: string;
  desc: string;
  completed?: boolean;
}

interface ChecklistCategory {
  id: string;
  title: string;
  icon: any;
  timeline: string;
  priority: 'Critical' | 'High' | 'Medium';
  items: ChecklistItem[];
}

const CHECKLIST_DATA: ChecklistCategory[] = [
  {
    id: 'gov',
    title: 'Governance & Leadership',
    icon: ShieldCheck,
    timeline: 'Month 1',
    priority: 'Critical',
    items: [
      { title: 'Designate Chief AI Security Officer', desc: 'Assign responsibility (can be part-time initially)' },
      { title: 'Develop AI Security Charter', desc: 'Document security vision and principles' },
      { title: 'Establish Security Committee', desc: 'Cross-functional team with monthly meetings' },
      { title: 'Create Security Awareness Program', desc: 'Onboarding and regular training' },
      { title: 'Define Security Roles & Responsibilities', desc: 'Document RACI matrix' }
    ]
  },
  {
    id: 'risk',
    title: 'Risk Assessment & Management',
    icon: AlertTriangle,
    timeline: 'Months 1-3',
    priority: 'Critical',
    items: [
      { title: 'Conduct Initial AI Risk Assessment', desc: 'Identify risks across all AI systems' },
      { title: 'Categorize Risks by Impact & Likelihood', desc: 'Risk matrix development' },
      { title: 'Develop Risk Treatment Plans', desc: 'Mitigation strategies for high-risk items' },
      { title: 'Implement Risk Monitoring Dashboard', desc: 'Real-time risk tracking' },
      { title: 'Assign Risk Owners', desc: 'Each risk has clear ownership' }
    ]
  },
  {
    id: 'data',
    title: 'Data Security & Privacy',
    icon: Lock,
    timeline: 'Months 2-6',
    priority: 'Critical',
    items: [
      { title: 'Classify Data by Sensitivity', desc: 'Public, Internal, Confidential, Restricted' },
      { title: 'Implement Data Encryption at Rest', desc: 'AES-256 or equivalent' },
      { title: 'Implement Data Encryption in Transit', desc: 'TLS/SSL for all data transfers' },
      { title: 'Establish Data Access Controls', desc: 'Role-based access, audit trails' },
      { title: 'Create Data Retention & Disposal Policies', desc: 'Compliant with DPDPA' },
      { title: 'Prepare for DPDPA 2023 Compliance', desc: 'Data Protection impact assessment' }
    ]
  },
  {
    id: 'model',
    title: 'AI Model Security',
    icon: Cpu,
    timeline: 'Months 4-12',
    priority: 'High',
    items: [
      { title: 'Implement Model Versioning', desc: 'Track all model changes and updates' },
      { title: 'Deploy Adversarial Testing Framework', desc: 'Test against adversarial attacks' },
      { title: 'Establish Secure Model Storage', desc: 'Encrypted, access-controlled repositories' },
      { title: 'Implement Secure Deployment Pipeline', desc: 'CI/CD with security gates' },
      { title: 'Deploy Model Anomaly Detection', desc: 'Monitor performance deviations' }
    ]
  },
  {
    id: 'infra',
    title: 'Infrastructure Security',
    icon: Cloud,
    timeline: 'Months 3-9',
    priority: 'High',
    items: [
      { title: 'Configure Cloud Security (AWS/Azure/GCP)', desc: 'Enable security features' },
      { title: 'Implement Network Segmentation', desc: 'Isolate AI systems and data' },
      { title: 'Secure API Endpoints', desc: 'Authentication, rate limiting, logging' },
      { title: 'Implement Container Hardening', desc: 'Docker/Kubernetes security best practices' },
      { title: 'Enable Infrastructure Logging & Monitoring', desc: 'Comprehensive audit trails' }
    ]
  },
  {
    id: 'incident',
    title: 'Incident Response',
    icon: BellRing,
    timeline: 'Months 6-12',
    priority: 'High',
    items: [
      { title: 'Develop Incident Response Plan', desc: 'Procedures and workflows' },
      { title: 'Establish Incident Response Team', desc: 'Define roles and escalation' },
      { title: 'Create Incident Handling Procedures', desc: 'Detection, containment, recovery' },
      { title: 'Conduct Incident Response Drills', desc: 'Regular tabletop exercises' },
      { title: 'Establish Communication Protocols', desc: 'Internal and external notifications' }
    ]
  }
];

export const ImplementationChecklist = () => {
  const [expanded, setExpanded] = useState<string | null>('gov');
  const [completedItems, setCompletedItems] = useState<Set<string>>(new Set());

  const toggleItem = (catId: string, itemIdx: number) => {
    const id = `${catId}-${itemIdx}`;
    const newSet = new Set(completedItems);
    if (newSet.has(id)) newSet.delete(id);
    else newSet.add(id);
    setCompletedItems(newSet);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-slate-900">Component Implementation Checklist</h3>
        <div className="text-sm font-medium text-slate-500">
          {completedItems.size} of {CHECKLIST_DATA.reduce((acc, cat) => acc + cat.items.length, 0)} Completed
        </div>
      </div>

      {CHECKLIST_DATA.map((category) => (
        <div 
          key={category.id} 
          className={cn(
            "glass-card overflow-hidden transition-all border-l-4",
            category.priority === 'Critical' ? "border-l-red-500" : "border-l-amber-500",
            expanded === category.id ? "ring-2 ring-indigo-500/20" : ""
          )}
        >
          <button
            onClick={() => setExpanded(expanded === category.id ? null : category.id)}
            className="w-full flex items-center justify-between p-5 text-left hover:bg-slate-50 transition-colors"
          >
            <div className="flex items-center gap-4">
              <div className={cn(
                "p-2 rounded-lg",
                category.priority === 'Critical' ? "bg-red-50 text-red-600" : "bg-amber-50 text-amber-600"
              )}>
                <category.icon className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-slate-900">{category.title}</h4>
                <div className="flex items-center gap-3 mt-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 bg-slate-100 text-slate-500 rounded">
                    {category.priority}
                  </span>
                  <span className="flex items-center gap-1 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                    <Calendar className="w-3 h-3" /> {category.timeline}
                  </span>
                </div>
              </div>
            </div>
            {expanded === category.id ? <ChevronUp className="w-5 h-5 text-slate-400" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
          </button>

          {expanded === category.id && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              className="px-5 pb-5 space-y-3"
            >
              <div className="h-px bg-slate-100 mb-4" />
              {category.items.map((item, idx) => {
                const isDone = completedItems.has(`${category.id}-${idx}`);
                return (
                  <div 
                    key={idx}
                    onClick={() => toggleItem(category.id, idx)}
                    className="flex items-start gap-3 p-3 rounded-xl hover:bg-slate-50 cursor-pointer group transition-all"
                  >
                    <div className="mt-0.5">
                      {isDone ? (
                        <CheckSquare className="w-5 h-5 text-indigo-600" />
                      ) : (
                        <Square className="w-5 h-5 text-slate-300 group-hover:text-indigo-400" />
                      )}
                    </div>
                    <div>
                      <span className={cn(
                        "font-semibold text-sm block transition-all",
                        isDone ? "text-slate-400 line-through" : "text-slate-800"
                      )}>
                        {item.title}
                      </span>
                      <span className="text-xs text-slate-500 leading-relaxed">
                        {item.desc}
                      </span>
                    </div>
                  </div>
                );
              })}
            </motion.div>
          )}
        </div>
      ))}
    </div>
  );
};
