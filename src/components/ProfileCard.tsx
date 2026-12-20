import { useState } from 'react'
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Check,
  Copy,
  Github,
  Linkedin,
  MapPin,
} from 'lucide-react'

const email = 'jayankeasavvennih@gmail.com'
const profileLinks = [
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/jayan-keasav-vennih-r-n',
    Icon: Linkedin,
  },
  {
    label: 'GitHub',
    href: 'https://github.com/Jayankeasavvennih',
    Icon: Github,
  },
]

export default function ProfileCard() {
  const [copyMessage, setCopyMessage] = useState('')

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setCopyMessage('Email copied!')
    } catch {
      setCopyMessage('Could not copy email. Please copy it manually.')
    }

    window.setTimeout(() => setCopyMessage(''), 2500)
  }

  return (
    <section className="profile-section section wrap" id="profile-card">
      <div className="section-heading">
        <div>
          <div className="eyebrow">A QUICK INTRODUCTION</div>
          <h2>Developer profile.</h2>
        </div>
        <p>A little about the person behind the products.</p>
      </div>

      <article className="profile-card" aria-labelledby="profile-name">
        <div className="profile-identity">
          <div className="profile-monogram" aria-hidden="true">JK</div>
          <div>
            <p className="profile-kicker">SOFTWARE DEVELOPER</p>
            <h3 id="profile-name">Jayan Keasav Vennih R N</h3>
            <p className="profile-role">Flutter &amp; Software Developer</p>
          </div>
        </div>

        <div className="profile-details" aria-label="Professional details">
          <div className="profile-detail">
            <MapPin size={17} aria-hidden="true" />
            <span><small>LOCATION</small>Bengaluru, India</span>
          </div>
          <div className="profile-detail">
            <BriefcaseBusiness size={17} aria-hidden="true" />
            <span><small>EXPERIENCE</small>3.7+ Years</span>
          </div>
        </div>

        <div className="profile-skills">
          <span className="profile-label">PRIMARY SKILLS</span>
          <div className="profile-tags">
            <span>Flutter</span>
            <span>React.js</span>
            <span>Node.js</span>
          </div>
        </div>

        <div className="profile-footer">
          <div className="profile-actions">
            <button className="button button-primary profile-copy" type="button" onClick={copyEmail}>
              {copyMessage === 'Email copied!' ? <Check size={16} /> : <Copy size={16} />}
              {copyMessage === 'Email copied!' ? 'Email copied!' : 'Copy email'}
            </button>
            {profileLinks.map(({ label, href, Icon }) => (
              <a className="button button-quiet profile-link" href={href} target="_blank" rel="noreferrer" key={label}>
                <Icon size={16} /> {label} <ArrowUpRight size={14} />
              </a>
            ))}
          </div>
          <span className="profile-email" aria-label="Email address">{email}</span>
          <span className="profile-copy-status" role="status" aria-live="polite">{copyMessage}</span>
        </div>
      </article>
    </section>
  )
}
