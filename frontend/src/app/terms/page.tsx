import type { Metadata } from "next";
import { OG_DEFAULTS } from "@/lib/utils";
import { PageHero } from "@/components/shared/PageHero";
import { CTASection } from "@/components/home/CTASection";

export const metadata: Metadata = {
  // No brand suffix here: the root layout's title template appends
  // "| SDV Group" already, and spelling it out produced a doubled tail.
  // The body still names SDV Ventures Pvt Ltd as the contracting party.
  title: "Terms of Use",
  description:
    "Read the Terms of Use for SDV Group. Understand your rights and responsibilities when using our website and services.",
  openGraph: {
    // openGraph titles are not run through the template, so this one is written out in full.
    title: "Terms of Use | SDV Group",
    description:
      "Read the Terms of Use for SDV Group. Understand your rights and responsibilities when using our website.",
    ...OG_DEFAULTS,
    url: "/terms",
  },
  alternates: { canonical: "/terms" },
};

const sections = [
  {
    title: "1. Acceptance of Terms",
    content: [
      "By accessing or using the SDV Ventures website (duvi.in), you agree to be bound by these Terms of Use and all applicable laws and regulations. If you do not agree with any part of these terms, you are prohibited from using our website.",
      "These Terms of Use apply to all visitors, users, and others who access or use our website or services. We reserve the right to update these terms at any time without prior notice.",
    ],
  },
  {
    title: "2. Use of the Website",
    content: [
      "You may use our website for lawful purposes only. You agree not to:",
      "• Use the site in any way that violates applicable local, national, or international laws or regulations.",
      "• Transmit any unsolicited or unauthorised advertising or promotional material.",
      "• Attempt to gain unauthorised access to any part of the website, its servers, or connected systems.",
      "• Engage in any conduct that restricts or inhibits anyone's use or enjoyment of the website.",
      "• Use automated means (bots, scrapers, crawlers) to access or collect data from the website without our express written permission.",
      "We reserve the right to terminate access for any user who violates these conditions.",
    ],
  },
  {
    title: "3. Intellectual Property",
    content: [
      "All content on this website — including but not limited to text, graphics, logos, images, icons, and software — is the property of SDV Ventures or its content suppliers and is protected by applicable intellectual property laws.",
      "You may not reproduce, distribute, modify, create derivative works, publicly display, or exploit any content from this website without our prior written permission.",
      "The SDV Ventures name, logo, and all related marks are trademarks of SDV Ventures. Any use of these marks without express written permission is strictly prohibited.",
    ],
  },
  {
    title: "4. Products and Services",
    content: [
      "All product descriptions, images, and pricing on our website are for informational purposes only and are subject to change without notice. We reserve the right to discontinue any product or service at any time.",
      "Quotations and proposals provided through our website or contact forms are not binding until confirmed in writing by an authorised SDV Ventures representative.",
      "Customised products are subject to minimum order quantities, production timelines, and approval processes as communicated during the order confirmation stage.",
    ],
  },
  {
    title: "5. Orders and Payment",
    content: [
      "An order is confirmed only upon receipt of written acceptance from SDV Ventures and payment of the agreed advance (typically 50% of the order value unless otherwise agreed).",
      "All prices are exclusive of applicable taxes (GST) unless stated otherwise. Tax will be charged at the prevailing rate applicable to the nature of goods supplied.",
      "Payment terms are as specified in the order confirmation. Late payments may attract interest at 18% per annum or as mutually agreed.",
      "SDV Ventures reserves the right to cancel any order in the event of payment default, force majeure, or circumstances beyond our reasonable control.",
    ],
  },
  {
    title: "6. Delivery and Risk",
    content: [
      "Delivery timelines quoted are estimates only. While we endeavour to meet all delivery commitments, SDV Ventures shall not be liable for delays caused by courier partners, customs, natural events, or other circumstances beyond our control.",
      "Risk of loss or damage to goods passes to the client upon delivery to the delivery address specified in the order.",
      "It is the client's responsibility to inspect goods upon delivery and report any damage or discrepancy within 48 hours of receipt.",
    ],
  },
  {
    title: "7. Returns and Cancellations",
    content: [
      "Due to the customised nature of most of our products, returns and cancellations are subject to the following conditions:",
      "• Orders cancelled before production commencement: Full refund of advance, less any artwork or sampling costs incurred.",
      "• Orders cancelled after production has commenced: No refund on production costs incurred; advance may be partially refunded at SDV Ventures' discretion.",
      "• Defective or incorrect goods: SDV Ventures will replace or provide credit for any goods that do not meet agreed specifications, provided the issue is reported within 48 hours of delivery.",
      "Non-customised stock items may be returned in original, unopened condition within 7 days of delivery, subject to a restocking fee.",
    ],
  },
  {
    title: "8. Limitation of Liability",
    content: [
      "To the fullest extent permitted by applicable law, SDV Ventures shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of our website or services.",
      "Our total liability to you for any claim arising from our services shall not exceed the amount paid by you for the specific order or service giving rise to the claim.",
      "We do not warrant that our website will be uninterrupted, error-free, or free of viruses or other harmful components.",
    ],
  },
  {
    title: "9. Confidentiality",
    content: [
      "Any business information, pricing, product designs, or materials shared between SDV Ventures and clients during the course of an engagement shall be treated as confidential by both parties.",
      "Neither party shall disclose the other's confidential information to third parties without prior written consent, except as required by law.",
    ],
  },
  {
    title: "10. Third-Party Links",
    content: [
      "Our website may contain links to third-party websites for your convenience and information. These links do not constitute an endorsement of those sites or their content.",
      "SDV Ventures has no control over the content of third-party websites and accepts no responsibility for them or for any loss or damage that may arise from your use of them.",
    ],
  },
  {
    title: "11. Governing Law and Disputes",
    content: [
      "These Terms of Use are governed by and construed in accordance with the laws of India. Any disputes arising from or relating to these terms or our services shall be subject to the exclusive jurisdiction of the courts of Bangalore, Karnataka.",
      "In the event of a dispute, both parties agree to first attempt resolution through good-faith negotiation. If unresolved within 30 days, disputes may be referred to arbitration under the Arbitration and Conciliation Act, 1996.",
    ],
  },
  {
    title: "12. Changes to Terms",
    content: [
      "We reserve the right to revise these Terms of Use at any time. Changes will be effective immediately upon posting to the website. Your continued use of the website after any changes constitutes your acceptance of the new terms.",
      "We encourage you to review these terms periodically to stay informed of any updates.",
    ],
  },
  {
    title: "13. Contact Us",
    content: [
      "If you have any questions about these Terms of Use, please contact us:",
      "**SDV Ventures Pvt Ltd**\n#132, 1st Floor, “Kantha Court”, Lalbag Main Road, Sudhama Nagar\nBangalore — 560 027, Karnataka, India",
      "Email: design@duvi.in\nPhone: +91 88840 00789",
    ],
  },
];

export default function TermsPage() {
  return (
    <>
      <PageHero
        title="Terms of Use"
        subtitle="Please read these terms carefully before using our website or engaging our services."
        breadcrumb={[{ label: "Terms of Use", href: "/terms" }]}
      />

      <section id="terms-of-use" className="py-16 md:py-24 bg-background" aria-label="Terms of Use">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Effective date */}
          <div className="mb-10 p-5 rounded-2xl border border-border bg-surface">
            <p className="text-text-muted text-sm">
              <span className="font-semibold text-text-primary">Effective Date:</span> 1 January 2025
            </p>
            <p className="text-text-muted text-sm mt-2 leading-relaxed">
              These Terms of Use (&ldquo;Terms&rdquo;) govern your access to and use of the SDV Ventures website and services. By using our website you agree to these Terms in full. If you disagree with any part, please discontinue use of the site.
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
