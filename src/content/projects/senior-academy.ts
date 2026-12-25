import { defineProject } from '../schema';

// Client work. Every claim is on the app's own public pages. Rules from its repo: only the name Senior Academy appears
// (no other names, handles or links), no fees or figures about its business, no students' details. The app is
// independent: never imply a link to the Ministry of Education or the exams agency.
// Pictures: the app's own Play Store set, made for publication. `mockup-<name>` is the phone cut out of its picture.
// The student in them is made up.
export default defineProject({
  slug: "senior-academy",
  title: "Senior Academy",
  subtitle: "Grade 12 Exam Preparation That Works Offline",
  summary: "A study app for grade 12 students getting ready for the Ethiopian university entrance exam: notes, past papers, practice exams, games and contests, even without internet.",
  category: "Learning App",
  tags: ["Education", "Exam Preparation", "Mobile App", "Offline", "Amharic"],
  year: "2026",
  status: "Production",
  kind: "client",
  industry: ["Education"],
  client: "Senior Academy",
  links: { live: "https://academy.versalabs-studio.com" },
  cover: "/images/senior-academy/mockup-home.webp",
  gallery: [
    { src: "/images/senior-academy/mockup-home.webp", alt: "Senior Academy home screen on a phone: days left to the entrance exam, and exams, flash cards and games to start from", kind: "mockup", width: 720, height: 1224, reviewed: true },
    { src: "/images/senior-academy/mockup-games.webp", alt: "Senior Academy games on a phone: Lightning Quiz, Survival, and Spin and Answer", kind: "mockup", width: 720, height: 1224, reviewed: true },
    { src: "/images/senior-academy/mockup-podium.webp", alt: "Senior Academy Podium on a phone: challenge a friend, and the students with the most stars", kind: "mockup", width: 720, height: 1224, reviewed: true },
    { src: "/images/senior-academy/mockup-store-home.webp", alt: "Senior Academy store picture: studying without internet", kind: "mockup", width: 810, height: 1440, reviewed: true },
    { src: "/images/senior-academy/mockup-store-exam.webp", alt: "Senior Academy store picture: practising past exams on the real clock", kind: "mockup", width: 810, height: 1440, reviewed: true },
    { src: "/images/senior-academy/mockup-store-notes.webp", alt: "Senior Academy store picture: notes for each unit", kind: "mockup", width: 810, height: 1440, reviewed: true },
    { src: "/images/senior-academy/mockup-store-lesson.webp", alt: "Senior Academy store picture: an animated lesson", kind: "mockup", width: 810, height: 1440, reviewed: true },
    { src: "/images/senior-academy/mockup-store-games.webp", alt: "Senior Academy store picture: learning games", kind: "mockup", width: 810, height: 1440, reviewed: true },
    { src: "/images/senior-academy/mockup-store-podium.webp", alt: "Senior Academy store picture: contests between students", kind: "mockup", width: 810, height: 1440, reviewed: true },
  ],
  description: "Senior Academy helps grade 12 students prepare for the Ethiopian university entrance exam. Notes, past papers, practice exams, games and live contests sit in one app, on a phone or on the web, and a student can keep studying with no internet.",
  need: "Grade 12 students study from scattered notes and photocopied past papers, often on a shared phone with little data. They needed everything for the entrance exam in one place, and it had to work without a connection.",
  delivered: "We designed and built the Senior Academy app for phones and the web. It covers the natural and social streams, with notes for almost 200 units from grades 9 to 12, past national papers timed like the real exam, unit exams, flash cards, games and live contests, in English and Amharic.",
  features: [
    { title: "Study Without Internet", description: "Notes and exams stay on the phone, so a lost connection never stops a student." },
    { title: "Past Papers on the Real Clock", description: "National exams from past years, timed the way the real one is, with every answer marked." },
    { title: "Games and Contests", description: "Quick quizzes, challenges between friends and live contests turn revision into something to come back to." },
    { title: "Notes for Every Grade", description: "Almost 200 units across grades 9 to 12, with animated lessons for the hard parts." },
  ],
});
