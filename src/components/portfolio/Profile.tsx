
import Reveal from "@/components/Reveal";
import profileImg from "@/assets/profile.jpg";

const stats = [
  {
    v: "BSc",
    suffix: "Degree",
    l: "Computer Engineering",
    accent: "bg-accent/30",
    dot: "bg-accent",
  },
  {
    v: "MSc",
    suffix: "Ongoing",
    l: "Software Development & AI",
    accent: "bg-pastel-mint/40",
    dot: "bg-pastel-mint",
  },
  {
    v: "4+",
    suffix: "Projects",
    l: "Academic & Personal Development Projects",
    accent: "bg-pastel-peach/50",
    dot: "bg-pastel-coral",
  },
];

const Profile = () => {
  return (
    <section
      id="profile"
      className="relative overflow-hidden py-24 md:py-32"
    >
      {/* Διακριτικό background glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-accent/20 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 bottom-10 h-96 w-96 rounded-full bg-pastel-mint/20 blur-3xl"
      />

      <div className="container relative mx-auto px-6">
        {/* Section header */}
        <Reveal
          variant="up"
          className="mb-14 max-w-2xl md:mb-20"
        >
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
            — 01 / Προφίλ
          </p>

          <h2 className="font-display text-4xl font-semibold leading-[1.1] md:text-5xl lg:text-6xl">
            Ανακαλύπτοντας τον κόσμο του{" "}
            <span className="italic text-accent">
              Web Development
            </span>
          </h2>
        </Reveal>

        {/* Main grid: photo + content */}
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Photo column */}
          <Reveal
            variant="left"
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-sm lg:max-w-none">
              {/* Decorative frame */}
              <div
                aria-hidden
                className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-accent/40 via-pastel-peach/40 to-pastel-mint/30 blur-md"
              />

              <div className="relative overflow-hidden rounded-[2rem] border border-border bg-card shadow-tilt">
                <img
                  src={profileImg}
                  alt="Πορτρέτο της Παρασκευής Καρτάκη"
                  width={768}
                  height={960}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>

              {/* Floating mini-badge */}
              <div className="absolute -bottom-5 -right-3 flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 shadow-card md:-right-5">
                <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-pastel-mint" />
                <span className="font-mono text-xs font-medium">
                  open to work
                </span>
              </div>
            </div>
          </Reveal>

          {/* Text column */}
          <div className="lg:col-span-7">
            {/* First paragraph */}
            <Reveal variant="right" delay={120}>
              <p className="text-xl leading-relaxed text-foreground/85 md:text-2xl">
                Απόφοιτη{" "}
                <span className="rounded-md bg-accent/30 px-1.5 py-0.5 font-medium">
                  Μηχανικός Πληροφορικής
                </span>{" "}
                και μεταπτυχιακή φοιτήτρια στην Ανάπτυξη Λογισμικού και Τεχνητή Νοημοσύνη, με ενδιαφέρον για το Web Development.
              </p>
            </Reveal>

            {/* Second paragraph */}
            <Reveal variant="right" delay={220}>
              <p className="mt-6 text-base leading-relaxed text-muted-foreground md:text-lg">
                Μέσα από την επαγγελματική μου εμπειρία στην
                X-Power έχω ασχοληθεί με τη διαχείριση και
                ενημέρωση ηλεκτρονικού καταστήματος σε
                WordPress/WooCommerce, τη δημιουργία και
                προσαρμογή περιεχομένου με HTML και CSS,
                καθώς και την καθημερινή υποστήριξη της
                λειτουργίας μιας ιστοσελίδας.
              </p>
            </Reveal>

            {/* Third paragraph */}
            <Reveal variant="right" delay={300}>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">
                Παράλληλα, μέσα από ακαδημαϊκά και προσωπικά
                projects έχω έρθει σε επαφή με τεχνολογίες
                όπως JavaScript, React, Python, Django,
                Flask, MySQL και REST APIs. Στόχος μου είναι
                να ενισχύσω τις προγραμματιστικές μου
                δεξιότητες, να αποκτήσω επαγγελματική
                εμπειρία στην ανάπτυξη λογισμικού και να
                εξελιχθώ μέσα σε μια συνεργατική ομάδα
                developers.
              </p>
            </Reveal>

            {/* Stats — pastel cards */}
            <Reveal variant="up" delay={400}>
              <div className="mt-12 grid grid-cols-1 gap-4 border-t border-border pt-10 sm:grid-cols-3">
                {stats.map((s, i) => (
                  <Reveal
                    key={s.l}
                    variant="up"
                    delay={500 + i * 100}
                  >
                    <div className="group relative h-full overflow-hidden rounded-2xl border border-border bg-card p-5 shadow-soft transition-all hover:-translate-y-1 hover:shadow-card">
                      {/* Soft corner blob */}
                      <div
                        aria-hidden
                        className={`pointer-events-none absolute -right-6 -top-6 h-20 w-20 rounded-full ${s.accent} blur-xl transition-opacity group-hover:opacity-80`}
                      />

                      <div className="relative flex items-start justify-between">
                        <div className="flex items-baseline gap-1">
                          <span className="font-display text-4xl font-semibold leading-none">
                            {s.v}
                          </span>

                          <span
                            className={`ml-1 inline-flex items-center rounded-full ${s.accent} px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest text-foreground/80`}
                          >
                            {s.suffix}
                          </span>
                        </div>

                        <span
                          className={`mt-1.5 inline-block h-2 w-2 rounded-full ${s.dot}`}
                        />
                      </div>

                      <p className="relative mt-4 text-sm leading-relaxed text-muted-foreground">
                        {s.l}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Profile;
