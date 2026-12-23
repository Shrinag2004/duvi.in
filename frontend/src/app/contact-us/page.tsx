import type { Metadata } from "next";
import { OG_DEFAULTS } from "@/lib/utils";
import { Mail, MapPin, Phone, Clock, User, ExternalLink } from "lucide-react";
import { PageHero } from "@/components/shared/PageHero";
import { QuoteForm } from "@/components/shared/QuoteForm";
import { SectionHeader } from "@/components/shared/SectionHeader";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Reach out to SDV Group for corporate gifting enquiries. Get a custom quote within 24 hours. Call, email, or fill out our form.",
  openGraph: {
    title: "Contact Us | SDV Group",
    description:
      "Get in touch with SDV Group for corporate gifting, bulk orders, and bespoke solutions.",
    ...OG_DEFAULTS,
    url: "/contact-us",
  },
  alternates: { canonical: "/contact-us" },
};

// Both companies now operate from the one Sudhama Nagar address. The
// Vasanthnagar office has been given up, so it appears nowhere on the site.
// "registered" is optional: it is only shown where it differs from the head
// office, which is why SDV Ventures carries no separate entry.
const HEAD_OFFICE =
  "#132, 1st Floor, “Kantha Court”, Lalbag Main Road, Sudhama Nagar, Bangalore, Karnataka — 560 027";

const offices = [
  {
    name: "SDV Ventures Pvt Ltd",
    phone: { label: "+91 88840 00789", href: "tel:+918884000789" },
    email: { label: "design@duvi.in", href: "mailto:design@duvi.in" },
    head: HEAD_OFFICE,
    map: "https://maps.app.goo.gl/etBrDLHma5Hz4x9EA",
  },
  {
    name: "SDV Enterprises (DUVI)",
    phone: { label: "+91 88840 06400", href: "tel:+918884006400" },
    email: { label: "office@duvi.in", href: "mailto:office@duvi.in" },
    registered: "#8, (8/87), Prabath Complex, KG Road, Bangalore, Karnataka — 560 009",
    head: HEAD_OFFICE,
    map: "https://maps.app.goo.gl/etBrDLHma5Hz4x9EA",
  },
];

const managingDirector = {
  name: "Mr. Shrinag MV",
  role: "Managing Director",
  email: { label: "shrinag@duvi.in", href: "mailto:shrinag@duvi.in" },
  phone: { label: "+91 99862 27674", href: "tel:+919986227674" },
};

const businessHours = ["Monday – Saturday: 9:00 AM – 7:00 PM", "Sunday: Closed"];

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Get in Touch"
        subtitle="We respond to all enquiries within 24 hours. Let's build something great together."
        breadcrumb={[{ label: "Contact Us", href: "/contact-us" }]}
      />

      <section id="contact" className="py-16 md:py-24 bg-background" aria-label="Contact information and quote form">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

            {/* Left — contact info */}
            <div>
              <SectionHeader
                label="Reach Us"
                title="We'd Love to Hear From You"
                centered={false}
              />
              <p className="mt-4 text-text-muted text-base leading-relaxed max-w-md">
                Whether you have a clear brief or just a rough idea, our gifting consultants are ready to help. No order is too large or too small.
              </p>

              {/* Office cards */}
              <div className="mt-10 space-y-6">
                {offices.map((office) => (
                  <div
                    key={office.name}
                    className="p-6 rounded-2xl border border-border bg-surface"
                  >
                    <h3 className="font-heading font-bold text-text-primary text-lg mb-4">
                      {office.name}
                    </h3>

                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <Phone size={16} className="text-accent shrink-0" aria-hidden="true" />
                        <a
                          href={office.phone.href}
                          aria-label={`Call ${office.name} at ${office.phone.label}`}
                          className="text-text-muted text-sm hover:text-accent transition-colors"
                        >
                          {office.phone.label}
                        </a>
                      </div>

                      <div className="flex items-center gap-3">
                        <Mail size={16} className="text-accent shrink-0" aria-hidden="true" />
                        <a
                          href={office.email.href}
                          aria-label={`Email ${office.name} at ${office.email.label}`}
                          className="text-text-muted text-sm hover:text-accent transition-colors"
                        >
                          {office.email.label}
                        </a>
                      </div>

                      <div className="flex items-start gap-3">
                        <MapPin size={16} className="text-accent shrink-0 mt-0.5" aria-hidden="true" />
                        <div className="space-y-2">
                          {office.registered && (
                            <div>
                              <p className="text-text-primary text-xs font-semibold uppercase tracking-wide">Registered Office</p>
                              <p className="text-text-muted text-sm leading-relaxed">{office.registered}</p>
                            </div>
                          )}
                          <div>
                            <p className="text-text-primary text-xs font-semibold uppercase tracking-wide">Head Office</p>
                            <p className="text-text-muted text-sm leading-relaxed">{office.head}</p>
                          </div>
                        </div>
                      </div>

                      <a
                        href={office.map}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${office.name} location on Google Maps`}
                        className="inline-flex items-center gap-1.5 text-accent text-sm font-medium hover:underline underline-offset-4"
                      >
                        View on Google Maps
                        <ExternalLink size={13} aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>

              {/* Managing Director + Business hours */}
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex items-start gap-4">
                  <span className="p-3 rounded-xl bg-brand-from/10 text-brand-from shrink-0 mt-0.5">
                    <User size={18} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-semibold text-text-primary text-sm mb-1">{managingDirector.role}</p>
                    <p className="text-text-muted text-sm leading-relaxed">{managingDirector.name}</p>
                    <a
                      href={managingDirector.email.href}
                      className="block text-text-muted text-sm hover:text-accent transition-colors"
                    >
                      {managingDirector.email.label}
                    </a>
                    <a
                      href={managingDirector.phone.href}
                      className="block text-text-muted text-sm hover:text-accent transition-colors"
                    >
                      {managingDirector.phone.label}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="p-3 rounded-xl bg-brand-from/10 text-brand-from shrink-0 mt-0.5">
                    <Clock size={18} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-semibold text-text-primary text-sm mb-1">Business Hours</p>
                    {businessHours.map((line) => (
                      <p key={line} className="text-text-muted text-sm leading-relaxed">{line}</p>
                    ))}
                  </div>
                </div>
              </div>

              {/* Trust badge */}
              <div className="mt-10 p-5 rounded-2xl border border-border bg-surface">
                <p className="font-heading font-semibold text-text-primary text-sm mb-1">Trusted by 100+ brands</p>
                <p className="text-text-muted text-xs leading-relaxed">
                  From startups to Fortune 500s — we deliver on time, every time. Our team will respond to your enquiry within 24 hours.
                </p>
              </div>
            </div>

            {/* Right — quote form */}
            <div className="bg-surface rounded-2xl border border-border p-8 shadow-md">
              <h2 className="font-heading font-bold text-text-primary text-xl mb-6">
                Request a Quote
              </h2>
              <QuoteForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
