// The four portfolio models. Every person, employer, project, number and certificate here is made up
// for the prototype. Avatars and project covers are drawn in code, so no real person's photo is used.

export type ArtKind = 'dashboard' | 'shop' | 'mobile' | 'terminal' | 'map' | 'brand' | 'poster' | 'web' | 'chart' | 'campaign';
export type Social = 'github' | 'linkedin' | 'x' | 'dribbble' | 'behance' | 'instagram' | 'email';

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  tags: string[];
  year: string;
  role: string;
  art: ArtKind;
  colors: [string, string];
  problem: string;
  solution: string;
  outcomes: string[];
  stack: string[];
}

export interface Person {
  slug: string;
  kind: string;
  usedBy: string;
  name: string;
  initials: string;
  role: string;
  roles: string[];
  location: string;
  email: string;
  availability: string;
  theme: {
    bg: string; text: string; muted: string; accent: string; accentText: string; card: string; line: string; soft: string;
    display: string; dark: boolean; avatar: [string, string];
  };
  intro: string;
  about: string[];
  stats: { v: string; l: string }[];
  skills: { group: string; items: string[] }[];
  experience: { when: string; title: string; org: string; text: string }[];
  education: { when: string; title: string; org: string; text?: string }[];
  workLabel: string;
  projects: Project[];
  certificates: { title: string; issuer: string; year: string }[];
  testimonials: { text: string; name: string; role: string }[];
  social: Social[];
  extra?: { title: string; items: { label: string; text: string }[] };
}

