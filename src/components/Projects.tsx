import { ArrowUpRight, Github } from 'lucide-react'
import { motion } from 'framer-motion'
import { projects, socialLinks } from '@/data/portfolioData'
import { SectionHeading } from './SectionHeading'

export function Projects() {
  return (
    <section className="section section-muted" id="projects">
      <div className="section-shell">
        <SectionHeading
          label="04 / Selected Projects"
          title="Ideas made tangible."
          description="Projects that reflect what I’m learning across AI, data, and full-stack web development."
        />
        <div className="projects-list">
          {projects.map((project, index) => {
            const Icon = project.icon
            return (
              <motion.article
                className={`project-card ${project.featured ? 'featured' : ''}`}
                key={project.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: index * 0.06 }}
              >
                <div className="project-marker">
                  <span>{project.number}</span>
                  <Icon aria-hidden="true" />
                </div>
                <div className="project-main">
                  <p className="project-eyebrow">{project.eyebrow}</p>
                  <h3>{project.title}</h3>
                  <p className="project-description">{project.description}</p>
                  <div className="project-problem">
                    <span>Why it matters</span>
                    <p>{project.problem}</p>
                  </div>
                  {project.features ? (
                    <div className="feature-list" aria-label="Project features">
                      {project.features.map((feature) => <span key={feature}>{feature}</span>)}
                    </div>
                  ) : null}
                </div>
                <div className="project-meta">
                  <div>
                    <span className="meta-label">Built with</span>
                    <div className="tech-list">
                      {project.technologies.map((technology) => <span key={technology}>{technology}</span>)}
                    </div>
                  </div>
                  <div className="project-actions">
                    <a href={socialLinks.github} target="_blank" rel="noreferrer">
                      <Github aria-hidden="true" /> GitHub <ArrowUpRight aria-hidden="true" />
                    </a>
                    <span className="demo-note">Live demo not published</span>
                  </div>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
