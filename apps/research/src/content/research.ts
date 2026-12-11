/** Research overview. Claims follow the final M.Sc. thesis (24 Nov 2026) and the SIMC 2026 paper. */

export const researchIntro =
  'I study how credit-risk models should be evaluated and chosen when predictive accuracy, asymmetric financial cost and the stability of explanations pull in different directions.';

export const overview = [
  'Machine-learning models for credit risk are usually compared by how well they rank borrowers, for example by ROC-AUC. A lending decision is different: approving a borrower who later defaults costs far more than turning away a sound one, and the explanations given to auditors and loan officers are only useful if they do not change whenever the model is retrained on slightly different data. My research asks how to evaluate and select models when discrimination, financial cost and explanation stability have to be weighed together.',
  'In my M.Sc. thesis and SIMC 2026 paper, I built a framework that measures all three for each candidate model. It uses expected cost at a decision threshold tuned to an asymmetric cost matrix, and the agreement of SHAP feature rankings across bootstrap refits. Pareto analysis then removes dominated models, and a weighted score reflects an institution’s priorities. On the Home Credit benchmark, moving the threshold reduced expected cost by more than the gap between the best and the worst model. On both benchmarks, explanation stability did not follow the usual white-box versus black-box order, and no model was best on every objective, so the right choice depends on the lender’s risk appetite.',
] as const;

export const thesis = {
  title: 'Explainable Machine Learning for Cost Optimization in Bank Credit Scoring Models',
  meta: 'M.Sc. thesis, University of Information Technology, VNU-HCM, defended December 2026. Supervisors: Dr. Tri Nhut Do and Dr. Xuan Phi Nguyen. Results in press in the SIMC 2026 proceedings (Springer LNEE).',
  links: [
    { label: 'Paper (SIMC 2026)', href: '/publications' },
    { label: 'Reproduction code', href: 'https://github.com/hoigreen/credit-scoring-xai-repro' },
  ],
} as const;

/** Next directions: broader themes that grow out of the thesis (Chapter 6) and my research interests. */
export const directions = [
  {
    title: 'Trustworthy explanations',
    description:
      'Explanations that hold up when data and models change: measuring their stability and uncertainty, from global feature rankings down to the reasons given for an individual decision.',
  },
  {
    title: 'Decision-aware machine learning',
    description:
      'Learning and evaluating models by the real consequences of their decisions, using calibrated risk estimates, instance-dependent costs and decision rules that reflect what errors actually cost.',
  },
  {
    title: 'Reliability under change',
    description:
      'Studying how performance, cost and explanations behave under distribution shift and repeated retraining, with out-of-time evaluation and monitoring that make long-term behaviour visible.',
  },
  {
    title: 'Responsible model selection',
    description:
      'Choosing among models when accuracy, cost, stability, fairness, calibration and latency conflict, through transparent multi-objective methods that apply to credit risk and other high-stakes tabular domains.',
  },
] as const;
