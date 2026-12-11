/** Research page content. Figures come from the SIMC 2026 camera-ready paper and the M.Sc. thesis. */

export const thesis = {
  title: 'Explainable Machine Learning for Cost Optimization in Bank Credit Scoring Models',
  titleNative: 'Học máy giải thích được để tối ưu hóa chi phí trong mô hình chấm điểm tín dụng tại ngân hàng',
  degree: 'M.Sc. thesis',
  institution: 'University of Information Technology, VNU-HCM',
  year: 2026,
  supervisors: ['Dr. Tri Nhut Do', 'Dr. Xuan Phi Nguyen'],
  summary:
    'Credit-scoring models are usually judged by symmetric metrics such as ROC-AUC, even though bank losses are asymmetric: approving a borrower who later defaults costs far more than rejecting a sound one. Post-hoc explanations can also shift under small changes in the data, which weakens their value for model oversight. The thesis proposes a multi-objective evaluation framework that links these concerns and supports model choice when no single model is best on every objective.',
  axes: [
    {
      title: 'Discrimination',
      description: 'ROC-AUC, PR-AUC and the KS statistic on a held-out test set.',
    },
    {
      title: 'Expected cost',
      description:
        'Expected cost at a cost-optimal threshold t*, with an asymmetric cost ratio C_FN : C_FP = 5 : 1 and a sensitivity sweep from 3 : 1 to 10 : 1.',
    },
    {
      title: 'Explanation stability',
      description:
        'Agreement of global SHAP rankings across 50 bootstrap refits (1,225 pairs), measured with Jaccard@k and Spearman ρ.',
    },
  ],
  setup:
    'Logistic Regression, Random Forest, XGBoost and LightGBM are compared on the Home Credit Default Risk benchmark (307,511 applications, about 8% default rate) and the UCI German Credit dataset (1,000 applications). NSGA-II non-dominated sorting identifies the Pareto front, and a weighted composite score selects a model according to an institution’s risk appetite.',
  findings: [
    'Replacing the default 0.5 cut-off with the cost-optimal threshold lowers expected cost by 11.8–15.5% on Home Credit.',
    'XGBoost has the highest ROC-AUC (0.7573), while LightGBM has the lowest expected cost (0.3374) and the best equal-weight composite score.',
    'Explanation stability does not follow the white-box versus black-box order: Random Forest gives the most stable SHAP rankings, and Logistic Regression the least stable in the one-hot encoded feature space.',
    'XGBoost, LightGBM and Random Forest form the three-objective Pareto front; shifting the weights towards stability moves the recommendation from LightGBM to Random Forest.',
  ],
  links: [
    { label: 'Paper (SIMC 2026)', href: '/publications' },
    { label: 'Reproduction code', href: 'https://github.com/hoigreen/credit-scoring-xai-repro' },
  ],
} as const;

/** Directions for doctoral research, building on the thesis. */
export const directions = [
  {
    title: 'Uncertainty-aware explanations',
    description:
      'Post-hoc explainers report feature attributions as fixed numbers, yet the thesis shows that these rankings move under data perturbation. I want to represent attributions with interval-valued, evidential belief structures, so that a decision system can quantify vagueness and conflict among explanations instead of hiding it.',
  },
  {
    title: 'Multi-criteria decision making under uncertainty',
    description:
      'Formulating credit assessment as a multi-criteria decision problem in which predictive accuracy, expected financial cost and explanation stability are optimised together, with explicit stability constraints during training rather than checked only after it.',
  },
  {
    title: 'From framework to deployable decision engines',
    description:
      'Validating these models on large public credit datasets and in streaming settings, drawing on my experience building data-intensive systems, so that explanations stay reliable and auditable in production.',
  },
] as const;
