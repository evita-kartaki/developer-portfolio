import { ExternalLink } from "lucide-react";

const projects = [

    {
  id: "rembrandt-studio",
  title: "Rembrandt Studio – Photography Portfolio",
  description:
    "Σχεδιασμός και ανάπτυξη ολοκληρωμένης ιστοσελίδας επαγγελματικής παρουσίασης φωτογράφου μέσω WordPress. Δημιουργία φωτογραφικών συλλογών, παρουσίαση υπηρεσιών και ανάδειξη του φωτογραφικού έργου με έμφαση στο visual storytelling, την κομψή αισθητική, την εμπειρία χρήστη και το responsive design.",
  tags: [
    "WordPress",
    "Web Development",
    "Web Design",
    "UI/UX",
    "Photography Portfolio",
    "Visual Storytelling",
    "Responsive Design"
  ],
  links: [
    {
      label: "Visit Website",
      url: "https://rembrandt-studio-ak.com",
    },
  ],
  accent: "pastel-mint",
},

  {
    id: "articles",
    title: "WordPress Articles & Content Pages",
    description:
      "Διαμόρφωση άρθρων σε WordPress με UX Builder, με έμφαση στη δομή περιεχομένου και την εμπειρία χρήστη.",
    tags: ["WordPress", "UX Builder", "Content"],
    links: [
      {
        label: "Καινούριες Ζάντες",
        url: "https://www.x-power.gr/kainouries-zantes-ti-prepei-na-gnorizeis/",
      },
      {
        label: "Soft Top Guide",
        url: "https://www.x-power.gr/soft-top-ola-osa-prepei-na-gnorizeis-prin-tin-topothetisi/",
      },
      {
        label: "Εγκατάσταση Σκαλοπατιών",
        url: "https://www.x-power.gr/egkatastasi-skalopation-ola-osa-prepei-na-gnorizeis-2/",
      },
    ],
    accent: "pastel-pink",
  },
  {
    id: "faq",
    title: "FAQ Page",
    description:
      "Οργάνωση και δομή σελίδας συχνών ερωτήσεων με στόχο καλύτερη πλοήγηση και κατανόηση περιεχομένου.",
    tags: ["WordPress", "UX", "Content"],
    links: [
      {
        label: "View Page",
        url: "https://www.x-power.gr/faqs/",
      },
    ],
    accent: "pastel-mint",
  },
  {
    id: "contact",
    title: "Contact Page Optimization",
    description:
      "Βελτίωση σελίδας επικοινωνίας με έμφαση στη σαφήνεια και τη λειτουργικότητα της φόρμας.",
    tags: ["WordPress", "UI", "Forms"],
    links: [
      {
        label: "View Page",
        url: "https://www.x-power.gr/epikoinonia/",
      },
    ],
    accent: "pastel-peach",
  },
  {
    id: "company",
    title: "Company Page Improvements",
    description:
      "Βελτιώσεις σε εταιρική σελίδα με custom code και καλύτερη παρουσίαση περιεχομένου.",
    tags: ["WordPress", "Custom Code", "UI"],
    links: [
      {
        label: "View Page",
        url: "https://www.x-power.gr/h-etaireia/",
      },
    ],
    accent: "pastel-lavender",
  },
  {
    id: "gifts",
    title: "Gift Items & Gift Card Page",
    description:
      "Δημιουργία και οργάνωση σελίδας για είδη δώρων με στόχο καλύτερη παρουσίαση προϊόντων.",
    tags: ["WooCommerce", "E-commerce", "UX"],
    links: [
      {
        label: "View Page",
        url: "https://www.x-power.gr/home-eidi-doron/",
      },
    ],
    accent: "pastel-pink",
  },


];

export default function Portfolio() {
  return (
    <section className="relative bg-secondary/40 py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        {/* Header */}
        <div className="mb-16 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
              — Selected Work
            </p>

            <h1 className="font-display text-4xl font-semibold leading-tight md:text-5xl">
              Selected{" "}
              <span className="italic text-accent">Work</span>
            </h1>
          </div>

          <p className="max-w-md text-muted-foreground">
            WordPress & E-commerce projects με έμφαση στο UI, τη δομή περιεχομένου και την εμπειρία χρήστη.
          </p>
        </div>

        {/* Grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.id}
              className="group relative overflow-hidden rounded-3xl border border-border bg-card p-8 shadow-soft transition-all hover:-translate-y-1 hover:shadow-card"
            >
              {/* Glow */}
              <div
                className="absolute -right-20 -top-20 h-48 w-48 rounded-full opacity-40 blur-3xl transition-opacity group-hover:opacity-70"
                style={{ backgroundColor: `hsl(var(--${project.accent}))` }}
              />

              <div className="relative">
                {/* Title */}
                <h3 className="text-xl font-semibold mb-3">{project.title}</h3>

                {/* Description */}
                <p className="text-sm text-muted-foreground mb-5 leading-relaxed">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs rounded-full border border-border bg-background px-3 py-1"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex flex-col gap-2">
                  {project.links.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-medium text-foreground transition-colors hover:text-accent"
                    >
                      {link.label}
                      <ExternalLink className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}