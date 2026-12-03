import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/Reveal";

const animationProjects = [
  {
    title: "Soda 3D Scroll Experience",
    category: "3D / Scroll Animation",
    description:
      "Interactive web experience με 3D visuals, scroll-based κίνηση και δυναμικές αλλαγές στο background κατά την πλοήγηση.",
    video: "/videos/soda-3d.mp4",
    link: "https://soda-3d-project.netlify.app",
    github: "https://github.com/evita-kartaki/soda-3d-project",
    tags: ["3D UI", "Scroll Animation", "Interactive Design", "Frontend"],
    accent: "pastel-pink",
  },
  {
    title: "Creative D Interactive Website",
    category: "Motion & Interaction",
    description:
      "Creative web page με animated transitions, visual storytelling και interactive στοιχεία που ενισχύουν την εμπειρία χρήστη.",
    video: "/videos/creative-d.mp4",
    link: "https://creative-d.netlify.app/",
    github: "https://github.com/evita-kartaki/creatine-design",
    tags: ["Animation", "UI Interaction", "Visual Design", "Frontend"],
    accent: "pastel-lavender",
  },
];

const AnimationWork = () => {
  return (
    <section className="relative bg-secondary/40 py-24 md:py-32">
      <div className="container mx-auto px-6">
        <div className="mb-16 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <Reveal variant="left">
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
              — Animation / Interactive Work
            </p>

            <h1 className="font-display text-4xl font-semibold leading-tight md:text-5xl">
              Scroll-based{" "}
              <span className="italic text-accent">animations</span>
            </h1>
          </Reveal>

          <Reveal variant="right" delay={120}>
            <p className="max-w-md text-muted-foreground">
              Μικρά interactive projects με 3D visuals, scroll-based animations
              και δυναμικές αλλαγές στο UI.
            </p>
          </Reveal>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {animationProjects.map((project, index) => (
            <Reveal
              key={project.title}
              variant={index % 2 === 0 ? "left" : "right"}
              delay={(index % 2) * 120}
            >
              <article className="group relative h-full overflow-hidden rounded-3xl border border-border bg-card p-5 shadow-soft transition-all hover:-translate-y-1 hover:shadow-card md:p-6">
                <div
                  className="absolute -right-20 -top-20 h-48 w-48 rounded-full opacity-50 blur-3xl transition-opacity group-hover:opacity-80"
                  style={{ backgroundColor: `hsl(var(--${project.accent}))` }}
                  aria-hidden
                />

                <div className="relative">
                  <div className="overflow-hidden rounded-2xl border border-border bg-background">
                    <video
                      src={project.video}
                      className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      autoPlay
                      muted
                      loop
                      playsInline
                    />
                  </div>

                  <div className="pt-6">
                    <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
                      {project.category}
                    </p>

                    <h2 className="mt-4 font-display text-2xl font-semibold md:text-3xl">
                      {project.title}
                    </h2>

                    <p className="mt-4 leading-relaxed text-muted-foreground">
                      {project.description}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-border bg-background px-3 py-1 text-xs font-medium"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* LINKS */}
                    <div className="mt-8 flex flex-wrap gap-4">

                      {/* LIVE DEMO */}
                      {project.link && (
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-sm font-medium text-foreground transition-colors hover:text-accent"
                        >
                          Live demo
                          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </a>
                      )}

                      {/* GITHUB REPOSITORY */}
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-accent"
                        >
                          GitHub Repository
                          <ArrowUpRight className="h-4 w-4" />
                        </a>
                      )}

                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AnimationWork;