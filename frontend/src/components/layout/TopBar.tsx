import { Phone, Mail } from "lucide-react";

const CONTACT_INFO = {
  phones: [
    { label: "+91 98765 43210", href: "tel:+919876543210" },
    { label: "+91 91234 56789", href: "tel:+919123456789" },
  ],
  email: { label: "hello@sdvventures.com", href: "mailto:hello@sdvventures.com" },
};

export function TopBar() {
  return (
    <div className="bg-primary text-white text-xs py-2">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        <span className="text-white/60 tracking-wide hidden sm:block">
          India&apos;s trusted corporate gifting partner
        </span>

        <div className="flex items-center gap-4 ml-auto">
          {CONTACT_INFO.phones.map((phone) => (
            <a
              key={phone.href}
              href={phone.href}
              aria-label={`Call ${phone.label}`}
              className="flex items-center gap-1.5 text-white/90 hover:text-accent transition-colors duration-200"
            >
              <Phone size={13} aria-hidden="true" />
              <span className="hidden md:inline">{phone.label}</span>
            </a>
          ))}

          <span className="text-white/30 hidden md:block">|</span>

          <a
            href={CONTACT_INFO.email.href}
            aria-label={`Email us at ${CONTACT_INFO.email.label}`}
            className="flex items-center gap-1.5 text-white/90 hover:text-accent transition-colors duration-200"
          >
            <Mail size={13} aria-hidden="true" />
            <span className="hidden md:inline">{CONTACT_INFO.email.label}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
