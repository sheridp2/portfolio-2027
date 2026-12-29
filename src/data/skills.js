import { jobs } from './experience'
import { projects, slug } from './projects'

// Skills grouped into the categories shown in the Skills blade menu.
// `match` lists the tech names (as written in projects.js and experience.js)
// that count as this skill; usage counts and "at work since" come from those.
// Blurbs are drafts: rewrite them in your own voice.
const categories = [
  {
    id: 'frontend',
    label: 'Frontend',
    icon: 'code',
    skills: [
      { name: 'React', abbr: 'Re', match: ['React'], blurb: 'My go-to for interactive UIs, from dashboards to social apps.' },
      { name: 'Vue 3', abbr: 'Vu', match: ['Vue 3'], blurb: 'Helped move REI’s checkout to Vue 3.' },
      { name: 'JavaScript', abbr: 'JS', match: ['JavaScript'], blurb: 'The foundation of everything I build.' },
      { name: 'HTML & CSS', abbr: '</>', match: ['HTML5', 'CSS3', 'CSS'], blurb: 'Semantic markup and responsive, accessible layouts.' },
      { name: 'Tailwind CSS', abbr: 'Tw', match: ['Tailwind CSS'], blurb: 'Fast, consistent styling for recent work and side projects.' },
    ],
  },
  {
    id: 'backend',
    label: 'Backend & Data',
    icon: 'server',
    skills: [
      { name: 'Node.js', abbr: 'No', match: ['Node.js'], blurb: 'APIs and servers behind my full-stack projects.' },
      { name: 'Express', abbr: 'Ex', match: ['Express'], blurb: 'REST APIs for apps like Expense Tracker and Reacter.' },
      { name: 'MongoDB', abbr: 'Mo', match: ['MongoDB'], blurb: 'Data storage for my full-stack side projects.' },
      { name: 'GraphQL', abbr: 'GQ', match: ['GraphQL'], blurb: 'The API layer behind Reacter.' },
      { name: 'Ruby', abbr: 'Rb', match: ['Ruby'], blurb: 'Middleware connecting RAM Mounts’ site to Power Automate.' },
      { name: 'Google Maps API', abbr: 'Ma', match: ['Google Maps API'], blurb: 'Built RAM Mounts’ “Find a Store” locator.' },
    ],
  },
  {
    id: 'craft',
    label: 'Craft & Tools',
    icon: 'tool',
    skills: [
      { name: 'Accessibility', abbr: 'A11y', match: ['Accessibility'], blurb: 'Raised REI Checkout’s accessibility ratings by 40%.' },
      { name: 'A/B testing', abbr: 'AB', match: ['A/B testing'], blurb: 'Shipped and measured checkout experiments at REI.' },
      { name: 'Jest', abbr: 'Je', match: [], blurb: 'Unit tests that keep releases safe.' },
      { name: 'Claude Code', abbr: 'CC', match: [], blurb: 'AI pair programming, including on this site.' },
    ],
  },
]

const startYear = (job) => Number(job.years.slice(0, 4))

// Add usage details to every skill
export const skillGroups = categories.map((group) => ({
  ...group,
  skills: group.skills.map((skill) => {
    const uses = (techList = []) => techList.some((t) => skill.match.includes(t))
    const atJobs = jobs.filter((j) => uses(j.tech))
    return {
      ...skill,
      jobs: atJobs.map((j) => j.short),
      projectCount: projects.filter((p) => uses(p.tech)).length,
      since: atJobs.length ? Math.min(...atJobs.map(startYear)) : null,
      // Link that opens Projects filtered to this skill
      filter: skill.match.map(slug).join('+'),
    }
  }),
}))

export const allSkills = skillGroups.flatMap((g) => g.skills)

// The skill used in the most projects, for the summary card
export const topSkill = allSkills.reduce((a, b) => (b.projectCount > a.projectCount ? b : a))

// Banner text. Check: guessed from your C++ coursework at UW Bothell.
export const learning = 'C++'
