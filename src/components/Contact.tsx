import { ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react'
import { socialLinks } from '@/data/portfolioData'

const contactLinks = [
  { label: 'Email', value: 'shajiyaaktharshaik@gmail.com', href: socialLinks.email, icon: Mail },
  { label: 'GitHub', value: 'Shajiya-Shaik', href: socialLinks.github, icon: Github },
  { label: 'LinkedIn', value: 'shajiyaakthar-shaik', href: socialLinks.linkedin, icon: Linkedin },
]

export function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="section-shell contact-grid">
        <div className="contact-copy">
          <p className="section-label light">06 / Contact</p>
          <h2>Let’s connect<span>.</span></h2>
          <p>I’m always interested in learning, building and exploring new opportunities.</p>
          <a className="button contact-button" href={socialLinks.email}>
            Write me an email <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
        <div className="contact-links">
          {contactLinks.map((link) => {
            const Icon = link.icon
            const isExternal = link.href.startsWith('http')
            return (
              <a
                href={link.href}
                key={link.label}
                target={isExternal ? '_blank' : undefined}
                rel={isExternal ? 'noreferrer' : undefined}
              >
                <Icon aria-hidden="true" />
                <span><small>{link.label}</small>{link.value}</span>
                <ArrowUpRight aria-hidden="true" />
              </a>
            )
          })}
        </div>
      </div>
    </section>
  )
}
