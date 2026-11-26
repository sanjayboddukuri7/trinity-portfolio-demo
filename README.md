# Trinity Portfolio (Prototype)

A prototype by [Trinity Tech](https://trinity-tech.vercel.app) that explains **what a personal portfolio website is** and shows **4 sample portfolios**.

## Home page

- What a personal portfolio is: one link instead of a pile of files
- Resume PDF vs portfolio website
- Cards for each model
- What every portfolio includes

## The 4 portfolios

| Model | Made-up person | Look |
|---|---|---|
| Developer | Arjun Varma, full-stack developer | Dark, cyan |
| Designer | Meera Iyer, UI/UX & brand designer | Warm, coral, serif |
| Student / fresher | Rahul Teja, final-year B.Tech CSE | Clean blue, CGPA, internships, achievements |
| Professional / consultant | Lakshmi Prasad, digital marketing consultant | Navy and cream, case studies with results |

Each portfolio has:

- Hero with availability badge, animated role line and social links
- About, stats and grouped skills
- Projects (or case studies) with tag filters and a **detail page per project**: problem, what I did, results, role and tools
- Experience and education timeline
- Certificates, testimonials and a contact form
- **Resume page** that saves as a PDF (print → Save as PDF)

People, employers, projects, numbers and certificates are made up. Avatars and project covers are drawn in code, so no real person's photo is used. Social icons link to each platform's home page. Forms save only in the visitor's browser.

## Edit or add a portfolio

All content is in `src/people.ts`.

## Run locally

```
npm install
npm run dev
```

Opens on http://127.0.0.1:3800.

## Deploy on Vercel

Import this repository as a new Vercel project (framework: Vite). Build command `npm run build`, output folder `dist`. No environment variables needed.
