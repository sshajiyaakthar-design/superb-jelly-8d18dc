import { socialLinks } from '@/data/portfolioData'

export function Footer() {
  return (
    <footer className="footer">
      <div className="section-shell footer-inner">
        <div>
          <a className="wordmark footer-mark" href="#home">Shajiya<span>.</span></a>
          <p>Artificial Intelligence & Machine Learning Student</p>
        </div>
        <div className="footer-links">
          <a href={socialLinks.github} target="_blank" rel="noreferrer">GitHub</a>
          <a href={socialLinks.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={socialLinks.email}>Email</a>
        </div>
        <p className="copyright">© 2026 Shaik Shajiya Akthar</p>
      </div>
    </footer>
  )
}
