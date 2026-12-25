import { defineProject } from '../schema';

// Client work, live. Every claim is on the client's own public sites. Never written here: prices, fees, the client's
// own customers, or its project photos and case studies, which are not approved for use yet.
// Stills: captured 2026-12-25 from the public pages.
export default defineProject({
  slug: "revax-addis",
  title: "Revax Addis",
  subtitle: "A Company Site and an Online Store for Cooling",
  summary: "The company website and online store of an air conditioning and refrigeration company in Addis Ababa, in English and Amharic.",
  category: "Website and Online Store",
  tags: ["E-Commerce", "Air Conditioning", "Refrigeration", "Website", "Amharic"],
  year: "2026",
  status: "Production",
  kind: "client",
  industry: ["Heating & Cooling", "E-Commerce"],
  client: "Revax Addis",
  links: { live: "https://www.revaxaddis.com" },
  cover: "/images/revax-addis/screen-home-desktop.webp",
  gallery: [
    { src: "/images/revax-addis/screen-home-desktop.webp", alt: "Revax Addis home page: Air you can count on, over a photo of a glass building", kind: "screen", width: 1600, height: 1000, reviewed: true },
    { src: "/images/revax-addis/screen-services-desktop.webp", alt: "Revax Addis services page: One team for the whole life of a system", kind: "screen", width: 1600, height: 1000, reviewed: true },
    { src: "/images/revax-addis/screen-shop-desktop.webp", alt: "Revax Addis online store for air conditioners, refrigeration and parts", kind: "screen", width: 1600, height: 1000, reviewed: true },
    { src: "/images/revax-addis/screen-home-mobile.webp", alt: "Revax Addis home page on a phone", kind: "screen", width: 780, height: 1688, reviewed: true },
    { src: "/images/revax-addis/screen-shop-mobile.webp", alt: "Revax Addis online store on a phone", kind: "screen", width: 780, height: 1688, reviewed: true },
  ],
  description: "Revax has supplied and serviced air conditioning and refrigeration in Addis Ababa since 2010. We designed and built its company website and its online store, in English and Amharic, so customers can see what Revax does, find equipment and parts, and ask for a quotation.",
  need: "Revax sells equipment and parts, and installs and services them, for homes, shops and industry. Customers needed to see that whole range online, and to ask for a quotation or a service visit without having to call first.",
  delivered: "We delivered two sites that work as one: a company website that explains the services, and a store that lists air conditioners, refrigeration equipment and parts. Both work in English and Amharic and are quick on a phone.",
  features: [
    { title: "One Company, Two Sites", description: "The company site explains the work, the store sells the equipment, and each leads to the other." },
    { title: "Ask for a Quotation", description: "Customers send what they need and get a quotation back, or book a service visit." },
    { title: "English and Amharic", description: "Both sites read naturally in both languages, one tap apart." },
  ],
});
