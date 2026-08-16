import { ArrowUpRight, CircleDotDashed, Layers3, Search } from 'lucide-react'
import { motion } from 'framer-motion'
import { SectionHeading } from './SectionHeading'

export function About() {
  return (
    <section className="section section-muted" id="about">
      <div className="section-shell">
        <SectionHeading
          label="02 / About"
          title="Curious by nature. Building with purpose."
        />
        <div className="about-grid">
          <motion.div
            className="about-copy"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
          >
            <p className="about-lead">
              I’m an AI & ML student who enjoys understanding how technology can
              turn ideas and data into useful experiences.
            </p>
            <p>
              My interests sit at the intersection of artificial intelligence,
              machine learning, data, and web development. I enjoy learning by
              building practical projects, asking better questions, and improving
              each iteration.
            </p>
            <p>
              I’m currently strengthening my technical foundations and looking for
              opportunities where I can learn, contribute, and grow alongside a
              thoughtful team.
            </p>
            <a className="text-link" href="#contact">
              Start a conversation <ArrowUpRight aria-hidden="true" />
            </a>
          </motion.div>

          <div className="focus-panel">
            <div className="focus-header">
              <span>Current focus</span>
              <CircleDotDashed aria-hidden="true" />
            </div>
            <div className="focus-item">
              <Search aria-hidden="true" />
              <div>
                <strong>Learning deeply</strong>
                <span>AI, machine learning, and data fundamentals</span>
              </div>
            </div>
            <div className="focus-item">
              <Layers3 aria-hidden="true" />
              <div>
                <strong>Building practically</strong>
                <span>Full-stack projects that solve clear problems</span>
              </div>
            </div>
            <div className="focus-quote">
              <span>APPROACH</span>
              <p>Learn the concept. Build the idea. Reflect. Improve.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
