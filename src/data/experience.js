// Jobs (newest first), then education. Rewritten from the resume for the screen.
// `short` and `years` feed the big two-tone lettering on the right.
// `projects` is a filter (see matchesFilter in projects.js) for the
// "See related projects" link; leave it out when there are none.
export const jobs = [
  {
    id: 'ram',
    company: 'RAM Mounts',
    short: 'RAM Mounts',
    role: 'Frontend Web Developer',
    dates: 'Nov 2025 – Present',
    years: '2025 – Now',
    location: 'Seattle, WA',
    icon: 'store',
    highlights: [
      'Built a “Find a Store” locator with the Google Maps API, plus a knowledge base and video library',
      'Redesigned key pages for better performance, SEO and accessibility',
      'Built Ruby middleware that connects the site to Microsoft Power Automate',
      'Turn requests from design, marketing and project managers into user-focused features',
    ],
    tech: ['React', 'JavaScript', 'Liquid', 'Tailwind CSS', 'Ruby', 'Google Maps API'],
  },
  {
    id: 'rei',
    company: 'REI',
    short: 'REI',
    role: 'Frontend Engineer, Checkout',
    dates: 'Oct 2021 – Aug 2024',
    years: '2021 – 2024',
    location: 'Seattle, WA',
    icon: 'cart',
    highlights: [
      'Raised Checkout’s accessibility ratings by 40%',
      'Increased conversion by cutting friction and shipping A/B-tested features',
      'Helped move Checkout to Vue 3 and refactored legacy code along the way',
      'Shipped safely to production through code review and CI/CD',
    ],
    tech: ['Vue 3', 'Vuex', 'RiotJS', 'JavaScript', 'CSS', 'A/B testing'],
    projects: 'rei',
  },
  {
    id: 'isoftstone',
    company: 'iSoftStone',
    short: 'iSoftStone',
    role: 'Software Engineer (Microsoft)',
    dates: 'Feb 2021 – Jun 2021',
    years: '2021',
    location: 'Seattle, WA',
    icon: 'access',
    highlights: [
      'Built a resource app that makes Microsoft’s accessibility tool library easier to find and use',
      'Partnered with Microsoft engineers on accessible, demo-ready prototypes',
      'Used Azure Machine Learning to generate subtitles for user videos automatically',
    ],
    tech: ['React', 'Node.js', 'Express', 'Azure ML', 'Accessibility'],
    projects: 'isoftstone',
  },
  {
    id: 'fluke',
    company: 'Fluke Corporation',
    short: 'Fluke',
    role: 'Frontend Engineer',
    dates: 'Oct 2017 – Nov 2020',
    years: '2017 – 2020',
    location: 'Everett, WA',
    icon: 'globe',
    highlights: [
      'Launched and maintained 63 international e-commerce sites',
      'Built custom, mobile-friendly landing pages with stakeholders across the business',
      'Worked across Drupal, Microsoft CMS, Eloqua and Shopify',
    ],
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap', 'Drupal'],
    projects: 'fluke',
  },
]

export const education = [
  {
    id: 'uwb',
    company: 'University of Washington Bothell',
    short: 'UW Bothell',
    role: 'Graduate Certificate, Software Design & Development',
    dates: 'Sep 2025 – Present',
    years: '2025 – Now',
    icon: 'school',
    highlights: [
      'Deepening computer science fundamentals alongside my day job',
      // Check: inferred from your C++ coursework repos
      'Coursework in C++, data structures and software design',
    ],
  },
  {
    id: 'wwu',
    company: 'Western Washington University',
    short: 'WWU',
    role: 'B.S. Environmental Science',
    dates: 'Sep 2013 – Dec 2018',
    years: '2013 – 2018',
    icon: 'school',
    highlights: [
      'Led to a season of field work with the U.S. Forest Service before I moved into web development',
    ],
  },
]

// Numbers for the summary card
export const careerStats = [
  { label: 'Companies', value: jobs.length },
  { label: 'Sites launched', value: '63+' },
  { label: 'A11y ratings', value: '+40%' },
]
