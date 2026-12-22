export interface BotEntry {
  keywords: string[];
  response: string;
}

export const FALLBACK_RESPONSE =
  "I'm not sure about that — but I'd love to help! Please email us at design@duvi.in or call +91 88840 00789 and our team will assist you.";

export const botEntries: BotEntry[] = [
  {
    keywords: ["hello", "hi", "hey", "good morning", "good afternoon", "good evening", "greet", "start"],
    response:
      "Hello! Welcome to SDV Group 👋 We specialise in Corporate Gifting and Custom Uniforms & Apparel. How can I help you today? You can ask me about our services, location, printing capabilities, or how to get a quote.",
  },
  {
    keywords: ["location", "address", "where", "office", "bangalore", "bengaluru", "sudhama", "vasanthnagar", "find us", "visit"],
    response:
      "We are centrally located in Bangalore — our office is at #132, 1st Floor, “Kantha Court”, Lalbag Main Road, Sudhama Nagar. Feel free to reach out before visiting — call us at +91 88840 00789.",
  },
  {
    keywords: ["contact", "phone", "call", "email", "reach", "touch", "number", "mail", "write"],
    response:
      "You can reach us through:\n📞 Phone: +91 88840 00789\n📧 Email: design@duvi.in\n\nOur team typically responds within a few business hours.",
  },
  {
    keywords: ["uniform", "apparel", "school", "hospital", "hotel", "workwear", "industrial", "staff", "clothing", "wear", "garment"],
    response:
      "Our Custom Apparels & Uniforms division caters to a wide range of sectors — Schools, Hospitals, Hotels, and Industrial Workwear. We handle everything from design to delivery with in-house production for quality control. Want to discuss a specific requirement?",
  },
  {
    keywords: ["gift", "gifting", "corporate gift", "swag", "joiner", "new joiner", "luxury", "cxo", "welcome kit", "onboarding", "hamper", "merchandise", "merch"],
    response:
      "Our Corporate Gifting division covers:\n• Swag Packs & Branded Merchandise\n• New Joiner / Welcome Kits\n• Luxury CXO Gifting\n• Event & Conference Gifts\n• Curated Gift Boxes\n• Sustainable & Eco-friendly options\n\nAll fully customisable with your branding!",
  },
  {
    keywords: ["print", "printing", "digital", "screen", "sublimation", "moq", "minimum order", "in-house", "dtf", "embroidery"],
    response:
      "We have full in-house printing capabilities including Digital, Screen, and Sublimation printing — giving us tight quality control and fast turnaround. Best of all, we have no minimum order quantity (MOQ) on select items, making us ideal for both small and large runs.",
  },
  {
    keywords: ["service", "offer", "do you do", "division", "what do you", "capabilities", "specialis", "specialize", "verticals", "business"],
    response:
      "SDV Group operates two main divisions:\n\n1️⃣ Custom Apparels & Uniforms — for Schools, Hospitals, Hotels, and Industrial sectors.\n2️⃣ Corporate Gifting — Swag packs, New Joiner Kits, Luxury CXO gifts, and Event merchandise.\n\nWe also have in-house digital, screen, and sublimation printing with no MOQ on select items.",
  },
  {
    keywords: ["quote", "enquir", "order", "price", "cost", "how much", "pricing", "get started", "sample", "bulk", "procure"],
    response:
      "To get a custom quote, please use our Quote Request form on the website or reach us directly:\n📧 design@duvi.in\n📞 +91 88840 00789\n\nShare your requirements (product type, quantity, branding needs) and we'll get back to you promptly!",
  },
  {
    keywords: ["thank", "thanks", "appreciate", "great", "awesome", "perfect", "helpful", "bye", "goodbye"],
    response:
      "Thank you for connecting with SDV Group! 😊 If you have any more questions, feel free to ask anytime. Have a wonderful day!",
  },
];
