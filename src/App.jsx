import { useState, useEffect } from 'react'
//import mePhoto from './assets/ak-pic.jpg'

const PROJECTS = [
  {
    num: '01',
    name: 'Lighthouse',
    tags: 'Journaling app / AI',
    desc: 'A daily journaling app with AI-powered reflection prompts, mood tracking, and semantic search across past entries. Built to help develop a consistent writing habit.',
    tech: ['React Native', 'OpenAI', 'Supabase'],
    img: 'https://images.unsplash.com/photo-1476231682828-37e571bc172f?w=900&h=540&fit=crop&auto=format',
    longDesc: 'A longer write-up of the project, the problem it solves, how it works...',
    media: '/lighthouse-demo.mp4',
    mediaType: 'video',
    learnings: [
      'What you learned #1',
      'What you learned #2',
    ],
    links: [
      { label: 'GitHub', href: 'https://github.com/Akshata717/lighthouse' },
      { label: 'Live demo', href: 'https://...' },
    ],
  },
  {
    num: '02',
    name: 'ASL Recognition',
    tags: 'Computer vision / machine learning',
    desc: 'Real-time American Sign Language recognition using a custom CNN trained on 80,000+ hand gesture images. Achieves 95% accuracy across the full ASL alphabet.',
    tech: ['Python', 'PyTorch', 'OpenCV', 'MediaPipe'],
    img: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=900&h=540&fit=crop&auto=format',
    longDesc: 'A longer write-up of the project, the problem it solves, how it works...',
    media: '/ASL.mp4',
    mediaType: 'video',
    learnings: [
      'What you learned #1',
      'What you learned #2',
    ],
    links: [
      { label: 'GitHub', href: 'https://github.com/Akshata717/asl-interpreter' }
    ],
  },
  {
    num: '03',
    name: 'Unscroll',
    tags: 'Chrome Extension',
    desc: 'A daily journaling app with AI-powered reflection prompts, mood tracking, and semantic search across past entries. Built to help develop a consistent writing habit.',
    tech: ['React Native', 'OpenAI', 'Supabase'],
    img: 'https://images.unsplash.com/photo-1476231682828-37e571bc172f?w=900&h=540&fit=crop&auto=format',
  },
]

const PLAYGROUND_ITEMS = [
  { name: 'Arduino Robot Hand', desc: 'Servo-actuated hand controlled via EMG sensors and a custom glove.' },
  { name: 'Hieroglyph Neural Net', desc: 'CNN that classifies ancient Egyptian hieroglyphs from photograph input.' },
  { name: 'Midnight Observatory', desc: 'Live sky map with ISS tracking and light pollution overlay.' },
  { name: 'World Cup Simulator', desc: 'Monte Carlo tournament simulator with historical Elo ratings.' },
  {
    name: 'Weather Widget',
    desc: 'Minimal weather display with hourly animation and air quality index.',
    longDesc: 'A minimal weather widget with smooth hourly transition animations, current air quality index, and a clean typographic layout designed to feel calm rather than cluttered with data.',
    tech: ['React', 'Weather API'],
    media: '/weather-widget.mp4', // or '/weather-widget.png'
    mediaType: 'video', // or 'image'
    learnings: [
      'How to debounce rapid API calls when the location search updates on every keystroke',
      'Handling loading and error states gracefully so the widget never shows a blank screen',
      'Using CSS transitions instead of JS animation libraries for smoother, cheaper hourly transitions',
    ],
  },
  {
    name: 'Creative Coding',
    desc: 'Some Fractals and cool designs in p5.js!',
    media: '/Leaf.png',
  },
]

const NAV_ITEMS = [
  { label: 'Work', id: 'work' },
  { label: 'Playground', id: 'playground' },
  { label: 'About', id: 'about' },
  { label: 'Contact', id: 'contact' },
]

