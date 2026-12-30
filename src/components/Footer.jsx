import { ArrowUp } from 'lucide-react'
import { MENU } from './menu'
import './Footer.scss'

function Footer() {
  return (
    <footer className="footer">
      <div className="inner">
        <div className="footer__main">
          <p className="footer__logo">
            F&amp;F<sup>®</sup>
          </p>

          <nav className="footer__nav" aria-label="푸터 메뉴">
            <ul>
              {MENU.map(({ label, href }) => (
                <li key={href}>
                  <a href={href}>{label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <a className="footer__top" href="#top">
            Back to top
            <ArrowUp aria-hidden="true" />
          </a>
        </div>

        <p className="footer__notice">
          Form &amp; Field is a fictional type studio created for a personal portfolio project. All
          typefaces belong to their respective creators.
        </p>

        <div className="footer__sub">
          <p>Independent Type Foundry / Seoul, South Korea</p>
          <p>© {new Date().getFullYear()} Form &amp; Field. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
