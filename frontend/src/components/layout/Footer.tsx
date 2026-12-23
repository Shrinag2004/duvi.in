"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin, AlertCircle, Store } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { solutions } from "@/data/solutions";
import { sendEnquiry, failureMessage } from "@/lib/email";

// ── Contact details ────────────────────────────────────────────────────────
const CONTACT = {
  address: "SDV Ventures Pvt Ltd, #132, 1st Floor, “Kantha Court”, Lalbag Main Road, Sudhama Nagar, Bangalore, Karnataka — 560 027",
  phone: { label: "+91 88840 00789", href: "tel:+918884000789" },
  email: { label: "design@duvi.in", href: "mailto:design@duvi.in" },
};

const SOCIAL_LINKS = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/sdv-group-official/",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/duvi_custom_clothing/",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    ),
  },
  {
    // The company's IndiaMART storefront, where a lot of B2B buyers start.
    // Lucide's Store mark stands in because IndiaMART has no standard glyph.
    label: "IndiaMART",
    href: "https://www.indiamart.com/duvi/",
    icon: <Store className="w-4 h-4" aria-hidden="true" />,
  },
  // Facebook and X are deliberately absent: no accounts were supplied for
  // them, and an icon pointing at facebook.com's own front page looks
  // broken to a visitor. Add an entry here if those accounts exist.
];

// ── Quick Quote Form schema ────────────────────────────────────────────────
const quoteSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Enter a valid email"),
  category: z.string().min(1, "Please select a category"),
  /* Honeypot — hidden from people, so anything here came from a bot. */
  website: z.string().optional(),
});

type QuoteFormValues = z.infer<typeof quoteSchema>;

