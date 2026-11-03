import { Rich } from "./Rich";

type Props = {
  /** Rótulo acima do título; omitido quando é igual ao título. */
  section?: string;
  title: string;
  lead?: string;
};

/** Topo das páginas internas: fundo em degradê vinho + título (sem imagem). */
export function PageHero({ section, title, lead }: Props) {
  return (
    <section className="page-hero" aria-labelledby="page-title">
      <div className="page-hero__content container">
        {section && section !== title ? <p className="page-hero__section">{section}</p> : null}
        <h1 id="page-title" className="page-hero__title">
          <Rich text={title} />
        </h1>
        {lead ? <p className="page-hero__lead">{lead}</p> : null}
      </div>
    </section>
  );
}
