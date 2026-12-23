import { useEffect, useRef, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CarFront,
  Check,
  Cloud,
  Database,
  GitBranch,
  Layers,
  MapPin,
  Search,
  Server,
  X,
} from 'lucide-react'
import { FaAws, FaGithub } from 'react-icons/fa'
import { VscAzureDevops } from 'react-icons/vsc'
import { motion, useReducedMotion } from 'motion/react'
import { filters, projects, type Filter, type Project } from '../data/projects'
import { external, Heading, Reveal } from './Common'

type Open = (project: Project) => void

function TechnicalArt({ id }: { id: string }) {
  return (
    <div className={'technical-art ' + id} aria-hidden="true">
      <div className="visual-grid" />
      {id === 'ridebasket' ? (
        <>
          <svg className="roads" viewBox="0 0 400 240" fill="none">
            <path
              stroke="currentColor"
              strokeWidth="14"
              d="M-30 150L130 100L80 -30M120 290L160 150L440 70M222 -24L260 135L385 250M30 210L450 248"
            />
            <path
              stroke="currentColor"
              strokeWidth="6"
              d="M-20 40L200 15L337 260M72 260L-10 -5M9 275L100 5M390 -10L330 160L436 175M178 265L187 150L126 -40M90 220L189 122L370 0"
            />
            <path
              stroke="#6ee7d6"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeDasharray="6 6"
              d="M74 162L124 162Q136 162 136 150V131Q136 120 148 120H250Q262 120 262 108V86Q262 74 274 74H326"
            />
            <circle cx="74" cy="162" r="8" fill="#8bf8df" stroke="#164e50" strokeWidth="4" />
          </svg>
          <span className="symbol car">
            <CarFront />
          </span>
          <MapPin className="destination" />
        </>
      ) : (
        <>
          <span className="brand-symbol">{id === 'aws' ? <FaAws /> : <VscAzureDevops />}</span>
          <div className="flow">
            {(id === 'aws' ? [Cloud, Server, Database] : [GitBranch, Layers, Check]).map(
              (Icon, i) => (
                <span key={i} className="symbol">
                  <Icon />
                  <span>
                    {(id === 'aws' ? ['ALB', 'EC2', 'RDS'] : ['Build', 'Test', 'Deploy'])[i]}
                  </span>
                </span>
              ),
            )}
          </div>
        </>
      )}
    </div>
  )
}

function Media({ project: p, full = false }: { project: Project; full?: boolean }) {
  return p.url ? (
    <img
      src={'./projects/' + p.id + (full ? '.webp' : '-card.webp')}
      width={1280}
      height={800}
      loading={full ? 'eager' : 'lazy'}
      decoding="async"
      alt={p.alt}
    />
  ) : (
    <TechnicalArt id={p.id} />
  )
}

