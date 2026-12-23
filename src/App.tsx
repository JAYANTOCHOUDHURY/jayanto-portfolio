import { useEffect, useState } from 'react'
import { Header, Footer } from './components/Navigation'
import Hero from './components/Hero'
import { About, Skills, Experience, Certifications, Education } from './components/Background'
import { Archive, Featured, ProjectDialog } from './components/Projects'
import { Contact } from './components/Contact'
import type { Project } from './data/projects'

const title = document.title

export default function App() {
  const [hash, setHash] = useState(window.location.hash)
  const [selected, select] = useState<Project | null>(null)
  const archive = hash === '#/projects'
  useEffect(() => {
    function change() {
      setHash(window.location.hash)
      select(null)
    }
    window.addEventListener('hashchange', change)
    return () => window.removeEventListener('hashchange', change)
  }, [])
  useEffect(() => {
    document.title = archive ? 'All projects | Jayanto Choudhury' : title
    const id = requestAnimationFrame(() => {
      if (archive || !hash) window.scrollTo({ top: 0, behavior: 'instant' })
      else document.getElementById(hash.slice(1))?.scrollIntoView({ block: 'start' })
    })
    return () => cancelAnimationFrame(id)
  }, [archive, hash])
  return (
    <>
      <a
        className="skip"
        href={archive ? '#archive-main' : '#main'}
        onClick={(e) => {
          e.preventDefault()
          document.querySelector('main')?.focus()
        }}
      >
        Skip to content
      </a>
      <Header archive={archive} />
      <main id={archive ? 'archive-main' : 'main'} tabIndex={-1}>
        {archive ? (
          <Archive open={select} />
        ) : (
          <>
            <Hero />
            <Featured open={select} />
            <About />
            <Skills />
            <Experience open={select} />
            <Certifications />
            <Education />
            <Contact />
          </>
        )}
      </main>
      <Footer />
      {selected && <ProjectDialog project={selected} close={() => select(null)} />}
    </>
  )
}
