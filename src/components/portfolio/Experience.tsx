
import Reveal from "@/components/Reveal";


const experiences = [
  {
    role: "E-Commerce & Digital Operations Administrator",
    company: "X-Power",
    period: "Νοέ. 2024 – Σήμερα",
    color: "pastel-pink",
    bullets: [
      "Διαχείριση και συντήρηση ηλεκτρονικού καταστήματος σε περιβάλλον WordPress/WooCommerce.",
      "Δημιουργία, ενημέρωση και προσαρμογή περιεχομένου ιστοσελίδων με χρήση HTML και CSS.",
      "Υποστήριξη της καθημερινής λειτουργίας του e-shop και βελτίωση της παρουσίασης προϊόντων και σελίδων.",
      "Συνεργασία για την αντιμετώπιση τεχνικών ζητημάτων και τη βελτίωση της λειτουργικότητας της ιστοσελίδας.",
      "Αξιοποίηση εργαλείων τεχνητής νοημοσύνης για την υποστήριξη ψηφιακών εργασιών.",
    ],
  },
  {
    role: "Field Technical Support & Network Optimization Engineer",
    company: "OTE A.E.",
    period: "Νοέ. 2022 – Μάιος 2023",
    color: "pastel-mint",
    bullets: [
      "Διάγνωση και αντιμετώπιση τεχνικών προβλημάτων σε συνδέσεις ADSL, VDSL, FTTH και VoIP.",
      "Παροχή τεχνικής υποστήριξης σε συναδέλφους κατά την εγκατάσταση και αποκατάσταση τηλεπικοινωνιακών συνδέσεων.",
      "Ανάλυση τεχνικών ζητημάτων και επικοινωνία λύσεων με σαφήνεια.",
    ],
  },
  {
    role: "Σερβιτόρα Εστιατορίου",
    company: "S Resorts",
    period: "2021 – 2024 (Εποχική)",
    color: "pastel-peach",
    bullets: [
      "Εξυπηρέτηση πελατών και συνεργασία σε απαιτητικό περιβάλλον.",
      "Ανάπτυξη δεξιοτήτων επικοινωνίας, οργάνωσης και διαχείρισης χρόνου.",
    ],
  },
];


const Experience = () => {
  return (
    <section
      id="experience"
      className="relative bg-secondary/40 py-24 md:py-32"
    >
      <div className="container mx-auto px-6">
        <div className="mb-16 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <Reveal variant="left">
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
              — 02 / Εμπειρία
            </p>

            <h2 className="font-display text-4xl font-semibold leading-tight md:text-5xl">
              Επαγγελματική{" "}
              <span className="italic text-accent">
                διαδρομή
              </span>
            </h2>
          </Reveal>
        </div>

        <div className="space-y-6">
          {experiences.map((exp, i) => (
            <Reveal
              key={exp.company}
              variant="up"
              delay={i * 120}
            >
              <article
                className="group relative grid gap-6 rounded-3xl border border-border bg-card p-8 shadow-soft transition-all hover:-translate-y-1 hover:shadow-card md:grid-cols-12 md:gap-10 md:p-10"
              >
                <div className="md:col-span-4">
                  <div
                    className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-full font-mono text-sm font-medium"
                    style={{
                      backgroundColor: `hsl(var(--${exp.color}) / 0.4)`,
                    }}
                  >
                    0{i + 1}
                  </div>

                  <h3 className="font-display text-2xl font-semibold leading-tight">
                    {exp.role}
                  </h3>

                  <p className="mt-3 text-base font-medium text-foreground">
                    {exp.company}
                  </p>

                  <p className="mt-1 font-mono text-sm text-muted-foreground">
                    {exp.period}
                  </p>
                </div>

                <ul className="space-y-3 md:col-span-8">
                  {exp.bullets.map((b) => (
                    <li
                      key={b}
                      className="flex gap-3 text-base leading-relaxed text-foreground/85"
                    >
                      <span
                        className="mt-2 inline-block h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{
                          backgroundColor: `hsl(var(--${exp.color}))`,
                        }}
                      />

                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
