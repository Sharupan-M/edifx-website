import { Icon } from "@/components/ui/icon";
import { site } from "@/lib/site-config";

export function FooterContact() {
  return (
    <address className="footer-contact" aria-label="Contact details">
      <div>
        <span><Icon name="phone" />Phone / WhatsApp</span>
        <a href={`tel:+${site.whatsapp}`}>+{site.whatsapp === "94741300401" ? "94 74 130 0401" : site.whatsapp}</a>
      </div>
      <div>
        <span><Icon name="mail" />Email</span>
        <a href={`mailto:${site.email}`}>{site.email}</a>
      </div>
      <div>
        <span><Icon name="location" />Address</span>
        <p>Sri Lanka</p>
      </div>
    </address>
  );
}
