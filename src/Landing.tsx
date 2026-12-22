import { useLayoutEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './landing.css'

gsap.registerPlugin(ScrollTrigger)

const img = (name: string) => `${import.meta.env.BASE_URL}images/${name}.png`

const steps = [
  { shot: 'pulse-member-home', role: 'Members', title: 'Book your next class in one tap', text: 'Points left, your streak and the next class are on the first screen.', alt: 'Member home screen with a points ring, a streak and a quick-book card' },
  { shot: 'pulse-coach-today', role: 'Coaches', title: 'Start the day with a clear list', text: 'A shared opening checklist shows who did what and when. Overdue tasks stand out.', alt: 'Coach screen with a checklist progress ring and an overdue task' },
  { shot: 'pulse-admin-add-classes', role: 'Owners', title: 'Turn a date range into a schedule', text: 'See how many classes will be created before you press the button.', alt: 'Admin screen for adding classes over a date range' },
]

const rules = [
  ['1 point', 'One class costs one point, and the ring shows what is left.'],
  ['1 hour', 'Booking and cancelling close one hour before class.'],
  ['3 roles', 'Members, coaches and owners each get their own navigation.'],
]

const headline = 'Your gym, in rhythm.'

export default function Landing() {
  const root = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)

  useLayoutEffect(() => {
    const mm = gsap.matchMedia(root)

    // Which step is in view. Runs for everyone, including reduced motion.
    mm.add('all', () => {
      gsap.utils.toArray<HTMLElement>('.lp-step').forEach((el, i) => {
        ScrollTrigger.create({
          trigger: el,
          start: 'top 60%',
          end: 'bottom 60%',
          onToggle: (self) => self.isActive && setActive(i),
        })
      })
    })

    // Decorative movement only when the visitor has not asked for less motion.
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap
        .timeline({ defaults: { ease: 'power3.out' } })
        .from('.lp-word', { yPercent: 110, duration: 0.8, stagger: 0.08 })
        .from('.lp-fade', { autoAlpha: 0, y: 16, duration: 0.6, stagger: 0.1 }, '-=0.4')
        .from('.lp-hero-phone', { autoAlpha: 0, y: 60, rotate: 6, duration: 0.9 }, '-=0.7')

      gsap.to('.lp-hero-phone', {
        yPercent: -12,
        rotationY: -28,
        rotationX: 10,
        transformPerspective: 900,
        ease: 'none',
        scrollTrigger: { trigger: '.lp-hero', start: 'top top', end: 'bottom top', scrub: true },
      })
      // 3D tilt: the story phone turns as you scroll through the three roles.
      gsap.fromTo(
        '.lp-stage',
        { rotationY: 28, rotationX: 8, transformPerspective: 900 },
        {
          rotationY: -28,
          rotationX: -6,
          ease: 'none',
          scrollTrigger: { trigger: '.lp-story', start: 'top bottom', end: 'bottom top', scrub: 0.5 },
        },
      )

      gsap.to('.lp-glow', { xPercent: 20, yPercent: 15, duration: 6, repeat: -1, yoyo: true, ease: 'sine.inOut' })

      gsap.utils.toArray<HTMLElement>('.lp-rule').forEach((el, i) => {
        gsap.from(el, {
          autoAlpha: 0,
          y: 40,
          duration: 0.6,
          delay: i * 0.1,
          scrollTrigger: { trigger: el, start: 'top 85%' },
        })
      })
    })

    // Screenshots load lazily and change the page height.
    const images = Array.from(root.current?.querySelectorAll('img') ?? [])
    const refresh = () => ScrollTrigger.refresh()
    images.forEach((i) => i.addEventListener('load', refresh))

    return () => {
      images.forEach((i) => i.removeEventListener('load', refresh))
      mm.revert()
    }
  }, [])

  return (
    <div className="lp" ref={root}>
      <p className="lp-note">Concept landing page for Pulse, a gym app I’m designing and building. The app is still in progress.</p>

      <section className="lp-hero">
        <div className="lp-glow" aria-hidden="true" />
        <div>
          <h1 aria-label={headline}>
            {headline.split(' ').map((w) => (
              <span className="lp-mask" key={w} aria-hidden="true">
                <span className="lp-word">{w}</span>
              </span>
            ))}
          </h1>
          <p className="lp-fade">Booking, points, memberships and team tasks in one app, with a view for each role.</p>
          <a className="btn lp-fade" href="#/pulse-gym-app">Read the case study</a>
        </div>
        <img className="lp-hero-phone" src={img('pulse-member-home')} alt="Pulse member home screen" />
      </section>

      <section className="lp-story">
        <div className="lp-stage" aria-hidden="true">
          {steps.map((s, i) => (
            <img key={s.shot} src={img(s.shot)} alt="" className={i === active ? 'on' : ''} />
          ))}
        </div>
        <div>
          {steps.map((s, i) => (
            <div className={`lp-step ${i === active ? 'on' : ''}`} key={s.shot}>
              <p className="eyebrow">{s.role}</p>
              <h2>{s.title}</h2>
              <p>{s.text}</p>
              <img className="lp-inline" src={img(s.shot)} alt={s.alt} />
            </div>
          ))}
        </div>
      </section>

      <section className="lp-rules">
        {rules.map(([big, text]) => (
          <div className="lp-rule" key={big}>
            <strong>{big}</strong>
            <p>{text}</p>
          </div>
        ))}
      </section>
    </div>
  )
}
