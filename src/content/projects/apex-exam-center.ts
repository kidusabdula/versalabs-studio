import { defineProject } from '../schema';

// Client work, live. Every claim is on the client's own public site. Never written here: fees, prices, payment terms,
// student names or anything from the signed-in side.
// Stills: captured 2026-12-25 from the public pages.
export default defineProject({
  slug: "apex-exam-center",
  title: "Apex Exam Center",
  subtitle: "Find the Right Exam, Book It, Prepare for It",
  summary: "The website and online learning platform of a certified test centre in Addis Ababa: exam guidance, live preparation courses and a place for students to study.",
  category: "Website and Learning Platform",
  tags: ["Education", "Exams", "Online Courses", "Website"],
  year: "2026",
  status: "Production",
  kind: "client",
  industry: ["Education"],
  client: "Apex Exam Center",
  links: { live: "https://apex.versalabs-studio.com" },
  cover: "/images/apex-exam-center/screen-home-desktop.webp",
  gallery: [
    { src: "/images/apex-exam-center/screen-home-desktop.webp", alt: "Apex Exam Center home page: Book your exam, choose Apex, beside a photo of the exam room", kind: "screen", width: 1600, height: 1000, reviewed: true },
    { src: "/images/apex-exam-center/screen-exams-desktop.webp", alt: "Apex Exam Center exams page: the exams taken at the centre and where to book each one", kind: "screen", width: 1600, height: 1000, reviewed: true },
    { src: "/images/apex-exam-center/screen-oet-desktop.webp", alt: "Apex Exam Center live online OET preparation course for doctors", kind: "screen", width: 1600, height: 1000, reviewed: true },
    { src: "/images/apex-exam-center/screen-home-mobile.webp", alt: "Apex Exam Center home page on a phone", kind: "screen", width: 780, height: 1688, reviewed: true },
  ],
  description: "Apex Exam Center is a Prometric-certified test centre in Megenagna, Addis Ababa. We designed and built its website and its online learning platform, so a candidate can find the right exam, book it in the right place and prepare for it with live classes.",
  need: "Candidates for OET, LanguageCert and the Saudi skills exams need clear answers before they pay: which exam, where to book it, what to bring and how to prepare. The centre also teaches live online courses, and its students needed one place to follow them.",
  delivered: "We delivered a website that explains each exam in plain words and sends candidates to the official booking site, choosing Apex as their centre. Behind a sign-in, students follow their live preparation courses online.",
  features: [
    { title: "Every Exam, Explained", description: "Who each exam is for, where to book it, and what to know before the day." },
    { title: "Live Preparation Courses", description: "Online OET preparation for doctors and for nurses, taught live by Apex." },
    { title: "A Place to Study", description: "Students sign in to follow their course from any device." },
    { title: "Easy to Reach", description: "Directions, opening hours and an enquiry form on every phone." },
  ],
});
