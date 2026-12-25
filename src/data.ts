export type Kind = 'Built' | 'Designed' | 'Earlier' | 'Client'
export type Status = 'live' | 'locked' | 'progress'

export interface Project {
  slug: string
  title: string
  tags: string
  kind: Kind
  status: Status
  cover?: string
  /** External site: the tile opens it in a new tab. */
  url?: string
  blurb: string
}

export const projects: Project[] = [
  {
    slug: 'glide-hiring-flow',
    title: 'Guided hiring flow',
    tags: 'frontend / Vue + Nuxt / multi-step UX / accessibility',
    kind: 'Built',
    status: 'live',
    cover: 'images/glide-1-describe.png',
    blurb: 'A step-by-step flow that turns “I need help with something” into a shortlist of matching talent.',
  },
  {
    slug: 'home-hero-categories',
    title: 'Home page hero & category explorer',
    tags: 'frontend / Vue + Nuxt / component design / responsive',
    kind: 'Built',
    status: 'live',
    cover: 'images/upwork-categories.png',
    blurb: 'A Hire / Work hero, a category grid, and a panel that reveals specialties and skills.',
  },
  {
    slug: 'uma-ai-assistant',
    title: 'Uma — AI assistant for talent and clients',
    tags: 'frontend / AI chat UI / memory controls',
    kind: 'Built',
    status: 'locked',
    cover: 'images/uma-illustration.svg',
    blurb: 'Frontend work on Upwork’s AI assistant: the live beta for talent (chat and memory controls) and an unreleased version for clients. Confidential; happy to walk through it in an interview.',
  },
  {
    slug: 'hotel-extranet',
    title: 'Hotel extranet: availability & prices grid',
    tags: 'frontend / React / bulk editing / Arabic RTL / rebuilt UI, sample data',
    kind: 'Earlier',
    status: 'live',
    cover: 'images/extranet-grid.png',
    blurb: 'Hotels set availability and prices per room and date. Where hotels set availability and prices per room and date. I built it for web and React Native.',
  },
  {
    slug: 'pulse-gym-app',
    title: 'Pulse — gym app for members, coaches and owners',
    tags: 'product design / mobile / Figma / Expo + Supabase — designed and built by me',
    kind: 'Designed',
    status: 'progress',
    cover: 'images/pulse-cover.png',
    blurb: 'Booking, points, memberships, benchmarks, workout notes, events and team tasks across three roles. Design and build are both mine.',
  },
  {
    slug: 'pulse-landing',
    title: 'Pulse — animated landing page',
    tags: 'frontend / React + TypeScript / GSAP ScrollTrigger / motion',
    kind: 'Designed',
    status: 'live',
    cover: 'images/pulse-member-home.png',
    blurb: 'A concept marketing page with an animated hero, scroll-driven screens and reduced-motion support.',
  },
  {
    slug: 'be-one-athletics',
    title: 'Be One Athletics — online store',
    tags: 'design + build / e-commerce / for a friend’s brand',
    kind: 'Client',
    status: 'progress',
    cover: 'images/be-one-cover.jpg',
    url: 'https://beoneathletics.com/',
    blurb: 'I’m designing and building a store for chalkless gymnastics grips, with product pages and a size calculator. Opens the live site.',
  },
]
