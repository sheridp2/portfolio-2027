// Personal details used by the About and Contact blades.
export const profile = {
  name: 'Patrick Sheridan',
  role: 'Frontend Web Developer',
  photo: '/me.jpg',
  resume: '/resume.pdf',
  location: 'Seattle, WA',
  startYear: 2017,
  companies: 4,
  // Bar along the bottom of the About blade
  tray: { label: 'Get in touch', href: '#contact' },
  // About blade menu. Drafted from the resume: rewrite in your own voice.
  about: [
    {
      id: 'story',
      label: 'My Story',
      icon: 'story',
      title: 'From field work to frontend',
      text: [
        'I started out with a B.S. in Environmental Science and a season with the U.S. Forest Service before falling for web development.',
        'Since 2017 I’ve built for the web at Fluke, iSoftStone and REI, and today I’m a frontend developer at RAM Mounts.',
      ],
    },
    {
      id: 'craft',
      label: 'What I Do',
      icon: 'code',
      title: 'Fast, accessible e-commerce',
      text: [
        'I build storefronts and checkouts that are easy for everyone to use. At REI I helped raise Checkout’s accessibility ratings by 40% while shipping A/B-tested features.',
        'Most days that means React or Vue, Tailwind, and a lot of care about performance, SEO and accessibility.',
      ],
    },
    {
      id: 'now',
      label: 'Right Now',
      icon: 'now',
      title: 'Shipping and studying',
      text: [
        'At RAM Mounts I’m delivering new site features like a Google Maps store locator, a knowledge base and a video library.',
        'I’m also working toward a Graduate Certificate in Software Design & Development at UW Bothell.',
      ],
    },
    {
      id: 'offline',
      label: 'Off the Clock',
      icon: 'mountain',
      title: 'Away from the keyboard',
      // Guessed from your old portfolio photos and side projects: check these!
      text: [
        'You’ll find me snowshoeing in the Cascades, at the beach, traveling, or at a painting class.',
        'I’m also a big theme park fan, which is how side projects like my wait-times dashboard happen.',
      ],
    },
  ],
  contact: [
    {
      id: 'email',
      label: 'Email',
      value: 'sheridp2@gmail.com',
      href: 'mailto:sheridp2@gmail.com',
      blurb: 'The best way to reach me about roles, freelance work or just to say hi.',
      action: 'Send an email',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      value: 'linkedin.com/in/patrick-sheridan',
      href: 'https://www.linkedin.com/in/patrick-sheridan/',
      blurb: 'Work history, recommendations and the occasional post.',
      action: 'Open LinkedIn',
    },
    {
      id: 'github',
      label: 'GitHub',
      value: 'github.com/sheridp2',
      href: 'https://github.com/sheridp2',
      blurb: 'Source for my personal projects, including this site.',
      action: 'Open GitHub',
    },
    {
      id: 'resume',
      label: 'Resume',
      value: 'PDF, one page',
      href: '/resume.pdf',
      blurb: 'Everything above in one printable page.',
      action: 'View resume',
    },
  ],
}
