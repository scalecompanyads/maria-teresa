import { contact, whatsappUrl } from "@/content/site";
import { WhatsAppIcon } from "./icons";

export function WhatsAppFloat() {
  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="wa-float"
      aria-label={contact.whatsappAriaLabel}
    >
      <WhatsAppIcon size={26} />
    </a>
  );
}
