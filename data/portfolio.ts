import { profile } from './profile';

// Only public repositories belong in this catalog. Keep team contributions explicit.
export type Project = {
  id: string;
  category: string;
  title: string;
  description: string;
  stack: string[];
  repo: string;
  links: { label: string; href: string }[];
};

export const rally: Project = {
  id: 'rally-and-rep',
  category: 'Sports matchmaking',
  title: 'Rally & Rep',
  description: 'Players can find a partner for basketball, golf, pickleball or a gym session. The app filters out incompatible schedules, ranks the remaining matches and estimates how busy a venue is from voluntary check-ins.',
  stack: ['Python', 'FastAPI', 'PostgreSQL'],
  repo: profile.github + '/sports_buddy_find',
  links: [{ label: 'Try Rally & Rep', href: 'https://stevenl0823.github.io/sports_buddy_find/' }],
};

export const projects: Project[] = [
  {
    id: 'fitadapt',
    category: 'Training analytics',
    title: 'FitAdapt',
    description: 'Five daily ratings and recent workouts guide the next session. The progress view shows weekly activity, completion rates and sets by muscle group. Court & Course, a second planner in Chinese, uses past sets to suggest weights and reps.',
    stack: ['JavaScript', 'SVG', 'Local storage'],
    repo: profile.github + '/workout-app',
    links: [
      { label: 'Try FitAdapt', href: 'https://stevenl0823.github.io/workout-app/' },
      { label: 'Court & Course · 中文', href: 'https://stevenl0823.github.io/workout-app/fitness-planner.html?view=plan' },
    ],
  },
  {
    id: 'report-search',
    category: 'Information retrieval',
    title: 'AI report search',
    description: 'This local search tool finds passages across six reports on AI and software work. Readers can check the source pages for each answer and change the passage length to see how it affects retrieval.',
    stack: ['Python', 'Streamlit', 'TF-IDF'],
    repo: profile.github + '/chatbot_soft_dev',
    links: [
      { label: 'Run locally', href: profile.github + '/chatbot_soft_dev#run-it' },
      { label: 'Evaluation cases', href: profile.github + '/chatbot_soft_dev/blob/main/test_cases.json' },
    ],
  },
  {
    id: 'festival',
    category: 'University of Memphis · Team project',
    title: 'Mid-South Lunar New Year Festival',
    description: 'I worked on a nine-language festival site with three classmates. I added Traditional Chinese and Thai support, corrected how the chatbot answers venue questions and made each festival day a separate calendar entry.',
    stack: ['React', 'JavaScript', 'Localization'],
    repo: 'https://github.com/alexorr2142-sudo/midsouthlunar',
    links: [
      { label: 'Visit festival site', href: 'https://alexorr2142-sudo.github.io/midsouthlunar/' },
      { label: 'My contribution', href: 'https://github.com/alexorr2142-sudo/midsouthlunar/commit/94f150d77d98a540cf0605d5111892f602d0adff' },
    ],
  },
];

export const existingStudy = {
  title: 'NBA player performance and salary',
  dates: 'April – May 2022',
  description: 'I used Python in Google Colab to examine how player performance related to annual salary in the 2019–20 NBA season.',
} as const;

export const selectedExperience = [
  {
    title: 'Quantitative research & data visualization',
    type: 'Academic research',
    organization: 'University of Memphis',
    description:
      'Research experience involving regression, ANOVA, structural equation modeling, and difference-in-differences analysis of Wikipedia search data.',
    contribution:
      'Analyze research data, develop statistical models, and visualize findings for faculty teams while communicating assumptions and analytical limitations.',
    tags: ['Statistical analysis', 'Research methods', 'Visualization'],
  },
  {
    title: 'Sports venue finance & operations',
    type: 'Professional experience',
    organization: 'Mullins Center · Global Spectra',
    description:
      'Experience connecting financial reporting with the day-to-day operations of a sports venue.',
    contribution:
      'Prepared monthly financial statements and budget estimates using Sage 100 and Excel, and supported ticket sales and game-day operations.',
    tags: ['Excel', 'Financial reporting', 'Ticketing operations'],
  },
  {
    title: 'Data quality & donor database support',
    type: 'Internship',
    organization: 'Naismith Memorial Basketball Hall of Fame',
    description:
      'Hands-on experience cleaning and processing client data and maintaining donor records in a sports organization.',
    contribution:
      'Cleaned and transferred records in Excel and updated Raiser’s Edge for the Annual Giving Manager to support fundraising programs.',
    tags: ['Excel', 'Data cleaning', 'Raiser’s Edge'],
  },
  {
    title: 'Sport strategy & information systems',
    type: 'Student consulting',
    organization: 'University of Massachusetts Amherst',
    description:
      'Student consulting experience on U.S. Soccer Federation and CONCACAF strategy, alongside a separate information systems consulting engagement.',
    contribution:
      'Contributed to sport marketing and event planning recommendations and led the information systems portion of a separate consulting project.',
    tags: ['Sport management', 'Business strategy', 'IS strategy'],
  },
] as const;

export const capabilityGroups = [
  {
    title: 'Data & databases',
    items: ['SQL', 'Python · Google Colab', 'RStudio', 'MS Access', 'ERDPlus'],
    detail: 'Additional hands-on tools include Teradata SQL Assistant.',
  },
  {
    title: 'Reporting & visualization',
    items: ['Tableau', 'Advanced Excel', 'Sage 100', 'Raiser’s Edge'],
    detail:
      'Experience also includes SAP Business Objects Analysis and SAP BEx Query Designer.',
  },
  {
    title: 'Statistical methods',
    items: ['Regression', 'Difference-in-differences', 'ANOVA', 'Structural equation modeling'],
    detail:
      'Research support includes visualization of difference-in-differences analysis.',
  },
] as const;
