import type { Metadata } from "next";
import { Mail, MapPin, Phone, Clock } from "lucide-react";
import { PageHero } from "@/components/shared/PageHero";
import { QuoteForm } from "@/components/shared/QuoteForm";
import { SectionHeader } from "@/components/shared/SectionHeader";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Reach out to SDV Ventures for corporate gifting enquiries. Get a custom quote within 24 hours. Call, email, or fill out our form.",
  openGraph: {
    title: "Contact Us | SDV Ventures",
    description:
      "Get in touch with SDV Ventures for corporate gifting, bulk orders, and bespoke solutions.",
    type: "website",
  },
  alternates: { canonical: "https://sdvventures.com/contact-us" },
};

const contactDetails = [
  {
    icon: MapPin,
    label: "Our Office",
    lines: ["SDV Ventures, 4th Floor, Business Tower,", "Bandra Kurla Complex, Mumbai — 400 051"],
  },
  {
    icon: Phone,
    label: "Phone",
    lines: ["+91 98765 43210", "+91 91234 56789"],
  },
  {
    icon: Mail,
    label: "Email",
    lines: ["hello@sdvventures.com"],
  },
  {
    icon: Clock,
    label: "Business Hours",
    lines: ["Monday – Saturday: 9:00 AM – 7:00 PM", "Sunday: Closed"],
  },
];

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

              <div className="mt-10 space-y-8">
                {contactDetails.map((detail) => {
                  const Icon = detail.icon;
                  return (
                    <div key={detail.label} className="flex items-start gap-4">
                      <span className="p-3 rounded-xl bg-accent/10 text-accent shrink-0 mt-0.5">
                        <Icon size={18} aria-hidden="true" />
                      </span>
                      <div>
                        <p className="font-semibold text-text-primary text-sm mb-1">{detail.label}</p>
                        {detail.lines.map((line) => (
                          <p key={line} className="text-text-muted text-sm leading-relaxed">{line}</p>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Trust badge */}
              <div className="mt-10 p-5 rounded-2xl border border-border bg-surface">
                <p className="font-heading font-semibold text-text-primary text-sm mb-1">Trusted by 200+ brands</p>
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
