import { ArrowUpRight, Mail, Linkedin, Github } from "lucide-react";
import Reveal from "@/components/Reveal";

const Contact = () => {
  return (
    <section id="contact" className="relative overflow-hidden py-24 md:py-32">
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse at center, hsl(var(--pastel-pink) / 0.35) 0%, transparent 60%), radial-gradient(ellipse at bottom right, hsl(var(--pastel-mint) / 0.25) 0%, transparent 60%)",
        }}
        aria-hidden
      />
      <div className="container mx-auto px-6">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">— 06 / Επικοινωνία</p>
          <h2 className="font-display text-5xl font-semibold leading-[1.05] tracking-tight md:text-7xl">
            Ας φτιάξουμε <span className="italic text-accent">κάτι ωραίο</span> μαζί.
          </h2>
          <p className="mx-auto mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Αναζητώ μια ευκαιρία σε ένα δυναμικό και αναπτυσσόμενο περιβάλλον, όπου θα μπορώ να εξελιχθώ ως Front-End Developer και να συμβάλλω ενεργά σε σύγχρονα web projects.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a
              href="mailto:kartakievita@gmail.com"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-medium text-primary-foreground shadow-card transition-transform hover:scale-105"
            >
              <Mail className="h-4 w-4" /> Στείλε email <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href="https://www.linkedin.com/in/kartakiparaskevi/?locale=el"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3.5 text-sm font-medium transition-colors hover:bg-secondary"
            >
              <Linkedin className="h-4 w-4" /> LinkedIn
            </a>
            <a
              href="https://github.com/evita-kartaki"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3.5 text-sm font-medium transition-colors hover:bg-secondary"
            >
              <Github className="h-4 w-4" /> GitHub
            </a>
          </div>
        </div>

        <footer className="mt-24 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 text-sm text-muted-foreground md:flex-row">
          <p>© {new Date().getFullYear()} Portfolio.</p>
          <p className="font-mono text-xs">Ελλάδα · Available worldwide</p>
        </footer>
      </div>
    </section>
  );
};

export default Contact;
