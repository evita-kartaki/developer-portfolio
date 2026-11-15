import { useState } from "react";
import Reveal from "@/components/Reveal";

type Category = {
  id: string;
  label: string;
  signal: { title: string; description: string };
  meters: { label: string; value: number; gradient: string }[];
  tags: string[];
  chips: string[];
};


const categories: Category[] = [
  {
    id: "frontend",
    label: "Front-End Development",
    signal: {
      title: "Front-End Development",
      description:
        "Γνώσεις HTML, CSS και JavaScript, με έμφαση στη δημιουργία responsive ιστοσελίδων και εξοικείωση με το React μέσα από ακαδημαϊκά projects.",
    },
    meters: [
      { label: "Technical depth", value: 55, gradient: "bg-gradient-tech" },
      { label: "Execution confidence", value: 50, gradient: "bg-gradient-exec" },
    ],
    tags: [
      "Responsive Design",
      "Web Interfaces",
      "Academic Projects",
    ],
    chips: [
      "HTML",
      "CSS",
      "JavaScript",
      "React",
      "Bootstrap",
      "Responsive Design",
    ],
  },
  {
    id: "backend",
    label: "Back-End Development",
    signal: {
      title: "Back-End Development",
      description:
        "Ακαδημαϊκή εξοικείωση με την ανάπτυξη Back-End εφαρμογών, τη δημιουργία REST APIs και τη διαχείριση δεδομένων μέσα από προσωπικά και πανεπιστημιακά projects.",
    },
    meters: [
      { label: "Technical depth", value: 35, gradient: "bg-gradient-tech" },
      { label: "Execution confidence", value: 30, gradient: "bg-gradient-exec" },
    ],
    tags: [
      "Academic Experience",
      "REST APIs",
      "Database Integration",
    ],
    chips: [
      "Python",
      "Django",
      "Flask",
      "ASP.NET Core",
      "REST APIs",
      "JSON",
      "MySQL",
      "SQLite",
    ],
  },
  {
    id: "cms",
    label: "CMS & E-Commerce",
    signal: {
      title: "CMS & E-Commerce",
      description:
        "Επαγγελματική εμπειρία στη διαχείριση και συντήρηση ηλεκτρονικού καταστήματος WordPress/WooCommerce, με έμφαση στο περιεχόμενο, τη χρηστικότητα και την καθημερινή λειτουργία.",
    },
    meters: [
      { label: "Technical depth", value: 75, gradient: "bg-gradient-tech" },
      { label: "Execution confidence", value: 85, gradient: "bg-gradient-exec" },
    ],
    tags: [
      "E-shop Management",
      "Content Updates",
      "Website Maintenance",
    ],
    chips: [
      "WordPress",
      "WooCommerce",
      "HTML & CSS",
      "Basic PHP",
      "SEO",
    ],
  },
  {
    id: "programming",
    label: "Development Tools",
    signal: {
      title: "Development Tools",
      description:
        "Εξοικείωση με εργαλεία ανάπτυξης λογισμικού, διαχείρισης κώδικα και βασικές διαδικασίες ανάπτυξης μέσα από ακαδημαϊκά projects.",
    },
    meters: [
      { label: "Technical depth", value: 45, gradient: "bg-gradient-tech" },
      { label: "Execution confidence", value: 45, gradient: "bg-gradient-exec" },
    ],
    tags: [
      "Version Control",
      "Development Workflow",
      "Problem Solving",
    ],
    chips: [
      "Git",
      "GitHub",
      "VS Code",
      "IntelliJ IDEA",
      "Android Studio",
      "Docker",
      "AI-Assisted Development",
    ],
  },
  {
    id: "content",
    label: "Content & Digital Operations",
    signal: {
      title: "Content & Digital Operations",
      description:
        "Εμπειρία στη διαχείριση ψηφιακού περιεχομένου, την επεξεργασία οπτικού υλικού και την υποστήριξη καθημερινών e-commerce εργασιών.",
    },
    meters: [
      { label: "Technical depth", value: 70, gradient: "bg-gradient-tech" },
      { label: "Execution confidence", value: 85, gradient: "bg-gradient-exec" },
    ],
    tags: [
      "Content Management",
      "Digital Workflows",
      "Visual Content",
    ],
    chips: [
      "Canva",
      "CapCut",
      "Photoshop",
      "Figma",
      "Google Analytics",
      "AI Tools",
    ],
  },
];


const Skills = () => {
  const [active, setActive] = useState(categories[0].id);
  const current = categories.find((c) => c.id === active)!;

  return (
    <section id="skills" className="relative py-24 md:py-32">
      <div className="container mx-auto px-6">
        <Reveal variant="up" className="mb-12">
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">— 03 / Δεξιότητες</p>
          <h2 className="font-display text-4xl font-semibold leading-tight md:text-5xl">
            Τεχνικές <span className="italic text-accent">δεξιότητες</span>
          </h2>
        </Reveal>

        {/* Pills */}
        <Reveal variant="up" delay={120} className="mb-10 flex flex-wrap gap-3">
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => setActive(c.id)}
              className={`pill ${active === c.id ? "pill-active" : "hover:border-accent/60"}`}
            >
              {c.label}
            </button>
          ))}
        </Reveal>

        {/* Signal card */}
        <Reveal variant="scale" delay={200}>
          <div className="soft-card p-8 md:p-12">
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">SKILL SIGNAL</p>
            <h3 className="font-display text-3xl font-semibold md:text-4xl">{current.signal.title}</h3>
            <p className="mt-4 max-w-3xl text-lg leading-relaxed text-muted-foreground">{current.signal.description}</p>

            <div className="mt-10 space-y-6">
              {current.meters.map((m) => (
                <div key={m.label}>
                  <div className="mb-2 flex items-center justify-between text-sm font-medium">
                    <span>{m.label}</span>
                    <span className="font-mono text-muted-foreground">{m.value}%</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-muted">
                    <div
                      key={`${current.id}-${m.label}`}
                      className={`h-full rounded-full ${m.gradient} animate-fill-bar`}
                      style={{ ["--bar-w" as string]: `${m.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-2.5">
              {current.tags.map((t) => (
                <span key={t} className="rounded-full border border-border bg-background px-4 py-1.5 text-sm font-medium">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Chip cluster - Clean Keyboard Style */}
          <Reveal variant="up" delay={120} className="mt-10">
            <div className="relative overflow-hidden rounded-3xl border border-border bg-muted/20 p-8 md:p-14">
              <div className="flex flex-wrap justify-center gap-3 md:gap-4">
                {current.chips.map((chip) => (
                  <div
                    key={chip}
                    className="skill-chip group"
                  >
                    {/* Χρησιμοποιούμε font-display (Fraunces) για να ταιριάζει με τους τίτλους σου */}
                    <span className="font-display text-lg md:text-xl font-medium transition-colors group-hover:text-accent">
                      {chip}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
      </div>
    </section>
  );
};

export default Skills;
