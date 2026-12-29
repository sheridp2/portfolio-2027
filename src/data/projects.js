// type: 'work' (built for an employer) or 'personal'.
// Any link can be left out and its button won't render.
export const projects = [
  {
    id: 'rei-cart',
    name: 'REI Cart',
    company: 'REI',
    type: 'work',
    image: '/projects/reiCart.png',
    description: 'Shopping cart for REI.com, one of the largest outdoor retail e-commerce sites.',
    tech: ['Vue 3', 'Vuex', 'CSS'],
    live: 'https://www.rei.com/ShoppingCart',
  },
  {
    id: 'rei-checkout',
    name: 'REI Checkout',
    company: 'REI',
    type: 'work',
    image: '/projects/reiCheckout.png',
    description: 'REI.com checkout flow: contact and billing, shipping, payment and co-op membership status.',
    tech: ['RiotJS', 'CSS'],
    live: 'https://www.rei.com/ShoppingCart',
  },
  {
    id: 'theme-park',
    name: 'Theme Park Wait Times',
    company: 'Personal',
    type: 'personal',
    image: '/projects/themepark-waittime.png',
    description: 'Dashboard showing real-time wait times for theme park attractions, with predictive wait times planned.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS'],
    live: 'https://theme-park-wait-frontend.vercel.app/',
    frontendRepo: 'https://github.com/sheridp2/theme-park-wait-frontend',
    backendRepo: 'https://github.com/sheridp2/theme-park-wait-times',
  },
  {
    id: 'expense-tracker',
    name: 'Expense Tracker',
    company: 'Personal',
    type: 'personal',
    image: '/projects/Expense-Tracker.png',
    description: 'Personal finance app for tracking expenses and analyzing savings trends.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS'],
    live: 'https://expense-tracker-steel-zeta.vercel.app',
    frontendRepo: 'https://github.com/sheridp2/Expense-Tracker',
    backendRepo: 'https://github.com/sheridp2/Expense-Tracker-Backend',
  },
  {
    id: 'ms-accessibility',
    name: 'Microsoft Accessibility Dashboard',
    company: 'iSoftStone',
    type: 'work',
    image: '/projects/dashboard-insights.png',
    description: 'Dashboard categorizing accessibility feedback threads across Microsoft products.',
    tech: ['React', 'Node.js', 'Express', 'Accessibility'],
    live: 'http://dashboardaccessibility.azurewebsites.net/',
  },
  {
    id: 'ai4a',
    name: 'AI for Accessibility Captioning',
    company: 'iSoftStone',
    type: 'work',
    image: '/projects/ai4accessibility.png',
    description: 'Accessible web app using Azure AI to generate image captions and audio descriptions.',
    tech: ['React', 'Node.js', 'Express', 'Azure', 'Accessibility'],
    live: 'https://ai4accessibility.azurewebsites.net/',
  },
  {
    id: 'reacter',
    name: 'Reacter',
    company: 'Personal',
    type: 'personal',
    image: '/projects/reacter.png',
    description: 'Twitter-style social app with sign-up and login, posting, comments and likes.',
    tech: ['React', 'GraphQL', 'Node.js', 'Express', 'MongoDB'],
    live: 'https://react-social-media-app.vercel.app/',
    frontendRepo: 'https://github.com/sheridp2/react-social-media-app',
    backendRepo: 'https://github.com/sheridp2/react-social-media-app-backend',
  },
  {
    id: 'memories',
    name: 'Memories',
    company: 'Personal',
    type: 'personal',
    image: '/projects/memories.png',
    description: 'Share photos and memories, and like and comment on other people’s posts.',
    tech: ['React', 'Redux', 'Node.js', 'Express', 'Material UI'],
    live: 'https://react-node-memories.vercel.app/',
    frontendRepo: 'https://github.com/sheridp2/React-node-memories',
  },
  {
    id: 'fluke-global',
    name: 'Fluke US & Global Sites',
    company: 'Fluke',
    type: 'work',
    image: '/projects/img-5.png',
    description: 'Maintenance and new-product launches across Fluke’s US site and 63 global sites.',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Drupal'],
    live: 'https://www.fluke.com/en-us',
  },
  {
    id: 'fluke-ti101',
    name: 'Thermal Imaging 101',
    company: 'Fluke',
    type: 'work',
    image: '/projects/img-2.png',
    description: 'Fluke’s interactive guide to the fundamentals of thermal imaging.',
    tech: ['HTML5', 'CSS3', 'Bootstrap'],
    live: 'http://a.fluke.com/IG-GL-TI-THERMALIMAGING101-LP-1-A',
  },
  {
    id: 'fluke-spot',
    name: 'Spot the Differences',
    company: 'Fluke',
    type: 'work',
    image: '/projects/img-3.png',
    description: 'Thermal imager application guide with an interactive game and contact form.',
    tech: ['HTML5', 'CSS3', 'Bootstrap'],
  },
  {
    id: 'fluke-zip',
    name: 'Zip to Sales Tool',
    company: 'Fluke',
    type: 'work',
    image: '/projects/ziptosaleImage.png',
    description: 'Internal Fluke tool for finding the right sales rep by zip code.',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap'],
    live: 'https://content.fluke.com/test/ziptosales/ziptosales.html',
  },
]

// Lowercased, punctuation-free name used in links: "Node.js" -> "nodejs"
export const slug = (name) => name.toLowerCase().replace(/[^a-z0-9]/g, '')

// Filter links look like #projects/rei or #projects/html5+css3: each "+"-separated
// part can be a company or a tech. A project matches if any part matches.
export const matchesFilter = (project, param) => {
  const parts = param.split('+')
  return parts.includes(slug(project.company)) || project.tech.some((t) => parts.includes(slug(t)))
}

// Readable label for a filter, e.g. "REI" or "HTML5 / CSS3"
export const filterLabel = (param) => {
  const names = new Map()
  for (const p of projects) for (const n of [p.company, ...p.tech]) names.set(slug(n), n)
  return param.split('+').map((part) => names.get(part)).filter(Boolean).join(' / ')
}
