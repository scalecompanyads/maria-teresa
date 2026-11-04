import type { CSSProperties } from "react";
import { about, areas, contact, contactSection, faq, intro, process, whatsappUrl, type Service } from "@/content/site";
import { ImageSlot } from "./ImageSlot";
import { Rich } from "./Rich";
import { PageCta, WhatsAppCta } from "./CtaLink";
import { StepsTimeline } from "./StepsTimeline";

type SectionProps = {
  /** Nas páginas internas o título já está no topo (PageHero). */
  showHeader?: boolean;
};

/**
 * Animação de entrada (ver RevealObserver + globals.css).
 *   data-reveal         → sobe e aparece
 *   data-reveal="image" → imagem revelada de baixo para cima
 *   delay               → ordem na sequência (cada passo = 90 ms)
 */
const reveal = (delay = 0, kind?: "image") => ({
  "data-reveal": kind ?? "",
  style: { "--d": delay } as CSSProperties,
});

/* ---------------------------------------------------------------- 02 */

export function Intro() {
  return (
    <section className="section intro" aria-labelledby="intro-title">
      <div className="container intro__grid">
        <div className="intro__media frame frame--tall" {...reveal(0, "image")}>
          <ImageSlot slot="intro" sizes="(min-width: 960px) 40vw, 100vw" />
        </div>
        <div className="intro__body">
          <h2 id="intro-title" className="h2" {...reveal(1)}>
            <Rich text={intro.title} />
          </h2>
          <div className="prose" {...reveal(2)}>
            {intro.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- 03 */

function ServiceList({ items, level }: { items: Service[]; level: "h3" | "h4" }) {
  const H = level;
  return (
    <ul className="services">
      {items.map((s, i) => (
        <li key={s.title} className="service" {...reveal(i % 2)}>
          <H className="service__title">{s.title}</H>
          <p className="service__text">{s.text}</p>
        </li>
      ))}
    </ul>
  );
}

export function Areas({ showHeader = true }: SectionProps) {
  const { family, succession, planning } = areas;
  const H = showHeader ? "h3" : "h2";
  const sub = showHeader ? "h4" : "h3";
  return (
    <section id="areas" className="section areas" aria-label="Áreas de atuação">
      {showHeader ? (
        <div className="container areas__head">
          <h2 className="h2 areas__title" {...reveal(0)}>
            <Rich text={areas.title} />
          </h2>
          <p className="lead" {...reveal(1)}>
            {areas.lead}
          </p>
        </div>
      ) : null}

      {/* Direito de Família */}
      <div className="container area">
        <div className="area__intro">
          <div className="area__media frame frame--tall" {...reveal(0, "image")}>
            <ImageSlot slot="family" sizes="(min-width: 960px) 42vw, 100vw" />
          </div>
          <div className="area__copy">
            <H className="h3" {...reveal(1)}>
              {family.title}
            </H>
            <p className="lead" {...reveal(2)}>
              {family.text}
            </p>
            <div {...reveal(3)}>
              <WhatsAppCta label={family.cta} />
            </div>
          </div>
        </div>
        <ServiceList items={family.services} level={sub} />
      </div>

      {/* Faixa de imagem */}
      <div className="band frame" {...reveal(0, "image")}>
        <ImageSlot slot="band" sizes="100vw" />
      </div>

      {/* Direito das Sucessões */}
      <div className="container area area--reverse">
        <div className="area__intro">
          <div className="area__media frame frame--tall" {...reveal(0, "image")}>
            <ImageSlot slot="succession" sizes="(min-width: 960px) 42vw, 100vw" />
          </div>
          <div className="area__copy">
            <H className="h3" {...reveal(1)}>
              {succession.title}
            </H>
            <p className="lead" {...reveal(2)}>
              {succession.text}
            </p>
            <div {...reveal(3)}>
              <WhatsAppCta label={succession.cta} />
            </div>
          </div>
        </div>
        <ServiceList items={succession.services} level={sub} />
      </div>

      {/* Planejamento sucessório */}
      <div className="container">
        <div className="planning" {...reveal(0)}>
          <H className="h3 planning__title">{planning.title}</H>
          <div className="planning__body">
            <p>{planning.text}</p>
            <div>
              <WhatsAppCta label={planning.cta} variant="light" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- 04 */

export function About({ showHeader = true }: SectionProps) {
  return (
    <section id="sobre" className="section about" aria-label="Sobre mim">
      <div className="container about__grid">
        <div className="about__body">
          {showHeader ? (
            <h2 className="h2" {...reveal(0)}>
              <Rich text={about.title} />
            </h2>
          ) : null}
          <div className="prose" {...reveal(1)}>
            {about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <div {...reveal(2)}>
            <PageCta label={about.cta} href="/contato" variant="solid" />
          </div>
        </div>
        <div className="about__media">
          <div className="arch" {...reveal(0, "image")}>
            <ImageSlot slot="about" sizes="(min-width: 960px) 40vw, 100vw" />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- 05 */

export function Process({ showHeader = true }: SectionProps) {
  const H = showHeader ? "h3" : "h2";
  return (
    <section id="como-funciona" className="section process" aria-label="Como funciona o atendimento">
      <div className="container">
        {showHeader ? (
          <h2 className="h2 process__title" {...reveal(0)}>
            <Rich text={process.title} />
          </h2>
        ) : null}
        <StepsTimeline steps={process.steps} headingLevel={H} />
        <div className="process__cta" {...reveal(1)}>
          <WhatsAppCta label={process.cta} variant="light" />
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- 06 */

export function Faq({ showHeader = true }: SectionProps) {
  return (
    <section id="duvidas" className="section faq" aria-label="Dúvidas frequentes">
      <div className={`container faq__grid ${showHeader ? "" : "faq__grid--solo"}`}>
        {showHeader ? (
          <div className="faq__head">
            <h2 className="h2" {...reveal(0)}>
              <Rich text={faq.title} />
            </h2>
          </div>
        ) : null}
        <div className="faq__list">
          {faq.items.map((item, i) => (
            <details key={item.q} className="qa" name="faq" {...reveal(Math.min(i, 4))}>
              <summary className="qa__q">
                <span>{item.q}</span>
                <span className="qa__icon" aria-hidden="true" />
              </summary>
              <div className="qa__a">
                <p>{item.a}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- 07 */

export function ContactSection({ showHeader = true }: SectionProps) {
  const { labels } = contactSection;
  return (
    <section id="contato" className="section contact" aria-label="Contato">
      <div className="container contact__top">
        <div className="contact__intro">
          {showHeader ? (
            <h2 className="h2" {...reveal(0)}>
              <Rich text={contactSection.title} />
            </h2>
          ) : null}
          <p className="lead" {...reveal(1)}>
            {contactSection.text}
          </p>
          <div {...reveal(2)}>
            <WhatsAppCta label={contactSection.cta} />
          </div>
        </div>
        <div className="contact__media frame frame--tall" {...reveal(0, "image")}>
          <ImageSlot slot="contact" sizes="(min-width: 960px) 40vw, 100vw" />
        </div>
      </div>

      <div className="container contact__bottom">
        <dl className="channels">
          <div className="channel" {...reveal(0)}>
            <dt>{labels.whatsapp}</dt>
            <dd>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                {contact.whatsappDisplay}
              </a>
            </dd>
          </div>
          <div className="channel" {...reveal(1)}>
            <dt>{labels.email}</dt>
            <dd>
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </dd>
          </div>
          <div className="channel" {...reveal(2)}>
            <dt>{labels.address}</dt>
            <dd>
              {contact.address}
              <br />
              {contact.serviceArea}
            </dd>
          </div>
          <div className="channel" {...reveal(3)}>
            <dt>{labels.instagram}</dt>
            <dd>
              <a href={contact.instagram.url} target="_blank" rel="noopener noreferrer">
                {contact.instagram.label}
              </a>
            </dd>
          </div>
          <div className="channel" {...reveal(4)}>
            <dt>{labels.facebook}</dt>
            <dd>
              {contact.facebook.url ? (
                <a href={contact.facebook.url} target="_blank" rel="noopener noreferrer">
                  {contact.facebook.label}
                </a>
              ) : (
                contact.facebook.label
              )}
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
