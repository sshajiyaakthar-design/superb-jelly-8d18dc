import { Award, GraduationCap } from 'lucide-react'
import { motion } from 'framer-motion'
import { certifications, education } from '@/data/portfolioData'
import { SectionHeading } from './SectionHeading'

export function Education() {
  return (
    <section className="section" id="education">
      <div className="section-shell">
        <SectionHeading
          label="05 / Education"
          title="The foundation I’m building on."
        />
        <div className="education-layout">
          <div className="timeline">
            {education.map((item, index) => (
              <motion.article
                className="timeline-item"
                key={item.degree}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
              >
                <div className="timeline-rail"><span /></div>
                <div className="timeline-period">{item.period}</div>
                <div className="timeline-copy">
                  <div className="timeline-heading">
                    <h3>{item.degree}</h3>
                    {item.current ? <span>In progress</span> : null}
                  </div>
                  <p>{item.institution}</p>
                </div>
              </motion.article>
            ))}
          </div>

          <aside className="certifications" aria-labelledby="certification-heading">
            <div className="certifications-heading">
              <Award aria-hidden="true" />
              <div>
                <span>Continued learning</span>
                <h3 id="certification-heading">Certifications</h3>
              </div>
            </div>
            {certifications.map((certificate, index) => (
              <div className="certificate" key={certificate.organization}>
                <span>0{index + 1}</span>
                <div>
                  <strong>{certificate.name}</strong>
                  <p>{certificate.organization}</p>
                </div>
                <GraduationCap aria-hidden="true" />
              </div>
            ))}
            <p className="certificate-note">
              Verification links can be added when public credential URLs are available.
            </p>
          </aside>
        </div>
      </div>
    </section>
  )
}
