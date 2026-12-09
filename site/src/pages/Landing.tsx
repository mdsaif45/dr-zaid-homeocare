import { Link } from 'react-router-dom';
import { Reveal } from '../components/Reveal';
import { EcgDivider, EcgLive } from '../components/Ecg';
import { ConditionIcon } from '../components/ConditionIcon';
import { clinic, whatsappLink, mapsLink, isPlaceholder } from '../data/clinic';
import { conditions, consultSteps, faqs, principles } from '../data/content';
import './landing.css';

const BASE = import.meta.env.BASE_URL;

export default function Landing() {
  return (
    <>
      {/* ── Hero ───────────────────────────────────────────────────────── */}
      <section className="hero">
        <div className="hero-ecg" aria-hidden="true">
          <EcgLive />
        </div>

        <div className="wrap hero-in">
          <div className="hero-copy">
            <Reveal>
              <p className="hero-status">
                <span className="dot" aria-hidden="true" />
                Accepting new patients — chamber &amp; online
              </p>
            </Reveal>

            <Reveal delay={80}>
              <h1 className="hero-h">
                Safe, gentle
                <br />
                <em>homoeopathic</em> care
                <br />
                in Kolkata &amp; across India
              </h1>
            </Reveal>

            <Reveal delay={160}>
              <p className="lede hero-lede">
                Personalised homoeopathic treatment for chronic and everyday health concerns.
                Visit the chamber at Akra or Khidirpur — or consult online and receive medicines
                by courier, anywhere in India.
              </p>
            </Reveal>

            <Reveal delay={240}>
              <div className="hero-actions">
                <a className="btn" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                  <WhatsAppGlyph />
                  Book on WhatsApp
                </a>
                <a className="btn btn-ghost" href={`tel:+${clinic.phoneIntl}`}>
                  {clinic.phoneDisplay}
                </a>
              </div>
            </Reveal>

            <Reveal delay={320}>
              <dl className="hero-facts">
                <div>
                  <dt>Chambers</dt>
                  <dd>Two, in Kolkata</dd>
                </div>
                <div>
                  <dt>Online</dt>
                  <dd>All India</dd>
                </div>
                <div>
                  <dt>Medicines</dt>
                  <dd>By tracked courier</dd>
                </div>
                <div>
                  <dt>Languages</dt>
                  <dd>Bengali · Hindi · English · Urdu</dd>
                </div>
              </dl>
            </Reveal>
          </div>

          <Reveal delay={140} className="hero-figure">
            <div className="hero-photo">
              <img
                src={`${BASE}img/doctor-clinic-760.webp`}
                srcSet={`${BASE}img/doctor-clinic-480.webp 480w, ${BASE}img/doctor-clinic-760.webp 760w, ${BASE}img/doctor-clinic-1100.webp 1100w`}
                sizes="(max-width: 900px) 70vw, 420px"
                alt={`${clinic.doctor.name}, homoeopathic physician`}
                width={760}
                height={1341}
                fetchPriority="high"
              />
            </div>
            <figcaption className="hero-card">
              <strong>{clinic.doctor.name}</strong>
              <span>{clinic.doctor.qualification}</span>
              <span>{clinic.doctor.title}</span>
              <span className="bengali hero-card-bn">{clinic.nameBengali}</span>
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
            <p className="eyebrow">The practice</p>
            <h2 className="h-xl">
              Treating the person,
              <br />
              not just the diagnosis.
            </h2>
          </Reveal>

          <div className="about-body">
            <Reveal delay={80}>
              <p className="lede">
                {clinic.doctor.name} is a registered homoeopathic physician (BHMS, The West Bengal
                University of Health Sciences, Kolkata), practising at two chambers in Kolkata.
                Every patient begins with a detailed case-taking session — because individualised
                care is the heart of homeopathy.
              </p>
            </Reveal>

            <ul className="principles">
              {principles.map((p, i) => (
                <Reveal as="li" key={p} delay={120 + i * 70}>
                  <span className="principles-n">{String(i + 1).padStart(2, '0')}</span>
                  {p}
                </Reveal>
              ))}
            </ul>

            <Reveal delay={420}>
              <Link to="/profile" className="arrow-link">
                More about the doctor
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
            <p className="eyebrow">Treatments</p>
            <h2 className="h-xl">Conditions we commonly treat</h2>
            <p className="lede section-lede">
              Homoeopathic care is sought for a wide range of chronic and recurring concerns.
              Book a consultation to discuss your case individually.
            </p>
          </Reveal>

          <ul className="conditions">
            {conditions.map((c, i) => (
              <Reveal as="li" key={c.name} delay={i * 45} className="condition">
                <span className="condition-ico" aria-hidden="true">
                  <ConditionIcon name={c.icon} />
                </span>
                <h3 className="condition-h">{c.name}</h3>
                <p className="condition-d">{c.detail}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Online consult ─────────────────────────────────────────────── */}
      <section className="section consult-sec" id="online">
        <div className="wrap">
          <Reveal>
            <p className="eyebrow eyebrow-light">Online consultation</p>
            <h2 className="h-xl consult-h">From the chamber to your doorstep</h2>
            <p className="lede consult-lede">
              Consult from home — medicines reach your door with tracking, {clinic.delivery.area}.
            </p>
          </Reveal>

          <ol className="steps">
            {consultSteps.map((s, i) => (
              <Reveal as="li" key={s.n} delay={i * 90} className="step">
                <span className="step-n">{String(s.n).padStart(2, '0')}</span>
                <h3 className="step-h">{s.title}</h3>
                <p className="step-b">{s.body}</p>
              </Reveal>
            ))}
          </ol>

          <Reveal delay={360}>
            <div className="consult-cta">
              <p>
                <strong>Ready to start?</strong> Chamber visit or online — the first step is one
                message.
              </p>
              <a className="btn" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                <WhatsAppGlyph />
                Message on WhatsApp
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── FAQ ────────────────────────────────────────────────────────── */}
      <section className="section" id="faq">
        <div className="wrap faq-grid">
          <Reveal className="faq-head">
            <p className="eyebrow">FAQ</p>
            <h2 className="h-xl">Questions patients ask</h2>
            <p className="lede">
              Something not covered here? Send a WhatsApp message and we will answer.
            </p>
          </Reveal>

          <div className="faq-list">
            {faqs.map((f, i) => (
              <Reveal as="details" key={f.q} delay={i * 50} className="faq">
                <summary>
                  {f.q}
                  <span className="faq-plus" aria-hidden="true" />
                </summary>
                <p>{f.a}</p>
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
            <p className="eyebrow">Contact</p>
            <h2 className="h-xl">Chambers &amp; timings</h2>
            <p className="lede section-lede">
              Two locations in Kolkata. Please book before visiting.
            </p>
          </Reveal>

          <div className="chambers">
            {clinic.chambers.map((ch, i) => (
              <Reveal key={ch.id} delay={i * 110} className="chamber">
                <h3 className="chamber-h">{ch.name}</h3>
                <p className="chamber-addr">{ch.address}</p>
                <p className={`chamber-hours${isPlaceholder(ch.hours) ? ' is-todo' : ''}`}>
                  {ch.hours}
                </p>
                <div className="chamber-links">
                  <a href={mapsLink(ch.mapQuery)} target="_blank" rel="noopener noreferrer">
                    Directions
                  </a>
                  <a href={`tel:+${clinic.phoneIntl}`}>Call</a>
                </div>
              </Reveal>
            ))}

            <Reveal delay={220} className="chamber chamber-online">
              <h3 className="chamber-h">Online consultation</h3>
              <p className="chamber-addr">All India — video or voice call</p>
              <p className="chamber-hours">Slots confirmed on WhatsApp</p>
              <div className="chamber-links">
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                  WhatsApp
                </a>
                <a href={`mailto:${clinic.email}`}>Email</a>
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
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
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
