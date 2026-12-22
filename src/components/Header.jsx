import { useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import './Header.scss'

const MENU = [
  { label: 'Typefaces', href: '#typefaces' },
  { label: 'Studio', href: '#studio' },
  { label: 'Playground', href: '#playground' },
  { label: 'In Use', href: '#in-use' },
]

function Header() {
  const [isOpen, setIsOpen] = useState(false)

  const closeOnEscape = (event) => {
    if (event.key === 'Escape') setIsOpen(false)
  }

  return (
    <header className="header" onKeyDown={closeOnEscape}>
      <div className="inner">
        <a className="header__logo" href="#top" aria-label="Form & Field 홈">
          F&amp;F<sup>®</sup>
        </a>

        <button
          type="button"
          className="header__toggle"
          aria-label={isOpen ? '메뉴 닫기' : '메뉴 열기'}
          aria-expanded={isOpen}
          aria-controls="header-nav"
          onClick={() => setIsOpen((prev) => !prev)}
        >
          {isOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>

        <nav
          id="header-nav"
          className={`header__nav${isOpen ? ' is-open' : ''}`}
          aria-label="주요 메뉴"
        >
          <ul>
            {MENU.map(({ label, href }) => (
              <li key={href}>
                <a href={href} onClick={() => setIsOpen(false)}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* TODO: Contact 주소가 정해지면 교체 */}
        <a className="header__contact" href="#contact">
          Contact
          <ArrowUpRight aria-hidden="true" />
        </a>
      </div>
    </header>
  )
}

export default Header
