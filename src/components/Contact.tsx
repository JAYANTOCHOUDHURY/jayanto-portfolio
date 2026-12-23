import { useState, type FormEvent } from 'react'
import { ArrowUpRight, CheckCircle2, LoaderCircle, Mail, Phone, Send } from 'lucide-react'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa'
import { motion } from 'motion/react'
import { profile } from '../data/profile'
import { CopyText, external, Heading, Reveal } from './Common'

function ContactForm() {
  const [busy, setBusy] = useState(false)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (busy || sent) return
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form))
    setBusy(true)
    setError('')
    try {
      const response = await fetch('./api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
        signal: AbortSignal.timeout(24000),
      })
      if (response.ok && (await response.json()).sent === true) {
        form.reset()
        setSent(true)
      } else if (response.status === 429) {
        setError('Please wait a few minutes before trying again, or call me directly.')
      } else if (response.status === 400) {
        setError('Please check your name, email and message, then try again.')
      } else {
        setError(
          'The form is temporarily unavailable. Please call me or use the email address shown here.',
        )
      }
    } catch {
      setError(
        'I couldn’t confirm delivery. Your message is still here. Please try again or call me directly.',
      )
    } finally {
      setBusy(false)
    }
  }
  return (
    <div className="card contact-panel">
      <div role="status" aria-live="polite">
        {sent && (
          <motion.div
            className="success"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <CheckCircle2 size={42} aria-hidden />
            <h3>Message sent successfully.</h3>
            <p>Thank you for getting in touch. I’ll reply to the email address you provided.</p>
            <button className="inline-link accent" type="button" onClick={() => setSent(false)}>
              Send another message
            </button>
          </motion.div>
        )}
      </div>
      <form
        className="contact-form"
        hidden={sent}
        name="recruiter-contact"
        method="post"
        action="./api/contact"
        onSubmit={submit}
        onChange={() => setError('')}
      >
        <input type="text" name="website" hidden autoComplete="off" tabIndex={-1} />
        <fieldset disabled={busy}>
          <div className="form-pair">
            <label>
              Your name
              <input
                name="name"
                autoComplete="name"
                required
                maxLength={80}
                pattern=".*\S.*"
                title="Enter your name"
                placeholder="Full name"
              />
            </label>
            <label>
              Email address
              <input
                name="email"
                type="email"
                required
                autoComplete="email"
                maxLength={254}
                placeholder="you@company.com"
                pattern="[^\s@]+@[^\s@]+\.[^\s@]+"
                title="Enter a complete email address"
              />
            </label>
          </div>
          <label>
            Message
            <textarea
              name="message"
              rows={5}
              required
              maxLength={2500}
              minLength={1}
              onInput={(e) =>
                e.currentTarget.setCustomValidity(
                  e.currentTarget.value.trim().length < 1 ? 'Please enter a short message.' : '',
                )
              }
              placeholder="Share a job opening, a question or a time to talk."
            />
          </label>
          <button className="btn primary" type="submit" aria-busy={busy}>
            {busy ? <LoaderCircle size={17} className="animate-spin" /> : <Send size={17} />}
            {busy ? 'Sending…' : 'Send message'}
          </button>
        </fieldset>
        <div role="alert" className="feedback">
          {error}
        </div>
      </form>
    </div>
  )
}

export function Contact() {
  return (
    <section className="section wrap contact" id="contact">
      <div>
        <Heading label="Contact" title="Let’s discuss your opening" />
        <p>
          Thank you for considering my profile. If you’re hiring for a junior DevOps, cloud support
          or infrastructure role, I’d appreciate the opportunity to interview with your team.
        </p>
        <p>
          I’m based in Dhanbad, India and open to relocation or remote work. You’re welcome to call
          me or share a convenient time for a conversation.
        </p>
        <div className="contact-links">
          <div className="flex items-center gap-2">
            <a href={profile.tel}>
              <Phone size={20} />
              {profile.phone}
            </a>
            <CopyText value={profile.phone} label="phone number" />
          </div>
          <div className="flex items-center gap-2">
            <a href={profile.gmail} {...external} aria-label={profile.email + ' (open in Gmail)'}>
              <Mail size={20} />
              {profile.email}
            </a>
            <CopyText value={profile.email} label="email" />
          </div>
          <div className="flex items-center gap-6 flex-wrap">
            <a href={profile.linkedin} {...external}>
              <FaLinkedinIn size={19} /> LinkedIn <ArrowUpRight size={16} />
            </a>
            <a href={profile.github} {...external}>
              <FaGithub size={20} /> GitHub <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </div>
      <Reveal>
        <ContactForm />
      </Reveal>
    </section>
  )
}
