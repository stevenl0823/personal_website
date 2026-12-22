// Planning notes retained for future portfolio updates. These briefs are not published as finished work.
export const projectBriefs = [
  {
    title: 'Sports Ticketing & Revenue Intelligence',
    category: 'Business analytics',
    question:
      'Which events, sales windows, and customer segments should a venue team prioritize?',
    tools: ['SQL', 'Tableau', 'Excel'],
    materials: [
      'Public or clearly labeled synthetic ticket transactions and a data dictionary',
      'SQL data model, reusable queries, and revenue reconciliation checks',
      'Dashboard covering sales pace, sell-through, net revenue, and customer segments',
      'A short pricing or marketing recommendation supported by the analysis',
    ],
  },
  {
    title: 'Customer Retention & Experiment Evaluation',
    category: 'Product analytics',
    question:
      'Does a product or campaign change improve customer outcomes enough to justify rollout?',
    tools: ['SQL', 'Python / R', 'Statistical analysis'],
    materials: [
      'Funnel and cohort definitions with SQL queries',
      'Public experiment data or a clearly labeled simulation',
      'Experiment design, sample-size reasoning, effect sizes, and uncertainty',
      'A launch, iterate, or stop recommendation with business guardrails',
    ],
  },
  {
    title: 'Demand Forecasting & Model Evaluation',
    category: 'Data science',
    question:
      'Can an event-demand forecast improve on a simple baseline and support planning?',
    tools: ['Python / R', 'Forecasting', 'Model validation'],
    materials: [
      'Documented historical data and a clear forecast horizon',
      'Time-based training and test sets with leakage checks',
      'A baseline, model comparison, error metrics, and diagnostic charts',
      'Reproducible code and an explanation of decision implications and limitations',
    ],
  },
  {
    title: 'Data Quality & Reporting Pipeline',
    category: 'Data analytics',
    question:
      'How can messy records be transformed into reliable reporting tables?',
    tools: ['SQL', 'Python', 'Data validation'],
    materials: [
      'Public or synthetic raw records and a data dictionary',
      'Documented cleaning, joining, and transformation rules',
      'Before-and-after quality checks and automated validation',
      'Reusable reporting tables, code, and a concise explanation of the workflow',
    ],
  },
] as const;
