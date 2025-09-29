import React, { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import {
  Github, Linkedin, Mail, ArrowDownRight, CircleChevronRight, ExternalLink, Layers,
  Code2, Rocket, Send, Terminal, Server, BookOpenText, Globe, Cloud,
  Leaf, Sprout, Flame, Dumbbell, Egg, Apple, Tent, Target
} from 'lucide-react'

import AnimatedLayers from './components/AnimatedLayers.jsx';

const Section = ({ id, children, className = '' }) => (
  <section id={id} className={`scroll-mt-24 py-20 ${className}`}>{children}</section>
)
const Container = ({ children, className = '' }) => (
  <div className={`mx-auto max-w-6xl px-6 ${className}`}>{children}</div>
)
const Card = ({ children, className = '' }) => (
  <div className={`group rounded-none border border-white/10 bg-white/5 p-6 shadow-2xl shadow-black/10 ring-1 ring-black/5 backdrop-blur-md transition hover:-translate-y-1 hover:bg-white/10 hover:shadow-black/20 ${className}`}>{children}</div>
)
const Badge = ({ children }) => (
  <span className="inline-flex items-center rounded-none border border-white/20 bg-white/5 px-3 py-1 text-xs text-white/80">{children}</span>
)

export default function App() {
  const sections = [
    { id: 'about', label: 'About' },
	{ id: 'interests', label: 'Interests' },
    { id: 'projects', label: 'Projects' }, { id: 'experience', label: 'Experience' }
  ]
  const [active, setActive] = useState('home')
  const [menuOpen, setMenuOpen] = useState(false)
  const observersRef = useRef([])

  useEffect(() => {
	  const state = { target: 0.16, current: 0.16, raf: 0 };

	  const onMove = (e) => {
		const h = window.innerHeight || 1;
		// Higher mouse → brighter; clamp between 0.06 and 0.5
		const t = 0.06 + 0.3 * (1 - e.clientY / h);
		state.target = Math.max(0.06, Math.min(0.5, t));
	  };

	  const tick = () => {
		// Ease toward target for smoothness
		state.current += (state.target - state.current) * 0.12;
		document.documentElement.style.setProperty("--glow", state.current.toFixed(3));
		state.raf = requestAnimationFrame(tick);
	  };

	  window.addEventListener("pointermove", onMove, { passive: true });
	  state.raf = requestAnimationFrame(tick);

	  return () => {
		window.removeEventListener("pointermove", onMove);
		cancelAnimationFrame(state.raf);
	  };
	}, [])


  useEffect(() => {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id) })
    }, { rootMargin: '-40% 0px -55% 0px', threshold: 0.01 })
    observersRef.current = sections.map((s) => {
      const el = document.getElementById(s.id); if (el) obs.observe(el); return { id: s.id, el }
    })
    return () => obs.disconnect()
  }, [])

  useEffect(() => {
    const handler = (e) => {
      const a = e.target.closest('a[href^="#"]'); if (!a) return
      const id = a.getAttribute('href').slice(1); const el = document.getElementById(id)
      if (el) { e.preventDefault(); setMenuOpen(false); el.scrollIntoView({ behavior: 'smooth', block: 'start' }) }
    }
    document.addEventListener('click', handler); return () => document.removeEventListener('click', handler)
  }, [])

  return (
    <div className="relative isolate z-10 min-h-screen bg-slate-950 text-slate-100 selection:bg-cyan-400/30">
	  <div className="mouse-reactive-bg" />
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(34,211,238,0.08),transparent_40%),radial-gradient(ellipse_at_bottom_right,rgba(59,130,246,0.12),transparent_35%)]" />
        <div className="absolute left-1/2 top-[-10%] h-[500px] w-[700px] -translate-x-1/2 bg-cyan-500/10 blur-3xl" />
      </div>

      <header className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-slate-950/40">
        <Container className="flex items-center justify-between py-4">
          <a href="#about" className="flex items-center gap-2">
            <div className="h-10 w-10 border border-white/10 bg-white/5 grid place-items-center">
			  <img src="/logo.png" alt="Tim Griffeth logo" className="h-9 w-9 object-contain" />
			</div>

            
          </a>
          <nav className="hidden gap-1 md:flex">
            {sections.map((s) => (
              <a key={s.id} href={`#${s.id}`} className={`px-4 py-2 text-sm transition ${active === s.id ? 'bg-white/10 text-white' : 'text-white/70 hover:text-white'}`}>{s.label}</a>
            ))}
          </nav>
          <button className="md:hidden border border-white/10 bg-white/5 p-2" onClick={() => setMenuOpen((v) => !v)} aria-label="Toggle Menu">
            <Terminal className="h-5 w-5" />
          </button>
        </Container>
        {menuOpen && (
          <div className="md:hidden border-t border-white/10 bg-slate-900/70">
            <Container className="grid gap-2 py-2">
              {sections.map((s) => (<a key={s.id} href={`#${s.id}`} className="px-3 py-2 text-sm hover:bg-white/10">{s.label}</a>))}
            </Container>
          </div>
        )}
      </header>

      <Section id="about" className="pt-24">
        <Container>
          <div className="grid items-center gap-10 md:grid-cols-2">
            <div>
              <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
                className="text-4xl font-semibold tracking-tight sm:text-5xl">Tim Griffeth</motion.h1>
              <p className="mt-4 max-w-xl text-lg text-white/70">Software engineer, builder, and product-minded problem solver. I create clean systems, modern UIs, and data-driven features that support business growth without the tech headaches.</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href="#projects" className="inline-flex items-center gap-2 bg-gradient-to-br from-cyan-500 to-blue-600 px-4 py-2 text-sm font-medium shadow-md ring-1 ring-white/20"><Rocket className="h-4 w-4" /> See Projects</a>
              </div>
              <div className="mt-6 flex items-center gap-4 text-white/70">
                <a href="https://www.linkedin.com/in/tim-griffeth-59137617b" target="_blank" className="hover:text-white" rel="noreferrer"><Linkedin className="h-5 w-5" /></a>
              </div>
            </div>
            <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.1 }} className="relative">
              <div className="absolute -inset-4 -z-10 bg-gradient-to-br from-cyan-500/20 to-blue-600/20 blur-2xl" />
              <div className="aspect-[4/3] w-full border border-white/10 bg-[conic-gradient(at_60%_40%,rgba(12,74,110,0.25),rgba(29,78,216,0.2),rgba(2,132,199,0.2),rgba(12,74,110,0.25))] p-[2px]">
                <div style={{ padding: 30 }} className="flex h-full items-center justify-center bg-slate-900/70">
                  <div className="grid place-items-center text-center">
                    <AnimatedLayers className="mb-3 h-12 w-12" gap={4} strokeWidth={2} />
                    <p className="text-sm text-white/70">From homeschool apps and healthcare data to real estate, rifles, and radishes — I build with purpose.</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {[{ label: 'C# / .NET', Icon: Code2 },{ label: 'SQL Server', Icon: Server },{ label: 'Blazor / MVC + jQuery', Icon: Terminal },{ label: 'Azure (Cloud)', Icon: Cloud }].map(({ label, Icon }) => (
              <Card key={label} className="flex items-center gap-3"><Icon className="h-5 w-5" /> <span className="text-sm text-white/80">{label}</span></Card>
            ))}
          </div>

          <div className="mt-12 flex items-center gap-2 text-white/60">
            <ArrowDownRight className="h-5 w-5" /><span className="text-sm">Scroll to explore</span>
          </div>
        </Container>
      </Section>

		<Section id="interests">
		  <Container>
			<div className="mb-8 flex items-center gap-3">
			  <span className="inline-flex items-center border border-white/20 bg-white/5 px-3 py-1 text-xs text-white/80">Interests</span>
			  <h2 className="text-2xl font-semibold">What I do with off-hours</h2>
			</div>

			<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
			  {/* Fitness */}
			  <Card>
				<div className="flex items-start gap-3">
				  <Dumbbell className="h-5 w-5" />
				  <div>
					<div className="text-sm font-semibold">Health & Fitness</div>
					<p className="mt-1 text-sm text-white/70">Keep the body tuned so the code ships.</p>
				  </div>
				</div>
			  </Card>

			  {/* Gardening / Farming */}
			  <Card>
				<div className="flex items-start gap-3">
				  <Leaf className="h-5 w-5" />
				  <div>
					<div className="text-sm font-semibold">Gardening & Farming</div>
					<p className="mt-1 text-sm text-white/70">Seasonal veggie/herb beds and fruit trees.</p>
				  </div>
				</div>
			  </Card>

			  {/* Chickens */}
			  <Card>
				<div className="flex items-start gap-3">
				  <Egg className="h-5 w-5" />
				  <div>
					<div className="text-sm font-semibold">Backyard Chickens</div>
					<p className="mt-1 text-sm text-white/70">Eggs, compost, and endless entertainment.</p>
				  </div>
				</div>
			  </Card>

			  {/* HomeBiogas */}
			  <Card>
				<div className="flex items-start gap-3">
				  <Flame className="h-5 w-5" />
				  <div>
					<div className="text-sm font-semibold">HomeBiogas</div>
					<p className="mt-1 text-sm text-white/70">Turn kitchen waste into clean cooking fuel.</p>
				  </div>
				</div>
			  </Card>

			  {/* Camping */}
			  <Card>
				<div className="flex items-start gap-3">
				  <Tent className="h-5 w-5" />
				  <div>
					<div className="text-sm font-semibold">Camping</div>
					<p className="mt-1 text-sm text-white/70">Escaping to the outdoors, fireside meals, starry nights, and quiet mornings.</p>
				  </div>
				</div>
			  </Card>

			  {/* Shooting */}
			  <Card>
				<div className="flex items-start gap-3">
				  <Target className="h-5 w-5" />
				  <div>
					<div className="text-sm font-semibold">Shooting</div>
					<p className="mt-1 text-sm text-white/70">Ballistics, accuracy, and the discipline of marksmanship.</p>
				  </div>
				</div>
			  </Card>
			</div>
		  </Container>
		</Section>

      <Section id="projects" className="">
        <Container>
          <div className="mb-8 flex items-center gap-3">
            <Badge>Projects</Badge><h2 className="text-2xl font-semibold">Real work, real impact</h2>
          </div>
          <div className="border-t border-white/10">
			{[
			  {
				title: 'Apogee Rifleworks',
				desc: 'Custom ecommerce for AR-15 builds with ballistics logs and configurable orders.',
				stack: ['ASP.NET MVC', 'C#', 'SQL', 'Azure'],
				link: 'https://apogeerifleworks.com',
				bg: '/ApogeeCard.png', // <- your screenshot
				focal: 'center 35%', // push focus a bit higher if navbar covers top
			  },
			  {
				title: 'Realtor CRM (prototype)',
				desc: 'Real estate agent dashboard with lead tracking, property pipeline, and reports.',
				stack: ['Blazor', '.NET', 'EF Core'],
				link: '',
				bg: null, // no image yet; will use gradient fallback
			  },
			  {
				title: 'Turning Point Index (prototype)',
				desc: 'Faith-based, Bible focused topic index website.',
				stack: ['.NET', 'SQL', 'React'],
				link: '',
				bg: '/TPIndex.png',
				focal: 'center 35%',
			  },
			  {
				title: 'Stand and Deliver Midwifery',
				desc: 'Responsive website for a midwifery practice — prenatal care, home birth, birth center.',
				stack: ['WordPress', 'PHP', 'MySQL'],
				link: 'https://standanddelivermidwifery.com',
				bg: '/SADMCard.png', // <- your screenshot
				focal: 'center 50%', // dead center; adjust to taste
			  },
			].map((p, i) => (
			  <div
			key={i}
			className={`relative min-h-[56vh] md:min-h-[60vh] project-bg ${!p.bg ? 'project-bg--empty' : ''}`}
			style={{
			  ...(p.bg ? { ['--project-image']: `url(${p.bg})` } : {}),
			  ...(p.focal ? { ['--project-pos']: p.focal } : {}),
			}}
		  >
  
        {/* subtle top border shimmer */}
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />

        {/* content */}
        <div className="relative mx-auto max-w-6xl px-6 py-5 md:py-8">

          <span className="inline-block border border-white/20 bg-white/5 px-3 py-1 text-xs text-white/80">
            Project
          </span>

          <h3 className="mt-4 text-3xl font-semibold">{p.title}</h3>

          <p className="mt-3 max-w-2xl text-white/80">{p.desc}</p>

          <div className="mt-5 flex flex-wrap gap-2">
            {p.stack.map((s) => (
              <span key={s} className="inline-flex items-center border border-white/20 bg-white/5 px-3 py-1 text-xs text-white/80">
                {s}
              </span>
            ))}
          </div>

          <div className="mt-8">
            <a
              href={p.link}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-gradient-to-br from-cyan-500 to-blue-600 px-4 py-2 text-sm font-medium shadow ring-1 ring-white/20"
            >
              Visit site
              {/* use your existing ExternalLink import */}
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path strokeWidth="2" d="M7 17L17 7M7 7h10v10" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    ))}
  </div>
        </Container>
      </Section>

      <Section id="experience" className="">
        <Container>
          <div className="mb-8 flex items-center gap-3">
            <Badge>Experience</Badge><h2 className="text-2xl font-semibold">Experience that matters</h2>
          </div>
          <div className="space-y-4">
            {[
              { role: 'Software Engineer', org: 'ActiGraph', time: 'Apr 2020 — Present · Pensacola, FL',
                bullets: ['Lead engineer on big-data pipelines and modern UIs for academic & pharma research.','Designed cloud analytics and scalable device-data systems.'] },
              { role: 'Developer', org: 'Realtor CRM', time: 'Spring 2025 — Present',
                bullets: ['Blazor dashboard for real estate agents: leads, pipeline, and analytics.'] },
              { role: 'Creator', org: 'Turning Point Index', time: 'Sep 2025 — Present',
                bullets: ['Faith-based, Bible focused topic index website.'] },
			  { role: 'Founder', org: 'Apogee Rifleworks', time: 'Jun 2024 — Present',
                bullets: ['Custom MVC ecommerce website with ballistics data integration and configurable builds.'] },
              { role: 'Freelance', org: 'Stand and Deliver Midwifery', time: 'Jan 2020 — Present',
                bullets: ['Informational website for a midwifery practice — prenatal care, home birth, birth center.'] },
			  { role: 'Contractor', org: 'TEKsystems', time: 'Oct 2019 — Apr 2020 · Pensacola, FL',
                bullets: ['Built and supported enterprise .NET projects; delivered production features.'] },
			  { role: 'Web Programmer', org: 'Pensacola Christian College', time: 'Jun 2012 — Jul 2019 · Pensacola, FL',
                bullets: ['Built and maintained Abeka digital learning (K4–12 homeschool) on ASP.NET/C#/Oracle.','Delivered customer‑facing apps and internal admin tools.'] },
            ].map((job, idx) => (
              <Card key={idx}>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="text-lg font-semibold">{job.role} · <span className="font-normal text-white/80">{job.org}</span></div>
                  <div className="text-sm text-white/60">{job.time}</div>
                </div>
                <ul className="mt-3 list-inside list-disc space-y-1 text-sm text-white/80">
                  {job.bullets.map((b, i) => (<li key={i}>{b}</li>))}
                </ul>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      <footer className="border-t border-white/10 py-8">
	  <Container className="flex flex-col items-center justify-between gap-4 sm:flex-row">
		<div className="text-xs text-white/50">
		  © {new Date().getFullYear()} Tim Griffeth. All rights reserved.
		</div>

		<div className="text-[11px] leading-tight text-white/60 text-center sm:text-left">
		  
		  <div className="text-[11px] text-white/70">
		    <span className="mx-2">AI-generated design using:</span>
			<span className="inline-flex items-center gap-1 border border-white/10 bg-white/5 px-2 py-1">
				<span className="opacity-90">React</span>
				<span className="opacity-60">/</span>
				<span className="opacity-90">Vite</span>
				<span className="opacity-60">/</span>
				<span className="opacity-90">Tailwind</span>
				<span className="opacity-60">/</span>
				<span className="opacity-90">Framer Motion</span>
			</span>
		  </div>

		</div>

		<div className="flex items-center gap-3 text-white/60">
		  <a href="#home" className="border border-white/10 px-3 py-1 text-xs hover:bg-white/10">Top</a>
		  <a
			href="https://www.linkedin.com/in/tim-griffeth-59137617b"
			target="_blank"
			rel="noreferrer"
			className="border border-white/10 p-2 hover:bg-white/10"
			aria-label="LinkedIn"
		  >
			<Linkedin className="h-4 w-4" />
		  </a>
		</div>
	  </Container>
	</footer>
    </div>
  )
}