function Nav() {
  const [open, setOpen] = useState(false)

  const scrollTo = (id) => {
    setOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav
      style={{ fontFamily: 'var(--font-body)' }}
      className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-[var(--border)]"
    >
      <div className="max-w-[1200px] mx-auto px-8 h-14 flex items-center justify-between">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          style={{ fontFamily: 'var(--font-display)', fontWeight: 700 }}
          className="text-[15px] tracking-tight text-black hover:opacity-60 transition-opacity"
        >
          AKSHATA ACHAL KUMAR
        </button>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map(({ label, id }) => (
            <li key={id}>
              <button
                onClick={() => scrollTo(id)}
                className="text-[13px] text-[var(--muted-foreground)] hover:text-black transition-colors tracking-wide"
              >
                {label}
              </button>
            </li>
          ))}
        </ul>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-[5px] p-1"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <span className={`block h-px w-5 bg-black transition-transform origin-center ${open ? 'rotate-45 translate-y-[3px]' : ''}`} />
          <span className={`block h-px w-5 bg-black transition-opacity ${open ? 'opacity-0' : ''}`} />
          <span className={`block h-px w-5 bg-black transition-transform origin-center ${open ? '-rotate-45 -translate-y-[3px]' : ''}`} />
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-[var(--border)] bg-white px-8 py-6 flex flex-col gap-5">
          {NAV_ITEMS.map(({ label, id }) => (
            <button
              key={id}
              onClick={() => scrollTo(id)}
              className="text-left text-[15px] text-black hover:text-[var(--muted-foreground)] transition-colors"
            >
              {label}
            </button>
          ))}
        </div>
      )}
    </nav>
  )
}

function Hero() {
  return (
    <section className="pt-40 pb-32 px-8 max-w-[1200px] mx-auto">
      <div className="flex flex-col-reverse md:flex-row md:items-center justify-center gap-12 md:gap-20">
        {/* Text */}
        <div className="max-w-[600px] text-center md:text-left">
          <h1
            style={{ fontFamily: 'Myfont-Regular', fontWeight: 900, lineHeight: 1.05 }}
            className="text-[clamp(52px,9vw,96px)] text-black mb-8 tracking-tight"
          >
            Hi, I'm AK.
          </h1>

          <p
            style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontWeight: 400 }}
            className="text-[clamp(18px,2.8vw,28px)] text-black mb-6 leading-snug"
          >
            Computer Science @ UWaterloo.<br /> Varsity athlete.<br />a builder of all sorts.
          </p>

          <p
            style={{ fontFamily: 'var(--font-mono)' }}
            className="text-[12px] text-[var(--muted-foreground)] tracking-wider mb-14"
          >
            Software · AI · Hardware · Creative Projects
          </p>

          <button
            onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })}
            className="group inline-flex items-center gap-2 text-[13px] font-medium text-black border-b border-black pb-px hover:opacity-50 transition-opacity"
          >
            View my work
            <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
          </button>
        </div>

        {/* Photo */}
        <div className="shrink-0 w-[280px] h-[360px] md:w-[340px] md:h-[420px] overflow-hidden border border-[var(--border)]">
          <img
            src="/ak-pic.jpg"
            alt="AK"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Hairline rule */}
      <div className="mt-20 border-t border-[var(--border)]" />
    </section>
  )
}

function ProjectCard({ project, index, onClick }) {
  const [hovered, setHovered] = useState(false)

  return (
    <article
      className="group cursor-pointer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={onClick}
    >
      {/* Image */}
      <div className="relative overflow-hidden bg-[var(--muted)] mb-5" style={{ aspectRatio: '16/9' }}>
        <img
          src={project.img}
          alt={project.name}
          className="w-full h-full object-cover transition-transform duration-700 ease-out"
          style={{ transform: hovered ? 'scale(1.03)' : 'scale(1)', filter: 'grayscale(100%)' }}
        />
        <div
          className="absolute inset-0 bg-black transition-opacity duration-300"
          style={{ opacity: hovered ? 0.08 : 0 }}
        />
      </div>

      {/* Meta */}
      <div className="flex items-start justify-between gap-4 mb-3">
        <div className="flex items-baseline gap-4">
          <span
            style={{ fontFamily: 'var(--font-mono)' }}
            className="text-[11px] text-[var(--muted-foreground)] tracking-widest shrink-0"
          >
            {project.num}
          </span>
          <h3
            style={{ fontFamily: 'var(--font-display)', fontWeight: 700 }}
            className="text-[22px] text-black tracking-tight leading-tight"
          >
            {project.name}
          </h3>
        </div>
        <span
          className="text-[11px] text-black transition-opacity shrink-0 mt-1"
          style={{ opacity: hovered ? 1 : 0 }}
        >
          →
        </span>
      </div>

      <p
        style={{ fontFamily: 'var(--font-mono)' }}
        className="text-[11px] text-[var(--muted-foreground)] tracking-wider mb-3"
      >
        {project.tags}
      </p>

      <p className="text-[14px] text-[#444] leading-relaxed mb-4 max-w-[400px]">
        {project.desc}
      </p>

      <div className="flex flex-wrap gap-2">
        {project.tech.map((t) => (
          <span
            key={t}
            style={{ fontFamily: 'var(--font-mono)' }}
            className="text-[10px] tracking-wider text-[var(--muted-foreground)] border border-[var(--border)] px-2 py-1"
          >
            {t}
          </span>
        ))}
      </div>

      <div className="mt-5 border-t border-[var(--border)] pt-4">
        <button className="text-[12px] font-medium text-black flex items-center gap-1 hover:opacity-50 transition-opacity">
          View project →
        </button>
      </div>
    </article>
  )
}

