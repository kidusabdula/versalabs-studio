import type { Metadata } from "next";
import { Mona_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingChat from "@/components/layout/FloatingChat";
import JsonLd from "@/components/case-study/JsonLd";
import { SITE_URL, SITE_NAME, DEFAULT_DESCRIPTION, DEFAULT_OG_IMAGE, CONTACT_EMAIL } from "@/lib/site";
import { GITHUB_KIDUS, LINKEDIN_COMPANY, LINKEDIN_KIDUS, PHONE, TELEGRAM_CHANNEL, TELEGRAM_URL } from "@/lib/contact-links";

// display "optional": the fonts are preloaded, and a preloaded optional font is
// either ready for the first paint or not used on that page view, so it never
// swaps in afterwards. A swap reflowed the home hero (it sizes to its text) and
// pushed the products below it: a layout shift Lighthouse traced to "Web font
// loaded". The fallbacks are metric-matched Arial, so a missed font only looks
// slightly plainer on a slow first visit; later pages have it cached.
//
// One variable family, so one file whatever weights and widths the pages use: Mona Sans, set wide and heavy in headings.
// Every font file starts before the first paint and Lighthouse counts it toward the mobile LCP, so a second family has
// to earn its place.
const mona = Mona_Sans({
  variable: "--font-mona",
  subsets: ["latin"],
  axes: ["wdth"],
  display: "optional",
});

// Applies a saved theme before the first paint (src/components/layout/ThemeToggle.tsx). With nothing saved the page
// stays dark, from data-theme on <html> below. Wrapped in try because storage can be blocked.
const THEME_SCRIPT = `try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;

const DEFAULT_TITLE = `Business Software and Custom Systems in Ethiopia | ${SITE_NAME}`;

// Pages override title, description, canonical and social cards through
// pageMetadata() in src/lib/site.ts; these are the home page and fallbacks.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: DEFAULT_TITLE, template: `%s | ${SITE_NAME}` },
  description: DEFAULT_DESCRIPTION,
  applicationName: SITE_NAME,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "en_US",
    url: "/",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE.url],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // suppressHydrationWarning: THEME_SCRIPT may change data-theme on <html> before React hydrates; nothing else differs.
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${mona.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground font-sans">
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Organization",
            "@id": `${SITE_URL}/#organization`,
            name: SITE_NAME,
            url: SITE_URL,
            logo: `${SITE_URL}/versalabs-logo.png`,
            description: DEFAULT_DESCRIPTION,
            email: CONTACT_EMAIL,
            telephone: PHONE.display,
            sameAs: [LINKEDIN_COMPANY, TELEGRAM_CHANNEL],
            founder: { "@type": "Person", name: "Kidus Abdula", sameAs: [LINKEDIN_KIDUS, GITHUB_KIDUS, TELEGRAM_URL] },
            contactPoint: {
              "@type": "ContactPoint",
              contactType: "sales",
              telephone: PHONE.display,
              email: CONTACT_EMAIL,
              availableLanguage: ["en", "am"],
            },
            areaServed: { "@type": "Country", name: "Ethiopia" },
            foundingDate: "2023",
            address: { "@type": "PostalAddress", addressLocality: "Addis Ababa", addressCountry: "ET" },
          }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-foreground focus:px-4 focus:py-2 focus:text-[14px] focus:font-medium focus:text-background"
        >
          Skip to content
        </a>
        <Navbar />
        <Analytics />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <FloatingChat />
        {process.env.NEXT_PUBLIC_GA_ID && (
          <>
            <script
              async
              src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`}
            />
            <script
              dangerouslySetInnerHTML={{
                __html: `
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', '${process.env.NEXT_PUBLIC_GA_ID}');
                `,
              }}
            />
          </>
        )}
      </body>
    </html>
  );
}
