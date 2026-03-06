export interface AssessmentQuestion {
  id: string;
  category: 'Data' | 'Model' | 'Infrastructure' | 'Compliance';
  question: string;
  options: { label: string; score: number }[];
}

export interface AssessmentResult {
  category: string;
  score: number;
  maxScore: number;
}

export interface RiskItem {
  title: string;
  description: string;
  severity: 'High' | 'Medium' | 'Low';
}

export const ASSESSMENT_QUESTIONS: AssessmentQuestion[] = [
  {
    id: 'd1',
    category: 'Data',
    question: 'How do you handle PII (Personally Identifiable Information) in your training datasets?',
    options: [
      { label: 'Full anonymization and differential privacy', score: 10 },
      { label: 'Basic pseudonymization', score: 6 },
      { label: 'Minimal filtering', score: 2 },
      { label: 'No specific PII handling', score: 0 }
    ]
  },
  {
    id: 'm1',
    category: 'Model',
    question: 'Do you perform adversarial testing (e.g., prompt injection, evasion attacks) on your models?',
    options: [
      { label: 'Regular automated red-teaming', score: 10 },
      { label: 'Occasional manual testing', score: 5 },
      { label: 'No adversarial testing', score: 0 }
    ]
  },
  {
    id: 'i1',
    category: 'Infrastructure',
    question: 'Where is your AI infrastructure hosted?',
    options: [
      { label: 'Sovereign cloud / India-based data centers with strict VPC', score: 10 },
      { label: 'Global public cloud with regional data residency', score: 8 },
      { label: 'Global public cloud (no specific region)', score: 4 }
    ]
  },
  {
    id: 'c1',
    category: 'Compliance',
    question: 'Have you mapped your data flows for DPDP Act 2023 compliance?',
    options: [
      { label: 'Comprehensive data mapping and DPO appointed', score: 10 },
      { label: 'Partial mapping of critical flows', score: 5 },
      { label: 'Not started', score: 0 }
    ]
  }
];
