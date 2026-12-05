export type Site = {
  TITLE: string
  DESCRIPTION: string
  EMAIL: string
  NUM_WORKS_ON_HOMEPAGE: number
  POSTS_PER_PAGE: number
  SITEURL: string
}

export type Link = {
  href: string
  label: string
}

export const SITE: Site = {
  TITLE: 'rohandev',
  DESCRIPTION:
    'Rohan, SWE at TechCrafter. Backends that stay calm under load, a few side projects, and paintings.',
  EMAIL: 'rohanwith1011@gmail.com',
  // Home shows every project in the work grid.
  NUM_WORKS_ON_HOMEPAGE: 4,
  POSTS_PER_PAGE: 3,
  SITEURL: 'https://rohandev.online/',
}

export const PROFILE = {
  name: 'Rohan',
  role: 'SWE at TechCrafter',
  employer: 'TechCrafter',
  education: 'BTech CSE, JSSATE',
  location: 'Bengaluru, India',
  status: 'Open to projects',
  resume:
    'https://drive.google.com/file/d/1QfcVElzDJ-qdOv0ejH5nJWqQ3iS8SwLV/view?usp=sharing',
} as const

export const INTERVIEW_MAILTO = `mailto:${SITE.EMAIL}?subject=${encodeURIComponent(
  'Interview request',
)}&body=${encodeURIComponent(
  "Hi Rohan,\n\nI came across your portfolio and would like to set up an interview.\n\nRole:\nCompany:\nTimes that work:\n\nThanks,",
)}`

// "Let's chat" and "Send a Message" open a pre-filled email to the owner.
export const MAILTO = `mailto:${SITE.EMAIL}?subject=${encodeURIComponent(
  'Hello Rohan',
)}&body=${encodeURIComponent(
  "Hi Rohan,\n\nI came across your portfolio and wanted to say hello.\n\nI'm reaching out about:\n\nName:\nCompany or project:\nBest way to reach me:\n\nThanks!",
)}`

// Header: two links each side of the wordmark. Resume is external.
export const NAV_LEFT: Link[] = [
  { href: '/#work', label: 'Work' },
  { href: '/easel', label: 'Easel' },
]
export const NAV_RIGHT: Link[] = [
  { href: '/about', label: 'About' },
  { href: PROFILE.resume, label: 'Resume' },
]
export const NAV_LINKS: Link[] = [...NAV_LEFT, ...NAV_RIGHT]

// Hero greeting (the owner picked this line).
export const HERO = {
  hello: "Hello! I'm Rohan,",
  line: 'I build backends that stay calm under load.',
} as const

export const SOCIAL_LINKS: Link[] = [
  { href: 'https://github.com/rohanongithub', label: 'GitHub' },
  { href: 'https://www.linkedin.com/in/rohxnp/', label: 'LinkedIn' },
  { href: 'mailto:rohanwith1011@gmail.com', label: 'Email' },
]

