
import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import {
  Sun,
  Moon,
  ArrowDown,
  ArrowUpRight,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Smartphone,
  Globe,
  Code2,
  Layers3,
  Server,
  Cloud,
  ExternalLink,
} from 'lucide-react'

import { projects, skills } from './data'
import ProjectGallery from './components/ProjectGallery'
import ProfileCard from './components/ProfileCard'
import { useEffect, useState } from 'react'

const fade = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55 },
  },
}

function StoreLink({
  href,
  children,
}: {
  href: string
  children: ReactNode
}) {
  return (
    <a
      className="store-link"
      href={href}
      target="_blank"
      rel="noreferrer"
    >
      {children}
      <ExternalLink size={13} />
    </a>
  )
}

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    const savedTheme = window.localStorage.getItem('portfolio-theme')
    return savedTheme === 'light' ? 'light' : 'dark'
  })

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.documentElement.style.colorScheme = theme
    window.localStorage.setItem('portfolio-theme', theme)
  }, [theme])

  const featured = projects.filter((project) => project.featured)
  const more = projects.filter((project) => !project.featured)

  const skillIcons = [Smartphone, Layers3, Server, Cloud]

  return (
    <main>
      {/* Navigation */}
      <nav className="nav wrap">
        <a className="brand" href="#home">
          Jayan Keasav Vennih R N<span>.</span>
        </a>

        <div className="nav-links">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#profile-card">Profile Card</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="nav-actions">
          <button
            className="theme-toggle"
            type="button"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
          >
            {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <a
            className="nav-cta"
            href="mailto:jayankeasavvennih@gmail.com"
          >
            Let's talk <ArrowUpRight size={15} />
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section className="hero wrap" id="home">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fade}
        >
          <div className="eyebrow">
            <span className="status-dot" />
            SOFTWARE DEVELOPER · BENGALURU, INDIA
          </div>

          <h1>
            Building useful
            <br />
            <span>digital experiences.</span>
          </h1>

          <p className="hero-copy">
            I'm Jayan, a software developer focused on Flutter
            mobile applications and modern web experiences with
            React, TypeScript and Node.js.
          </p>

          <div className="hero-actions">
            <a className="button button-primary" href="#work">
              Explore my work <ArrowDown size={16} />
            </a>

            <a
              className="button button-quiet"
              href="mailto:jayankeasavvennih@gmail.com"
            >
              Get in touch <ArrowUpRight size={16} />
            </a>

            <a
              className="button button-quiet"
              href="https://drive.google.com/uc?export=download&id=1Qy9paDyj7wkcf8YxTf8oIktj2Mrq5Z7Z"
              target="_blank"
              rel="noreferrer"
              aria-label="Download resume from Google Drive"
            >
              Download resume <Download size={16} />
            </a>
          </div>

          <div className="socials">
            <a
              href="https://github.com/Jayankeasavvennih"
              target="_blank"
              rel="noreferrer"
            >
              <Github size={17} /> GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/jayan-keasav-vennih-r-n"
              target="_blank"
              rel="noreferrer"
            >
              <Linkedin size={17} /> LinkedIn
            </a>

            <span>
              <MapPin size={16} /> Bengaluru, India
            </span>
          </div>
        </motion.div>

        <motion.aside
          className="hero-card"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          <div className="card-top">
            <span>DEVELOPER PROFILE</span>
            <span className="card-index">01 / 04</span>
          </div>

          <div className="orbit">
            <div className="orbit-core">
              <Code2 size={38} />
            </div>

            <span className="orbit-chip chip-one">Flutter</span>
            <span className="orbit-chip chip-two">React</span>
            <span className="orbit-chip chip-three">Node.js</span>
          </div>

          <div className="card-bottom">
            <strong>From mobile to web.</strong>
            <span>
              Building across the stack, one thoughtful feature at a time.
            </span>
          </div>
        </motion.aside>
      </section>

      {/* Metrics */}
      <section className="metrics wrap">
        <div>
          <strong>3.7+</strong>
          <span>Years in software development</span>
        </div>

        <div>
          <strong>Flutter</strong>
          <span>Core mobile expertise</span>
        </div>

        <div>
          <strong>React + Node</strong>
          <span>Growing full-stack toolkit</span>
        </div>

        <div>
          <strong>20+</strong>
          <span>Android & iOS production builds</span>
        </div>
      </section>

      <ProfileCard />

      {/* Projects */}
      <section className="section wrap" id="work">
        <div className="section-heading">
          <div>
            <div className="eyebrow">SELECTED WORK</div>
            <h2>Projects in the field.</h2>
          </div>

          <p>
            Mobile products and operational tools built around real
            user workflows.
          </p>
        </div>

        <div className="project-grid">
          {featured.map((project, index) => (
            <motion.article
              className={`project-card project-${index + 1}`}
              key={project.name}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              variants={fade}
            >
              <ProjectGallery
                mobile={project.images.mobile}
                web={project.images.web}
                projectName={project.name}
              />

              <div className="project-body">
                <div className="project-category">
                  {project.category}
                </div>

                <h3>{project.name}</h3>

                <p>{project.summary}</p>

                <p className="contribution">
                  {project.contribution}
                </p>

                <div className="tags">
                  {project.stack.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>

                <div className="project-footer">
                  <div className="store-links">
                    {project.appStore && (
                      <StoreLink href={project.appStore}>
                        <Smartphone size={14} /> App Store
                      </StoreLink>
                    )}

                    {project.play && (
                      <StoreLink href={project.play}>
                        <Globe size={14} /> Google Play
                      </StoreLink>
                    )}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* More projects */}
        {more.length > 0 && (
          <div className="more-projects">
            <div className="more-title">
              <span>MORE PROJECTS</span>
              <span>
                {String(more.length).padStart(2, '0')} CASE STUDIES
              </span>
            </div>

            {more.map((project) => (
              <article className="mini-project" key={project.name}>
                <div>
                  <div className="project-category">
                    {project.category}
                  </div>

                  <h3>{project.name}</h3>

                  <p>{project.summary}</p>

                  <div className="tags">
                    {project.stack.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                </div>

                <div className="mini-links">
                  {project.appStore && (
                    <StoreLink href={project.appStore}>
                      <Smartphone size={14} /> App Store
                    </StoreLink>
                  )}

                  {project.play && (
                    <StoreLink href={project.play}>
                      <Globe size={14} /> Google Play
                    </StoreLink>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* About */}
      <section className="about-section" id="about">
        <div className="wrap about-grid">
          <div>
            <div className="eyebrow">A LITTLE ABOUT ME</div>

            <h2>
              Practical engineering.
              <br />
              <span>People-first thinking.</span>
            </h2>
          </div>

          <div className="about-copy">
            <p>
              I build mobile and web applications that help people
              get work done. My strongest experience is in Flutter,
              where I've worked on production applications across
              asset management, task workflows, fleet operations,
              agriculture and solar operations.
            </p>

            <p>
              In my current role, I contribute to a solar operations
              and maintenance product used across 50+ plants. My work
              centres on mobile experiences, API integration, field
              workflows, maps and offline-friendly behaviour. I also
              work with React and collaborate across backend and
              deployment workflows.
            </p>

            <p>
              I value clear communication, maintainable code and
              understanding the conditions in which an application
              is actually used.
            </p>

            <a
              className="text-link"
              href="https://www.linkedin.com/in/jayan-keasav-vennih-r-n"
              target="_blank"
              rel="noreferrer"
            >
              Connect on LinkedIn <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="section wrap" id="skills">
        <div className="section-heading">
          <div>
            <div className="eyebrow">TOOLKIT</div>
            <h2>What I work with.</h2>
          </div>

          <p>
            A practical toolkit spanning mobile, frontend, backend
            and delivery.
          </p>
        </div>

        <div className="skills-grid">
          {skills.map((skill, index) => {
            const Icon = skillIcons[index % skillIcons.length]

            return (
              <div className="skill-card" key={skill.group}>
                <div className="skill-icon">
                  <Icon size={21} />
                </div>

                <h3>{skill.group}</h3>

                <div className="tags">
                  {skill.items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* Contact */}
      <section className="contact-section" id="contact">
        <div className="wrap contact-inner">
          <div className="eyebrow">
            HAVE A PROJECT OR ROLE IN MIND?
          </div>

          <h2>
            Let's build something
            <br />
            <span>that matters.</span>
          </h2>

          <p>
            I'm open to discussing software development opportunities
            and interesting product work.
          </p>

          <a
            className="button button-primary"
            href="mailto:jayankeasavvennih@gmail.com"
          >
            <Mail size={17} />
            jayankeasavvennih@gmail.com
            <ArrowUpRight size={16} />
          </a>

          <div className="contact-social">
            <a
              href="https://github.com/Jayankeasavvennih"
              target="_blank"
              rel="noreferrer"
            >
              GitHub <ArrowUpRight size={14} />
            </a>

            <a
              href="https://www.linkedin.com/in/jayan-keasav-vennih-r-n"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer wrap">
        <a className="brand" href="#home">
          Jayan Keasav Vennih R N<span>.</span>
        </a>

        <span>
          Designed & built with React · © {new Date().getFullYear()}{' '}
          Jayan Keasav Vennih R N
        </span>

        <a href="#home">Back to top ↑</a>
      </footer>
    </main>
  )
}
