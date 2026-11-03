import Link from "next/link";
import { contact, footer, nav, whatsappUrl } from "@/content/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__grid">
        <div className="site-footer__brand">
          <p className="site-footer__name">{footer.name}</p>
          <p>{footer.role}</p>
          <p>{footer.oab}</p>
        </div>

        <div className="site-footer__contact">
          <p className="site-footer__label">{footer.contactLabel}</p>
          <p>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              {contact.whatsappDisplay}
            </a>
          </p>
          <p>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </p>
        </div>

        <nav className="site-footer__nav" aria-label="Rodapé">
          <ul>
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
            <li>
              <a href={contact.privacyPolicyUrl}>{footer.privacy}</a>
            </li>
          </ul>
        </nav>
      </div>

      <div className="container site-footer__base">
        <p>{footer.disclaimer}</p>
        <p className="site-footer__rights">
          © {new Date().getFullYear()} {footer.name}. {footer.rights}
        </p>
      </div>
    </footer>
  );
}
