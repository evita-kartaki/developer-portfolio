import { ArrowUpRight, Mail } from "lucide-react";
import Typewriter from "@/components/Typewriter";

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-hero">
      {/* Decorative grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(hsl(var(--ink)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--ink)) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
        aria-hidden
      />

      <div className="container relative mx-auto px-6 pb-20 pt-28 md:pt-32 lg:pb-28">
        <nav className="mb-16 flex items-center justify-between md:mb-24">
          <a href="#" className="font-display text-xl font-semibold tracking-tight">
            Evita Kartaki<span className="text-accent">.</span>
          </a>
          <div className="hidden items-center gap-8 text-sm font-medium md:flex">
            <a href="#profile" className="hover:text-accent transition-colors">Προφίλ</a>
            <a href="#experience" className="hover:text-accent transition-colors">Εμπειρία</a>
            <a href="#skills" className="hover:text-accent transition-colors">Δεξιότητες</a>
            <a href="#projects" className="hover:text-accent transition-colors">Projects</a>
            <a href="#education" className="hover:text-accent transition-colors">Εκπαίδευση</a>
          </div>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground shadow-soft transition-transform hover:scale-105"
          >
            Επικοινωνία <ArrowUpRight className="h-4 w-4" />
          </a>
        </nav>

        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-muted-foreground backdrop-blur">
              <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-pastel-mint" />
              Open to Junior Developer Opportunities
            </div>

            <h1 className="font-display text-5xl font-semibold leading-[1.05] tracking-tight md:text-7xl lg:text-[5.5rem]">
              Junior{" "}
              <span className="relative inline-block">
                <span className="relative z-10"> webdeveloper</span>
                <span className="absolute -bottom-2 left-0 right-0 h-3 rounded-full bg-accent/60" aria-hidden />
              </span>{" "}
              & Software Engineering Enthusiast
            </h1>

            <div className="mt-6 font-mono text-lg text-foreground/80 md:text-xl">
              <span className="text-muted-foreground">&gt;_ </span>
              <Typewriter
                words={[
                  "WordPress & WooCommerce",
                  "Web Development",
                  "Responsive UI/UX",
                  "Basic SEO & performance optimization",
                ]}
                className="font-medium text-foreground"
              />
            </div>

            <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground md:text-xl">
              Απόφοιτη Μηχανικός Πληροφορικής και μεταπτυχιακή φοιτήτρια στην Ανάπτυξη Λογισμικού και Τεχνητή Νοημοσύνη, με ενδιαφέρον για το Web Development. Μέσα από ακαδημαϊκά και προσωπικά projects εξερευνώ τεχνολογίες Front-End και Back-End, με στόχο να εξελιχθώ επαγγελματικά στην ανάπτυξη διαδικτυακών εφαρμογών.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-medium text-primary-foreground shadow-card transition-transform hover:scale-105"
              >
                Δες τα Projects μου <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-6 py-3.5 text-sm font-medium backdrop-blur transition-colors hover:bg-card"
              >
                <Mail className="h-4 w-4" /> Επικοινώνησε μαζί μου
              </a>
            </div>
          </div>

          
          {/* Visual right column — terminal-ish window */}
          <div className="lg:col-span-5">
            <div className="relative">
              <div
                className="absolute -inset-4 rounded-[2rem] bg-gradient-tech opacity-30 blur-2xl"
                aria-hidden
              />

              <div className="relative rounded-3xl border border-border bg-card shadow-tilt">
                <div className="flex items-center gap-2 border-b border-border px-5 py-4">
                  <span className="h-3 w-3 rounded-full bg-pastel-coral" />
                  <span className="h-3 w-3 rounded-full bg-pastel-peach" />
                  <span className="h-3 w-3 rounded-full bg-pastel-mint" />
                  <span className="ml-3 font-mono text-xs text-muted-foreground">
                    ~/portfolio.tsx
                  </span>
                </div>

                <div className="space-y-2 p-6 font-mono text-sm leading-relaxed">
                  <p>
                    <span className="text-muted-foreground">const</span>{" "}
                    <span className="text-pastel-coral">developer</span> = {"{"}
                  </p>

                  <p className="pl-4">
                    <span className="text-pastel-pink">role</span>:{" "}
                    <span className="text-foreground">"Junior Web Developer"</span>,
                  </p>

                  <p className="pl-4">
                    <span className="text-pastel-pink">stack</span>: [
                    <span className="text-foreground">"HTML"</span>,{" "}
                    <span className="text-foreground">"CSS"</span>,{" "}
                    <span className="text-foreground">"JS"</span>],
                  </p>

                  <p className="pl-4">
                    <span className="text-pastel-pink">interests</span>:{" "}
                    <span className="text-foreground">"Web Applications"</span>,
                  </p>

                  <p className="pl-4">
                    <span className="text-pastel-pink">learning</span>:{" "}
                    <span className="text-foreground">"Backend & Databases"</span>,
                  </p>

                  <p className="pl-4">
                    <span className="text-pastel-pink">openToWork</span>:{" "}
                    <span className="text-pastel-mint">true</span>,
                  </p>

                  <p>{"}"};</p>

                  <p className="pt-2 text-muted-foreground">
                    // Learning, building & growing.
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
