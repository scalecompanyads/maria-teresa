import Image from "next/image";
import Link from "next/link";
import { hero } from "@/content/site";
import { images } from "@/content/images";
import { ImageSlot } from "./ImageSlot";
import { Rich } from "./Rich";
import { WhatsAppCta } from "./CtaLink";

export function Hero() {
  const portrait = images.heroPortrait;

  return (
    <section className="hero" aria-labelledby="hero-title">
      {/* Mobile/tablet: imagem de fundo */}
      <div className="hero__media hero__media--mobile">
        <ImageSlot slot="heroMobile" priority tone="dark" sizes="(max-width: 959px) 100vw, 1vw" />
      </div>
      <div className="hero__veil" aria-hidden="true" />

      {/* Desktop: retrato à direita, colado na base */}
      <div className="hero__stage">
        <div className="hero__portrait">
          <Image
            src={portrait.src}
            alt={portrait.alt}
            width={1170}
            height={1716}
            preload
            fetchPriority="high"
            sizes="(min-width: 960px) 42vw, 1vw"
            className="hero__portrait-img"
          />
        </div>
      </div>

      <div className="hero__content container">
        <p className="hero__kicker">{hero.kicker}</p>
        <h1 id="hero-title" className="hero__title">
          <Rich text={hero.title} />
        </h1>
        <p className="hero__text">{hero.text}</p>
        <div className="hero__actions">
          <WhatsAppCta label={hero.primaryCta} variant="light" />
          <Link href="/areas-de-atuacao" className="link-underline link-underline--light hero__secondary">
            {hero.secondaryCta}
          </Link>
        </div>
        <p className="hero__note">{hero.note}</p>
      </div>
    </section>
  );
}
