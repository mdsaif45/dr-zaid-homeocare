import { Reveal } from '../components/Reveal';
import { EcgDivider } from '../components/Ecg';
import { ConditionIcon } from '../components/ConditionIcon';
import { clinic, whatsappLink, isPlaceholder } from '../data/clinic';
import { consultSteps, conditions, faqs } from '../data/content';
import './consult.css';

const BASE = import.meta.env.BASE_URL;

/** The questions that matter most to someone consulting from outside Kolkata. */
const REMOTE_FAQS = faqs.filter((f) =>
  ['Do you consult patients outside Kolkata?', 'How long does medicine delivery take?', 'What should I bring for the first consultation?', 'Do I need to stop my current medicines?'].includes(
    f.q,
  ),
);

export default function Consult() {
  return (
    <>
      <section className="cons-hero">
        <div className="wrap cons-hero-in">
          <div>
            <Reveal>
              <p className="eyebrow">Online consultation</p>
              <h1 className="cons-h1">
                Consult from home.
                <br />
                <em>Medicines reach your door.</em>
              </h1>
            </Reveal>

            <Reveal delay={90}>
              <p className="lede cons-lede">
                A full case-taking by video or voice call, the same as in the chamber — then
                medicines dispatched by tracked courier {clinic.delivery.area}, usually within{' '}
                {clinic.delivery.rangeDays}.
              </p>
            </Reveal>

            <Reveal delay={170}>
              <div className="cons-actions">
                <a className="btn" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                  Start on WhatsApp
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
              sizes="(max-width: 860px) 56vw, 330px"
              alt={`${clinic.doctor.name}, available for online consultation`}
              width={560}
              height={904}
            />
          </Reveal>
        </div>
      </section>

      {/* ── How it works ───────────────────────────────────────────────── */}
      <section className="section">
        <div className="wrap">
          <Reveal>
            <p className="eyebrow">How it works</p>
            <h2 className="cons-h2">Four steps, start to doorstep</h2>
          </Reveal>

          <ol className="cons-steps">
            {consultSteps.map((s, i) => (
              <Reveal as="li" key={s.n} delay={i * 90} className="cons-step">
                <span className="cons-step-n">{String(s.n).padStart(2, '0')}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </div>
              </Reveal>
            ))}
          </ol>

          <Reveal delay={400}>
            <div className="cons-fees">
              <h3>Fees</h3>
              <dl>
                <div>
                  <dt>Chamber visit</dt>
                  <dd className={isPlaceholder(clinic.fees.chamber) ? 'is-todo' : ''}>
                    {clinic.fees.chamber}
                  </dd>
                </div>
                <div>
                  <dt>Online consultation</dt>
                  <dd className={isPlaceholder(clinic.fees.online) ? 'is-todo' : ''}>
                    {clinic.fees.online}
                  </dd>
                </div>
                <div>
                  <dt>Follow-up</dt>
                  <dd className={isPlaceholder(clinic.fees.followUp) ? 'is-todo' : ''}>
                    {clinic.fees.followUp}
                  </dd>
                </div>
              </dl>
              <p className="cons-fees-note">
                Fees are confirmed on WhatsApp when you book. Courier charges, where they apply,
                are told to you before dispatch.
              </p>
            </div>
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
            <p className="eyebrow">Suitable for</p>
            <h2 className="cons-h2">What an online consultation can cover</h2>
            <p className="lede section-lede">
              Chronic and recurring complaints suit remote case-taking well. Anything needing
              physical examination or urgent care should be seen in person.
            </p>
          </Reveal>

          <ul className="cons-tags">
            {conditions.map((c, i) => (
              <Reveal as="li" key={c.name} delay={i * 40}>
                <ConditionIcon name={c.icon} size={20} />
                {c.name}
              </Reveal>
            ))}
          </ul>

          <Reveal delay={480}>
            <p className="cons-warn">
              <strong>When not to wait for an online slot.</strong> Chest pain, breathlessness,
              bleeding, a high fever that will not come down, sudden weakness or any injury needs
              emergency care at the nearest hospital — not an online consultation.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ── FAQ ────────────────────────────────────────────────────────── */}
      <section className="section">
        <div className="wrap-tight">
          <Reveal>
            <p className="eyebrow">Before you book</p>
            <h2 className="cons-h2">Common questions</h2>
          </Reveal>

          <div className="cons-faqs">
            {REMOTE_FAQS.map((f, i) => (
              <Reveal as="details" key={f.q} delay={i * 60} className="faq">
                <summary>
                  {f.q}
                  <span className="faq-plus" aria-hidden="true" />
                </summary>
                <p>{f.a}</p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={300}>
            <div className="cons-final">
              <h2>Send one message to begin.</h2>
              <p>Your name, your city, and what is troubling you. We take it from there.</p>
              <a className="btn" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                Message {clinic.phoneDisplay}
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
