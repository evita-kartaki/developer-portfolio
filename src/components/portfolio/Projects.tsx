import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import { Link } from "react-router-dom";

const projects = [
  {
    title: "WooCommerce / WordPress",
    category: "CMS Development",
    description: "Πλήρες WooCommerce e-shop με custom PHP λειτουργίες, SEO-optimized product pages και responsive UI.",
    tags: ["WordPress", "WooCommerce", "PHP", "SEO"],
    accent: "pastel-pink",
    link: "/work",
  },
  {
    title: "UI Landing Experiences",
    category: "Front-end Development",
    description: "Συλλογή από landing pages με έμφαση στο UI design, το visual storytelling και το front-end execution. Focus σε layout, interaction και αισθητική — όχι στη backend λειτουργικότητα.",
    tags: ["HTML", "CSS", "JavaScript", "React", "TypeScript"],
    accent: "pastel-mint",
    link: "/landing-showcase",
  },
  {
    title: "Full Stack Projects",
    category: "Full Stack / REST API",
    description:
      "Full stack εφαρμογές βασισμένες σε πραγματικά use cases, με υλοποίηση REST APIs, MongoDB αποθήκευση δεδομένων και πλήρη CRUD λειτουργικότητα. Τα projects εστιάζουν στη σύνδεση frontend και backend, τη χρήση MVC αρχιτεκτονικής και το deployment σε cloud περιβάλλον (Render & Netlify).",
    tags: ["Node.js", "Express.js", "MongoDB", "Mongoose", "REST API", "CRUD", "MVC", "Full Stack"],
    accent: "neon-purple",
    link: "/fullstack-showcase",
  },
  {
  title: "Android Development",
  category: "Mobile Application Development",
  description: "Συλλογή native Android εφαρμογών με Kotlin και Jetpack Compose, με έμφαση στο mobile UI, τη διαχείριση δεδομένων, τις υπηρεσίες τοποθεσίας και τη διασύνδεση με cloud υπηρεσίες.",
  tags: [
    "Android Studio",
    "Kotlin",
    "Jetpack Compose",
    "Firebase",
    "SQLite"
  ],
  accent: "pastel-lavender",
  link: "/android-showcase",
},
  {
    title: "Scroll-based Animations",
    category: "Motion & Interaction",
    description:  "Υλοποίηση interactive εμπειριών με scroll-based animations και 3D visuals, με δυναμικές αλλαγές στο UI και το background κατά την πλοήγηση.",
    tags: ["Animation", "Scroll Effects", "3D","UI Interaction"],
    accent: "pastel-lavender",
    link: "/animations",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="relative bg-secondary/40 py-24 md:py-32">
      <div className="container mx-auto px-6">
        <div className="mb-16 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <Reveal variant="left">
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">— 04 / Projects</p>
            <h2 className="font-display text-4xl font-semibold leading-tight md:text-5xl">
              Επιλεγμένη <span className="italic text-accent">δουλειά</span>
            </h2>
          </Reveal>
          <Reveal variant="right" delay={120}>
            <p className="max-w-md text-muted-foreground">
              Ένα μικρό sample από projects όπου συνδυάζω development, content και UX.
            </p>
          </Reveal>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((p, i) => (
            <Reveal key={p.title} variant={i % 2 === 0 ? "left" : "right"} delay={(i % 2) * 120}>
              <article
                className="group relative h-full overflow-hidden rounded-3xl border border-border bg-card p-8 shadow-soft transition-all hover:-translate-y-1 hover:shadow-card md:p-10"
              >
                <div
                  className="absolute -right-20 -top-20 h-48 w-48 rounded-full opacity-50 blur-3xl transition-opacity group-hover:opacity-80"
                  style={{ backgroundColor: `hsl(var(--${p.accent}))` }}
                  aria-hidden
                />
                <div className="relative">
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">{p.category}</p>
                  <h3 className="mt-4 font-display text-2xl font-semibold md:text-3xl">{p.title}</h3>
                  <p className="mt-4 leading-relaxed text-muted-foreground">{p.description}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <span key={t} className="rounded-full border border-border bg-background px-3 py-1 text-xs font-medium">
                        {t}
                      </span>
                    ))}
                  </div>
                  {p.link ? (
                    <Link
                      to={p.link}
                      className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-foreground hover:underline"
                    >
                      Δες το project
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  ) : (
                    <div className="mt-8 flex items-center gap-2 text-sm font-medium text-foreground">
                      Δες το project
                      <ArrowUpRight className="h-4 w-4" />
                    </div>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
