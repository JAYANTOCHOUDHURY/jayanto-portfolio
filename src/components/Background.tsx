import {
  ArrowRight,
  ArrowUpRight,
  Network,
  Braces,
  CloudCog,
  GraduationCap,
  MapPin,
  Terminal,
} from 'lucide-react'
import { FaAws } from 'react-icons/fa'
import { education, profile, roles, skills } from '../data/profile'
import { projects, type Project } from '../data/projects'
import { CopyText, external, Heading, Reveal } from './Common'

export function About() {
  return (
    <section id="about" className="section band">
      <div className="wrap">
        <Heading label="About me" title="Why I chose DevOps" />
        <div className="about-grid grid lg:grid-cols-2">
          <Reveal className="story">
            <p>
              I found my interest in DevOps while moving client websites between servers. When a
              page worked before a migration but failed afterwards, I wanted to know what had
              changed.
            </p>
            <p>
              I started in desktop support, tracing Windows and network issues for users at Exide
              Industries. At MSInterface, I took responsibility for deploying and maintaining client
              websites. A successful move depended on the hosting configuration, the site files and
              the MySQL database working together.
            </p>
            <p>
              That experience led me to study cloud architecture and release automation. In
              training, I built a three-tier AWS environment and a multi-stage Azure DevOps
              pipeline. I’m now looking for a team where I can support live services and learn from
              experienced engineers.
            </p>
            <div className="location">
              <MapPin size={17} />
              Dhanbad, India · Open to relocation and remote work
            </div>
          </Reveal>
          <div className="tracks" role="group" aria-label="Career interests">
            <h3>Where I can contribute</h3>
            <Reveal className="track card">
              <CloudCog />
              <div>
                <h4>Junior DevOps &amp; release engineering</h4>
                <p>
                  I’d like to help teams maintain build pipelines, investigate failed releases and
                  turn repeated deployment steps into scripts. My Azure project shows how I approach
                  release checks.
                </p>
                <a className="inline-link" href="#projects">
                  Explore my projects <ArrowRight size={16} />
                </a>
              </div>
            </Reveal>
            <Reveal className="track card">
              <Network />
              <div>
                <h4>Cloud support &amp; infrastructure</h4>
                <p>
                  I can bring user support experience to a cloud operations team, from gathering
                  symptoms and checking connectivity to documenting a fault and coordinating the
                  next step.
                </p>
                <a className="inline-link" href="#experience">
                  See my support experience <ArrowRight size={16} />
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Skills() {
  return (
    <section id="skills" className="wrap section">
      <Heading label="Skills" title="Cloud & operations skills" />
      <div className="skills-grid grid sm:grid-cols-2 lg:grid-cols-4">
        {skills.map(({ title, icon: Icon, scope, items, note }, i) => (
          <Reveal className="skill card" key={title} delay={(i % 4) * 0.04}>
            <Icon aria-hidden />
            <h3>{title}</h3>
            <span>{scope}</span>
            <ul className="tags flex flex-wrap">
              {items.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
            <p>{note}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

export function Experience({ open }: { open: (p: Project) => void }) {
  return (
    <section className="band section" id="experience">
      <div className="wrap split">
        <div>
          <Heading label="Experience" title="Support, deployment & delivery" />
          <a className="inline-link accent" href="#certifications">
            Training &amp; credentials <ArrowRight size={16} />
          </a>
        </div>
        <ol className="timeline">
          {roles.map((role) => {
            const project = projects.find((p) => p.id === role.link)
            return (
              <li key={role.name}>
                <Reveal>
                  <div className="meta">
                    {role.date}
                    {role.type !== 'Internship' && <span>{role.type}</span>}
                  </div>
                  <h3>{role.name}</h3>
                  <p className="company">{role.place}</p>
                  <p>{role.copy}</p>
                  {role.impact && <p className="mt-3">{role.impact}</p>}
                  {project && (
                    <button
                      className="inline-link"
                      aria-haspopup="dialog"
                      onClick={() => open(project)}
                    >
                      View {project.title} <ArrowRight size={16} />
                    </button>
                  )}
                </Reveal>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}

const courses = [
  {
    title: 'DevOps and Multi-Cloud with GenAI Job-Ready Program',
    org: 'PaperLive Learning',
    time: 'Feb – Jul 2026',
    detail:
      'I deployed an AWS application environment and created an Azure DevOps pipeline. The programme also covered Linux, containers and infrastructure as code. I received the course certificate in August 2026 and a separate project experience certificate.',
    icon: CloudCog,
  },
  {
    title: 'Bash Scripting and Shell Programming (Linux Command Line)',
    org: 'Udemy',
    time: '2024',
    detail:
      'I studied how to combine Linux commands in Bash scripts so a sequence of routine steps can be repeated consistently.',
    icon: Terminal,
  },
  {
    title: 'Java / J2EE',
    org: 'Wipro TalentNext',
    time: 'Training',
    detail:
      'Java and enterprise application coursework gave me a foundation for understanding how application code is built and run.',
    icon: Braces,
  },
]

export function Certifications() {
  return (
    <section className="section wrap" id="certifications">
      <Heading label="Certifications" title="Credentials & training" />
      <div className="credential-grid">
        <Reveal className="credential card">
          <FaAws aria-hidden />
          <div className="category">Amazon Web Services</div>
          <h3>AWS Certified Solutions Architect – Associate</h3>
          <p>
            SAA-C03 · Issued 21 Nov 2026
            <br />
            Valid through 21 Nov 2029
            <br />
            Exam score · 899 / 1000
          </p>
          <div className="credential-id">
            Credential ID
            <div>
              <code>{profile.awsId}</code>
              <CopyText value={profile.awsId} label="credential ID" />
            </div>
          </div>
          <a className="inline-link" href={profile.awsVerify} {...external}>
            Open AWS verification <ArrowUpRight size={17} />
          </a>
        </Reveal>
        <div className="courses">
          {courses.map(({ title, org, time, detail, icon: Icon }) => (
            <Reveal className="course" key={title}>
              <Icon aria-hidden />
              <div>
                <div className="meta">
                  {org} · {time}
                </div>
                <h3>{title}</h3>
                <p>{detail}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Education() {
  return (
    <section className="section band" id="education">
      <div className="wrap">
        <Heading label="Education" title="Education & qualifications" />
        <div className="education grid md:grid-cols-3">
          {education.map((item, i) => (
            <Reveal key={item.title} className="card" delay={i * 0.07}>
              <div className="meta">
                <GraduationCap size={23} />
                {item.date}
              </div>
              <h3>{item.title}</h3>
              <p>{item.institution}</p>
              <strong>{item.grade}</strong>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
