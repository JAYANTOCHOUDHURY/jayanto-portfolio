import { ArrowDown, CodeXml, GitBranch, Terminal } from 'lucide-react'
import { FaAws } from 'react-icons/fa'
import { SiDocker, SiKubernetes, SiLinux, SiTerraform, SiJenkins, SiGit } from 'react-icons/si'
import { VscAzure } from 'react-icons/vsc'
import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { Resume, Socials } from './Common'

const tech = [
  { name: 'AWS', icon: FaAws },
  { name: 'Azure', icon: VscAzure },
  { name: 'Docker', icon: SiDocker },
  { name: 'Kubernetes', icon: SiKubernetes },
  { name: 'Linux', icon: SiLinux },
  { name: 'Terraform', icon: SiTerraform },
  { name: 'Jenkins', icon: SiJenkins },
  { name: 'Git', icon: SiGit },
]

function CloudArt() {
  const art = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: art, offset: ['start start', 'end start'] })
  const lift = useTransform(scrollYProgress, [0, 1], [0, 24])
  return (
    <div className="art" ref={art} aria-hidden="true">
      <div className="constellation" />
      <div className="stack-scene">
        <svg className="paths" viewBox="0 0 400 400" fill="none">
          <path d="M55 105V70L105 40H145" />
          <path d="M298 47L354 78V141L376 154" />
          <path d="M353 238V313L303 342H271" />
          <path d="M110 349L41 309V264" />
        </svg>
        <div className="orbits">
          <i />
          <i />
        </div>
        <motion.picture style={{ y: reduced ? 0 : lift }}>
          <source media="(max-width: 1079px)" srcSet="./images/cloud-small.webp" />
          <img
            src="./images/cloud-stack.webp"
            width="1280"
            height="1280"
            alt=""
            fetchPriority="high"
          />
        </motion.picture>
        <div className="badge code">
          <CodeXml />
        </div>
        <div className="badge terminal">
          <Terminal />
        </div>
        <div className="badge branch">
          <GitBranch />
        </div>
        {Array.from({ length: 24 }, (_, i) => (
          <i
            key={i}
            className="particle"
            style={{
              top: 5 + ((i * 53) % 91) + '%',
              left: 1 + ((i * 71) % 98) + '%',
              animationDelay: -(i % 11) * 0.45 + 's',
            }}
          />
        ))}
      </div>
    </div>
  )
}

export default function Hero() {
  const reduced = useReducedMotion()
  const enter = {
    hidden: { opacity: 0, y: 13 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.56, ease: [0.16, 1, 0.3, 1] as const } },
  }
  return (
    <section id="home" aria-label="Introduction">
      <div className="hero-main">
        <div className="wrap hero-layout">
          <motion.div
            className="hero-copy"
            initial={reduced ? false : 'hidden'}
            animate="visible"
            variants={{ visible: { transition: { staggerChildren: 0.085 } } }}
          >
            <motion.a variants={enter} href="#contact" className="availability">
              <span />
              Open to junior roles
            </motion.a>
            <motion.h1 variants={enter}>
              Jayanto
              <br />
              Choudhury<span className="dot">.</span>
            </motion.h1>
            <motion.p className="role" variants={enter}>
              <span>DevOps Engineering</span>
              <i />
              Cloud Support
            </motion.p>
            <motion.p className="intro" variants={enter}>
              I’ve deployed 18+ client websites and earned the AWS Certified Solutions Architect –
              Associate credential. My cloud projects show how I manage traffic on AWS and automate
              releases with Azure DevOps.
            </motion.p>
            <motion.div variants={enter} className="hero-actions flex flex-wrap">
              <a className="btn primary" href="#projects">
                Explore My Work <ArrowDown size={18} aria-hidden />
              </a>
              <Resume />
            </motion.div>
            <motion.div variants={enter}>
              <Socials contact />
            </motion.div>
          </motion.div>
          <CloudArt />
        </div>
      </div>
      <div className="technologies">
        <ul className="wrap" aria-label="Technologies used in work, projects and training">
          {tech.map(({ name, icon: Icon }) => (
            <li key={name} className={'tech-' + name}>
              <Icon aria-hidden />
              <span className={name === 'AWS' ? 'sr-only' : ''}>{name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
