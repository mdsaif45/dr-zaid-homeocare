import { useEffect, useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Logo } from './Logo';
import { clinic, whatsappLink } from '../data/clinic';
import { useLang } from '../i18n/LangContext';
import type { Lang } from '../i18n/strings';
import './chrome.css';

/**
 * True while the current page's own booking buttons are off screen.
 *
 * Drives a single rule: one primary "Book on WhatsApp" in view at a time. While
 * the hero button is visible the header and floating copies stay hidden; once
 * it scrolls away one of them takes over (header on desktop, floating button on
 * touch screens). A fixed scroll distance cannot do this on every screen size.
 */
function usePrimaryCtaOffscreen(): boolean {
  const { pathname } = useLocation();
  const [off, setOff] = useState(false);

  useEffect(() => {
    const cta = document.querySelector('.hero-actions, .prof-actions, .cons-actions');
    if (!cta) {
      setOff(true);
      return;
    }
    // threshold 0: any part on screen counts as visible, so a replacement
    // button never appears over a half-visible hero button.
    const io = new IntersectionObserver(([e]) => setOff(!e.isIntersecting), { threshold: 0 });
    io.observe(cta);
    return () => io.disconnect();
  }, [pathname]);

  return off;
}

const NAV = [
  { to: '/', key: 'navHome' },
  { to: '/profile', key: 'navDoctor' },
  { to: '/consult', key: 'navConsult' },
] as const;

/**
 * Two-state toggle rather than a dropdown: with only two languages a select is
 * an extra tap for no gain, and the target language's own name is the clearest
 * possible label for someone who cannot read the current one.
 */
function LangToggle({ compact = false }: { compact?: boolean }) {
  const { lang, setLang, t } = useLang();

  return (
    <div
      className={`lang${compact ? ' lang-compact' : ''}`}
      role="group"
      aria-label={t('langLabel')}
      data-active={lang}
    >
      <span className="lang-thumb" aria-hidden="true" />
      {(['en', 'bn'] as Lang[]).map((l) => (
        <button
          key={l}
          type="button"
          className={`lang-btn${lang === l ? ' is-on' : ''}`}
          aria-pressed={lang === l}
          onClick={() => setLang(l)}
          lang={l}
        >
          {l === 'en' ? 'English' : 'বাংলা'}
        </button>
      ))}
    </div>
  );
}

export function Header() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const { t } = useLang();
  const ctaOff = usePrimaryCtaOffscreen();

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

  // Escape closes the menu — a full-screen overlay with no keyboard exit traps
  // anyone not using a mouse.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className={`hdr${solid ? ' is-solid' : ''}${ctaOff ? ' show-cta' : ''}`}>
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
              {t(item.key)}
            </NavLink>
          ))}

          <div className="hdr-nav-lang">
            <LangToggle />
          </div>

          {/* Slot animates open via grid-template-columns, so the button grows in
              without a jump in the nav layout. */}
          <div className="hdr-cta-slot" aria-hidden={!ctaOff && !open ? true : undefined}>
            <div className="hdr-cta-inner">
              <a
                className="btn hdr-cta"
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={!ctaOff && !open ? -1 : undefined}
                onClick={() => setOpen(false)}
              >
                {t('bookWhatsapp')}
              </a>
            </div>
          </div>
        </nav>

        <div className="hdr-tools">
          <div className="hdr-lang-outer">
            <LangToggle compact />
          </div>
          <button
            className="hdr-burger"
            aria-expanded={open}
            aria-label={open ? t('closeMenu') : t('openMenu')}
            onClick={() => setOpen((v) => !v)}
          >
            <span className={open ? 'is-x' : ''} />
          </button>
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  const { t, lang } = useLang();
  const bn = lang === 'bn';

  return (
    <footer className="ftr">
      <div className="wrap">
        <div className="ftr-top">
          <div className="ftr-brand">
            <span className="ftr-plate">
              <Logo height={44} />
            </span>
            <p className="ftr-sub">
              {bn ? clinic.doctor.nameBengali : clinic.doctor.name}, {clinic.doctor.qualification} ·{' '}
              {bn ? clinic.doctor.titleBengali : clinic.doctor.title}
            </p>
            <p className="ftr-sub bengali">{clinic.nameBengali}</p>
          </div>

          <div className="ftr-col">
            <h2 className="ftr-h">{t('visit')}</h2>
            {NAV.map((n) => (
              <Link key={n.to} to={n.to} className="ftr-a">
                {t(n.key)}
              </Link>
            ))}
          </div>

          <div className="ftr-col">
            <h2 className="ftr-h">{t('reachUs')}</h2>
            <a className="ftr-a" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
              WhatsApp {clinic.phoneDisplay}
            </a>
            <a className="ftr-a" href={`tel:+${clinic.phoneIntl}`}>
              {t('call')} {clinic.phoneDisplay}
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
          <strong>{t('disclaimerLabel')}</strong> {t('disclaimer')}
        </p>

        <p className="ftr-legal">
          © {clinic.name} · {clinic.tagline} /{' '}
          <span className="bengali">{clinic.taglineBengali}</span>
        </p>
      </div>
    </footer>
  );
}

/**
 * Floating WhatsApp button — the clinic's only booking channel, so it stays
 * reachable without scrolling back to the header.
 */
export function WhatsAppFab() {
  const { t } = useLang();
  const shown = usePrimaryCtaOffscreen();

  return (
    <a
      className={`fab${shown ? ' is-shown' : ''}`}
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t('bookWhatsapp')}
    >
      <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2a10 10 0 0 0-8.6 15l-1.3 4.7 4.8-1.3A10 10 0 1 0 12 2zm0 2a8 8 0 1 1-4.1 14.9l-.3-.2-2.5.7.7-2.4-.2-.3A8 8 0 0 1 12 4zm-3 4.3c-.2 0-.5.1-.7.4-.2.3-.8.8-.8 2s.9 2.3 1 2.5c.1.2 1.7 2.7 4.2 3.7 2 .8 2.4.6 2.9.6.4 0 1.4-.6 1.6-1.2.2-.6.2-1 .1-1.1l-.6-.3-1.4-.7c-.2-.1-.4-.1-.5.1l-.7.9c-.1.2-.3.2-.5.1-.2-.1-1-.4-1.9-1.2-.7-.6-1.2-1.4-1.3-1.6-.1-.2 0-.3.1-.4l.4-.5.2-.4v-.4l-.7-1.6c-.2-.4-.3-.4-.5-.4h-.4z" />
      </svg>
    </a>
  );
}
