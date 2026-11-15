import Reveal from "@/components/Reveal";

const degrees = [
  {
    title: "Πτυχίο Μηχανικών Πληροφορικής",
    school: "Ελληνικό Μεσογειακό Πανεπιστήμιο",
    status: "Completed",
  },
  {
    title: "Μεταπτυχιακό στην Ανάπτυξη Λογισμικού & Τεχνητής Νοημοσύνης",
    school: "Πανεπιστήμιο Πειραιώς",
    status: "Σε εξέλιξη",
  },
];

const trainings = [
  {
    title: "Web Development E-Learning",
    school: "ΕΚΠΑ",
    period: "Feb 2024 – Oct 2024",
    bullets: [
      "Ανάπτυξη responsive ιστοσελίδων με HTML, CSS & JavaScript",
      "Βασικές αρχές UI/UX design και βελτιστοποίηση εμπειρίας χρήστη",
    ],
  },
  {
    title: "Python Programming",
    school: "Πανεπιστήμιο Αιγαίου",
    period: "Nov 2023 – Feb 2024",
    bullets: [
      "Βασικές έννοιες προγραμματισμού και ανάπτυξη scripts",
      "Διαχείριση δεδομένων και λογική αλγορίθμων",
    ],
  },
  {
    title: "WordPress & WooCommerce – E-shop Management",
    school: "Invelop Skills",
    period: "Oct 2023 – Feb 2024",
    bullets: [
      "Δημιουργία και διαχείριση e-shop σε WordPress/WooCommerce",
      "Product management, payments, και βασικές SEO πρακτικές",
    ],
  },
  {
    title: "E-shop Content Management",
    school: "Tanidis IT",
    period: "Nov 2023 – Jan 2024",
    bullets: [
      "Διαχείριση περιεχομένου e-shop (products, categories, media)",
      "Βελτιστοποίηση περιγραφών για SEO και καλύτερη εμπειρία χρήστη",
    ],
  },
];

const Education = () => {
  return (
    <section id="education" className="relative py-24 md:py-32">
      <div className="container mx-auto px-6">
        <Reveal variant="up" className="mb-16">
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">— 05 / Εκπαίδευση</p>
          <h2 className="font-display text-4xl font-semibold leading-tight md:text-5xl">
            Ακαδημαϊκό <span className="italic text-accent">υπόβαθρο</span>
          </h2>
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-2">
          {degrees.map((d, i) => (
            <Reveal key={d.title} variant="up" delay={i * 140}>
              <div className="soft-card p-8 transition-transform hover:-translate-y-1">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">{d.status}</p>
                <h3 className="mt-3 font-display text-2xl font-semibold leading-tight">{d.title}</h3>
                <p className="mt-3 text-muted-foreground">{d.school}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal variant="up">
          <h3 className="mt-20 mb-8 font-display text-2xl font-semibold md:text-3xl">Προγράμματα επιμόρφωσης</h3>
        </Reveal>
        <div className="grid gap-6 md:grid-cols-2">
          {trainings.map((t, i) => (
            <Reveal key={t.title} variant={i % 2 === 0 ? "left" : "right"} delay={(i % 2) * 120}>
              <article className="rounded-3xl border border-border bg-card p-8 shadow-soft transition-transform hover:-translate-y-1">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h4 className="font-display text-xl font-semibold leading-tight">{t.title}</h4>
                    <p className="mt-2 text-sm font-medium text-foreground">{t.school}</p>
                  </div>
                  <span className="shrink-0 rounded-full bg-accent/30 px-3 py-1 font-mono text-xs">{t.period}</span>
                </div>
                <ul className="mt-5 space-y-2.5">
                  {t.bullets.map((b) => (
                    <li key={b} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                      <span className="mt-1.5 inline-block h-1 w-1 shrink-0 rounded-full bg-accent" />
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

export default Education;
