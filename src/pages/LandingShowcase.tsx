import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/Reveal";

const landingProjects = [
  {
    title: "Frenly Crypto Landing Page",
    category: "UI / Front-end Landing Page",
    description:
      "Creative landing page για crypto/on-chain concept με έντονο visual identity και μοντέρνο layout. Το project εστιάζει στο design, το front-end execution και τη συνολική αισθητική εμπειρία.",
    video: "/videos/frenly.mp4",
    link: "https://benevolent-taiyaki-c4136b.netlify.app/",
    github: "https://github.com/evita-kartaki/creative-homepage-design",
    tags: ["React", "TypeScript", "UI Design", "Landing Page", "Frontend"],
    accent: "pastel-mint",
  },

  {
    title: "Donut UI Landing Page",
    category: "Design → Front-end Implementation",
    description:
      "Landing page που ξεκίνησε από design στο Figma και υλοποιήθηκε πλήρως σε front-end κώδικα. Το project αναδεικνύει τη μετάβαση από visual concept σε λειτουργικό UI, με έμφαση στο layout, το branding και τη συνοχή του design system.",
    video: "/videos/donut.mp4",
    link: "https://guileless-faloodeh-d15072.netlify.app",
    figma:
      "https://www.figma.com/proto/RdSzJSzg81aoD8xymuoDHJ/DONUT?page-id=0%3A1&node-id=2-2&p=f&viewport=-195%2C250%2C0.26&t=oM0O0j4589xLZUut-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=2%3A2",
    github: "https://github.com/evita-kartaki/DonutProject",
    tags: ["React", "TypeScript", "UI Design", "Figma"],
    accent: "pastel-peach",
  },
  
  {
    title: "3D Robot Landing Page",
    category: "3D Website / Landing Page",
    description:
      "Futuristic landing page με ενσωματωμένο 3D robot μέσω Spline. Έμφαση στο modern UI, τα neon effects και το responsive design για μια immersive εμπειρία χρήστη.",
    video: "/videos/robot.mp4", 
    link: "https://evita-kartaki.github.io/3d-robot/",
    github: "https://github.com/evita-kartaki/3d-robot",
    tags: ["HTML", "CSS", "Spline", "3D Integration", "Responsive Design", "UI Design"],
    accent: "neon-purple",
  },

  {
    title: "Zenith Digital Studio Landing Page",
    category: "Creative Website / Landing Page",
    description:
      "Landing page για digital design studio με καθαρό visual hierarchy και σύγχρονη αισθητική. Έμφαση στο branding, το layout και το polished front-end αποτέλεσμα.",
    video: "/videos/zenith.mp4",
    link: "https://delightful-centaur-48f65a.netlify.app/",
    github: "https://github.com/evita-kartaki/GalaxyProject",
    tags: ["React", "TypeScript", "Responsive UI", "Visual Design", "Frontend"],
    accent: "pastel-lavender",
  },
];

const LandingShowcase = () => {
  return (
    <section className="relative bg-secondary/40 py-24 md:py-32">
      <div className="container mx-auto px-6">
        {/* HEADER */}
        <div className="mb-16 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <Reveal variant="left">
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
              — Landing Pages / UI Showcase
            </p>

            <h1 className="font-display text-4xl font-semibold leading-tight md:text-5xl">
              Creative{" "}
              <span className="italic text-accent">landing pages</span>
            </h1>
          </Reveal>

          <Reveal variant="right" delay={120}>
            <p className="max-w-md text-muted-foreground">
              Συλλογή από landing pages με έμφαση στο UI design, το front-end
              execution και το creative visual αποτέλεσμα. Το focus είναι στην
              αισθητική και το layout, όχι στη backend λειτουργικότητα.
            </p>
          </Reveal>
        </div>

        {/* GRID */}
        <div className="grid gap-8 md:grid-cols-2">
          {landingProjects.map((project, index) => (
            <Reveal
              key={project.title}
              variant={index % 2 === 0 ? "left" : "right"}
              delay={(index % 2) * 120}
            >
              <article className="group relative h-full overflow-hidden rounded-3xl border border-border bg-card p-5 shadow-soft transition-all hover:-translate-y-1 hover:shadow-card md:p-6">
                
                {/* background glow */}
                <div
                  className="absolute -right-20 -top-20 h-48 w-48 rounded-full opacity-50 blur-3xl transition-opacity group-hover:opacity-80"
                  style={{
                    backgroundColor: `hsl(var(--${project.accent}))`,
                  }}
                />

                <div className="relative">
                  
                  {/* VIDEO */}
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

                  {/* CONTENT */}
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

                    {/* TAGS */}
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

                    {/* LINK */}
                    {/* LINKS */}
                    <div className="mt-8 flex flex-wrap gap-4">
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-medium text-foreground transition-colors hover:text-accent"
                      >
                        Live demo
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </a>

                      {/* FIGMA */}
                      {"figma" in project && project.figma && (
                        <a
                          href={project.figma}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-accent"
                        >
                          Figma design
                          <ArrowUpRight className="h-4 w-4" />
                        </a>
                      )}

                      {/* GITHUB */}
                      {"github" in project && project.github && (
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

export default LandingShowcase;