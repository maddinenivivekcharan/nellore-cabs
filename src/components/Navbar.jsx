import { Menu, Phone, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { COMPANY_NAME, PHONE_LINK, navLinks } from '../data/siteData.js';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <a className="logo" href="#home" aria-label="Nellore Cabs home">
        <img className="logo__image" src="/images/nellore-cabs-logo.png" alt="" />
        <span>
          <strong>{COMPANY_NAME}</strong>
          <small>Trusted travel</small>
        </span>
      </a>

      <nav className={`nav-links ${open ? 'nav-links--open' : ''}`} aria-label="Primary navigation">
        {navLinks.map((link) => (
          <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
            {link.label}
          </a>
        ))}
        <a className="nav-links__call" href={`tel:${PHONE_LINK}`}>
          <Phone size={16} />
          Call Now
        </a>
      </nav>

      <button className="nav-toggle" type="button" aria-label="Toggle menu" onClick={() => setOpen((value) => !value)}>
        {open ? <X size={24} /> : <Menu size={24} />}
      </button>
    </header>
  );
}
