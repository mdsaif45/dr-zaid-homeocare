import { Reveal } from '../components/Reveal';
import { EcgDivider } from '../components/Ecg';
import { clinic, whatsappLink, mapsLink } from '../data/clinic';
import { principles } from '../i18n/content';
import { useLang } from '../i18n/LangContext';
import './profile.css';

const BASE = import.meta.env.BASE_URL;

export default function Profile() {
  const { t, tr, lang } = useLang();
  const bn = lang === 'bn';

  return (
    <>
      <section className="prof-hero">
        <div className="wrap prof-hero-in">
          <Reveal className="prof-portrait">
            <img
              src={`${BASE}img/doctor-portrait-560.webp`}
              srcSet={`${BASE}img/doctor-portrait-560.webp 560w, ${BASE}img/doctor-portrait-900.webp 900w`}
              sizes="(max-width: 820px) 62vw, 400px"
              alt={`${clinic.doctor.name}, ${clinic.doctor.title}`}
              width={560}
              height={1016}
            />
          </Reveal>

          <div className="prof-intro">
            <Reveal>
              <p className="eyebrow">{t('theDoctor')}</p>
              <h1 className="prof-name">{bn ? clinic.doctor.nameBengali : clinic.doctor.name}</h1>
              <p className="bengali prof-bn">{clinic.nameBengali}</p>
            </Reveal>

            <Reveal delay={90} className="prof-creds-wrap">
              <dl className="prof-creds">
                <div>
                  <dt>{t('qualification')}</dt>
                  <dd>{clinic.doctor.qualification}</dd>
                </div>
                <div>
                  <dt>{t('designation')}</dt>
                  <dd>{bn ? clinic.doctor.titleBengali : clinic.doctor.title}</dd>
                </div>
                <div>
                  <dt>{t('languagesLabel')}</dt>
                  <dd>{(bn ? clinic.languagesBengali : clinic.languages).join(' · ')}</dd>
                </div>
              </dl>
            </Reveal>

            <Reveal delay={170} className="prof-actions-wrap">
              <div className="prof-actions">
                <a className="btn" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                  {t('bookConsultation')}
                </a>
                <a className="btn btn-ghost" href={`tel:+${clinic.phoneIntl}`}>
                  {clinic.phoneDisplay}
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <div className="wrap">
        <EcgDivider beats={12} />
      </div>

      <section className="section">
        <div className="wrap prof-body">
          <Reveal className="prof-body-head">
            <h2 className="prof-h2">{t('profileTitle')}</h2>
          </Reveal>

          <div>
            <Reveal delay={70}>
              <p className="lede">{t('profileP1')}</p>
            </Reveal>

            <Reveal delay={140}>
              <p className="prof-p">{t('profileP2')}</p>
            </Reveal>

            <Reveal delay={200}>
              <p className="prof-p">{t('profileP3')}</p>
            </Reveal>

            <ul className="principles prof-principles">
              {principles.map((p, i) => (
                <Reveal as="li" key={p.en} delay={240 + i * 60}>
                  <span className="principles-n">{String(i + 1).padStart(2, '0')}</span>
                  {tr(p)}
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section prof-where">
        <div className="wrap">
          <Reveal>
            <p className="eyebrow">{t('whereToFind')}</p>
            <h2 className="prof-h2">{t('chambersWord')}</h2>
          </Reveal>

          <div className="prof-chambers">
            {clinic.chambers.map((ch, i) => (
              <Reveal key={ch.id} delay={i * 100} className="prof-chamber">
                <h3>{bn ? ch.nameBengali : ch.name}</h3>
                <p>{bn ? ch.addressBengali : ch.address}</p>
                <p className="prof-hours">
                  <span className="chamber-days">{bn ? ch.daysBengali : ch.days}</span>
                  {bn ? ch.timeBengali : ch.time}
                </p>
                <a href={mapsLink(ch.mapQuery)} target="_blank" rel="noopener noreferrer">
                  {t('directions')}
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