export const PEOPLE: Person[] = [
  {
    slug: 'developer',
    kind: 'Developer portfolio',
    usedBy: 'Software engineers, web developers and freelancers',
    name: 'Arjun Varma',
    initials: 'AV',
    role: 'Full-stack developer',
    roles: ['Full-stack developer', 'React & Node.js engineer', 'I build fast web apps'],
    location: 'Hyderabad, India',
    email: 'arjun@example.com',
    availability: 'Open to freelance projects',
    theme: {
      bg: '#0A0A0B', text: '#ECECEA', muted: '#8A8A86', accent: '#F5A524', accentText: '#120C02', card: '#111113', line: '#222225', soft: '#17171A',
      display: '"Inter Tight", Inter, sans-serif', dark: true, avatar: ['#F5A524', '#E5484D'],
    },
    intro: 'I design and build web apps that load fast, scale well and are a joy to use, from the database to the last button.',
    about: [
      'I started coding in college to automate my own timetable and never stopped. Over the last five years I have shipped dashboards for fintech teams, online stores and real-time tracking apps.',
      'I care about clean code, quick load times and products people actually enjoy using. Outside work I maintain a few open-source tools and mentor students at weekend hackathons.',
    ],
    stats: [{ v: '5+', l: 'years building' }, { v: '30+', l: 'apps shipped' }, { v: '12', l: 'open-source repos' }],
    skills: [
      { group: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Redux'] },
      { group: 'Backend', items: ['Node.js', 'Express', 'PostgreSQL', 'Redis', 'REST & GraphQL'] },
      { group: 'Cloud & tools', items: ['AWS', 'Docker', 'Vercel', 'GitHub Actions', 'Jest'] },
    ],
    experience: [
      { when: '2023 – now', title: 'Senior software engineer', org: 'Sample Fintech Pvt Ltd', text: 'Lead the web team for a payments dashboard used by 2,000+ merchants.' },
      { when: '2021 – 2023', title: 'Software engineer', org: 'Sample SaaS Co.', text: 'Built the billing and reports modules; cut page load times by 60%.' },
      { when: '2019 – 2021', title: 'Frontend developer', org: 'Sample Digital Agency', text: 'Delivered 15+ client websites and online stores.' },
    ],
    education: [{ when: '2015 – 2019', title: 'B.Tech, Computer Science', org: 'Sample Institute of Technology', text: 'CGPA 8.4' }],
    workLabel: 'Projects',
    projects: [
      {
        slug: 'payflow', title: 'PayFlow dashboard', tagline: 'A payments dashboard merchants check every morning.', tags: ['Web app', 'Fintech'], year: '2025', role: 'Lead developer',
        art: 'dashboard', colors: ['#22D3EE', '#6366F1'],
        problem: 'Merchants were downloading spreadsheets every day to see their payments, refunds and settlements, which took up to two hours.',
        solution: 'A live dashboard with filters, charts and one-click reports, backed by a reporting API with cached daily summaries.',
        outcomes: ['Daily reporting down from 2 hours to 5 minutes', '2,000+ merchants use it every week', 'Support tickets about payouts down 35%'],
        stack: ['Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Redis'],
      },
      {
        slug: 'quickcart', title: 'QuickCart store', tagline: 'An online grocery store that works even on slow 3G.', tags: ['E-commerce', 'PWA'], year: '2024', role: 'Full-stack developer',
        art: 'shop', colors: ['#34D399', '#0EA5E9'],
        problem: 'A local grocery chain was losing mobile customers because their old site took 9 seconds to load.',
        solution: 'An installable web app with an offline-ready product catalogue, a three-step checkout and UPI payments.',
        outcomes: ['Lighthouse performance score of 98', 'Checkout 40% faster', 'Mobile orders doubled in three months'],
        stack: ['React', 'Vite', 'Express', 'PostgreSQL', 'Razorpay (test)'],
      },
      {
        slug: 'clinicbook', title: 'ClinicBook', tagline: 'Appointment booking for a chain of 12 clinics.', tags: ['Web app', 'Healthcare'], year: '2024', role: 'Backend developer',
        art: 'mobile', colors: ['#F472B6', '#8B5CF6'],
        problem: 'Patients could only book by phone, and receptionists juggled four paper registers.',
        solution: 'An API and booking screens with doctor calendars, SMS reminders and a reception view.',
        outcomes: ['70% of bookings now made online', 'No-shows down 25% thanks to reminders'],
        stack: ['Node.js', 'Express', 'PostgreSQL', 'Docker'],
      },
      {
        slug: 'devnotes', title: 'devnotes CLI', tagline: 'An open-source tool for keeping notes in your terminal.', tags: ['Open source', 'Tool'], year: '2023', role: 'Creator & maintainer',
        art: 'terminal', colors: ['#A3E635', '#22D3EE'],
        problem: 'Developers lose small notes and commands across chats, docs and sticky notes.',
        solution: 'A tiny command-line tool that saves, tags and searches Markdown notes right from the terminal.',
        outcomes: ['1,200+ stars (sample number)', '30+ community contributors'],
        stack: ['TypeScript', 'Node.js', 'SQLite'],
      },
      {
        slug: 'fleet', title: 'Fleet tracker', tagline: 'Live map of delivery bikes for a logistics startup.', tags: ['Web app', 'Real-time'], year: '2022', role: 'Full-stack developer',
        art: 'map', colors: ['#FBBF24', '#F97316'],
        problem: 'Dispatchers called riders one by one to find out where they were.',
        solution: 'A real-time map with live rider positions over WebSockets, route history and delay alerts.',
        outcomes: ['Average delivery time down 18%', 'Dispatch calls down by half'],
        stack: ['React', 'Socket.IO', 'Node.js', 'Redis', 'Maps API'],
      },
    ],
    certificates: [
      { title: 'AWS Certified Developer – Associate', issuer: 'Amazon Web Services', year: '2024' },
      { title: 'Meta Front-End Developer', issuer: 'Coursera', year: '2022' },
      { title: 'Node.js Application Developer', issuer: 'OpenJS Foundation', year: '2021' },
    ],
    testimonials: [
      { text: 'Arjun shipped our dashboard two weeks early and it has not gone down once.', name: 'Priya S.', role: 'Product head, sample fintech' },
      { text: 'Clear communication, clean code, and he explains tech in plain words.', name: 'Ravi K.', role: 'Founder, sample grocery chain' },
    ],
    social: ['github', 'linkedin', 'x', 'email'],
  },
  {
    slug: 'designer',
    kind: 'Designer portfolio',
    usedBy: 'UI/UX designers, graphic and brand designers, illustrators',
    name: 'Meera Iyer',
    initials: 'MI',
    role: 'UI/UX & brand designer',
    roles: ['Product designer', 'UI/UX for apps & websites', 'Brand identity & illustration'],
    location: 'Bengaluru, India',
    email: 'meera@example.com',
    availability: 'Booking projects for next month',
    theme: {
      bg: '#F2EDE4', text: '#171412', muted: '#6B645C', accent: '#D9472B', accentText: '#FFFFFF', card: '#FBF8F3', line: '#DED6C8', soft: '#E9E2D6',
      display: '"Instrument Serif", Georgia, serif', dark: false, avatar: ['#D9472B', '#171412'],
    },
    intro: 'I design apps, websites and brands that feel simple, look memorable and help businesses grow.',
    about: [
      'I have spent seven years turning messy ideas into clear, friendly products, from habit apps and learning platforms to restaurant brands.',
      'My process is simple: understand the people, sketch a lot, test early and polish until it feels right. I work best with founders and small teams who care about details.',
    ],
    stats: [{ v: '7', l: 'years designing' }, { v: '60+', l: 'products & brands' }, { v: '4.9★', l: 'client rating' }],
    skills: [
      { group: 'Product design', items: ['UX research', 'Wireframes', 'UI design', 'Prototyping', 'Design systems'] },
      { group: 'Brand', items: ['Logo design', 'Visual identity', 'Illustration', 'Packaging'] },
      { group: 'Tools', items: ['Figma', 'Illustrator', 'Photoshop', 'Framer', 'After Effects'] },
    ],
    experience: [
      { when: '2023 – now', title: 'Independent designer', org: 'Self-employed', text: 'Product and brand design for startups and local businesses.' },
      { when: '2020 – 2023', title: 'Lead product designer', org: 'Sample Design Studio', text: 'Led a team of four designing apps for health, education and food clients.' },
      { when: '2018 – 2020', title: 'UI designer', org: 'Sample App Co.', text: 'Designed screens and the design system for a shopping app.' },
    ],
    education: [{ when: '2014 – 2018', title: 'B.Des, Communication Design', org: 'Sample School of Design' }],
    workLabel: 'Selected work',
    projects: [
      {
        slug: 'pulse-app', title: 'Pulse habit app', tagline: 'A calm habit tracker people actually keep using.', tags: ['App design', 'UX'], year: '2025', role: 'Product designer',
        art: 'mobile', colors: ['#6D4AFF', '#C6F432'],
        problem: 'Most habit apps feel like homework. Testers quit within a week.',
        solution: 'A one-tap daily view, streak freeze days and gentle reminders, tested with 40 users over three rounds.',
        outcomes: ['Day-30 retention up from 18% to 46% in tests', 'Onboarding cut from 6 screens to 2'],
        stack: ['Figma', 'User interviews', 'Prototype testing'],
      },
      {
        slug: 'spice-route', title: 'Spice Route Kitchen', tagline: 'A warm, modern brand for a family restaurant.', tags: ['Branding', 'Print'], year: '2025', role: 'Brand designer',
        art: 'brand', colors: ['#C2531F', '#F59E0B'],
        problem: 'A 20-year-old family restaurant looked dated next to new cafés in the area.',
        solution: 'A new logo, colour palette, menu design, signage and Instagram templates rooted in spice-market colours.',
        outcomes: ['Weekend footfall up 22% after relaunch', 'Instagram followers doubled in 4 months'],
        stack: ['Illustrator', 'Photoshop', 'Print production'],
      },
      {
        slug: 'speakup', title: 'SpeakUp learning app', tagline: 'Spoken-English practice made friendly.', tags: ['App design', 'EdTech'], year: '2024', role: 'Lead designer',
        art: 'web', colors: ['#0D9488', '#FB923C'],
        problem: 'Learners were shy to speak and dropped out of live classes.',
        solution: 'Private practice rooms, voice feedback and progress badges, designed with students from tier-2 cities.',
        outcomes: ['Course completion up 31%', 'App store rating 4.7 (sample)'],
        stack: ['Figma', 'Design system', 'Usability testing'],
      },
      {
        slug: 'green-meadows', title: 'Green Meadows homes', tagline: 'Website and brochure for a housing project.', tags: ['Web design', 'Print'], year: '2024', role: 'UI & print designer',
        art: 'poster', colors: ['#15803D', '#CA8A04'],
        problem: 'The builder needed to explain 320 homes and 20 amenities without overwhelming buyers.',
        solution: 'A simple website and a 12-page brochure built around floor-plan cards and an amenities map.',
        outcomes: ['Site visit bookings up 2.4×', 'Brochure reused for all sales events'],
        stack: ['Figma', 'InDesign', 'Illustrator'],
      },
      {
        slug: 'bank-app', title: 'Banking app redesign', tagline: 'Fewer taps for everyday payments.', tags: ['App design', 'UX'], year: '2023', role: 'UX designer',
        art: 'dashboard', colors: ['#2563EB', '#22D3EE'],
        problem: 'Sending money took 9 taps and older users often got lost.',
        solution: 'A redesigned home screen with favourite contacts, bigger text and a 3-tap payment flow.',
        outcomes: ['Payment completion up 19% in tests', 'Accessibility score raised to AA'],
        stack: ['Figma', 'Accessibility audit', 'A/B testing'],
      },
      {
        slug: 'festival', title: 'Festival poster series', tagline: 'Twelve posters for a city cultural festival.', tags: ['Illustration', 'Print'], year: '2023', role: 'Illustrator',
        art: 'campaign', colors: ['#E11D48', '#FACC15'],
        problem: 'The festival wanted one bold look that worked for 12 very different events.',
        solution: 'A shared grid and type system with a unique hand-drawn illustration per event.',
        outcomes: ['Used across 200+ city hoardings', 'Shortlisted for a sample design award'],
        stack: ['Procreate', 'Illustrator'],
      },
    ],
    certificates: [
      { title: 'Google UX Design Certificate', issuer: 'Coursera', year: '2020' },
      { title: 'Interaction Design Specialisation', issuer: 'Coursera', year: '2019' },
    ],
    testimonials: [
      { text: 'Meera understood our customers better than we did. The new app feels effortless.', name: 'Kiran D.', role: 'Founder, sample app' },
      { text: 'Our restaurant finally looks the way our food tastes.', name: 'Lakshmi R.', role: 'Owner, sample restaurant' },
    ],
    social: ['dribbble', 'behance', 'instagram', 'linkedin', 'email'],
  },
  {
    slug: 'student',
    kind: 'Student / fresher portfolio',
    usedBy: 'College students, freshers and job seekers',
    name: 'Rahul Teja',
    initials: 'RT',
    role: 'Final-year B.Tech CSE student',
    roles: ['Aspiring software engineer', 'Java · Python · Web', 'Open to internships & jobs'],
    location: 'Guntur, Andhra Pradesh',
    email: 'rahul@example.com',
    availability: 'Available from June 2027',
    theme: {
      bg: '#FAFAF6', text: '#111111', muted: '#5E5E58', accent: '#2F55E4', accentText: '#FFFFFF', card: '#FFFFFF', line: '#E4E3DA', soft: '#F0EFE7',
      display: '"Space Grotesk", Inter, sans-serif', dark: false, avatar: ['#2F55E4', '#FFD84D'],
    },
    intro: 'Final-year computer science student who loves building useful apps, solving DSA problems and winning hackathons with friends.',
    about: [
      'I am a final-year B.Tech CSE student from Guntur. I enjoy turning everyday college problems into small apps: attendance, bus passes and event websites.',
      'I have completed two internships, solved 600+ coding problems and led my team to two hackathon wins. I am looking for a software engineering role where I can keep learning.',
    ],
    stats: [{ v: '8.7', l: 'CGPA' }, { v: '2', l: 'internships' }, { v: '600+', l: 'problems solved' }],
    skills: [
      { group: 'Programming', items: ['Java', 'Python', 'C', 'JavaScript', 'SQL'] },
      { group: 'Web', items: ['HTML & CSS', 'React', 'Node.js', 'Firebase'] },
      { group: 'Core subjects', items: ['Data structures & algorithms', 'DBMS', 'Operating systems', 'Computer networks'] },
      { group: 'Tools', items: ['Git & GitHub', 'VS Code', 'MySQL', 'Postman'] },
    ],
    experience: [
      { when: 'May – Jul 2026', title: 'Web development intern', org: 'Sample Startup, Hyderabad', text: 'Built admin pages in React and fixed 40+ bugs in the customer app.' },
      { when: 'Jun – Jul 2025', title: 'AI/ML summer intern', org: 'Sample Labs (remote)', text: 'Cleaned data and trained a crop-price prediction model in Python.' },
    ],
    education: [
      { when: '2023 – 2027', title: 'B.Tech, Computer Science & Engineering', org: 'Sample Engineering College, Guntur', text: 'CGPA 8.7 (till 7th semester)' },
      { when: '2021 – 2023', title: 'Intermediate (MPC)', org: 'Sample Junior College', text: '96%' },
      { when: '2021', title: 'SSC (Class 10)', org: 'Sample High School', text: 'GPA 10/10' },
    ],
    workLabel: 'Projects',
    projects: [
      {
        slug: 'techfest-site', title: 'TechFest 2026 website', tagline: 'Registration site for our college tech fest.', tags: ['Web', 'Team project'], year: '2026', role: 'Team lead & frontend',
        art: 'web', colors: ['#2563EB', '#EC4899'],
        problem: 'Registrations were collected on paper and Google Forms, and teams kept losing entries.',
        solution: 'A website with event pages, online registration and a dashboard for coordinators.',
        outcomes: ['2,100+ registrations in 3 weeks', 'Used again for the next fest'],
        stack: ['React', 'Firebase', 'Tailwind CSS'],
      },
      {
        slug: 'qr-attendance', title: 'Smart QR attendance', tagline: 'Attendance in 30 seconds instead of 10 minutes.', tags: ['Mobile', 'Hackathon winner'], year: '2025', role: 'Developer',
        art: 'mobile', colors: ['#22C55E', '#14B8A6'],
        problem: 'Calling out 70 names took 10 minutes of every class.',
        solution: 'Teachers show a changing QR code; students scan it from the app, with checks to stop proxy attendance.',
        outcomes: ['Won 1st prize at a college hackathon', 'Piloted in 3 classrooms'],
        stack: ['Java', 'Android', 'Firebase'],
      },
      {
        slug: 'bus-pass', title: 'Bus pass portal', tagline: 'Apply and pay for college bus passes online.', tags: ['Web', 'Mini project'], year: '2025', role: 'Full-stack developer',
        art: 'dashboard', colors: ['#F59E0B', '#2563EB'],
        problem: 'Students stood in long queues every semester to renew bus passes.',
        solution: 'An online form with route selection, payment (test mode) and a downloadable pass.',
        outcomes: ['Queue time cut from hours to minutes in the demo', 'Graded A+ as a semester project'],
        stack: ['Node.js', 'Express', 'MySQL', 'HTML/CSS'],
      },
      {
        slug: 'crop-price', title: 'Crop price predictor', tagline: 'Helping farmers decide when to sell.', tags: ['ML', 'Internship'], year: '2025', role: 'ML intern',
        art: 'chart', colors: ['#16A34A', '#FACC15'],
        problem: 'Farmers sell at low prices because they cannot predict market trends.',
        solution: 'A model trained on past mandi prices that predicts next-week prices for 5 crops.',
        outcomes: ['Prediction error under 8% on test data', 'Presented at the internship demo day'],
        stack: ['Python', 'pandas', 'scikit-learn', 'Streamlit'],
      },
    ],
    certificates: [
      { title: 'Programming, Data Structures and Algorithms (Elite)', issuer: 'NPTEL', year: '2025' },
      { title: 'Python for Data Science', issuer: 'Sample Online Academy', year: '2024' },
      { title: '1st prize, TechFest 2026 Hackathon', issuer: 'Sample Engineering College', year: '2026' },
      { title: 'Java Programming', issuer: 'Sample Training Institute', year: '2024' },
    ],
    testimonials: [
      { text: 'Rahul picked up React in a week and was shipping real features by the end of his internship.', name: 'Sandeep M.', role: 'Engineering manager, sample startup' },
    ],
    social: ['github', 'linkedin', 'email'],
    extra: {
      title: 'Achievements',
      items: [
        { label: 'Hackathons', text: '2 wins and 3 finals in college and state-level hackathons' },
        { label: 'Coding', text: '600+ problems solved, 4-star on a sample coding platform' },
        { label: 'Leadership', text: 'Technical head of the college coding club, 2025–26' },
      ],
    },
  },
  {
    slug: 'professional',
    kind: 'Professional / consultant portfolio',
    usedBy: 'Managers, consultants, coaches, doctors, lawyers and freelancers',
    name: 'Lakshmi Prasad',
    initials: 'LP',
    role: 'Digital marketing consultant',
    roles: ['Digital marketing consultant', 'Performance ads & SEO', 'Helping local brands grow'],
    location: 'Vijayawada, India',
    email: 'lakshmi@example.com',
    availability: 'Taking 2 new clients this quarter',
    theme: {
      bg: '#F6F1E8', text: '#14202F', muted: '#5F6773', accent: '#14324F', accentText: '#F6F1E8', card: '#FFFDF8', line: '#E2DACB', soft: '#EDE5D6',
      display: '"DM Serif Display", Georgia, serif', dark: false, avatar: ['#14324F', '#B8924A'],
    },
    intro: 'I help local businesses and D2C brands get more customers from Google, Instagram and WhatsApp, with campaigns that pay for themselves.',
    about: [
      'For ten years I have run marketing for retail chains, real estate projects, clinics and online brands. I have managed over ₹4 crore in ad spend and built in-house teams from scratch.',
      'Today I work as an independent consultant: I plan the strategy, run the campaigns with your team and report results every week in plain numbers.',
    ],
    stats: [{ v: '10', l: 'years in marketing' }, { v: '50+', l: 'brands helped' }, { v: '₹4 Cr+', l: 'ad spend managed' }],
    skills: [
      { group: 'Marketing', items: ['Google Ads', 'Meta Ads', 'SEO', 'WhatsApp marketing', 'Email'] },
      { group: 'Strategy', items: ['Brand positioning', 'Content strategy', 'Funnel design', 'Budget planning'] },
      { group: 'Tools', items: ['Google Analytics 4', 'Search Console', 'HubSpot', 'Looker Studio', 'Canva'] },
    ],
    experience: [
      { when: '2023 – now', title: 'Independent consultant', org: 'Self-employed', text: 'Growth strategy and campaigns for 15+ active clients.' },
      { when: '2019 – 2023', title: 'Head of growth', org: 'Sample D2C Brand', text: 'Grew online revenue 5× and built a team of 8.' },
      { when: '2016 – 2019', title: 'Marketing manager', org: 'Sample Retail Chain', text: 'Ran launches for 22 stores across Andhra Pradesh and Telangana.' },
    ],
    education: [
      { when: '2014 – 2016', title: 'MBA, Marketing', org: 'Sample School of Business' },
      { when: '2011 – 2014', title: 'B.Com', org: 'Sample Degree College' },
    ],
    workLabel: 'Case studies',
    projects: [
      {
        slug: 'diwali-sale', title: 'Diwali sale for Rangoli Fashions', tagline: 'Record festive sales from a WhatsApp-first campaign.', tags: ['Campaign', 'Retail'], year: '2025', role: 'Campaign lead',
        art: 'campaign', colors: ['#BE123C', '#FACC15'],
        problem: 'A three-store fashion retailer wanted to beat last Diwali without doubling the ad budget.',
        solution: 'Instagram ads to a landing page, offers sent on WhatsApp and a store-visit coupon, tracked end to end.',
        outcomes: ['Festive revenue up 64% year on year', '2,700+ WhatsApp sign-ups', 'Return on ad spend of 7.2×'],
        stack: ['Meta Ads', 'WhatsApp Business', 'Landing page', 'GA4'],
      },
      {
        slug: 'site-visits', title: 'Site visits for Green Meadows', tagline: 'Filling weekends with serious home buyers.', tags: ['Lead generation', 'Real estate'], year: '2024', role: 'Strategy & ads',
        art: 'chart', colors: ['#15803D', '#CA8A04'],
        problem: 'Lots of leads, very few site visits, and the sales team was tired of junk calls.',
        solution: 'Google search ads for high-intent keywords, a qualifying form and same-day call-backs.',
        outcomes: ['Cost per site visit down 48%', 'Site visits up 2.4× in 3 months'],
        stack: ['Google Ads', 'Landing page', 'CRM'],
      },
      {
        slug: 'enrolments', title: 'Enrolments for SpeakUp Academy', tagline: 'Free demo classes that turned into paid students.', tags: ['Funnel', 'Education'], year: '2024', role: 'Consultant',
        art: 'web', colors: ['#0D9488', '#FB923C'],
        problem: 'Ads brought demo-class sign-ups, but only 6% became paying students.',
        solution: 'A reminder sequence on WhatsApp, better trainer scripts and a limited-seat offer after each demo.',
        outcomes: ['Demo-to-paid conversion up from 6% to 17%', 'Cost per enrolment down 52%'],
        stack: ['Meta Ads', 'WhatsApp automation', 'Looker Studio'],
      },
      {
        slug: 'reviews', title: 'Google reviews for Spice Route Kitchen', tagline: 'From 3.9 to 4.6 stars in six months.', tags: ['Local SEO', 'Restaurant'], year: '2023', role: 'Local SEO',
        art: 'brand', colors: ['#C2531F', '#F59E0B'],
        problem: 'Good food, but a 3.9 Google rating kept new customers away.',
        solution: 'A table QR feedback form, quick replies to every review and an updated Google Business profile.',
        outcomes: ['Rating up from 3.9 to 4.6', 'Calls from Google Maps up 80%'],
        stack: ['Google Business Profile', 'Feedback form', 'Local SEO'],
      },
    ],
    certificates: [
      { title: 'Google Ads Search Certification', issuer: 'Google', year: '2025' },
      { title: 'Meta Certified Digital Marketing Associate', issuer: 'Meta', year: '2024' },
      { title: 'Content Marketing Certification', issuer: 'HubSpot Academy', year: '2023' },
    ],
    testimonials: [
      { text: 'Lakshmi talks in sales, not clicks. Our best Diwali ever.', name: 'Padma R.', role: 'Owner, sample fashion store' },
      { text: 'Fewer leads, better leads. My sales team finally enjoys calling.', name: 'Srinivas M.', role: 'Director, sample builder' },
    ],
    social: ['linkedin', 'instagram', 'email'],
  },
];

export const getPerson = (slug: string) => PEOPLE.find(p => p.slug === slug);
