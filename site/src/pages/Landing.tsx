import { Link } from 'react-router-dom';
import { Reveal } from '../components/Reveal';
import { EcgDivider } from '../components/Ecg';
import { ConditionIcon } from '../components/ConditionIcon';
import { clinic, whatsappLink, mapsLink } from '../data/clinic';
import { conditions, consultSteps, faqs, principles } from '../i18n/content';
import { useLang } from '../i18n/LangContext';
import './landing.css';

const BASE = import.meta.env.BASE_URL;

export default function Landing() {
  const { t, tr, lang } = useLang();
  const bn = lang === 'bn';

  return (
    <>
      {/* ── Hero ───────────────────────────────────────────────────────── */}
      <section className="hero">
        <div className="wrap hero-in">
          <div className="hero-copy">
            <Reveal>
              <p className="hero-status">
                <span className="dot" aria-hidden="true" />
                {t('heroStatus')}
              </p>
            </Reveal>

            <Reveal delay={80}>
              <h1 className="hero-h">
                {t('heroTitleA')} <em>{t('heroTitleEm')}</em> {t('heroTitleB')}
                <span className="hero-h-sub">{t('heroTitleC')}</span>
              </h1>
            </Reveal>

            <Reveal delay={160}>
              <p className="lede hero-lede">{t('heroLede')}</p>
            </Reveal>

            <Reveal delay={240}>
              <div className="hero-actions">
                <a className="btn" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                  <WhatsAppGlyph />
                  {t('bookWhatsapp')}
                </a>
                <a className="btn btn-ghost" href={`tel:+${clinic.phoneIntl}`}>
                  {clinic.phoneDisplay}
                </a>
              </div>
            </Reveal>

            <Reveal delay={320}>
              <dl className="hero-facts">
                <div>
                  <dt>{t('factChambers')}</dt>
                  <dd>{t('factChambersV')}</dd>
                </div>
                <div>
                  <dt>{t('factOnline')}</dt>
                  <dd>{t('factOnlineV')}</dd>
                </div>
                <div>
                  <dt>{t('factMedicines')}</dt>
                  <dd>{t('factMedicinesV')}</dd>
                </div>
                <div>
                  <dt>{t('factLanguages')}</dt>
                  <dd>{(bn ? clinic.languagesBengali : clinic.languages).join(' · ')}</dd>
                </div>
              </dl>
            </Reveal>
          </div>

          <Reveal delay={140} className="hero-figure">
            <div className="hero-photo">
              <img
                src={`${BASE}img/doctor-clinic-760.webp`}
                srcSet={`${BASE}img/doctor-clinic-480.webp 480w, ${BASE}img/doctor-clinic-760.webp 760w, ${BASE}img/doctor-clinic-1100.webp 1100w`}
                sizes="(max-width: 900px) 46vw, 420px"
                alt={`${clinic.doctor.name}, ${clinic.doctor.title}`}
                width={760}
                height={1379}
                fetchPriority="high"
              />
            </div>
            <figcaption className="hero-card">
              <strong>{bn ? clinic.doctor.nameBengali : clinic.doctor.name}</strong>
              <span>{clinic.doctor.qualification}</span>
              <span>{bn ? clinic.doctor.titleBengali : clinic.doctor.title}</span>
            </figcaption>
          </Reveal>
        </div>
      </section>

      <div className="wrap">
        <EcgDivider beats={12} />
      </div>

      {/* ── About ──────────────────────────────────────────────────────── */}
      <section className="section" id="about">
        <div className="wrap about">
          <Reveal className="about-head">
            <p className="eyebrow">{t('aboutEyebrow')}</p>
            <h2 className="h-xl">{t('aboutTitle')}</h2>
          </Reveal>

          <div className="about-body">
            <Reveal delay={80}>
              <p className="lede">{t('aboutBody')}</p>
            </Reveal>

            <ul className="principles">
              {principles.map((p, i) => (
                <Reveal as="li" key={p.en} delay={120 + i * 70}>
                  <span className="principles-n">{String(i + 1).padStart(2, '0')}</span>
                  {tr(p)}
                </Reveal>
              ))}
            </ul>

            <Reveal delay={420}>
              <Link to="/profile" className="arrow-link">
                {t('moreAboutDoctor')}
                <Arrow />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── Conditions ─────────────────────────────────────────────────── */}
      <section className="section conditions-sec" id="treatments">
        <div className="wrap">
          <Reveal>
            <p className="eyebrow">{t('treatmentsEyebrow')}</p>
            <h2 className="h-xl">{t('treatmentsTitle')}</h2>
            <p className="lede section-lede">{t('treatmentsLede')}</p>
          </Reveal>

          <ul className="conditions">
            {conditions.map((c, i) => (
              <Reveal as="li" key={c.icon} delay={i * 45} className="condition">
                <span className="condition-ico" aria-hidden="true">
                  <ConditionIcon name={c.icon} />
                </span>
                <h3 className="condition-h">{tr(c.name)}</h3>
                <p className="condition-d">{tr(c.detail)}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Online consult ─────────────────────────────────────────────── */}
      <section className="section consult-sec" id="online">
        <div className="wrap">
          <Reveal>
            <p className="eyebrow eyebrow-light">{t('consultEyebrow')}</p>
            <h2 className="h-xl consult-h">{t('consultTitle')}</h2>
            <p className="lede consult-lede">{t('consultLede')}</p>
          </Reveal>

          <ol className="steps">
            {consultSteps.map((s, i) => (
              <Reveal as="li" key={s.n} delay={i * 90} className="step">
                <span className="step-n">{String(s.n).padStart(2, '0')}</span>
                <h3 className="step-h">{tr(s.title)}</h3>
                <p className="step-b">{tr(s.body)}</p>
              </Reveal>
            ))}
          </ol>

          <Reveal delay={360}>
            <div className="consult-cta">
              <p>
                <strong>{t('readyToStart')}</strong> {t('readyToStartBody')}
              </p>
              <a className="btn" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                <WhatsAppGlyph />
                {t('messageWhatsapp')}
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── FAQ ────────────────────────────────────────────────────────── */}
      <section className="section" id="faq">
        <div className="wrap faq-grid">
          <Reveal className="faq-head">
            <p className="eyebrow">{t('faqEyebrow')}</p>
            <h2 className="h-xl">{t('faqTitle')}</h2>
            <p className="lede">{t('faqLede')}</p>
          </Reveal>

          <div className="faq-list">
            {faqs.map((f, i) => (
              <Reveal as="details" key={f.q.en} delay={i * 50} className="faq">
                <summary>
                  {tr(f.q)}
                  <span className="faq-plus" aria-hidden="true" />
                </summary>
                <p>{tr(f.a)}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <div className="wrap">
        <EcgDivider beats={12} color="var(--blue)" />
      </div>

      {/* ── Chambers ───────────────────────────────────────────────────── */}
      <section className="section" id="contact">
        <div className="wrap">
          <Reveal>
            <p className="eyebrow">{t('contactEyebrow')}</p>
            <h2 className="h-xl">{t('contactTitle')}</h2>
            <p className="lede section-lede">{t('contactLede')}</p>
          </Reveal>

          <div className="chambers">
            {clinic.chambers.map((ch, i) => (
              <Reveal key={ch.id} delay={i * 110} className="chamber">
                <h3 className="chamber-h">{bn ? ch.nameBengali : ch.name}</h3>
                <p className="chamber-addr">{bn ? ch.addressBengali : ch.address}</p>
                <p className="chamber-hours">
                  <span className="chamber-days">{bn ? ch.daysBengali : ch.days}</span>
                  {bn ? ch.timeBengali : ch.time}
                </p>
                <div className="chamber-links">
                  <a href={mapsLink(ch.mapQuery)} target="_blank" rel="noopener noreferrer">
                    {t('directions')}
                  </a>
                  <a href={`tel:+${clinic.phoneIntl}`}>{t('call')}</a>
                </div>
              </Reveal>
            ))}

            <Reveal delay={220} className="chamber chamber-online">
              <h3 className="chamber-h">{t('onlineConsultation')}</h3>
              <p className="chamber-addr">{t('allIndiaCall')}</p>
              <p className="chamber-hours">{t('slotsOnWhatsapp')}</p>
              <div className="chamber-links">
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                  WhatsApp
                </a>
                <a href={`mailto:${clinic.email}`}>{t('email')}</a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}

function Arrow() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

function WhatsAppGlyph() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-8.6 15l-1.3 4.7 4.8-1.3A10 10 0 1 0 12 2zm0 2a8 8 0 1 1-4.1 14.9l-.3-.2-2.5.7.7-2.4-.2-.3A8 8 0 0 1 12 4zm-3 4.3c-.2 0-.5.1-.7.4-.2.3-.8.8-.8 2s.9 2.3 1 2.5c.1.2 1.7 2.7 4.2 3.7 2 .8 2.4.6 2.9.6.4 0 1.4-.6 1.6-1.2.2-.6.2-1 .1-1.1l-.6-.3-1.4-.7c-.2-.1-.4-.1-.5.1l-.7.9c-.1.2-.3.2-.5.1-.2-.1-1-.4-1.9-1.2-.7-.6-1.2-1.4-1.3-1.6-.1-.2 0-.3.1-.4l.4-.5.2-.4v-.4l-.7-1.6c-.2-.4-.3-.4-.5-.4h-.4z" />
    </svg>
  );
}
