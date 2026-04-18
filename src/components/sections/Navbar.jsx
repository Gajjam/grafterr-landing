import { useCallback, useState } from 'react';
import { Link } from 'react-router-dom';
import useContent from '../../hooks/useContent';
import { fetchNavigation } from '../../services/api';
import GradientButton from '../ui/GradientButton';
import { NavSkeleton } from '../ui/Skeleton';
import './Navbar.css';

const Navbar = () => {
  const fetchNav = useCallback(() => fetchNavigation(), []);
  const { data, loading, error } = useContent(fetchNav);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMobileMenu = useCallback(() => {
    setMobileMenuOpen((prev) => !prev);
  }, []);

  const closeMobileMenu = useCallback(() => {
    setMobileMenuOpen(false);
  }, []);

  if (loading) {
    return (
      <nav className="navbar" aria-label="Main navigation">
        <div className="container">
          <NavSkeleton />
        </div>
      </nav>
    );
  }

  if (error || !data) {
    return null;
  }

  return (
    <nav className={`navbar fade-in ${mobileMenuOpen ? 'navbar--menu-open' : ''}`} aria-label="Main navigation" id="main-nav">
      <div className="container navbar__container">
        <div className="navbar__logo">
          <Link to="/" aria-label="Grafterr Home">
            <svg width="140" height="32" viewBox="0 0 140 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="navbar__logo-svg">
              <text x="0" y="24" fontFamily="Inter, sans-serif" fontSize="22" fontWeight="800" fill="#111827">
                grafterr
              </text>
            </svg>
          </Link>
        </div>

        {/* Desktop Links */}
        <div className="navbar__links navbar__links--desktop">
          {data.links.map((link, index) => (
            <Link
              key={index}
              to={link.href}
              className="navbar__link"
              id={`nav-link-${link.label.toLowerCase()}`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="navbar__cta navbar__cta--desktop">
          <GradientButton href={data.cta.href} className="navbar__cta-btn">
            {data.cta.label}
          </GradientButton>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          className={`navbar__mobile-toggle ${mobileMenuOpen ? 'navbar__mobile-toggle--active' : ''}`}
          aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileMenuOpen}
          onClick={toggleMobileMenu}
          id="mobile-menu-toggle"
        >
          <span className="navbar__hamburger"></span>
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      <div className={`navbar__mobile-menu ${mobileMenuOpen ? 'navbar__mobile-menu--open' : ''}`} id="mobile-menu">
        <div className="container">
          <div className="navbar__mobile-links">
            {data.links.map((link, index) => (
              <Link
                key={index}
                to={link.href}
                className="navbar__mobile-link"
                onClick={closeMobileMenu}
              >
                {link.label}
              </Link>
            ))}
          </div>
          <div className="navbar__mobile-cta">
            <GradientButton href={data.cta.href} className="navbar__cta-btn navbar__cta-btn--mobile" onClick={closeMobileMenu}>
              {data.cta.label}
            </GradientButton>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
