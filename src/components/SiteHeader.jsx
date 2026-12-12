import { useState } from 'react'
import { motion } from 'framer-motion'
import BrandLink from './BrandLink.jsx'

const navigationItems = [
  { href: '#story', label: '브랜드 이야기' },
  { href: '#menu', label: '시그니처 메뉴' },
  { href: '#strength', label: '온결의 약속' },
  { href: '#franchise', label: '창업 안내' },
]

function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const closeMenu = () => setIsMenuOpen(false)

  return (
    <motion.header
      className="site-header"
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="header-inner">
        <BrandLink href="#home" label="온결 커피 홈" />

        <button
          className="menu-toggle"
          type="button"
          aria-label={isMenuOpen ? '메뉴 닫기' : '메뉴 열기'}
          aria-expanded={isMenuOpen}
          aria-controls="primary-navigation"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>

        <nav
          className={`primary-navigation${isMenuOpen ? ' is-open' : ''}`}
          id="primary-navigation"
          aria-label="주요 메뉴"
        >
          {navigationItems.map(({ href, label }) => (
            <a href={href} key={href} onClick={closeMenu}>
              {label}
            </a>
          ))}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>
            가맹 상담
            <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </div>
    </motion.header>
  )
}

export default SiteHeader
