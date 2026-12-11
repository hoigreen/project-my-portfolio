import type { Certification, EducationEntry, ExperienceEntry, SkillGroup } from './types';

export const education: EducationEntry[] = [
  {
    institution: 'University of Information Technology (UIT), VNU-HCM',
    location: 'Ho Chi Minh City, Vietnam',
    degree: 'Master of Science in Information Technology',
    period: { from: '12/2024', to: '12/2026' },
    details: [
      'Thesis: Explainable Machine Learning for Cost Optimization in Bank Credit Scoring Models. Supervisors: Dr. Tri Nhut Do and Dr. Xuan Phi Nguyen.',
      'Focus: applied AI, explainable and cost-sensitive machine learning, data mining.',
    ],
  },
  {
    institution: 'University of Transport Ho Chi Minh City (UTH)',
    location: 'Ho Chi Minh City, Vietnam',
    degree: 'Bachelor of Information Technology, Very Good',
    period: { from: '10/2020', to: '10/2024' },
    details: ['GPA: 3.53/4.00. Graduation thesis: 8.8/10.', 'Academic Incentive Scholarship in 4 of 8 semesters.'],
  },
];

export const experience: ExperienceEntry[] = [
  {
    organization: 'Mercury Studio Group',
    location: 'Ho Chi Minh City, Vietnam',
    role: 'Software Engineer, Platform Engineering',
    period: { from: '08/2025' },
    highlights: [
      'Built a Go microservice layer that ingests IoT fleet telemetry through edge gateways and supplies a carbon MRV platform with measured fuel-consumption data.',
      'Designed low-latency gRPC services on PostgreSQL and TimescaleDB that derive fuel events and flag anomalies in time-series vehicle telemetry for emissions accounting.',
      'Developed Odoo 19 add-ons for emissions calculation, carbon-credit allocation and reporting workflows.',
    ],
  },
  {
    organization: 'CODELIGHT LLC',
    location: 'Ho Chi Minh City, Vietnam',
    role: 'Software Engineer, Intelligent Applications and Platform',
    period: { from: '01/2024', to: '08/2025' },
    highlights: [
      'Designed matching logic that turns heterogeneous user and operational signals into recommendations and automated analytical workflows.',
      'Integrated LLM pipelines (Dify with OpenAI, Claude and Gemini) for personalised SAT learning paths and automated brokerage processes.',
      'Engineered distributed web platforms with NestJS, Node.js, REST/GraphQL and modular monorepos.',
    ],
  },
  {
    organization: 'NAISCORP IT Service JSC',
    location: 'Ho Chi Minh City, Vietnam',
    role: 'Software Engineer',
    period: { from: '07/2023', to: '12/2023' },
    highlights: [
      'Optimised PostgreSQL and MongoDB schemas and access patterns to reduce query latency.',
      'Built and documented RESTful interfaces for partner integrations.',
    ],
  },
];

export const skills: SkillGroup[] = [
  { title: 'Programming', items: ['Python', 'Go', 'TypeScript', 'JavaScript', 'SQL'] },
  {
    title: 'Machine learning & data science',
    items: [
      'Pandas',
      'NumPy',
      'scikit-learn',
      'PyTorch',
      'XGBoost / LightGBM',
      'SHAP',
      'Cost-sensitive classification',
      'Multi-objective optimisation',
    ],
  },
  { title: 'Data pipelines', items: ['Apache Kafka', 'Apache Airflow'] },
  { title: 'Databases', items: ['PostgreSQL', 'TimescaleDB', 'MongoDB', 'Redis'] },
  { title: 'Systems', items: ['Microservices', 'gRPC', 'REST/GraphQL', 'Distributed systems', 'System observability'] },
];

export const certifications: Certification[] = [
  {
    name: 'Crash Course on Python',
    issuer: 'Google (Coursera)',
    date: '04/2026',
    href: 'https://www.coursera.org/account/accomplishments/records/MEIIY97SLQNV',
  },
  {
    name: 'Applications of AI for Anomaly Detection',
    issuer: 'NVIDIA Deep Learning Institute',
    date: '03/2026',
    href: 'https://learn.nvidia.com/certificates?id=agYGAeKcQJeYWbkLgwXBzA',
  },
];

export const honors = ['Academic Incentive Scholarship, University of Transport Ho Chi Minh City: 4 of 8 semesters.'];

export const languages = [
  { name: 'Vietnamese', level: 'Native' },
  { name: 'English', level: 'IELTS 6.5 overall (Reading 8.5)' },
];