function Work() {
  const [selected, setSelected] = useState(null)

  return (
    <section id="work" className="py-24 px-8 max-w-[1200px] mx-auto">
      <div className="flex items-baseline justify-between mb-16 border-b border-[var(--border-strong)] pb-4">
        <h2
          style={{ fontFamily: 'var(--font-display)', fontWeight: 700 }}
          className="text-[clamp(28px,4vw,42px)] text-black tracking-tight"
        >
          Selected Work
        </h2>
        <span
          style={{ fontFamily: 'var(--font-mono)' }}
          className="text-[11px] text-[var(--muted-foreground)] tracking-widest hidden sm:block"
        >
          03 Projects
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-16">
        {PROJECTS.map((p, i) => (
          <ProjectCard
            key={p.num}
            project={p}
            index={i}
            onClick={() => setSelected(p)}
          />
        ))}
      </div>

      <ProjectModal item={selected} onClose={() => setSelected(null)} />
    </section>
  )
}

function ProjectModal({ item, onClose }) {
  // Close on Escape + lock background scroll while open
  useEffect(() => {
    if (!item) return
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [item, onClose])

  if (!item) return null

  const mediaSrc = item.media || item.img

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-6"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/60" />

      <div
        className="relative bg-white max-w-[900px] w-full max-h-[90vh] overflow-y-auto p-8 md:p-10 border border-[var(--border-strong)]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-[13px] text-[var(--muted-foreground)] hover:text-black transition-colors"
          aria-label="Close"
        >
          ✕
        </button>

        {item.tags && (
          <p
            style={{ fontFamily: 'var(--font-mono)' }}
            className="text-[11px] text-[var(--muted-foreground)] tracking-wider mb-2"
          >
            {item.tags}
          </p>
        )}

        <h3
          style={{ fontFamily: 'var(--font-display)', fontWeight: 700 }}
          className="text-[24px] text-black mb-4 tracking-tight pr-8"
        >
          {item.name}
        </h3>

          {mediaSrc && (
            <div className="mb-6 flex justify-center">
              {item.mediaType === 'video' ? (
                <video
                  src={mediaSrc}
                  controls
                  className="w-full max-w-[600px] h-auto block border border-[var(--border)]"
                />
              ) : (
                <img
                  src={mediaSrc}
                  alt={item.name}
                  className="w-full h-auto block border border-[var(--border)]"
                />
              )}
            </div>
          )}
        <p className="text-[14px] text-[#444] leading-relaxed mb-6">
          {item.longDesc || item.desc}
        </p>

        {item.tech && (
          <div className="flex flex-wrap gap-2 mb-6">
            {item.tech.map((t) => (
              <span
                key={t}
                style={{ fontFamily: 'var(--font-mono)' }}
                className="text-[10px] tracking-wider text-[var(--muted-foreground)] border border-[var(--border)] px-2 py-1"
              >
                {t}
              </span>
            ))}
          </div>
        )}

        {item.links && (
          <div className="flex flex-wrap gap-6 mb-6">
            {item.links.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                className="text-[13px] font-medium text-black border-b border-black pb-px hover:opacity-50 transition-opacity"
              >
                {label} ↗
              </a>
            ))}
          </div>
        )}

        {/* What I learned */}
        {item.learnings && (
          <div className="border-t border-[var(--border)] pt-6">
            <p
              style={{ fontFamily: 'var(--font-mono)' }}
              className="text-[10px] tracking-[0.2em] uppercase text-[var(--muted-foreground)] mb-3"
            >
              What I Learned
            </p>
            <ul className="flex flex-col gap-2">
              {item.learnings.map((point, i) => (
                <li key={i} className="text-[14px] text-[#333] leading-relaxed flex gap-2">
                  <span className="text-[var(--muted-foreground)]">—</span>
                  {point}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  )
}

function Playground() {
  const [selected, setSelected] = useState(null)

  return (
    <section id="playground" className="py-24 px-8 bg-[var(--muted)]">
      <div className="max-w-[1200px] mx-auto">
        <div className="flex items-end justify-between mb-3 border-b border-[var(--border-strong)] pb-4">
          <h2
            style={{ fontFamily: 'var(--font-display)', fontWeight: 700 }}
            className="text-[clamp(28px,4vw,42px)] text-black tracking-tight"
          >
            Playground
          </h2>
          <span
            style={{ fontFamily: 'var(--font-mono)' }}
            className="text-[11px] text-[var(--muted-foreground)] tracking-widest hidden sm:block"
          >
            06 Experiments
          </span>
        </div>

        <p
          style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic' }}
          className="text-[17px] text-[var(--muted-foreground)] mb-14"
        >
          Things I built because I was curious.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[var(--border)]">
          {PLAYGROUND_ITEMS.map((item, i) => (
            <PlaygroundCard key={i} item={item} index={i} onClick={() => setSelected(item)} />
          ))}
        </div>
      </div>

      <ProjectModal item={selected} onClose={() => setSelected(null)} />
    </section>
  )
}

function PlaygroundCard({ item, index, onClick }) {
  const [hovered, setHovered] = useState(false)

  return (
    <div
      className="bg-[var(--muted)] p-8 cursor-pointer transition-colors duration-200"
      style={{ backgroundColor: hovered ? '#eaeaea' : 'var(--muted)' }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={onClick}
    >
      <span
        style={{ fontFamily: 'var(--font-mono)' }}
        className="text-[10px] text-[var(--muted-foreground)] tracking-[0.2em] mb-4 block"
      >
        {String(index + 1).padStart(2, '0')}
      </span>
      <h4
        style={{ fontFamily: 'var(--font-display)', fontWeight: 600 }}
        className="text-[17px] text-black mb-2 tracking-tight"
      >
        {item.name}
      </h4>
      <p className="text-[13px] text-[var(--muted-foreground)] leading-relaxed">
        {item.desc}
      </p>
    </div>
  )
}

function About() {
  return (
    <section id="about" className="py-24 px-8 max-w-[1200px] mx-auto">
      <div className="border-b border-[var(--border-strong)] pb-4 mb-16">
        <h2
          style={{ fontFamily: 'var(--font-display)', fontWeight: 700 }}
          className="text-[clamp(28px,4vw,42px)] text-black tracking-tight"
        >
          about me
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-16 lg:gap-24 items-start">
        {/* Text */}
        <div>
          <div className="text-[16px] leading-[1.8] text-[#222] mb-12">
            <strong>Varsity Field Hockey</strong>
            <ul className="ml-6" style={{ listStyleType: 'disc' }}>
              <li>20–25 hours of training and competition per week</li>
              <li>OUA Bronze Medalist</li>
              <li>Former Team Ontario Field Hockey Player</li>
            </ul>
          </div>

          <div className="text-[16px] leading-[1.8] text-[#222] mb-12">
            <div><strong>Student Researcher</strong></div>
            <ul className="ml-6" style={{ listStyleType: 'disc' }}>
              <li>DRP Mentee (Fall 2026)</li>
              <li>Exploring Automatic Sequences</li>
              <li>Working closely with a UW Graduate student and other students</li>
            </ul>
          </div>

          <div className="text-[16px] leading-[1.8] text-[#222] mb-12">
            <div><strong>Academic Facilitator @ Steamoji</strong></div>
            <ul className="ml-6" style={{ listStyleType: 'disc' }}>
              <li>Created 100+ Python, Arduino & CAD projects for curriculum</li>
              <li>Designed original wireless 3D-printed Battle Bot and Arduino drawbridge camps</li>
              <li>Helped increase sign-up rates by 33% through trial sessions</li>
              <li>Used data analysis to help reduce operating costs by 20%</li>
              <li>Taught hands-on STEAM activities to students of various ages</li>
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-8 border-t border-[var(--border)] pt-8">
            <div>
              <p
                style={{ fontFamily: 'var(--font-mono)' }}
                className="text-[10px] tracking-[0.2em] uppercase text-[var(--muted-foreground)] mb-3"
              >
                Interests
              </p>
              <ul className="flex flex-col gap-2">
                {['Software Engineering', 'Machine Learning / AI', 'Hardware', 'Reading'].map((s) => (
                  <li key={s} className="text-[14px] text-[#333]">{s}</li>
                ))}
              </ul>
            </div>
            <div>
              <p
                style={{ fontFamily: 'var(--font-mono)' }}
                className="text-[10px] tracking-[0.2em] uppercase text-[var(--muted-foreground)] mb-3"
              >
                Education
              </p>
              <p className="text-[14px] text-[#333] leading-relaxed">
                B.CS Computer Science<br />
                University of Waterloo<br />
                2025 — 2030
              </p>
            </div>
          </div>
        </div>

        {/* Photo placeholder */}
        <div className="lg:sticky lg:top-20">
          <div
            className="bg-[var(--muted)] w-full aspect-[3/4] flex items-end p-6"
            style={{ border: '1px solid var(--border)' }}
          >
            <div>
              <p
                style={{ fontFamily: 'var(--font-mono)' }}
                className="text-[10px] text-[var(--muted-foreground)] tracking-wider"
              >
                AK — Waterloo, ON
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" className="py-28 px-8 bg-black">
      <div className="max-w-[1200px] mx-auto">
        <h2
          style={{ fontFamily: 'var(--font-display)', fontWeight: 900, lineHeight: 1.05 }}
          className="text-[clamp(40px,7vw,84px)] text-white tracking-tight mb-16 max-w-[600px]"
        >
          Let's build something.
        </h2>

        <div className="border-t border-white/20 pt-10 flex flex-col sm:flex-row sm:items-center gap-8 sm:gap-16">
          {[
            { label: 'Email', href: 'mailto:aachalku@uwaterloo.ca', display: 'aachalku@uwaterloo.ca' },
            { label: 'GitHub', href: 'https://github.com/Akshata717', display: 'github.com/Akshata717' },
            { label: 'LinkedIn', href: 'https://www.linkedin.com/in/akshata-achal-k/', display: 'linkedin.com/in/akshata-achal-k/' },
          ].map(({ label, href, display }) => (
            <div key={label}>
              <p
                style={{ fontFamily: 'var(--font-mono)' }}
                className="text-[10px] text-white/40 tracking-[0.2em] uppercase mb-2"
              >
                {label}
              </p>
              <a
                href={href}
                className="text-[15px] text-white hover:text-white/50 transition-colors underline underline-offset-4 decoration-white/20 hover:decoration-white/10"
              >
                {display}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="px-8 py-8 bg-black border-t border-white/10">
      <div className="max-w-[1200px] mx-auto flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-baseline gap-4">
          <span
            style={{ fontFamily: 'var(--font-display)', fontWeight: 700 }}
            className="text-[14px] text-white"
          >
            AKSHATA ACHAL KUMAR
          </span>
          <span
            style={{ fontFamily: 'var(--font-mono)' }}
            className="text-[11px] text-white/40 tracking-wide"
          >
            Computer Science · University of Waterloo
          </span>
        </div>
        <span
          style={{ fontFamily: 'var(--font-mono)' }}
          className="text-[11px] text-white/30 tracking-wide"
        >
        </span>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <div style={{ fontFamily: 'var(--font-body)' }}>
      <Nav />
      <main className="pt-14">
        <Hero />
        <Work />
        <Playground />
        <About />
        <Contact />
        <Footer />
      </main>
    </div>
  )
}
