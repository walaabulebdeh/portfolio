import { lazy, Suspense, useEffect, useState } from 'react'
import { projects, type Project } from './data'

// Loaded on demand so GSAP is not part of the home page bundle.
const Landing = lazy(() => import('./Landing'))

const useRoute = () => {
  const read = () => window.location.hash.replace(/^#\/?/, '')
  const [route, setRoute] = useState(read)
  useEffect(() => {
    const on = () => {
      setRoute(read())
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  return route
}

const Shot = ({ src, alt, caption }: { src: string; alt: string; caption: string }) => (
  <figure>
    <img src={`${import.meta.env.BASE_URL}${src}`} alt={alt} loading="lazy" />
    <figcaption>{caption}</figcaption>
  </figure>
)

const Facts = ({ items }: { items: [string, string][] }) => (
  <dl className="facts">
    {items.map(([k, v]) => (
      <div key={k}>
        <dt>{k}</dt>
        <dd>{v}</dd>
      </div>
    ))}
  </dl>
)

const Tile = ({ p }: { p: Project }) => {
  const inner = (
    <>
      <div className={`cover ${p.cover ? '' : 'nocover'}`}>
        {p.cover ? (
          <img src={`${import.meta.env.BASE_URL}${p.cover}`} alt="" loading="lazy" />
        ) : (
          <span aria-hidden="true">{p.status === 'locked' ? '🔒' : '✎'}</span>
        )}
      </div>
      <div className="meta">
        <h3>
          {p.title}
          {p.status === 'locked' && <span className="badge">Confidential</span>}
          {p.status === 'progress' && <span className="badge soft">In progress</span>}
        </h3>
        <p className="tags">{p.tags}</p>
        <p>{p.blurb}</p>
      </div>
    </>
  )
  const hasPage = ['glide-hiring-flow', 'home-hero-categories', 'pulse-gym-app', 'hotel-extranet', 'pulse-landing'].includes(p.slug)
  if (p.url) {
    return (
      <a className="tile" href={p.url} target="_blank" rel="noopener noreferrer">
        {inner}
      </a>
    )
  }
  return hasPage ? (
    <a className="tile" href={`#/${p.slug}`}>
      {inner}
    </a>
  ) : (
    <div className="tile static">{inner}</div>
  )
}

const Home = () => (
  <>
    <section className="intro">
      <p className="eyebrow">Walaa Abu Lebdeh</p>
      <h1>Senior frontend engineer. I build complex, bilingual product interfaces for marketplaces and AI, from Figma to production.</h1>
      <p className="lede">
        Most recently at Upwork, building TypeScript interfaces used by millions of people, including
        the frontend of an AI assistant. I work in React, Next.js, Vue and Nuxt, ship Arabic and
        English with full right-to-left support, and design in Figma.
      </p>
      <p className="avail">Remote · Ramallah, Palestine (UTC+2) · Available now</p>
      <div className="cta">
        <a className="btn" href="mailto:wala.abulebdeh@gmail.com">Email me</a>
        <a className="btn ghost" href={`${import.meta.env.BASE_URL}Walaa-Abu-Lebdeh-CV.pdf`}>Download CV</a>
        <a className="btn ghost" href="https://www.linkedin.com/in/walaa-abu-lebdeh-851019187/">LinkedIn</a>
      </div>
    </section>

    <section>
      <h2 className="group">Shipped <span>production work at Upwork</span></h2>
      <div className="grid">
        {projects.filter((p) => p.kind === 'Built').map((p) => <Tile key={p.slug} p={p} />)}
      </div>
    </section>

    <section>
      <h2 className="group">Earlier work <span>hotel software</span></h2>
      <div className="grid">
        {projects.filter((p) => p.kind === 'Earlier').map((p) => <Tile key={p.slug} p={p} />)}
      </div>
    </section>

    <section>
      <h2 className="group">Designed &amp; built <span>my own product, design and code</span></h2>
      <div className="grid">
        {projects.filter((p) => p.kind === 'Designed').map((p) => <Tile key={p.slug} p={p} />)}
      </div>
    </section>

    <section>
      <h2 className="group">In progress <span>work for a friend’s business</span></h2>
      <div className="grid">
        {projects.filter((p) => p.kind === 'Client').map((p) => <Tile key={p.slug} p={p} />)}
      </div>
    </section>
  </>
)

const Glide = () => (
  <article>
    <p className="eyebrow">Built · Public pages</p>
    <h1>Guided hiring flow</h1>
    <p className="lede">
      A short, skippable sequence that asks a hirer a few easy questions and returns talent that
      matches. I built the whole flow on the front end, from the first step to personalised results.
    </p>
    <Facts
      items={[
        ['My role', 'Frontend engineer. Built the flow end to end'],
        ['Design', 'From the product design team’s spec'],
        ['Stack', 'Vue · Nuxt · TypeScript'],
        ['Surface', 'Public, logged-out hiring entry point'],
      ]}
    />

    <h2>The problem the flow solves</h2>
    <p>
      A new hirer arrives with a vague need and no knowledge of the platform’s categories. Asking them
      to browse or fill in a long form loses them. The flow asks one thing at a time and lets them
      stop at any point.
    </p>
    <p>
      <strong>The goal:</strong> make it easier for clients to hire freelancers based on what they
      actually need, instead of searching a catalogue they don’t yet understand.
    </p>

    <h2>The flow, step by step</h2>
    <Shot
      src="images/glide-1-describe.png"
      alt="Step 1: 'Describe what you need to hire for' with a free-text field, a 'Popular right now' dropdown and a disabled Next button"
      caption="Step 1. Free text plus a ‘Popular right now’ shortcut. Next stays disabled until there is input."
    />
    <Shot
      src="images/glide-2-timing.png"
      alt="Step 2: 'How soon do you need help?' with three pill options: Now, In 1–2 weeks, No rush"
      caption="Step 2. Three one-tap choices. The helper text names the kind of talent being prioritised, so the answer feels useful."
    />
    <Shot
      src="images/glide-3-location.png"
      alt="Step 3: 'Does talent location matter?' with three pill options"
      caption="Step 3. Same pattern again, so the flow becomes predictable. A progress bar fills as you go."
    />

    <h2>Patterns the flow relies on</h2>
    <ul>
      <li><strong>One question per screen.</strong> It keeps effort low and the next action obvious.</li>
      <li><strong>Always reversible.</strong> Back on every step, and Skip on the optional ones.</li>
      <li><strong>Visible progress.</strong> A bar shows how far along you are.</li>
      <li><strong>Consistent answers.</strong> Pill buttons with the same size and position on each step.</li>
      <li><strong>Disabled until valid.</strong> The first step can’t continue without input.</li>
    </ul>

    <h2>What I handled as the engineer</h2>
    <ul>
      <li><strong>Responsive build.</strong> Implemented the web and mobile experience from the design spec.</li>
      <li><strong>Shared state across steps.</strong> Answers carry forward, so Back and Skip never lose input.</li>
      <li><strong>Input validation.</strong> For example, Next stays disabled until the first step has input.</li>
      <li><strong>Loading and error states</strong> while personalised results load.</li>
      <li><strong>Analytics events</strong> for the steps in the flow.</li>
      <li><strong>Tests</strong> for the flow.</li>
    </ul>

    <p className="note">
      Screenshots are from Upwork’s public pages with browser chrome removed. Results screens are
      left out because they show real freelancers’ names and photos.
    </p>
  </article>
)

const Hero = () => (
  <article>
    <p className="eyebrow">Built · Public pages</p>
    <h1>Home page hero &amp; category explorer</h1>
    <p className="lede">
      The home page’s first screen and a component that turns a broad category into specific
      specialties and skills.
    </p>
    <Facts
      items={[
        ['My role', 'Frontend engineer. Built every part'],
        ['Design', 'From the product design team’s spec'],
        ['Stack', 'Vue · Nuxt · TypeScript'],
        ['Surface', 'Public home page'],
      ]}
    />
    <p>
      <strong>What I built:</strong> all of it. The hero, the Hire / Work switch, the category grid,
      the detail panel and the skills picker.
    </p>

    <h2>1. Hero with a Hire / Work switch</h2>
    <Shot
      src="images/upwork-hero.webp"
      alt="Home hero with an announcement banner, a Hire/Work segmented control, a large headline and a green Get started button"
      caption="One page, two audiences: a segmented control swaps the message for hirers and freelancers."
    />

    <h2>2. Category grid</h2>
    <Shot
      src="images/upwork-categories.png"
      alt="Grid of ten category cards with small green icons"
      caption="Ten equal cards with icon and label. Labels wrap, so the layout has to cope with different lengths."
    />

    <h2>3. Selected category opens a panel</h2>
    <Shot
      src="images/upwork-category-panel.png"
      alt="Compact category pills with AI Services selected, and specialty cards beneath"
      caption="The grid compacts, the chosen category gets a clear outline, and specialties appear with average rating and rate."
    />
    <Shot
      src="images/upwork-skills-panel.png"
      alt="A 'View more' accordion and a green skills picker with plus chips, custom search and Continue"
      caption="Progressive disclosure: ‘View more’, then a multi-select skills picker with a clear next step."
    />
    <h2>What I handled as the engineer</h2>
    <ul>
      <li><strong>Component states</strong> across the hero, the grid, the panel and the picker.</li>
      <li><strong>Responsive behaviour</strong> from desktop down to mobile.</li>
    </ul>
  </article>
)

const Shots = ({ items }: { items: { src: string; alt: string; label: string }[] }) => (
  <div className="phones">
    {items.map((i) => (
      <figure key={i.src}>
        <img src={`${import.meta.env.BASE_URL}${i.src}`} alt={i.alt} loading="lazy" />
        <figcaption>{i.label}</figcaption>
      </figure>
    ))}
  </div>
)

const Pulse = () => (
  <article>
    <p className="eyebrow">Designed &amp; built · Work in progress</p>
    <h1>Pulse — a gym app for members, coaches and owners</h1>
    <p className="lede">
      Booking, points, memberships, benchmarks, workout notes, events and team tasks in one place,
      with a different view for each of three roles. I’m designing it in Figma and building it at the same time.
    </p>
    <p>
      I’m completing the Google UX Design Professional Certificate (Coursera, expected February
      2027), and Pulse is where I put it into practice: user stories, flows and Figma prototypes,
      then the build.
    </p>
    <Facts
      items={[
        ['My role', 'Product design and build (solo)'],
        ['Platforms', 'iOS · Android · Web'],
        ['Stack', 'Expo · Supabase'],
        ['Status', 'In progress. Screens will keep evolving'],
        ['Training', 'Google UX Design Certificate, in progress'],
      ]}
    />
    <p>
      <a
        href="https://www.figma.com/design/wp7oieuByjIeHsEIsfBPgr/Gym-Proposal"
        target="_blank"
        rel="noopener noreferrer"
      >
        <strong>Open the Figma file →</strong>
      </a>
    </p>

    <h2>The problem</h2>
    <p>
      A gym owner wants to be sure the team is doing what was agreed without asking in person every
      day. Members need to book and cancel classes, see how many points they have left, and freeze a
      plan when life gets in the way. Coaches need to run classes and tick off daily tasks. Today
      those jobs are split across conversations and memory.
    </p>

    <h2>Requirements and rules</h2>
    <p>
      I started from user stories for each role, then wrote down the business rules the design has to
      respect:
    </p>
    <ul>
      <li><strong>Plans are a duration plus classes per week.</strong> 1, 3, 6 or 12 months, with 3, 4 or 5 classes a week. Points are given once for the whole plan, one point per class.</li>
      <li><strong>Booking and cancelling close one hour before class.</strong> The interface says exactly when.</li>
      <li><strong>Freezing is only for plans of three months or more,</strong> and the end date moves forward by the days frozen.</li>
      <li><strong>Only the owner assigns plans.</strong> Members cannot buy or change them in the app, so the member screens have no checkout.</li>
      <li><strong>Coaches book for free,</strong> and I’ve asked the owner whether that should stay.</li>
      <li><strong>Management tasks:</strong> recurring checklists that record who ticked what and when, one-off tasks with due dates, and an owner view of overdue items.</li>
    </ul>
    <p>
      Version 1 covers booking, points, freeze, streaks, progress, benchmarks (best weight and max
      reps per lift), private notes on the workout of the day, class history, coach classes, events,
      subscriptions, checklists and tasks. Paying in the app through a local bank, push
      notifications and installable builds come next.
    </p>

    <h2>Three roles, one product</h2>
    <p>
      Members book classes and manage a plan. Coaches run their classes and daily tasks. Owners
      assign plans and create the schedule. Each role gets its own navigation, so nobody sees controls
      that aren’t theirs.
    </p>

    <h3>Member</h3>
    <Shots
      items={[
        { src: 'images/pulse-member-home.png', alt: 'Member home with a points ring, a 5-day streak and a quick-book card', label: 'Home: points left, streak, one-tap next class' },
        { src: 'images/pulse-member-classes.png', alt: 'Class list for a week, with the workout of the day and Book buttons', label: 'Classes: day picker, WOD, book or booked' },
        { src: 'images/pulse-member-profile.png', alt: 'Profile with points ring, plan summary, freeze membership and class history', label: 'Profile: plan, freeze, history' },
      ]}
    />
    <ul>
      <li><strong>Points as a clear currency.</strong> Each class costs 1 point and the ring shows what is left of the plan.</li>
      <li><strong>Consequences stated up front.</strong> “Cancellation closes at 05:30”, and freezing explains that the end date moves forward by the days frozen.</li>
      <li><strong>Quick booking from Home</strong> for the next class, so the common action takes one tap.</li>
    </ul>

    <h3>Coach</h3>
    <Shots
      items={[
        { src: 'images/pulse-coach-today.png', alt: 'Coach Today screen with a checklist progress ring and an overdue task', label: 'Today: opening checklist and personal tasks' },
        { src: 'images/pulse-coach-coaching.png', alt: 'Coach view of classes with booking counts and Edit buttons', label: 'Coaching: classes with 9/12, 12/12 full' },
      ]}
    />
    <ul>
      <li><strong>Operations built in.</strong> A shared opening checklist records who did what and when, and overdue tasks are flagged.</li>
      <li><strong>Different data per role.</strong> Where members see “Book”, coaches see booking counts and “Edit”. Coaches book for free and the screen says so.</li>
    </ul>

    <h3>Owner / admin</h3>
    <Shots
      items={[
        { src: 'images/pulse-admin-subscriptions.png', alt: 'Admin subscriptions screen: pick a member, duration, classes per week, assign plan', label: 'Subscriptions: assign a plan' },
        { src: 'images/pulse-admin-add-classes.png', alt: 'Admin add classes: date range, weekdays, time slots, coach, create classes', label: 'Add classes: a date range becomes a schedule' },
      ]}
    />
    <ul>
      <li><strong>Bulk actions show their effect.</strong> “This will create 120 classes” appears before the button, which helps prevent expensive mistakes.</li>
      <li><strong>Plan dates calculated for you.</strong> “Starts 12 Mar · ends 12 Jun” updates from the choices above.</li>
    </ul>

    <h2>States designed so far</h2>
    <p>Booked, full (12/12), overdue task and completed checklist items.</p>

    <h2>Still in progress</h2>
    <p>This is a work in progress. Next on my list:</p>
    <ul>
      <li>An owner dashboard for today’s checklist progress and overdue tasks.</li>
      <li>Empty, loading, error and permission-restricted states.</li>
      <li>Flow diagrams for booking a class and freezing a membership.</li>
      <li>A component and token page, then Arabic RTL versions of key screens.</li>
      <li>A usability test of the booking flow, and a clickable prototype.</li>
    </ul>
  </article>
)

const ExtranetPage = () => (
  <article>
    <p className="eyebrow">Built · Web and mobile</p>
    <h1>Hotel extranet: availability &amp; prices grid</h1>
    <p className="lede">
      Hotels use an extranet to tell a travel platform how many rooms they can sell and at what
      price, for every room type and date. I built the web version and a React Native mobile version
      of this tool.
    </p>
    <Facts
      items={[
        ['My role', 'Frontend developer: web and mobile'],
        ['Stack', 'React · React Native'],
        ['Languages', 'English and Arabic (RTL)'],
      ]}
    />
    <h2>Availability and prices grid</h2>
    <Shot
      src="images/extranet-grid.png"
      alt="Hotel extranet calendar showing 14 days for three room types, with room status, rooms to sell, bookings, rates and minimum stay"
      caption="Two weeks at a glance. Open, closed and sold-out dates stand out, and weekends are tinted."
    />
    <Shot
      src="images/extranet-bulk.png"
      alt="Bulk edit side panel next to the calendar, with seven dates highlighted for one room"
      caption="Bulk edit. The affected dates are highlighted in the grid before anything is applied."
    />
    <Shot
      src="images/extranet-grid-ar.png"
      alt="The same calendar in Arabic, mirrored right to left"
      caption="Arabic, with the layout mirrored right to left and dates localised."
    />
    <p className="note">Interface rebuilt by me; sample data.</p>

    <h2>What the screen handles</h2>
    <ul>
      <li><strong>Edit in place.</strong> Rooms to sell, rate, minimum stay and open/closed per room and date.</li>
      <li><strong>Bulk edit with a preview.</strong> Pick a room, date range and weekdays, and see which dates will change.</li>
      <li><strong>Changes are staged.</strong> Edited cells are marked until you save or discard them.</li>
      <li><strong>Arabic and RTL.</strong> One layout for both directions, using logical CSS.</li>
    </ul>
  </article>
)

const App = () => {
  const route = useRoute()
  return (
    <>
      <header className="site">
        <div className="wrap row">
          <a className="brand" href="#/">Walaa Abu Lebdeh</a>
          <nav>
            <a href="#/">Work</a>
            <a href={`${import.meta.env.BASE_URL}Walaa-Abu-Lebdeh-CV.pdf`}>CV</a>
            <a href="https://www.linkedin.com/in/walaa-abu-lebdeh-851019187/">LinkedIn</a>
            <a href="mailto:wala.abulebdeh@gmail.com">Email</a>
          </nav>
        </div>
      </header>
      <main className="wrap">
        {route === 'pulse-landing' ? <Suspense fallback={<p>Loading…</p>}><Landing /></Suspense> : route === 'glide-hiring-flow' ? <Glide /> : route === 'home-hero-categories' ? <Hero /> : route === 'pulse-gym-app' ? <Pulse /> : route === 'hotel-extranet' ? <ExtranetPage /> : <Home />}
        {route !== '' && <a className="back" href="#/">← All work</a>}
      </main>
      <footer>
        <div className="wrap">
          <p className="footcta">
            Hiring a senior frontend engineer? <a href="mailto:wala.abulebdeh@gmail.com">wala.abulebdeh@gmail.com</a>
          </p>
          Upwork screenshots are from publicly available pages. Views are my own and not an official
          Upwork statement. Confidential and unreleased work is not shown.
        </div>
      </footer>
    </>
  )
}

export default App
