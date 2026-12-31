// Every way to reach us, in one place: the buttons, the footer, the contact page and the search data all read from here.
// Kidus asked for his own number and profiles on the site (2026-12-31).
export const PHONE = { display: '+251 933 019 585', href: 'tel:+251933019585' };
const WHATSAPP_NUMBER = '251933019585';
const TELEGRAM_USER = 'kidusabdula';

export const LINKEDIN_COMPANY = 'https://www.linkedin.com/company/versalabs-studio';
export const LINKEDIN_KIDUS = 'https://www.linkedin.com/in/kidus-abdula-194382199';
export const GITHUB_KIDUS = 'https://github.com/kidusabdula';
export const TELEGRAM_URL = `https://t.me/${TELEGRAM_USER}`;
// Our public channel, for following along. The Telegram buttons open a chat with Kidus instead.
export const TELEGRAM_CHANNEL = 'https://t.me/versalabs_studio';

// The chat opens with this already typed; the visitor can change it before sending. It names what they were looking at.
export function chatMessage(about?: string): string {
  return about ? `Hello VersaLabs, I'm interested in ${about}.` : "Hello VersaLabs, I'd like to talk about a project.";
}
export const whatsappLink = (about?: string) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(chatMessage(about))}`;
export const telegramLink = (about?: string) => `${TELEGRAM_URL}?text=${encodeURIComponent(chatMessage(about))}`;
