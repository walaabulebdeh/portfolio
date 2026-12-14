export type Kind = 'Built' | 'Designed' | 'Recreated'
export type Status = 'live' | 'locked' | 'progress'

export interface Project {
  slug: string
  title: string
  tags: string
  kind: Kind
  status: Status
  cover?: string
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
    slug: 'uma-talent',
    title: 'Uma for talent — AI assistant',
    tags: 'frontend / AI chat / memory controls',
    kind: 'Built',
    status: 'locked',
    blurb: 'Helped maintain a live beta AI assistant. Screenshots withheld pending approval.',
  },
  {
    slug: 'uma-clients',
    title: 'Uma for clients — AI assistant',
    tags: 'frontend / AI chat',
    kind: 'Built',
    status: 'locked',
    blurb: 'Unreleased and confidential. Happy to discuss what I can in an interview.',
  },
  {
    slug: 'hotel-extranet',
    title: 'Hotel extranet: inventory & rates calendar',
    tags: 'frontend / React / bulk editing / Arabic RTL — recreated, made-up data',
    kind: 'Recreated',
    status: 'live',
    blurb: 'Hotels set availability and prices per room and date. Rebuilt from memory as a live demo.',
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
]
