# Wang (Steven) Liao

[Live portfolio](https://wang-steven-liao-academic.stevenl960823.chatgpt.site) · [Selected projects](https://wang-steven-liao-academic.stevenl960823.chatgpt.site/#projects) · [Résumé](https://wang-steven-liao-academic.stevenl960823.chatgpt.site/wang-liao-resume.pdf) · [GitHub](https://github.com/stevenl0823) · [LinkedIn](https://www.linkedin.com/in/wang-liao-0823/)

I study digital behavior as a Management Information Systems PhD candidate at the University of Memphis. This site brings together my work in analytics, sports business, research, and software.

## Explore the projects

| Project | What it demonstrates | Links |
| --- | --- | --- |
| Rally & Rep | Sports partner matching and venue occupancy estimates from opt-in check-ins | [Live app](https://stevenl0823.github.io/sports_buddy_find/) · [Source](https://github.com/stevenl0823/sports_buddy_find) · [Score examples](https://wang-steven-liao-academic.stevenl960823.chatgpt.site/#rally-and-rep) |
| FitAdapt and Court & Course | Readiness, training history and workout visualizations | [FitAdapt](https://stevenl0823.github.io/workout-app/) · [Court & Course in Chinese](https://stevenl0823.github.io/workout-app/fitness-planner.html?view=plan) · [Source](https://github.com/stevenl0823/workout-app) |
| AI report search | Local retrieval with TF-IDF and page citations across six reports | [Setup and source](https://github.com/stevenl0823/chatbot_soft_dev) · [Evaluation cases](https://github.com/stevenl0823/chatbot_soft_dev/blob/main/test_cases.json) |
| Mid-South Lunar New Year Festival | University of Memphis team project. I contributed multilingual chat support, venue answers and calendar exports | [Live site](https://alexorr2142-sudo.github.io/midsouthlunar/) · [Team repository](https://github.com/alexorr2142-sudo/midsouthlunar) · [My changes](https://github.com/alexorr2142-sudo/midsouthlunar/commit/94f150d77d98a540cf0605d5111892f602d0adff) |

The [NBA performance and salary study](https://wang-steven-liao-academic.stevenl960823.chatgpt.site/#nba-study) is an independent study described in my résumé. The original notebook and findings are not in this repository.

## Run locally

Use Node.js 22.13 or later and the committed lockfile.

```sh
npm ci
npm run dev
```

Run `npm run build` to create the production build. The site uses React, TypeScript, Vinext and Tailwind CSS.

## Update the portfolio

- Edit [the project catalog](data/portfolio.ts) to add a public repository, a working demo or setup guide, and a description of your contribution. The gallery is curated and makes no live GitHub API calls.
- [The match example](components/match-example.tsx) illustrates three basketball scenarios based on the [Python scoring rules](https://github.com/stevenl0823/sports_buddy_find/blob/main/src/services/matcher.py). It uses sample inputs. Recheck the examples if the source rules change.
- [Profile data](data/profile.ts) contains the biography, professional links, research, teaching and experience. [Project ideas](data/project-ideas.ts) are planning notes kept outside the public gallery.
- [The homepage](app/page.tsx) and [styles](app/globals.css) control presentation. Replace the public résumé and academic CV in `public/` when new versions are ready.

Credit course and team work accurately. Only publish material you have permission to share. Keep credentials, private application records and client or donor data out of the repository.

GitHub stores the site source. The live portfolio is deployed separately through Sites. A GitHub commit alone does not deploy it.
