import Link from "next/link";
import { whatsappUrl, contact } from "@/content/site";
import { WhatsAppIcon } from "./icons";

type Variant = "solid" | "outline" | "light" | "ghost-light";

/** Botão que abre o WhatsApp com a mensagem pré-preenchida. */
export function WhatsAppCta({ label, variant = "solid" }: { label: string; variant?: Variant }) {
  return (
    <a
      className={`btn btn--${variant}`}
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label} — ${contact.whatsappAriaLabel}`}
    >
      <WhatsAppIcon size={18} />
      <span>{label}</span>
    </a>
  );
}

export function PageCta({ label, href, variant = "outline" }: { label: string; href: string; variant?: Variant }) {
  return (
    <Link className={`btn btn--${variant}`} href={href}>
      <span>{label}</span>
    </Link>
  );
}
