import type { ExternalLink } from './types';

export const profile = {
  name: 'Quoc Hoi Truong',
  nativeName: 'Trương Quốc Hội',
  headline: 'Applied AI & Explainable Machine Learning',
  status: 'Prospective Ph.D. student',
  affiliation: 'M.Sc. in Information Technology (2026), University of Information Technology (UIT), VNU-HCM',
  location: 'Ho Chi Minh City, Vietnam',
  /** Primary, long-term address. */
  email: 'hoi.truongquoc107@gmail.com',
  /** University address, as used in publications. */
  academicEmail: 'hoitq.19@grad.uit.edu.vn',
  photo: '/images/profile.jpg',
  orcid: '0009-0007-6274-5007',
  /**
   * Public PDF of the academic CV, built from CV_TruongQuocHoi_Prospective_PhD_Public.tex
   * (referees' contact details omitted). Set to undefined to hide the download button on /cv.
   */
  cvPdf: '/cv/CV_QuocHoiTruong.pdf' as string | undefined,
  links: [
    { label: 'ORCID', href: 'https://orcid.org/0009-0007-6274-5007' },
    { label: 'GitHub', href: 'https://github.com/hoigreen' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/hoigreen/' },
  ] satisfies ExternalLink[],
  bio: [
    'I hold an M.Sc. in Information Technology from the University of Information Technology (UIT), Vietnam National University Ho Chi Minh City (2026), and I am a prospective Ph.D. student. My research studies how machine-learning models for credit risk can be evaluated and selected when predictive accuracy, asymmetric financial cost and the reliability of explanations pull in different directions.',
    'My master’s thesis proposes a multi-objective evaluation framework that scores credit-scoring models on discrimination (ROC-AUC), expected cost at a cost-optimal threshold, and the stability of SHAP explanations under bootstrap resampling, and then selects models from the Pareto front according to an institution’s risk appetite. The first results are in press in the SIMC 2026 proceedings (Springer LNEE).',
    'Before and alongside my research, I have worked as a software engineer on data-intensive systems — event-driven IoT telemetry, time-series pipelines and LLM-based workflows — which shapes my interest in explainable models that can be deployed and audited in real decision pipelines.',
  ],
  interests: [
    {
      title: 'Explainable AI',
      description:
        'Stability of SHAP explanations under data perturbation, and how to quantify and communicate the uncertainty of feature attributions.',
    },
    {
      title: 'Cost-sensitive decision making',
      description:
        'Credit scoring under asymmetric misclassification costs: expected-cost minimisation and cost-optimal decision thresholds.',
    },
    {
      title: 'Multi-objective model selection',
      description:
        'Pareto analysis and preference-aware selection when accuracy, cost and explanation reliability conflict.',
    },
    {
      title: 'Data mining & intelligent systems',
      description:
        'Anomaly detection and data-intensive decision-support systems that connect learning components with dependable data infrastructure.',
    },
  ],
} as const;
