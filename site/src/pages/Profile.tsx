import { Reveal } from '../components/Reveal';
import { EcgDivider } from '../components/Ecg';
import { clinic, whatsappLink, mapsLink, isPlaceholder } from '../data/clinic';
import { principles } from '../data/content';
import './profile.css';

const BASE = import.meta.env.BASE_URL;

export default function Profile() {
  return (
    <>
      <section className="prof-hero">
        <div className="wrap prof-hero-in">
          <Reveal className="prof-portrait">
            <img
              src={`${BASE}img/doctor-portrait-560.webp`}
              srcSet={`${BASE}img/doctor-portrait-560.webp 560w, ${BASE}img/doctor-portrait-900.webp 900w`}
              sizes="(max-width: 820px) 80vw, 420px"
              alt={`Portrait of ${clinic.doctor.name}`}
              width={560}
              height={700}
            />
          </Reveal>

          <div className="prof-intro">
            <Reveal>
              <p className="eyebrow">The doctor</p>
              <h1 className="prof-name">{clinic.doctor.name}</h1>
              <p className="bengali prof-bn">{clinic.nameBengali}</p>
            </Reveal>

            <Reveal delay={90}>
              <dl className="prof-creds">
                <div>
                  <dt>Qualification</dt>
                  <dd>{clinic.doctor.qualification}</dd>
                </div>
                <div>
                  <dt>Designation</dt>
                  <dd>{clinic.doctor.title}</dd>
                </div>
                <div>
                  <dt>Registration</dt>
                  <dd className={isPlaceholder(clinic.doctor.registrationNo) ? 'is-todo' : ''}>
                    {clinic.doctor.registrationNo}
                  </dd>
                </div>
                <div>
                  <dt>Languages</dt>
                  <dd>{clinic.languages.join(' · ')}</dd>
                </div>
              </dl>
            </Reveal>

            <Reveal delay={170}>
              <div className="prof-actions">
                <a className="btn" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                  Book a consultation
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
            <h2 className="prof-h2">A practice built on listening</h2>
          </Reveal>

          <div>
            <Reveal delay={70}>
              <p className="lede">
                {clinic.doctor.name} holds a Bachelor of Homoeopathic Medicine and Surgery from The
                West Bengal University of Health Sciences, Kolkata, and practises at two chambers in
                the city — at Akra and at Khidirpur — alongside online consultations for patients
                elsewhere in India.
              </p>
            </Reveal>

            <Reveal delay={140}>
              <p className="prof-p">
                Classical homeopathy treats the patient, not the label on the report. That is why
                a first consultation here is unhurried: the history, the pattern of the complaint,
                what makes it better or worse, sleep, appetite and temperament all shape the
                prescription. Two people with the same diagnosis may well need different medicines.
              </p>
            </Reveal>

            <Reveal delay={200}>
              <p className="prof-p">
                The practice is deliberately honest about what homeopathy is: supportive,
                individualised care that aims to work with the body&rsquo;s own balance. Ongoing
                treatment from another doctor is never stopped on our say-so — bring your reports
                and current prescriptions, and they will be taken into account.
              </p>
            </Reveal>

            <ul className="principles prof-principles">
              {principles.map((p, i) => (
                <Reveal as="li" key={p} delay={240 + i * 60}>
                  <span className="principles-n">{String(i + 1).padStart(2, '0')}</span>
                  {p}
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section prof-where">
        <div className="wrap">
          <Reveal>
            <p className="eyebrow">Where to find the doctor</p>
            <h2 className="prof-h2">Chambers</h2>
          </Reveal>

          <div className="prof-chambers">
            {clinic.chambers.map((ch, i) => (
              <Reveal key={ch.id} delay={i * 100} className="prof-chamber">
                <h3>{ch.name}</h3>
                <p>{ch.address}</p>
                <p className={`prof-hours${isPlaceholder(ch.hours) ? ' is-todo' : ''}`}>
                  {ch.hours}
                </p>
                <a href={mapsLink(ch.mapQuery)} target="_blank" rel="noopener noreferrer">
                  Directions
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
