import { motion } from 'framer-motion'
import { SectionHeading } from './SectionHeading'
import { skillGroups } from '@/data/portfolioData'

export function Skills() {
  return (
    <section className="section" id="skills">
      <div className="section-shell">
        <SectionHeading
          label="03 / Skills"
          title="Tools I’m learning and using."
          description="A growing toolkit shaped through coursework, practice, and project building — not percentage scores."
        />
        <div className="skills-grid">
          {skillGroups.map((group, index) => {
            const Icon = group.icon
            return (
              <motion.article
                className="skill-group"
                key={group.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.07 }}
              >
                <div className="skill-title-row">
                  <span className="skill-icon"><Icon aria-hidden="true" /></span>
                  <div>
                    <h3>{group.title}</h3>
                    <p>{group.description}</p>
                  </div>
                </div>
                <div className="skill-list">
                  {group.skills.map((skill) => <span key={skill}>{skill}</span>)}
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
