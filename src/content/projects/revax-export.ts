import { defineProject } from '../schema';

// Client work, live. Separate from revax-addis (Kidus, 2026-12-31). Never written here: prices, fees, a founding date or
// years of exporting, countries it has shipped to, certificates, or that the pictures are the company's own (they are
// stock photos).
// Stills: captured 2026-12-31 from the public pages.
export default defineProject({
  slug: "revax-export",
  title: "Revax Export",
  subtitle: "An Export Website for Ethiopian Crops",
  summary: "The export website of Revaxaddis Trading PLC: Ethiopian oilseeds, pulses and green coffee, for buyers abroad.",
  category: "Export Website",
  tags: ["Export", "Trade", "Agriculture", "Coffee", "Website"],
  year: "2026",
  status: "Production",
  kind: "client",
  industry: ["Import & Trade"],
  client: "Revaxaddis Trading PLC",
  links: { live: "https://export.revaxaddis.com" },
  cover: "/images/revax-export/screen-home-desktop.webp",
  gallery: [
    { src: "/images/revax-export/screen-home-desktop.webp", alt: "Revax Export home page: From Ethiopia's farms to your port, beside bowls of seeds, beans and coffee", kind: "screen", width: 1600, height: 1000, reviewed: true },
    { src: "/images/revax-export/screen-coffee-desktop.webp", alt: "Revax Export page for Sidama green coffee, with a button to request a quotation", kind: "screen", width: 1600, height: 1000, reviewed: true },
    { src: "/images/revax-export/screen-logistics-desktop.webp", alt: "Revax Export logistics page: From the highlands to the Red Sea", kind: "screen", width: 1600, height: 1000, reviewed: true },
    { src: "/images/revax-export/screen-home-mobile.webp", alt: "Revax Export home page on a phone", kind: "screen", width: 780, height: 1688, reviewed: true },
    { src: "/images/revax-export/screen-coffee-mobile.webp", alt: "Revax Export coffee page on a phone, with WhatsApp and quotation buttons", kind: "screen", width: 780, height: 1688, reviewed: true },
  ],
  description: "Revaxaddis Trading PLC exports Ethiopian oilseeds, pulses and green coffee. We designed and built its export website, where buyers abroad can look through the crops, read the details of each one and ask for a price.",
  need: "A buyer in another country can't visit the office or look at the goods first. They need to see what is on offer, how it is graded and packed and how it travels, and then have an easy way to ask for a price.",
  delivered: "We delivered a website that gives every crop its own page, explains how orders are prepared and shipped, and puts a quotation request within reach on every page. The company's team can update the products, words and pictures without us.",
  features: [
    { title: "A Page for Every Crop", description: "Each product shows its origin, grades and packaging, so a buyer knows what to ask for." },
    { title: "Ask for a Quotation", description: "Buyers send the product and quantity they need through a short form, or write on WhatsApp." },
    { title: "The Journey Explained", description: "Buyers can follow how an order is sourced, prepared, documented and shipped through the Port of Djibouti." },
    { title: "Run by Their Own Team", description: "Staff answer requests and update the site themselves, in one private area." },
  ],
});
