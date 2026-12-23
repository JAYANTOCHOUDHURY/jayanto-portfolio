import { useEffect, useState, type ReactNode } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { ArrowUpRight, Check, Copy, Download, Mail, Phone } from 'lucide-react'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa'
import { profile } from '../data/profile'

export const external = { target: '_blank', rel: 'noopener noreferrer' } as const
export function Logo() {
  return (
    <a href="#home" className="logo" aria-label="Jayanto Choudhury, home">
      <img width="56" height="48" src="./mark.svg" alt="JC" />
    </a>
  )
}

export function Resume({ small = false }: { small?: boolean }) {
  return (
    <a
      className={'btn secondary resume' + (small ? ' small' : '')}
      href={profile.resume}
      download="Jayanto-Choudhury-Resume.docx"
    >
      <Download size={small ? 16 : 18} aria-hidden />
      <span>Download Resume</span>
    </a>
  )
}

export function Socials({ contact = false }: { contact?: boolean }) {
  return (
    <div className="socials flex items-center">
      <a href={profile.github} {...external} aria-label="GitHub profile (new tab)">
        <FaGithub size={21} />
      </a>
      <a href={profile.linkedin} {...external} aria-label="LinkedIn profile (new tab)">
        <FaLinkedinIn size={20} />
      </a>
      <a href={profile.gmail} {...external} aria-label="Email Jayanto in Gmail (new tab)">
        <Mail size={21} />
      </a>
      <a href={profile.tel} aria-label="Call Jayanto at +91 91109 35278" title={profile.phone}>
        <Phone size={19} />
      </a>
      {contact && (
        <>
          <span className="social-rule" />
          <a href="#contact" className="inline-link">
            Contact me <ArrowUpRight size={17} />
          </a>
        </>
      )}
    </div>
  )
}

export function CopyText({ value, label }: { value: string; label: string }) {
  const [state, set] = useState('Copy ' + label)
  useEffect(() => {
    const timer = setTimeout(() => set('Copy ' + label), 3000)
    return () => clearTimeout(timer)
  }, [label, state])
  return (
    <button
      className="copy"
      type="button"
      aria-label={state}
      title={state}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value)
          set('Copied')
        } catch {
          set('Select the text to copy')
        }
      }}
    >
      {state === 'Copied' ? <Check size={17} /> : <Copy size={16} />}
      <span className={state.startsWith('Copy ') ? 'sr-only' : 'copy-status'} role="status">
        {state}
      </span>
    </button>
  )
}

export function Reveal({
  children,
  delay = 0,
  className = '',
}: {
  children: ReactNode
  delay?: number
  className?: string
}) {
  const reduced = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px 45px' }}
      transition={{ duration: 0.5, delay: reduced ? 0 : delay, ease: [0.2, 0.65, 0.3, 1] }}
    >
      {children}
    </motion.div>
  )
}

export function Heading({
  label,
  title,
  children,
}: {
  label: string
  title: string
  children?: ReactNode
}) {
  return (
    <div className="section-heading">
      <div>
        <div className="eyebrow">{label}</div>
        <h2>
          {title}
          <span className="dot">.</span>
        </h2>
      </div>
      {children}
    </div>
  )
}
