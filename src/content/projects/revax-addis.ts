import { defineProject } from '../schema';

// Client work, live: the company website. The online store (revax-store.ts) and the export business (revax-export.ts)
// are their own entries. Every claim is on the client's own public site. Never written here: prices, fees, the client's
// own customers, or its project photos and case studies, which are not approved for use yet.
// Stills: captured 2026-12-31 from the public pages.
export default defineProject({
  slug: "revax-addis",
  title: "Revax Addis",
  subtitle: "A Company Website for a Cooling Business",
  summary: "The company website of an air conditioning and refrigeration business in Addis Ababa, in English and Amharic.",
  category: "Company Website",
  tags: ["Website", "Air Conditioning", "Refrigeration", "Amharic", "Quotation Requests"],
  year: "2026",
  status: "Production",
  kind: "client",
  industry: ["Heating & Cooling"],
  client: "Revax Addis",
  links: { live: "https://www.revaxaddis.com" },
  cover: "/images/revax-addis/screen-home-desktop.webp",
  gallery: [
    { src: "/images/revax-addis/screen-home-desktop.webp", alt: "Revax Addis home page: Air you can count on, over a photo of a glass building", kind: "screen", width: 1600, height: 1000, reviewed: true },
    { src: "/images/revax-addis/screen-services-desktop.webp", alt: "Revax Addis services page: One team for the whole life of a system", kind: "screen", width: 1600, height: 1000, reviewed: true },
    { src: "/images/revax-addis/screen-home-mobile.webp", alt: "Revax Addis home page on a phone", kind: "screen", width: 780, height: 1688, reviewed: true },
    { src: "/images/revax-addis/screen-services-mobile.webp", alt: "Revax Addis services page on a phone", kind: "screen", width: 780, height: 1688, reviewed: true },
  ],
  description: "Revax has supplied and serviced air conditioning and refrigeration in Addis Ababa since 2010. We designed and built its company website, in English and Amharic, so customers can see everything Revax does and ask for a quotation.",
  need: "Revax installs, services and supplies cooling, ventilation and refrigeration for whole buildings. Customers needed to see that range in one place, and to ask for a quotation or a service visit without having to call first.",
  delivered: "We delivered a company website that explains each service in plain words, leads to a quotation request, and hands over to the Revax store when a customer wants equipment. It works in English and Amharic and on any phone.",
  features: [
    { title: "Every Service Explained", description: "Air conditioning, ventilation, refrigeration, heat pumps and maintenance, each described for the person who has to choose." },
    { title: "Ask for a Quotation", description: "Customers describe the project and Revax plans a site survey and a quotation." },
    { title: "English and Amharic", description: "The site reads naturally in both languages, one tap apart." },
  ],
});