function Tags({ project, full = false }: { project: Project; full?: boolean }) {
  return (
    <ul className="tags flex flex-wrap">
      {project.stack.slice(0, full ? undefined : 3).map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}

function Card({ project: p, open }: { project: Project; open: Open }) {
  return (
    <article className="card project-card">
      <div className="media">
        <Media project={p} />
      </div>
      <div className="card-body">
        <div className="category">{p.category}</div>
        <h3>{p.title}</h3>
        <p>{p.summary}</p>
        <Tags project={p} />
        <div className="card-actions flex items-center justify-between gap-3">
          <button
            className="inline-link"
            aria-label={(p.url ? 'Details for ' : 'View case study for ') + p.title}
            aria-haspopup="dialog"
            onClick={() => open(p)}
          >
            {p.url ? 'Details' : 'View case study'} <ArrowRight size={16} />
          </button>
          {p.url && (
            <a
              href={p.url}
              {...external}
              aria-label={'Visit website for ' + p.title + ' (new tab)'}
              className="inline-link live"
            >
              Visit website <ArrowUpRight size={16} />
            </a>
          )}
          {!p.url && (
            <span className="project-type">
              {p.id === 'ridebasket' ? 'In development' : 'Training project'}
            </span>
          )}
        </div>
      </div>
    </article>
  )
}

function Grid({ items, open }: { items: Project[]; open: Open }) {
  return (
    <div className="project-grid grid md:grid-cols-2 lg:grid-cols-3">
      {items.map((project, i) => (
        <Reveal key={project.id} delay={(i % 3) * 0.045}>
          <Card {...{ project, open }} />
        </Reveal>
      ))}
    </div>
  )
}

export function Featured({ open }: { open: Open }) {
  return (
    <section className="section wrap" id="projects">
      <Heading label="Featured projects" title="Cloud & application delivery">
        <a className="btn secondary" href="#/projects">
          View all projects <ArrowUpRight size={17} />
        </a>
      </Heading>
      <p className="section-lead">
        My AWS and Azure training projects cover two parts of a release, where an application runs
        and how changes reach it. On RideBasket, I troubleshoot build failures and check that the
        app saves changes correctly.
      </p>
      <Grid items={projects.filter((p) => p.featured && !p.url)} open={open} />
      <Reveal className="web-intro">
        <div className="eyebrow">Hosting &amp; deployment</div>
        <h3>Selected website projects</h3>
        <p>
          My work at MSInterface included cPanel deployments, MySQL migrations and support after
          launch. Each example below includes a check I’d run after a release, from verifying a
          catalogue download to testing whether a shopping cart keeps its contents.
        </p>
      </Reveal>
      <Grid items={projects.filter((p) => p.featured && p.url)} open={open} />
      <div className="flex justify-center mt-10">
        <a className="inline-link accent" href="#/projects">
          Explore all {projects.length} projects <ArrowRight size={18} />
        </a>
      </div>
    </section>
  )
}

export function Archive({ open }: { open: Open }) {
  const [filter, setFilter] = useState<Filter>('All')
  const [query, setQuery] = useState('')
  const reduced = useReducedMotion()
  const visible = projects.filter(
    (p) =>
      (filter === 'All' || p.filters.includes(filter)) &&
      [p.title, p.category, p.summary, p.type, ...p.stack]
        .join(' ')
        .toLowerCase()
        .includes(query.toLowerCase().trim()),
  )
  return (
    <motion.section
      className="wrap section archive"
      aria-label="Project archive"
      initial={reduced ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <a className="inline-link" href="#projects">
        <ArrowLeft size={18} /> Back to selected work
      </a>
      <h1>
        All projects<span className="dot">.</span>
      </h1>
      <div className="search">
        <Search size={20} />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search projects or technologies"
          aria-label="Search projects or technologies"
        />
      </div>
      <div className="filters flex flex-wrap" role="group" aria-label="Filter projects by category">
        {filters.map((f) => (
          <button type="button" key={f} aria-pressed={filter === f} onClick={() => setFilter(f)}>
            {f}
          </button>
        ))}
      </div>
      <p className="result-count" role="status">
        {visible.length} {visible.length === 1 ? 'project' : 'projects'}
      </p>
      {visible.length ? (
        <Grid items={visible} open={open} />
      ) : (
        <div className="card empty">
          <h2>No matching projects</h2>
          <button
            className="btn secondary mt-6"
            onClick={() => {
              setFilter('All')
              setQuery('')
            }}
          >
            Clear search and filters
          </button>
        </div>
      )}
    </motion.section>
  )
}

export function ProjectDialog({ project: p, close }: { project: Project; close: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = ref.current!
    const before = document.activeElement as HTMLElement | null
    dialog.showModal()
    const old = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      dialog.close()
      document.body.style.overflow = old
      before?.focus({ preventScroll: true })
    }
  }, [])
  return (
    <dialog
      ref={ref}
      aria-labelledby="case-title"
      onCancel={(e) => {
        e.preventDefault()
        close()
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) close()
      }}
    >
      <div className="dialog-content">
        <div className="dialog-bar">
          <span>{p.category}</span>
          <button type="button" onClick={close} aria-label="Close project">
            <X size={22} />
          </button>
        </div>
        <div className="case-media">
          <Media project={p} full />
        </div>
        <div className="case-copy">
          <p className="case-type">{p.type}</p>
          <h2 id="case-title">{p.title}</h2>
          <Tags project={p} full />
          {p.details.map(([heading, text]) => (
            <div
              key={heading}
              className={heading === 'Outcome' ? 'case-block outcome' : 'case-block'}
            >
              <h3>{heading}</h3>
              <p>{text}</p>
            </div>
          ))}
          <div className="flex gap-3 flex-wrap mt-8">
            {p.url && (
              <a href={p.url} {...external} className="btn primary">
                Visit website <ArrowUpRight size={18} />
              </a>
            )}
            {p.repo && (
              <a href={p.repo} {...external} className="btn secondary">
                <FaGithub /> View source
              </a>
            )}
            {!p.url && (
              <a className="btn primary" href="#contact" onClick={close}>
                Discuss this project <ArrowRight size={18} />
              </a>
            )}
          </div>
        </div>
      </div>
    </dialog>
  )
}
