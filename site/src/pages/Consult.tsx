import { Reveal } from '../components/Reveal';
import { EcgDivider } from '../components/Ecg';
import { ConditionIcon } from '../components/ConditionIcon';
import { clinic, whatsappLink } from '../data/clinic';
import { consultSteps, conditions, faqs } from '../i18n/content';
import { useLang } from '../i18n/LangContext';
import './consult.css';

const BASE = import.meta.env.BASE_URL;

/** The questions that matter most to someone consulting from outside Kolkata. */
const REMOTE_FAQS = faqs.filter((f) => f.remote);

export default function Consult() {
  const { t, tr } = useLang();

  return (
    <>
      <section className="cons-hero">
        <div className="wrap cons-hero-in">
          <div>
            <Reveal>
              <p className="eyebrow">{t('consultEyebrow')}</p>
              <h1 className="cons-h1">
                {t('consultH1a')}
                <br />
                <em>{t('consultH1b')}</em>
              </h1>
            </Reveal>

            <Reveal delay={90}>
              <p className="lede cons-lede">{t('consultPageLede')}</p>
            </Reveal>

            <Reveal delay={170}>
              <div className="cons-actions">
                <a className="btn" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                  {t('startOnWhatsapp')}
                </a>
                <a className="btn btn-ghost" href={`tel:+${clinic.phoneIntl}`}>
                  {clinic.phoneDisplay}
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal delay={120} className="cons-figure">
            <img
              src={`${BASE}img/doctor-studio-560.webp`}
              srcSet={`${BASE}img/doctor-studio-360.webp 360w, ${BASE}img/doctor-studio-560.webp 560w`}
              sizes="(max-width: 860px) 46vw, 330px"
              alt={`${clinic.doctor.name}, ${clinic.doctor.title}`}
              width={560}
              height={914}
            />
          </Reveal>
        </div>
      </section>

      {/* ── How it works ───────────────────────────────────────────────── */}
      <section className="section">
        <div className="wrap">
          <Reveal>
            <p className="eyebrow">{t('howItWorks')}</p>
            <h2 className="cons-h2">{t('fourSteps')}</h2>
          </Reveal>

          <ol className="cons-steps">
            {consultSteps.map((s, i) => (
              <Reveal as="li" key={s.n} delay={i * 90} className="cons-step">
                <span className="cons-step-n">{String(s.n).padStart(2, '0')}</span>
                <div>
                  <h3>{tr(s.title)}</h3>
                  <p>{tr(s.body)}</p>
                </div>
              </Reveal>
            ))}
          </ol>

          <Reveal delay={400}>
            <p className="cons-fees-note">{t('feesNote')}</p>
          </Reveal>
        </div>
      </section>

      <div className="wrap">
        <EcgDivider beats={12} color="var(--blue)" />
      </div>

      {/* ── What can be treated remotely ───────────────────────────────── */}
      <section className="section cons-what">
        <div className="wrap">
          <Reveal>
            <p className="eyebrow">{t('suitableFor')}</p>
            <h2 className="cons-h2">{t('whatCanCover')}</h2>
            <p className="lede section-lede">{t('whatCanCoverLede')}</p>
          </Reveal>

          <ul className="cons-tags">
            {conditions.map((c, i) => (
              <Reveal as="li" key={c.icon} delay={i * 40}>
                <ConditionIcon name={c.icon} size={20} />
                {tr(c.name)}
              </Reveal>
            ))}
          </ul>

          <Reveal delay={480}>
            <p className="cons-warn">
              <strong>{t('emergencyTitle')}</strong>
              {t('emergencyBody')}
            </p>
          </Reveal>
        </div>
      </section>

      {/* ── FAQ ────────────────────────────────────────────────────────── */}
      <section className="section">
        <div className="wrap-tight">
          <Reveal>
            <p className="eyebrow">{t('beforeYouBook')}</p>
            <h2 className="cons-h2">{t('commonQuestions')}</h2>
          </Reveal>

          <div className="cons-faqs">
            {REMOTE_FAQS.map((f, i) => (
              <Reveal as="details" key={f.q.en} delay={i * 60} className="faq">
                <summary>
                  {tr(f.q)}
                  <span className="faq-plus" aria-hidden="true" />
                </summary>
                <p>{tr(f.a)}</p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={300}>
            <div className="cons-final">
              <h2>{t('sendOneMessage')}</h2>
              <p>{t('sendOneMessageBody')}</p>
              <a className="btn" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                {t('messageNumber')} {clinic.phoneDisplay}
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
