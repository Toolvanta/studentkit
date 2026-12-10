import type { SiteConfig } from "#shared/seo";

// Project #23 · Everyday, Student & Urdu · local: http://localhost:4190
// Set ready: true on a tool once it is built; only ready tools go in the menu and sitemap.
export const site: SiteConfig = {
  name: "Student Tools",
  tagline: "Free Student Tools tools that run in your browser",
  description: "Student Tools for school, college and university students: CGPA calculator per university, Marks to percentage calculator, IELTS band score calculator, PTE score calculator, Urdu typing speed test, Attendance percentage calculator, Grade needed calculator, Physics unit converter for students, Entry test countdown, Government typing test, Kids' typing practice, MDCAT/ECAT merit calculator, GPA to percentage converter (HEC), Exam countdown and revision planner, Study timetable generator. Free tools that run in your browser — your files never leave your device.",
  url: "https://toolvanta-studentkit.netlify.app",
  theme: { accent: "#ea7b92" },
  tools: [
    { slug: "", name: "CGPA calculator per university", description: "CGPA calculator per university — Each university's grading. Free, private and works in your browser; nothing is uploaded." },
    { slug: "marks-to-percentage-calculator", name: "Marks to percentage calculator", description: "Marks to percentage calculator — Board-wise. Free, private and works in your browser; nothing is uploaded." },
    { slug: "ielts-band-score-calculator", name: "IELTS band score calculator", description: "IELTS band score calculator — Overall band from sections. Free, private and works in your browser; nothing is uploaded." },
    { slug: "pte-score-calculator", name: "PTE score calculator", description: "PTE score calculator — Overall from sections. Free, private and works in your browser; nothing is uploaded." },
    { slug: "urdu-typing-speed-test", name: "Urdu typing speed test", description: "Urdu typing speed test — WPM in Urdu. Free, private and works in your browser; nothing is uploaded." },
    { slug: "attendance-percentage-calculator", name: "Attendance percentage calculator", description: "Attendance percentage calculator — How many classes you can miss. Free, private and works in your browser; nothing is uploaded." },
    { slug: "grade-needed-calculator", name: "Grade needed calculator", description: "Grade needed calculator — Score needed on the final. Free, private and works in your browser; nothing is uploaded." },
    { slug: "physics-unit-converter-for-students", name: "Physics unit converter for students", description: "Physics unit converter for students — With formulas. Free, private and works in your browser; nothing is uploaded." },
    { slug: "entry-test-countdown", name: "Entry test countdown", description: "Entry test countdown — MDCAT/ECAT/NUST dates. Free, private and works in your browser; nothing is uploaded." },
    { slug: "government-typing-test", name: "Government typing test", description: "Government typing test — Speed and accuracy. Free, private and works in your browser; nothing is uploaded." },
    { slug: "kids-typing-practice", name: "Kids' typing practice", description: "Kids' typing practice — Games for kids. Free, private and works in your browser; nothing is uploaded." },
    { slug: "mdcat-ecat-merit-calculator", name: "MDCAT/ECAT merit calculator", description: "MDCAT/ECAT merit calculator — Aggregate per university formula. Free, private and works in your browser; nothing is uploaded." },
    { slug: "gpa-to-percentage-converter-hec", name: "GPA to percentage converter (HEC)", description: "GPA to percentage converter (HEC) — HEC formula. Free, private and works in your browser; nothing is uploaded." },
    { slug: "exam-countdown-and-revision-planner", name: "Exam countdown and revision planner", description: "Exam countdown and revision planner — Days left and topics per day. Free, private and works in your browser; nothing is uploaded." },
    { slug: "study-timetable-generator", name: "Study timetable generator", description: "Study timetable generator — Weekly plan from subjects. Free, private and works in your browser; nothing is uploaded." },
  ],
};
