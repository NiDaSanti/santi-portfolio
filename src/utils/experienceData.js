/*
 * Newest first. Entries with `draft: true` are displayed only when
 * running `npm start`. Delete the `draft` line to publish one.
 */
const experienceData = [
  {
    id: 'vantage',
    draft: true,
    company: 'Vantage Fields Solutions LLC',
    role: 'Owner',
    dates: '2026 – Present',
    location: 'Los Angeles, CA',
    bullets: [
      'Founded and run an LLC offering custom software, web services, project management and sales consulting',
      'Rebuilt the Chosen Few Outreach Ministries website from the ground up as a pro bono project, using Node.js, htmx and Bootstrap',
      'Delivered paid client web projects, including a WordPress hosting migration and a website update for Dream a Build',
      'Manage client work from scope and agreement through launch',
    ],
  },
  {
    id: 'legacy-west',
    draft: true,
    company: 'Legacy West Development',
    role: 'Project Manager',
    dates: 'June 2026 – Present',
    location: 'Pasadena, CA',
    bullets: [
      'Work across sales, project management and internal technology for a design-build general contractor',
      'Built and launched Groundwork, an email automation system connected to the company’s CRM',
      'Built internal tools for lead intake, payment splitting and meeting notifications',
    ],
  },
  {
    id: 'sunrun',
    company: 'Sunrun',
    role: 'Sales Consultant',
    dates: '2025 – May 2026',
    location: 'Los Angeles, CA',
    bullets: [
      'Established 35+ customer accounts with 73% conversion rate, delivering consultations on solar energy solutions',
      'Developed custom web applications to optimize sales prospecting and workflow management',
      'Secured 12+ solar installations, leveraging technical expertise to explain complex solar and financial products',
      'Built strong client relationships through a consultative approach focused on long-term satisfaction',
    ],
  },
  {
    id: 'chepe',
    draft: true,
    company: 'Chepe Demo and Trash Haul',
    role: 'Software Developer and Crew Member',
    dates: '2022 – Present',
    location: 'Los Angeles, CA',
    bullets: [
      'Built a web and mobile app for route tracking and customer records while working on the same crew that uses it',
      'Trained staff on the app, which cut manual data entry errors',
      'Maintain and update it as the only developer',
    ],
  },
  {
    id: 'google',
    company: 'Google (via Adecco)',
    role: 'Web Developer — Ads Quality Admin',
    dates: '2021 – 2022',
    location: 'Los Angeles, CA',
    bullets: [
      'Enhanced advertising quality through data analysis and reporting',
      'Implemented automated language locale validation system using Google Apps Script',
      'Improved productivity and data accuracy for advertising operations',
    ],
  },
  {
    id: 'ctd',
    company: 'Code The Dream',
    role: 'Front-End Developer Intern',
    dates: '2019 – 2021',
    location: 'Durham, NC',
    bullets: [
      'Designed wireframes and landing pages to enhance user interface quality',
      'Developed internal web application for personnel and project management using React.js and Airtable',
      'Delivered mobile app used by client organisation for daily operations',
    ],
  },
  {
    id: 'usmc',
    company: 'United States Marine Corps',
    role: 'Recruiter · Supply Manager · Operations Manager',
    dates: '2007 – 2016',
    location: '',
    bullets: [
      'Led training and planning for a company of 120+ Marines',
      'Managed supply and operations, maintaining unit readiness and full accountability',
      'Managed professional growth, counselling, and evaluation of personnel',
      'Mentored new and potential employees; represented USMC in community outreach',
    ],
  },
];

export default experienceData;