// ── Sub-component: Quick Quote Form ───────────────────────────────────────
function QuickQuoteForm() {
  const [submitted, setSubmitted] = useState(false);
  const [sendError, setSendError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<QuoteFormValues>({ resolver: zodResolver(quoteSchema) });

  const onSubmit = async (data: QuoteFormValues) => {
    setSendError(null);
    const result = await sendEnquiry(
      "quick",
      {
        from_name: data.name,
        reply_to: data.email,
        category: data.category,
      },
      data.website
    );

    if (result.ok) {
      setSubmitted(true);
      reset();
    } else {
      setSendError(failureMessage(result.reason));
    }
  };

  return (
    <div>
      <h3 className="font-heading font-semibold text-white text-base mb-4">Quick Quote</h3>
      {submitted ? (
        <p className="text-sm text-accent font-medium">Thanks! We&apos;ll be in touch shortly.</p>
      ) : (
        <div className="space-y-3" onSubmit={() => {}}>
          {/* Name */}
          <div>
            <input
              {...register("name")}
              placeholder="Your Name"
              aria-label="Your name"
              className="w-full px-3 py-2 rounded-lg bg-white/10 border border-white/20 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-accent transition-colors"
            />
            {errors.name && (
              <p className="mt-1 text-xs text-accent/90">{errors.name.message}</p>
            )}
          </div>

          {/* Email */}
          <div>
            <input
              {...register("email")}
              type="email"
              placeholder="Work Email"
              aria-label="Work email"
              className="w-full px-3 py-2 rounded-lg bg-white/10 border border-white/20 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-accent transition-colors"
            />
            {errors.email && (
              <p className="mt-1 text-xs text-accent/90">{errors.email.message}</p>
            )}
          </div>

          {/* Category */}
          <div>
            <select
              {...register("category")}
              aria-label="Product category"
              defaultValue=""
              className="w-full px-3 py-2 rounded-lg bg-white/10 border border-white/20 text-sm text-white focus:outline-none focus:border-accent transition-colors appearance-none"
            >
              <option value="" disabled className="bg-primary text-white/50">
                Product Category
              </option>
              {solutions.map((s) => (
                <option key={s.id} value={s.slug} className="bg-primary text-white">
                  {s.title}
                </option>
              ))}
            </select>
            {errors.category && (
              <p className="mt-1 text-xs text-accent/90">{errors.category.message}</p>
            )}
          </div>

          {/* Honeypot: off-screen rather than display:none, which some bots
              detect and skip. Hidden from assistive tech and tab order. */}
          <div
            className="absolute left-[-9999px] top-auto w-px h-px overflow-hidden"
            aria-hidden="true"
          >
            <label htmlFor="fq-website">Do not fill this in</label>
            <input
              id="fq-website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              {...register("website")}
            />
          </div>

          {sendError && (
            <div
              role="alert"
              className="flex items-start gap-2 p-2.5 rounded-lg bg-red-500/10 border border-red-500/20"
            >
              <AlertCircle
                size={14}
                className="text-red-400 mt-0.5 shrink-0"
                aria-hidden="true"
              />
              <p className="text-red-400 text-xs leading-relaxed">
                {sendError}{" "}
                <a href={CONTACT.email.href} className="underline hover:text-red-300">
                  {CONTACT.email.label}
                </a>
              </p>
            </div>
          )}

          <button
            type="button"
            onClick={handleSubmit(onSubmit)}
            disabled={isSubmitting}
            aria-label="Submit quick quote request"
            className="w-full py-2.5 bg-accent text-accent-foreground text-sm font-semibold rounded-lg hover:bg-accent/90 transition-colors disabled:opacity-60"
          >
            {isSubmitting ? "Sending…" : "Get a Quote"}
          </button>
        </div>
      )}
    </div>
  );
}

// ── Main Footer ────────────────────────────────────────────────────────────
export function Footer() {
  return (
    <footer className="bg-primary text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">

          {/* Col 1 — Brand */}
          <div>
            <Link href="/" aria-label="SDV Group home" className="flex items-center gap-3">
              {/* The two marks sit together as a pair, wordmark after them.
                  alt="" on both — the wordmark names the brand and the link
                  carries its own aria-label. DUVI uses the light variant,
                  because the stock mark is black and would all but disappear
                  against the dark footer. */}
              <span className="flex items-center gap-2 shrink-0">
                <Image
                  src="/logo.png"
                  alt=""
                  width={40}
                  height={40}
                  className="h-10 w-10 shrink-0"
                />
                <Image
                  src="/duvi-logo-light.png"
                  alt=""
                  width={38}
                  height={38}
                  className="h-10 w-auto shrink-0"
                />
              </span>

              <span className="h-7 w-px bg-white/25 shrink-0" aria-hidden="true" />

              <span className="leading-none">
                <span className="font-heading font-bold text-2xl text-white leading-none">
                  SDV<span className="text-accent">.</span>
                </span>
                <span className="font-sans text-white/60 text-sm ml-1.5">Group</span>
              </span>
            </Link>
            <p className="mt-4 text-white/70 text-sm leading-relaxed">
              India&apos;s trusted partner for premium corporate gifting, new joiner kits, luxury CXO gifts, and event merchandise. Serving 100+ brands.
            </p>
            <div className="flex items-center gap-3 mt-6">
              {SOCIAL_LINKS.map(({ label, href, icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="p-2 rounded-lg bg-white/10 hover:bg-accent transition-colors text-white hover:text-accent-foreground"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Col 2 — Useful Links (solutions) */}
          <div>
            <h3 className="font-heading font-semibold text-white text-base mb-4">Our Solutions</h3>
            <ul className="space-y-2.5">
              {solutions.map((s) => (
                <li key={s.id}>
                  <Link
                    href={`/solutions/${s.slug}`}
                    className="text-sm text-white/70 hover:text-accent transition-colors"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 — Get In Touch */}
          <div>
            <h3 className="font-heading font-semibold text-white text-base mb-4">Get In Touch</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={15} className="text-accent mt-0.5 shrink-0" aria-hidden="true" />
                <span className="text-sm text-white/70 leading-relaxed">{CONTACT.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={15} className="text-accent shrink-0" aria-hidden="true" />
                <a
                  href={CONTACT.phone.href}
                  aria-label={`Call us at ${CONTACT.phone.label}`}
                  className="text-sm text-white/70 hover:text-accent transition-colors"
                >
                  {CONTACT.phone.label}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={15} className="text-accent shrink-0" aria-hidden="true" />
                <a
                  href={CONTACT.email.href}
                  aria-label={`Email us at ${CONTACT.email.label}`}
                  className="text-sm text-white/70 hover:text-accent transition-colors"
                >
                  {CONTACT.email.label}
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4 — Quick Quote Form */}
          <QuickQuoteForm />
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-white/50">
          <span>&copy; {new Date().getFullYear()} SDV Group. All rights reserved.</span>
          <div className="flex items-center gap-4">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms of Use</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
