import { defineProject } from '../schema';

export default defineProject({
  slug: "eventology",
  title: "Eventology",
  subtitle: "Event Ticketing and Check-In, in Development",
  summary: "An event platform for Addis Ababa, in English and Amharic, still in development. Guests will register in a few taps and carry a QR ticket, and organizers will check them in at the door.",
  category: "Ticketing",
  tags: ["Ticketing", "Event Check-In", "Bilingual", "Mobile"],
  year: "2026",
  status: "Coming Soon",
  kind: "client",
  industry: ["Events"],
  // Off the site until it is finished (Kidus, 2026-12-26). Its old URLs go to /work (PARKED in next.config.ts).
  visibility: 'hide',
  links: {},
  gallery: [],
  description: "Eventology is still in development and has not launched. It will help people in Addis Ababa find events, register and get a proper ticket, and let organizers run their guest list and door check-in from one place.",
  need: "Many events in Addis are promoted on social media and messaging apps, with sign-ups in spreadsheets and paper lists at the door. Organizers can't see who is coming, guests have no proper ticket, and it is hard to tell a real event from a fake one.",
  delivered: "An event platform for Addis Ababa, in English and Amharic. Attendees will find events by category, date and sub-city, register in a few taps and get a QR ticket that opens even offline. Organizers will set up ticket types, manage their guest list, scan tickets at the door and see how each event performs. Payments, reminders and a companion mobile app switch on at launch.",
  features: [
    { title: "Tickets That Work Offline", description: "Every guest gets a QR ticket that opens even without internet at the venue gate." },
    { title: "Quick Check-In at the Door", description: "Organizers scan tickets with a phone camera, and a live counter shows who has arrived." },
    { title: "No Overbooking", description: "Seats are held as people register, and when someone cancels, the next person on the waitlist gets the spot." },
    { title: "Events Guests Can Trust", description: "Admins review every event before it goes live and verify the organizers behind them." },
  ],
});
