import { useEffect, useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Logo, LogoMark } from './Logo';
import { clinic, whatsappLink } from '../data/clinic';
import { disclaimer } from '../data/content';
import './chrome.css';

const NAV = [
  { to: '/', label: 'Home' },
  { to: '/profile', label: 'The doctor' },
  { to: '/consult', label: 'Online consult' },
];

export function Header() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header className={`hdr${solid ? ' is-solid' : ''}`}>
      <div className="hdr-in wrap">
        <Link to="/" className="hdr-logo" onClick={() => setOpen(false)}>
          <Logo />
        </Link>

        <nav className={`hdr-nav${open ? ' is-open' : ''}`} aria-label="Main">
          {NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) => `hdr-link${isActive ? ' is-active' : ''}`}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </NavLink>
          ))}
          <a
            className="btn hdr-cta"
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
          >
            Book on WhatsApp
          </a>
        </nav>

        <button
          className="hdr-burger"
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          <span className={open ? 'is-x' : ''} />
        </button>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="ftr">
      <div className="wrap">
        <div className="ftr-top">
          <div className="ftr-brand">
            <LogoMark size={44} />
            <p className="ftr-name">{clinic.name}</p>
            <p className="ftr-sub">
              {clinic.doctor.name}, {clinic.doctor.qualification} · {clinic.doctor.title}
            </p>
            <p className="ftr-sub bengali">{clinic.nameBengali}</p>
            <p className="ftr-reg">Reg. No.: {clinic.doctor.registrationNo}</p>
          </div>

          <div className="ftr-col">
            <h2 className="ftr-h">Visit</h2>
            {NAV.map((n) => (
              <Link key={n.to} to={n.to} className="ftr-a">
                {n.label}
              </Link>
            ))}
          </div>

          <div className="ftr-col">
            <h2 className="ftr-h">Reach us</h2>
            <a className="ftr-a" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
              WhatsApp {clinic.phoneDisplay}
            </a>
            <a className="ftr-a" href={`tel:+${clinic.phoneIntl}`}>
              Call {clinic.phoneDisplay}
            </a>
            <a className="ftr-a" href={`mailto:${clinic.email}`}>
              {clinic.email}
            </a>
            <a
              className="ftr-a"
              href={clinic.social.facebookPage}
              target="_blank"
              rel="noopener noreferrer"
            >
              Facebook
            </a>
          </div>
        </div>

        <p className="ftr-disclaimer">
          <strong>Disclaimer:</strong> {disclaimer}
        </p>

        <p className="ftr-legal">
          © {clinic.name} · {clinic.tagline} / <span className="bengali">{clinic.taglineBengali}</span>
        </p>
      </div>
    </footer>
  );
}
