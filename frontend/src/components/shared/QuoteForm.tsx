"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";
import { Send, CheckCircle, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { sendEnquiry, failureMessage, CONTACT_EMAIL } from "@/lib/email";

const schema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  company: z.string().min(2, "Company name is required"),
  email: z.string().email("Please enter a valid email"),
  phone: z.string().min(10, "Please enter a valid phone number"),
  category: z.string().min(1, "Please select a category"),
  quantity: z.string().min(1, "Please select an approximate quantity"),
  budget: z.string().optional(),
  message: z.string().min(10, "Message must be at least 10 characters"),
  /* Honeypot — hidden from people, so anything here came from a bot. */
  website: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

const categories = [
  "New Joiner Kits",
  "Curated Gift Boxes",
  "Customised T-Shirts",
  "Swag Packs",
  "Luxury CXO Gifting",
  "Sustainable & Eco-Friendly",
  "Events & Conference Gifts",
  "Special Custom Projects",
  "Other",
];

const quantityRanges = [
  "1 – 50",
  "51 – 100",
  "101 – 250",
  "251 – 500",
  "501 – 1,000",
  "1,000 – 5,000",
  "5,000+",
];

/* Per-recipient spend, not total order value. Tiers mirror the kit price
   bands used across our gifting guidance. */
const perHeadBudgets = [
  "Under ₹500",
  "₹500 – ₹1,000",
  "₹1,000 – ₹2,500",
  "₹2,500 – ₹5,000",
  "₹5,000 – ₹10,000",
  "₹10,000+",
  "Not sure yet",
];

interface QuoteFormProps {
  dark?: boolean;
}

export function QuoteForm({ dark = false }: QuoteFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const [sendError, setSendError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    setSendError(null);
    const result = await sendEnquiry(
      "quote",
      {
        from_name: data.name,
        company: data.company,
        reply_to: data.email,
        phone: data.phone,
        category: data.category,
        quantity: data.quantity,
        budget: data.budget || "Not specified",
        message: data.message,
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

  const inputCls = cn(
    "w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 transition-colors",
    dark
      ? "bg-white/10 border-white/20 text-white placeholder:text-white/40 focus:ring-accent focus:border-accent"
      : "bg-background border-border text-text-primary placeholder:text-text-muted focus:ring-accent/30 focus:border-accent"
  );

  const labelCls = cn(
    "block text-xs font-semibold uppercase tracking-wide mb-1.5",
    dark ? "text-white/70" : "text-text-muted"
  );

  const errorCls = "text-red-400 text-xs mt-1";

  // Native <option> elements render in an OS-drawn popup that does not inherit the
  // select's colours — without this the dark variant shows white text on a white list.
  const optionCls = dark ? "bg-primary text-white" : "bg-background text-text-primary";

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <CheckCircle size={48} className="text-accent mb-4" />
        <h3
          className={cn(
            "font-heading font-bold text-xl mb-2",
            dark ? "text-white" : "text-text-primary"
          )}
        >
          Request Received!
        </h3>
        <p className={cn("text-sm", dark ? "text-white/70" : "text-text-muted")}>
          We&apos;ll get back to you within 24 hours with a tailored proposal.
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="mt-6 text-sm text-accent underline underline-offset-4 hover:no-underline"
        >
          Submit another request
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="qf-name" className={labelCls}>
            Full Name
          </label>
          <input
            id="qf-name"
            placeholder="Your name"
            {...register("name")}
            className={inputCls}
          />
          {errors.name && <p className={errorCls}>{errors.name.message}</p>}
        </div>
        <div>
          <label htmlFor="qf-company" className={labelCls}>
            Company
          </label>
          <input
            id="qf-company"
            placeholder="Company name"
            {...register("company")}
            className={inputCls}
          />
          {errors.company && <p className={errorCls}>{errors.company.message}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="qf-email" className={labelCls}>
            Email
          </label>
          <input
            id="qf-email"
            type="email"
            placeholder="you@company.com"
            {...register("email")}
            className={inputCls}
          />
          {errors.email && <p className={errorCls}>{errors.email.message}</p>}
        </div>
        <div>
          <label htmlFor="qf-phone" className={labelCls}>
            Phone
          </label>
          <input
            id="qf-phone"
            type="tel"
            placeholder="+91 88840 00789"
            {...register("phone")}
            className={inputCls}
          />
          {errors.phone && <p className={errorCls}>{errors.phone.message}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="qf-category" className={labelCls}>
          Product Category
        </label>
        <select id="qf-category" {...register("category")} className={inputCls}>
          <option value="" className={optionCls}>Select a category</option>
          {categories.map((c) => (
            <option key={c} value={c} className={optionCls}>
              {c}
            </option>
          ))}
        </select>
        {errors.category && <p className={errorCls}>{errors.category.message}</p>}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="qf-quantity" className={labelCls}>
            Quantity
          </label>
          <select id="qf-quantity" {...register("quantity")} className={inputCls}>
            <option value="" className={optionCls}>Select quantity</option>
            {quantityRanges.map((q) => (
              <option key={q} value={q} className={optionCls}>
                {q}
              </option>
            ))}
          </select>
          {errors.quantity && <p className={errorCls}>{errors.quantity.message}</p>}
        </div>
        <div>
          <label htmlFor="qf-budget" className={labelCls}>
            Per Head Budget{" "}
            <span className="normal-case font-normal opacity-60">(optional)</span>
          </label>
          <select id="qf-budget" {...register("budget")} className={inputCls}>
            <option value="" className={optionCls}>Select per head budget</option>
            {perHeadBudgets.map((b) => (
              <option key={b} value={b} className={optionCls}>
                {b}
              </option>
            ))}
          </select>
          {errors.budget && <p className={errorCls}>{errors.budget.message}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="qf-message" className={labelCls}>
          Message
        </label>
        <textarea
          id="qf-message"
          rows={4}
          placeholder="Tell us about your requirements — quantity, timeline, budget..."
          {...register("message")}
          className={cn(inputCls, "resize-none")}
        />
        {errors.message && <p className={errorCls}>{errors.message.message}</p>}
      </div>

      {/* Honeypot: positioned off-screen rather than display:none, which some
          bots detect and skip. Hidden from assistive tech and tab order. */}
      <div className="absolute left-[-9999px] top-auto w-px h-px overflow-hidden" aria-hidden="true">
        <label htmlFor="qf-website">Do not fill this in</label>
        <input
          id="qf-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
      </div>

      {sendError && (
        <div
          role="alert"
          className="flex items-start gap-2 p-3 rounded-xl bg-red-500/10 border border-red-500/20"
        >
          <AlertCircle size={16} className="text-red-400 mt-0.5 shrink-0" aria-hidden="true" />
          <p className="text-red-400 text-xs leading-relaxed">
            {sendError}{" "}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="underline font-semibold hover:text-red-300"
            >
              {CONTACT_EMAIL}
            </a>
          </p>
        </div>
      )}

      <button
        type="button"
        onClick={handleSubmit(onSubmit)}
        disabled={isSubmitting}
        aria-label="Submit quote request"
        className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-accent text-accent-foreground font-bold rounded-xl hover:bg-accent/90 transition-colors disabled:opacity-60 text-sm"
      >
        {isSubmitting ? (
          "Sending…"
        ) : (
          <>
            <Send size={16} aria-hidden="true" /> Request a Quote
          </>
        )}
      </button>
    </div>
  );
}
