import { defineProject } from '../schema';

// Client work, live: the online store, listed apart from the company website (revax-addis.ts) at Kidus's request,
// 2026-12-31. Every claim is on the store's own public pages. Never written here: prices, order numbers or customers.
// Stills: captured 2026-12-31 from the public pages, chosen because they show no price.
export default defineProject({
  slug: "revax-store",
  title: "Revax Store",
  subtitle: "An Online Store for Cooling Equipment and Parts",
  summary: "The online store of Revax Addis: air conditioners, refrigeration, ventilation and the parts to install them, in English and Amharic.",
  category: "Online Store",
  tags: ["E-Commerce", "Air Conditioning", "Refrigeration", "Spare Parts", "Amharic"],
  year: "2026",
  status: "Production",
  kind: "client",
  industry: ["E-Commerce", "Heating & Cooling"],
  client: "Revax Addis",
  links: { live: "https://shop.revaxaddis.com" },
  cover: "/images/revax-store/screen-products-desktop.webp",
  gallery: [
    { src: "/images/revax-store/screen-products-desktop.webp", alt: "Revax store products page, with air conditioners and ventilation units in a grid beside the filters", kind: "screen", width: 1600, height: 1000, reviewed: true },
    { src: "/images/revax-store/screen-home-desktop.webp", alt: "Revax store home page: Cool rooms, delivered and installed", kind: "screen", width: 1600, height: 1000, reviewed: true },
    { src: "/images/revax-store/screen-refrigeration-desktop.webp", alt: "Revax store refrigeration page, with cold rooms, compressors and water coolers", kind: "screen", width: 1600, height: 1000, reviewed: true },
    { src: "/images/revax-store/screen-service-desktop.webp", alt: "Revax store form for booking a repair, a maintenance visit or an installation", kind: "screen", width: 1600, height: 1000, reviewed: true },
    { src: "/images/revax-store/screen-products-mobile.webp", alt: "Revax store products page on a phone", kind: "screen", width: 780, height: 1688, reviewed: true },
    { src: "/images/revax-store/screen-home-mobile.webp", alt: "Revax store home page on a phone", kind: "screen", width: 780, height: 1688, reviewed: true },
  ],
  description: "Revax sells the equipment it installs. We designed and built its online store, where customers choose air conditioners, refrigeration and parts, place an order, and get a call from the Revax team to confirm it.",
  need: "Cooling equipment is hard to choose online: the right unit depends on the room, and most parts come in many sizes. Revax needed a store that helps people find the right one and still leaves its team the last word on each order.",
  delivered: "We delivered a store that sorts equipment by type, by place and by cooling size, lets customers compare units, and passes each order to the Revax team to confirm. Customers can also request a quotation for a project or book a service visit.",
  features: [
    { title: "Shop by Place", description: "Homes, offices, hotels, shops, clinics and server rooms each lead to the equipment that suits them." },
    { title: "Compare Before You Choose", description: "Customers put units side by side and filter by cooling size." },
    { title: "Confirmed by a Person", description: "The Revax team calls to confirm each order and its price." },
    { title: "Book a Service Visit", description: "Repairs, maintenance and installations are booked on the same site." },
  ],
});
