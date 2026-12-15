import emailjs from "@emailjs/browser"

/**
 * Enquiry delivery via EmailJS.
 *
 * Both contact forms route through here so the credential handling, timeout
 * and spam check exist in one place rather than being duplicated per form.
 *
 * NOTE ON CREDENTIALS: these are NEXT_PUBLIC_ variables, so their values are
 * compiled into the JavaScript bundle at BUILD time, not read at run time.
 * Changing them in a hosting dashboard has no effect until the site is built
 * again. For the static MilesWeb bundle that means a fresh `npm run
 * build:static` and a re-upload.
 */

const SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID
const PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY
const QUOTE_TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID
const QUICK_TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_QUICK_TEMPLATE_ID

/** Fallback address shown whenever an enquiry cannot be delivered. */
export const CONTACT_EMAIL = "design@duvi.in"

/** EmailJS occasionally hangs rather than rejecting; without this the submit
 *  button would sit on "Sending…" indefinitely. */
const SEND_TIMEOUT_MS = 15_000

export type EnquiryKind = "quote" | "quick"

export type SendResult =
  | { ok: true }
  | { ok: false; reason: "unconfigured" | "failed" | "timeout" }

/** Fields the full quote form collects. Template must reference all of them. */
export interface QuoteEnquiry {
  from_name: string
  company: string
  reply_to: string
  phone: string
  category: string
  quantity: string
  budget: string
  message: string
}

/** Fields the footer's short form collects. */
export interface QuickEnquiry {
  from_name: string
  reply_to: string
  category: string
}

let warnedUnconfigured = false

function templateFor(kind: EnquiryKind) {
  return kind === "quote" ? QUOTE_TEMPLATE_ID : QUICK_TEMPLATE_ID
}

function missingKeys(kind: EnquiryKind): string[] {
  const required: Record<string, string | undefined> = {
    NEXT_PUBLIC_EMAILJS_SERVICE_ID: SERVICE_ID,
    NEXT_PUBLIC_EMAILJS_PUBLIC_KEY: PUBLIC_KEY,
    [kind === "quote"
      ? "NEXT_PUBLIC_EMAILJS_TEMPLATE_ID"
      : "NEXT_PUBLIC_EMAILJS_QUICK_TEMPLATE_ID"]: templateFor(kind),
  }
  return Object.entries(required)
    .filter(([, v]) => !v)
    .map(([k]) => k)
}

/**
 * Send an enquiry. Never throws — callers branch on the returned result.
 *
 * `trap` is the honeypot value: a field hidden from humans but filled in by
 * naive bots. A non-empty value is reported as success and silently dropped,
 * so the bot has no signal that it was rejected.
 */
export async function sendEnquiry(
  kind: "quote",
  params: QuoteEnquiry,
  trap?: string
): Promise<SendResult>
export async function sendEnquiry(
  kind: "quick",
  params: QuickEnquiry,
  trap?: string
): Promise<SendResult>
export async function sendEnquiry(
  kind: EnquiryKind,
  params: QuoteEnquiry | QuickEnquiry,
  trap?: string
): Promise<SendResult> {
  if (trap && trap.trim() !== "") return { ok: true }

  const missing = missingKeys(kind)
  if (missing.length > 0) {
    if (!warnedUnconfigured) {
      warnedUnconfigured = true
      // Surfaces the cause in the browser console; without it a misconfigured
      // deployment looks identical to a network failure.
      console.error(
        `[contact form] EmailJS is not configured — enquiries cannot be ` +
          `delivered. Missing at build time: ${missing.join(", ")}. ` +
          `These are baked in when the site is built, so set them and build again.`
      )
    }
    return { ok: false, reason: "unconfigured" }
  }

  let timer: ReturnType<typeof setTimeout> | undefined
  try {
    const timeout = new Promise<"timeout">((resolve) => {
      timer = setTimeout(() => resolve("timeout"), SEND_TIMEOUT_MS)
    })
    const outcome = await Promise.race([
      emailjs
        .send(SERVICE_ID!, templateFor(kind)!, { ...params }, PUBLIC_KEY!)
        .then(() => "sent" as const),
      timeout,
    ])
    return outcome === "timeout"
      ? { ok: false, reason: "timeout" }
      : { ok: true }
  } catch {
    return { ok: false, reason: "failed" }
  } finally {
    if (timer) clearTimeout(timer)
  }
}

/** Message shown to the visitor for each failure, all ending in the fallback
 *  address so an enquiry is never a dead end. */
export function failureMessage(reason: "unconfigured" | "failed" | "timeout") {
  switch (reason) {
    case "timeout":
      return "That took too long to send. Please check your connection, or email us at"
    case "unconfigured":
    case "failed":
    default:
      return "We couldn't send that request. Please email us at"
  }
}
