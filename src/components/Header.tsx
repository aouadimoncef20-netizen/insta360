import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import '../Style/Header.css';

const NAV_ITEMS = [
  { href: '#hero', label: 'Overview' },
  { href: '#features', label: 'Features' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#specs', label: 'Specs' },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [scrollProgress, setScrollProgress] = useState(0);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => {
      const scrollY = window.scrollY;
      setScrolled(scrollY > 40);

      // Scroll progress (0–1)
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? scrollY / docHeight : 0);

      if (!isHome) return;
      const scrollPos = scrollY + 120;
      for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_ITEMS[i].href.slice(1));
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(NAV_ITEMS[i].href.slice(1));
          return;
        }
      }
      setActiveSection('hero');
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [isHome]);

  return (
    <header className={`header${scrolled ? ' header--scrolled' : ''}`}>
      {/* Scroll Progress Bar */}
      <div className="header-progress" aria-hidden="true">
        <div className="header-progress-bar" style={{ transform: `scaleX(${scrollProgress})` }} />
      </div>

      <div className="header-inner container">
        <Link to="/" className="header-logo" onClick={() => setMenuOpen(false)}>
          <span className="header-logo-icon">◈</span>
          <span className="header-logo-text">INSTA360 X4</span>
        </Link>

        <nav className={`header-nav${menuOpen ? ' header-nav--open' : ''}`}>
          {isHome ? (
            NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`header-nav-link${activeSection === item.href.slice(1) ? ' header-nav-link--active' : ''}`}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))
          ) : (
            <Link to="/" className="header-nav-link" onClick={() => setMenuOpen(false)}>Home</Link>
          )}
          <Link to="/about" className="header-nav-link" onClick={() => setMenuOpen(false)}>About</Link>
        </nav>

        <div className="header-actions">
          <a href="#cta" className="header-cta" onClick={() => setMenuOpen(false)}>Buy Now</a>
          <button
            className={`header-hamburger${menuOpen ? ' header-hamburger--open' : ''}`}
            onClick={() => setMenuOpen(v => !v)}
            aria-label={menuOpen ? 'Close' : 'Menu'}
            aria-expanded={menuOpen}
          >
            <span /><span /><span />
          </button>
        </div>
      </div>

      {menuOpen && <div className="header-overlay" onClick={() => setMenuOpen(false)} />}
    </header>
  );
}
