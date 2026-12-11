import type { Publication } from './types';

export const publications: Publication[] = [
  {
    id: 'truong2026multiobjective',
    title:
      'Multi-Objective Evaluation of Explainable Credit Scoring Models: Balancing Predictive Performance, Expected Cost, and SHAP Explanation Stability',
    authors: [
      { name: 'Quoc Hoi Truong', self: true },
      { name: 'Xuan Phi Nguyen', corresponding: true },
      { name: 'Tri Nhut Do', corresponding: true },
    ],
    venue: 'International Symposium on Semantic Intelligence in Massive Computing (SIMC)',
    venueShort: 'SIMC 2026',
    year: 2026,
    type: 'conference',
    status: 'In press',
    note: 'Springer Lecture Notes in Electrical Engineering (LNEE, Scopus-indexed).',
    abstract:
      'Stable, human-interpretable explanations are essential for trustworthy credit-scoring systems that satisfy regulatory oversight and empower loan officers to make accountable decisions, yet AUC alone ignores asymmetric lending losses and explanation reliability. This paper proposes a multi-objective framework jointly assessing discrimination (ROC-AUC), expected decision cost at a cost-optimal threshold t*, and global SHAP explanation stability for Logistic Regression, Random Forest, XGBoost, and LightGBM. Experiments are conducted on the Home Credit Default Risk benchmark (approximately 307,000 records, 8% default rate), ensuring full reproducibility. Explanation stability is quantified via a 50-iteration bootstrap protocol over 1,225 pairwise comparisons, measuring Jaccard@k and Spearman ρ on SHAP feature rankings. Cost is evaluated with a normalized asymmetric matrix using a C_FN to C_FP ratio of 5 to 1, where approving a client with payment difficulties is the costly false negative. XGBoost achieves the highest ROC-AUC (0.7573), while LightGBM yields the lowest expected cost (0.3374) and the best equal-weight composite score. Shifting from the 0.5 cutoff to t* reduces expected cost by 11.8–15.5%. Explanation stability does not follow the white-box versus black-box ordering: Random Forest is most stable by Jaccard@5 and Spearman ρ, whereas Logistic Regression is least stable in the one-hot encoded feature space. NSGA-II-style non-dominated sorting places XGBoost, LightGBM, and Random Forest on the three-objective Pareto front; a weighted scoring function then supports institution-specific model selection.',
    keywords: ['Credit scoring', 'Probability of Default', 'Explainable AI', 'Cost-sensitive learning', 'SHAP stability'],
    links: [
      { label: 'PDF (accepted manuscript)', href: '/papers/truong2026multiobjective-accepted.pdf' },
      { label: 'Code', href: 'https://github.com/hoigreen/credit-scoring-xai-repro' },
    ],
    bibtex: `@inproceedings{truong2026multiobjective,
  author    = {Truong, Quoc Hoi and Nguyen, Xuan Phi and Do, Tri Nhut},
  title     = {Multi-Objective Evaluation of Explainable Credit Scoring Models:
               Balancing Predictive Performance, Expected Cost, and {SHAP}
               Explanation Stability},
  booktitle = {International Symposium on Semantic Intelligence in Massive
               Computing (SIMC)},
  year      = {2026},
  series    = {Lecture Notes in Electrical Engineering},
  publisher = {Springer},
  note      = {In press}
}`,
    selected: true,
  },
];

export const selectedPublications = publications.filter((publication) => publication.selected);

/** Publications grouped by year, newest first. */
export const publicationsByYear = [...new Set(publications.map((publication) => publication.year))]
  .sort((a, b) => b - a)
  .map((year) => ({ year, items: publications.filter((publication) => publication.year === year) }));
