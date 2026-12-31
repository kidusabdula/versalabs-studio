import type { Service } from './services';

// The pages people land on from a search or a message: one offer each, said the way a shop owner would search for it.
// /online-stores leads (Kidus, 2026-12-31). Nothing here gives a price or a delivery time, and every claim is something
// a project on this site already does (docs/05-CONTENT-TONE-GUIDE.md).

export interface Offer {
  path: string;
  // The service on /services this page belongs to; its examples and benefits are used here too.
  service: Service['id'];
  title: string;
  description: string;
  heading: string;
  intro: string;
  // How it reads in "I'm interested in ...".
  about: string;
  reasons: { heading: string; items: { title: string; text: string }[] };
  proof: { heading: string; intro: string; slugs: string[] };
  questions: { question: string; answer: string }[];
  closing: { title: string; text: string; show: string };
}

export const OFFERS = {
  'online-stores': {
    path: '/online-stores',
    service: 'ecommerce',
    title: 'Online Store Development in Ethiopia',
    description:
      'We design and build online stores for businesses in Addis Ababa and across Ethiopia: your products and prices online, orders from any phone, local payment or cash on delivery.',
    heading: 'Your Shop, Open Online',
    intro:
      'We build online stores for businesses in Ethiopia. Customers see your products and prices, order from their phone, and pay the way you choose.',
    about: 'an online store',
    reasons: {
      heading: 'Still Selling Through Chat?',
      items: [
        { title: 'One Link to Share', text: 'Post your store in your Telegram channel, Instagram or TikTok. Customers find every product in one place.' },
        { title: 'Fewer Repeated Questions', text: 'Photos, prices, sizes and delivery details are on the page, so customers arrive ready to order.' },
        { title: 'Orders You Can Follow', text: 'Each order arrives complete, with the items, the name and the phone number, instead of getting lost in messages.' },
        { title: 'Paid Your Way', text: 'Take payment online in birr, take cash on delivery, or call to confirm before anyone pays.' },
      ],
    },
    proof: {
      heading: 'Stores We Have Built',
      intro: 'Cooling equipment, printing, food and electronics: each one sells in its own way.',
      slugs: ['revax-store', 'printonline-et', 'tamem-kitfo', 'oskaz-ecommerce'],
    },
    questions: [
      { question: 'How much does an online store cost?', answer: 'It depends on how many products you have, how customers pay and how you deliver. Send us a message about your business, and we agree on the work and the price with you before anything starts.' },
      { question: 'Can customers pay online in Ethiopia?', answer: 'Yes. Customers of PrintOnline.et, a store we built, pay in birr through Chapa. You can also take cash on delivery, or confirm each order by phone first.' },
      { question: 'I already sell on Telegram and Instagram. Do I need a store?', answer: 'Keep them. They bring people in, and the store gives those people one place to see everything and order. You share the link in your posts and your bio.' },
      { question: 'Can the store be in Amharic?', answer: 'Yes. We have built sites in English and Amharic where customers choose the language they prefer.' },
      { question: 'Can I change products and prices myself?', answer: 'Yes. You get a private area to add products and change prices and photos, and we show your team how to use it.' },
      { question: 'What do you need from me to start?', answer: 'A list of what you sell, your prices, photos if you have them, your logo, and how you deliver. If something is missing, we can start with what you have.' },
    ],
    closing: { title: 'Tell Us What You Sell', text: 'Send a message with your shop’s name or a link to your page. We’ll reply with what your store could look like.', show: 'printonline-et' },
  },
  websites: {
    path: '/websites',
    service: 'website',
    title: 'Website Design in Addis Ababa, Ethiopia',
    description:
      'We design and build websites for companies, schools, exporters and events in Addis Ababa and across Ethiopia, in English and Amharic, easy to use on a phone and easy to find on Google.',
    heading: 'A Website People Trust',
    intro:
      'We design and build websites for companies in Ethiopia. Customers see who you are, what you offer and how to reach you, on any phone.',
    about: 'a website',
    reasons: {
      heading: 'What Your Website Should Do',
      items: [
        { title: 'Show You Are Real', text: 'New customers look you up before they call. A clear website answers their first questions.' },
        { title: 'Bring People to You', text: 'Pages are written and built so Google can read them, with call, WhatsApp and Telegram buttons where people need them.' },
        { title: 'Work on Every Phone', text: 'Pages are light and easy to read on a small screen and a slow connection.' },
        { title: 'Stay Up to Date', text: 'Your team can change words, photos and news without calling us.' },
      ],
    },
    proof: {
      heading: 'Websites We Have Built',
      intro: 'An exam centre, an exporter, a cooling company and an NGO, each in its own colours.',
      slugs: ['apex-exam-center', 'revax-export', 'revax-addis', 'live-addis'],
    },
    questions: [
      { question: 'How much does a website cost?', answer: 'It depends on how many pages you need and what visitors should be able to do. Send us a message, and we agree on the work and the price with you before anything starts.' },
      { question: 'Can the website be in Amharic and English?', answer: 'Yes. We have built sites in both languages, where visitors choose the one they prefer.' },
      { question: 'Will people find it on Google?', answer: 'We build every page so Google can read it, and give each one a clear title and description. Nobody can promise a position in the results, but those are the parts you control.' },
      { question: 'Can we update it ourselves?', answer: 'Yes, where you need it. We set up a private area for the parts you change often and show your team how to use it.' },
      { question: 'We have an old website. Can you redo it?', answer: 'Yes. Send us the link. We keep what works, and your old addresses can lead to the new pages.' },
    ],
    closing: { title: 'Tell Us About Your Business', text: 'Send a message with your business name, or a link to the website you have now. We’ll reply with how we would approach it.', show: 'apex-exam-center' },
  },
} satisfies Record<string, Offer>;
