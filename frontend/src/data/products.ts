import type { Product } from "@/types";

// Unsplash images are requested at 600px square-cropped — matches the card thumbnails.
const img = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=600&q=80`;

export const products: Product[] = [
  { id: "1", title: "Notebooks & Journals", slug: "notebooks-journals", description: "Premium branded notebooks and planners for everyday professionals.", imagePath: img("photo-1620287920810-3f5b9746380c"), category: "stationery" },
  { id: "2", title: "Tech Accessories", slug: "tech-accessories", description: "Branded USB drives, chargers, earbuds, and more.", imagePath: img("photo-1505740420928-5e560c06d30e"), category: "tech" },
  { id: "3", title: "Apparel & Clothing", slug: "apparel-clothing", description: "Custom T-shirts, hoodies, polos, and corporate wear.", imagePath: img("photo-1521572163474-6864f9cf17ab"), category: "apparel" },
  { id: "4", title: "Drinkware", slug: "drinkware", description: "Branded mugs, tumblers, water bottles, and flasks.", imagePath: img("photo-1616241673111-508b4662c707"), category: "drinkware" },
  { id: "5", title: "Bags & Totes", slug: "bags-totes", description: "Eco-friendly and premium branded bags for every occasion.", imagePath: img("photo-1544816155-12df9643f363"), category: "bags" },
  { id: "6", title: "Desk Accessories", slug: "desk-accessories", description: "Organizers, pen sets, mouse pads, and desk essentials.", imagePath: img("photo-1644463589256-02679b9c0767"), category: "stationery" },
  { id: "7", title: "Luxury Hampers", slug: "luxury-hampers", description: "Curated gourmet and lifestyle hampers for premium recipients.", imagePath: img("photo-1773450970959-cef81e9b1053"), category: "hampers" },
  { id: "8", title: "Wellness Products", slug: "wellness-products", description: "Self-care kits, aromatherapy, and mindfulness gifts.", imagePath: img("photo-1620733723572-11c53f73a416"), category: "hampers" },
  { id: "9", title: "Eco & Sustainable", slug: "eco-sustainable", description: "Bamboo, recycled, and planet-friendly branded merchandise.", imagePath: img("photo-1557687790-902ede7ab58c"), category: "eco" },
  { id: "10", title: "Confectionery & Food", slug: "confectionery-food", description: "Artisan chocolates, branded sweet boxes, and gourmet treats.", imagePath: img("photo-1481391319762-47dff72954d9"), category: "hampers" },
  { id: "11", title: "Office Stationery", slug: "office-stationery", description: "Branded pens, sticky notes, and stationery sets.", imagePath: img("photo-1559312171-dd6390da4fa8"), category: "stationery" },
  { id: "12", title: "Award Trophies", slug: "award-trophies", description: "Custom acrylic, metal, and crystal awards for recognition.", imagePath: img("photo-1677640724372-adb865d29aa8"), category: "awards" },
  { id: "13", title: "Calendars & Planners", slug: "calendars-planners", description: "Custom branded desk and wall calendars for the year ahead.", imagePath: img("photo-1435527173128-983b87201f4d"), category: "stationery" },
  { id: "14", title: "Sports & Outdoor", slug: "sports-outdoor", description: "Branded fitness gear, caps, and outdoor accessories.", imagePath: img("photo-1576678927484-cc907957088c"), category: "apparel" },
  { id: "15", title: "Packaging & Boxes", slug: "packaging-boxes", description: "Custom gift boxes, ribbons, wrapping, and packaging solutions.", imagePath: img("photo-1510284876186-b1a84b94418f"), category: "packaging" },
  { id: "16", title: "Digital Gifting", slug: "digital-gifting", description: "E-vouchers, gift cards, and curated digital experiences.", imagePath: img("photo-1545785028-23ee5937cf69"), category: "digital" },
  { id: "17", title: "Festive Special Gifts", slug: "festive-special", description: "Diwali, Christmas, Eid, and seasonal corporate gift collections.", imagePath: img("photo-1608755728617-aefab37d2edd"), category: "hampers" },
];
