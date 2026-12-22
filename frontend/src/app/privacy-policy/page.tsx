import type { Metadata } from "next";
import { OG_DEFAULTS } from "@/lib/utils";
import { PageHero } from "@/components/shared/PageHero";
import { CTASection } from "@/components/home/CTASection";

export const metadata: Metadata = {
  // No brand suffix here: the root layout's title template appends
  // "| SDV Group" already. The body still names the legal entity.
  title: "Privacy Policy",
  description:
    "Learn how SDV Group collects, uses, and protects your personal information. Your privacy is important to us.",
  openGraph: {
    // openGraph titles are not run through the template, so this one is written out in full.
    title: "Privacy Policy | SDV Group",
    description: "Learn how SDV Group collects, uses, and protects your personal information.",
    ...OG_DEFAULTS,
    url: "/privacy-policy",
  },
  alternates: { canonical: "/privacy-policy" },
};

const sections = [
  {
    title: "1. Information We Collect",
    content: [
      "When you interact with SDV Ventures through our website, contact forms, or quote requests, we may collect the following types of information:",
      "**Personal Identification Information:** Name, job title, company name, email address, and phone number provided voluntarily through our contact or quote forms.",
      "**Usage Data:** Information about how you access and use our website, including your IP address, browser type, pages visited, time spent on pages, and referring URLs.",
      "**Communication Data:** Records of correspondence when you contact us via email, phone, or our website forms.",
    ],
  },
  {
    title: "2. How We Use Your Information",
    content: [
      "SDV Ventures uses the information we collect for the following purposes:",
      "• To respond to enquiries and provide quotes for corporate gifting services.",
      "• To process and fulfil orders placed with us.",
      "• To send transactional communications related to your order or enquiry.",
      "• To send marketing communications about our products and services, where you have opted in.",
      "• To improve our website, services, and customer experience.",
      "• To comply with legal obligations and resolve disputes.",
    ],
  },
  {
    title: "3. Sharing Your Information",
    content: [
      "We do not sell, trade, or rent your personal information to third parties. We may share your information in limited circumstances:",
      "**Service Providers:** Trusted third-party vendors who assist us in operating our website, conducting our business, or servicing you (e.g., email delivery services, logistics partners), provided they agree to keep this information confidential.",
      "**Legal Requirements:** We may disclose your information when required by law, court order, or governmental authority.",
      "**Business Transfers:** In the event of a merger, acquisition, or sale of company assets, your information may be transferred as part of that transaction.",
    ],
  },
  {
    title: "4. Cookies and Tracking Technologies",
    content: [
      "Our website uses cookies and similar tracking technologies to enhance your browsing experience. Cookies are small data files placed on your device that help us:",
      "• Remember your preferences and settings.",
      "• Understand how visitors use our website.",
      "• Measure the effectiveness of our marketing campaigns.",
      "You can control cookie settings through your browser. Note that disabling certain cookies may affect the functionality of our website.",
    ],
  },
  {
    title: "5. Data Security",
    content: [
      "We implement appropriate technical and organisational measures to protect your personal information against unauthorised access, alteration, disclosure, or destruction. These measures include:",
      "• Secure HTTPS encryption for all data transmitted through our website.",
      "• Restricted access to personal data on a need-to-know basis.",
      "• Regular review of our data collection, storage, and processing practices.",
      "While we strive to use commercially acceptable means to protect your personal information, no method of transmission over the internet is 100% secure, and we cannot guarantee absolute security.",
    ],
  },
  {
    title: "6. Data Retention",
    content: [
      "We retain your personal information only for as long as necessary to fulfil the purposes outlined in this policy, or as required by applicable law. When your information is no longer needed, we will securely delete or anonymise it.",
      "Enquiry and order records are typically retained for a period of 7 years in accordance with Indian business law and accounting requirements.",
    ],
  },
  {
    title: "7. Your Rights",
    content: [
      "Depending on your location, you may have the following rights regarding your personal information:",
      "• **Access:** Request a copy of the personal data we hold about you.",
      "• **Correction:** Request that we correct inaccurate or incomplete data.",
      "• **Deletion:** Request that we delete your personal data, subject to legal obligations.",
      "• **Opt-Out:** Unsubscribe from marketing communications at any time by clicking 'unsubscribe' in any email or contacting us directly.",
      "To exercise any of these rights, please contact us at design@duvi.in.",
    ],
  },
  {
    title: "8. Third-Party Links",
    content: [
      "Our website may contain links to third-party websites. We are not responsible for the privacy practices or content of those sites. We encourage you to review the privacy policies of any third-party sites you visit.",
    ],
  },
  {
    title: "9. Children's Privacy",
    content: [
      "Our services are intended for business professionals and are not directed at individuals under the age of 18. We do not knowingly collect personal information from minors. If you believe we have inadvertently collected such information, please contact us immediately.",
    ],
  },
  {
    title: "10. Changes to This Policy",
    content: [
      "We may update this Privacy Policy from time to time to reflect changes in our practices or legal requirements. We will notify you of significant changes by posting the new policy on this page with an updated effective date.",
      "We encourage you to review this policy periodically. Continued use of our website after any changes constitutes your acceptance of the updated policy.",
    ],
  },
  {
    title: "11. Contact Us",
    content: [
      "If you have any questions, concerns, or requests regarding this Privacy Policy or our data practices, please contact us:",
      "**SDV Ventures Pvt Ltd**\n#132, 1st Floor, “Kantha Court”, Lalbag Main Road, Sudhama Nagar\nBangalore — 560 027, Karnataka, India",
      "Email: design@duvi.in\nPhone: +91 88840 00789",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        title="Privacy Policy"
        subtitle="Your privacy matters to us. Learn how we collect, use, and protect your information."
        breadcrumb={[{ label: "Privacy Policy", href: "/privacy-policy" }]}
      />

      <section id="privacy-policy" className="py-16 md:py-24 bg-background" aria-label="Privacy Policy">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Effective date */}
          <div className="mb-10 p-5 rounded-2xl border border-border bg-surface">
            <p className="text-text-muted text-sm">
              <span className="font-semibold text-text-primary">Effective Date:</span> 1 January 2025
            </p>
            <p className="text-text-muted text-sm mt-2 leading-relaxed">
              This Privacy Policy explains how SDV Ventures (&ldquo;we&rdquo;, &ldquo;us&rdquo;, or &ldquo;our&rdquo;) collects, uses, and safeguards personal information when you visit our website or engage with our services. By using our website, you agree to the terms of this policy.
            </p>
          </div>

          {/* Sections */}
          <div className="space-y-10">
            {sections.map((section) => (
              <div key={section.title}>
                <h2 className="font-heading text-xl font-bold text-primary mb-4 pb-2 border-b border-border">
                  {section.title}
                </h2>
                <div className="space-y-3">
                  {section.content.map((para, i) => (
                    <p key={i} className="text-text-muted text-base leading-relaxed whitespace-pre-line">
                      {para.split(/\*\*(.*?)\*\*/g).map((part, j) =>
                        j % 2 === 1 ? (
                          <strong key={j} className="text-text-primary font-semibold">
                            {part}
                          </strong>
                        ) : (
                          part
                        )
                      )}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
