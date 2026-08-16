import { motion } from 'framer-motion'
import { ArrowDownRight, Download, Github, Linkedin } from 'lucide-react'
import { socialLinks } from '@/data/portfolioData'

const reveal = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
}

function LearningMap() {
  return (
    <motion.div
      className="learning-map"
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.7, delay: 0.3 }}
      aria-hidden="true"
    >
      <div className="map-header">
        <span>LEARNING_MAP / 2026</span>
        <span className="map-status"><i /> ACTIVE</span>
      </div>
      <svg viewBox="0 0 560 470" role="presentation">
        <path className="map-line faint" d="M70 346L174 288L276 330L358 220L478 264" />
        <path className="map-line" d="M105 124L202 186L300 132L393 183L468 102" />
        <path className="map-line faint" d="M202 186L174 288M300 132L276 330M393 183L358 220" />
        <circle cx="105" cy="124" r="9" />
        <circle cx="202" cy="186" r="9" />
        <circle cx="300" cy="132" r="14" className="map-core" />
        <circle cx="393" cy="183" r="9" />
        <circle cx="468" cy="102" r="9" />
        <circle cx="70" cy="346" r="7" />
        <circle cx="174" cy="288" r="7" />
        <circle cx="276" cy="330" r="7" />
        <circle cx="358" cy="220" r="7" />
        <circle cx="478" cy="264" r="7" />
        <text x="73" y="99">PYTHON</text>
        <text x="162" y="169">DATA</text>
        <text x="276" y="102">AI / ML</text>
        <text x="380" y="214">WEB</text>
        <text x="442" y="78">REACT</text>
      </svg>
      <div className="map-footer">
        <span>Building understanding through practical projects</span>
        <span>03 PROJECTS</span>
      </div>
    </motion.div>
  )
}

export function Hero() {
  return (
    <section className="hero section-shell" id="home">
      <motion.div
        className="hero-copy"
        initial="hidden"
        animate="visible"
        transition={{ staggerChildren: 0.1 }}
      >
        <motion.p className="eyebrow" variants={reveal}>
          <span /> Open to internships & entry-level opportunities
        </motion.p>
        <motion.h1 variants={reveal}>
          Shaik Shajiya
          <br />
          <em>Akthar.</em>
        </motion.h1>
        <motion.p className="hero-role" variants={reveal}>
          Artificial Intelligence & Machine Learning Student
        </motion.p>
        <motion.p className="hero-intro" variants={reveal}>
          Exploring AI, Machine Learning, Data Science and Web Technologies
          while building practical projects and continuously improving my skills.
        </motion.p>
        <motion.div className="hero-actions" variants={reveal}>
          <a className="button button-primary" href="#projects">
            View my work <ArrowDownRight aria-hidden="true" />
          </a>
          <a className="button button-secondary" href="/shajiya_akthar_resume.pdf" download>
            <Download aria-hidden="true" /> Download resume
          </a>
        </motion.div>
        <motion.div className="hero-socials" variants={reveal}>
          <span>Find me online</span>
          <a href={socialLinks.github} target="_blank" rel="noreferrer" aria-label="GitHub profile">
            <Github aria-hidden="true" />
          </a>
          <a href={socialLinks.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile">
            <Linkedin aria-hidden="true" />
          </a>
        </motion.div>
      </motion.div>
      <LearningMap />
      <div className="hero-index" aria-hidden="true">01 — INTRODUCTION</div>
    </section>
  )
}
