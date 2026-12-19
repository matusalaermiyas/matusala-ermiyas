import { ThemeSwitcher } from "./theme-switcher";
import { siteDescription, siteUrl } from "./site";

const links = [
  { label: "Email", href: "mailto:matusala.dev@gmail.com" },
  { label: "LinkedIn", href: "https://linkedin.com/in/matusala-ermiyas" },
];

const experience = [
  {
    role: "Flutter & Next.js Developer",
    company: "Adonia Solutions",
    period: "2024 — Present",
    items: [
      {
        title: "Ethiopian Calendar",
        text: "Web (Next.js) and mobile calendar with date conversion, holidays and localized tools, used by 500k+ active users.",
      },
      {
        title: "Plume PDF Module",
        text: "Flutter drag-and-drop builder for customizable medical prescription layouts across multiple document formats.",
      },
    ],
  },
  {
    role: "Mobile & Full-Stack Developer",
    company: "Techna Teams",
    period: "2024",
    items: [
      {
        title: "E-commerce platform",
        text: "Web (React, Laravel) and mobile marketplace with secure payment gateways and admin workflows.",
      },
    ],
  },
  {
    role: "Mobile Developer",
    company: "GebeyaX",
    period: "2024",
    items: [
      {
        title: "Construction marketplace",
        text: "Vendor–customer mobile apps for construction materials, sharing code across apps with Melos.",
      },
    ],
  },
  {
    role: "Mobile Developer",
    company: "Hawi Software Solutions",
    period: "2022 — 2024",
    items: [
      {
        title: "Harambee e-Students",
        text: "Student portal for academic and financial records, used daily by thousands of students.",
      },
      {
        title: "Harambee Executives",
        text: "Executive dashboard with real-time academic and financial insights.",
      },
      {
        title: "Kuush Records",
        text: "Music streaming app for Ethiopian content, part of 20k+ installs on Google Play.",
      },
    ],
  },
];

const projects = [
  {
    title: "Ride Care",
    stack: "Flutter, Node.js, React",
    text: "Ambulance booking platform for emergency and scheduled rides, with real-time workflows, admin tools and payments.",
  },
  {
    title: "University Management System",
    stack: "React, Node.js, MongoDB",
    text: "Academic records and grading across multiple departments.",
  },
  {
    title: "Video to MP3",
    stack: "Flutter, FFmpeg",
    text: "Lightweight desktop app for converting video files to MP3.",
  },
];

const skills = [
  "Flutter",
  "Next.js",
  "React",
  "Vue.js",
  "JavaScript",
  "Tailwind CSS",
  "Node.js",
  "NestJS",
  "Laravel",
  "MongoDB",
  "MySQL",
  "Docker",
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Matusala Ermiyas",
  jobTitle: "Software Developer",
  description: siteDescription,
  url: siteUrl,
  email: "mailto:matusala.dev@gmail.com",
  address: { "@type": "PostalAddress", addressLocality: "Addis Ababa", addressCountry: "ET" },
  sameAs: ["https://linkedin.com/in/matusala-ermiyas"],
  worksFor: { "@type": "Organization", name: "Adonia Solutions" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Unity University" },
  knowsAbout: skills,
};

// Staggered welcome animation: index sets the delay (see .enter in globals.css).
const delay = (i: number) => ({ "--i": i }) as React.CSSProperties;

function Section({ title, i, children }: { title: string; i: number; children: React.ReactNode }) {
  return (
    <section className="enter mt-16" style={delay(i)}>
      <h2 className="mb-6 text-sm font-medium text-zinc-500">{title}</h2>
      {children}
    </section>
  );
}

// With Cache Components, reading the time must happen inside "use cache".
async function CurrentYear() {
  "use cache";
  return new Date().getFullYear();
}

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-xl px-6 py-20 sm:py-28">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <header>
        <div className="enter flex items-center justify-between" style={delay(0)}>
          <h1 className="text-xl font-semibold tracking-tight">Matusala Ermiyas</h1>
          <ThemeSwitcher />
        </div>
        <p className="enter mt-1 text-zinc-500" style={delay(1)}>Software Developer · Addis Ababa</p>
        <p className="enter mt-6 leading-7 text-zinc-700 dark:text-zinc-300" style={delay(2)}>
          I build mobile and full-stack apps with Flutter, Next.js and Node. I care about clean
          architecture, performance and software that solves real problems. I&apos;m proactive, a
          quick learner and a team player who enjoys working closely with others to ship great
          products.
        </p>
        <nav className="enter mt-6 flex gap-5 text-sm" style={delay(3)}>
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              target={l.href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="text-zinc-500 underline decoration-zinc-300 underline-offset-4 transition-colors hover:text-foreground dark:decoration-zinc-700"
            >
              {l.label}
            </a>
          ))}
        </nav>
      </header>

      <Section title="Experience" i={4}>
        <div className="space-y-10">
          {experience.map((job) => (
            <div key={job.company}>
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-medium">
                  {job.company}
                  <span className="font-normal text-zinc-500"> · {job.role}</span>
                </h3>
                <span className="shrink-0 text-sm tabular-nums text-zinc-500">{job.period}</span>
              </div>
              <ul className="mt-3 space-y-2">
                {job.items.map((item) => (
                  <li key={item.title} className="text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                    <span className="text-foreground">{item.title}</span> — {item.text}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Projects" i={5}>
        <div className="space-y-6">
          {projects.map((p) => (
            <div key={p.title}>
              <h3 className="font-medium">
                {p.title}
                <span className="ml-2 text-sm font-normal text-zinc-500">{p.stack}</span>
              </h3>
              <p className="mt-1 text-sm leading-6 text-zinc-600 dark:text-zinc-400">{p.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Skills" i={6}>
        <p className="text-sm leading-7 text-zinc-600 dark:text-zinc-400">{skills.join(" · ")}</p>
      </Section>

      <Section title="Education" i={7}>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          <span className="text-foreground">BSc Computer Science</span> — Unity University
        </p>
      </Section>

      <footer className="enter mt-20 text-sm text-zinc-400" style={delay(8)}>
        © <CurrentYear /> Matusala Ermiyas
      </footer>
    </main>
  );
}
