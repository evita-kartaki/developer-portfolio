import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/Reveal";

const androidProjects = [
  {
    title: "CityFlow – Smart Urban Mobility",
    category: "Native Android Application / Smart City",
    description:
      "Native Android εφαρμογή για την αναφορά και διαχείριση προβλημάτων στον αστικό χώρο, με στόχο τη βελτίωση της καθημερινότητας και της προσβασιμότητας των πολιτών. Η εφαρμογή αναπτύχθηκε με Kotlin και Jetpack Compose, ακολουθώντας αρχιτεκτονική MVVM και αξιοποιώντας υπηρεσίες Firebase. Υποστηρίζει εγγραφή και σύνδεση χρηστών, διαφορετικούς ρόλους πρόσβασης, υποβολή αναφορών με φωτογραφίες και γεωγραφική τοποθεσία, προβολή σημείων μέσω Google Maps και παρακολούθηση της κατάστασης των αναφορών. Περιλαμβάνει αυτοματοποιημένο μηχανισμό προτεραιοποίησης περιστατικών, ειδοποιήσεις βάσει τοποθεσίας μέσω Firebase Cloud Messaging και υποστήριξη ελληνικής και αγγλικής γλώσσας, καθώς και Light και Dark Mode.",
    video: "/videos/CityFlow.mp4",
    link: "https://github.com/evita-kartaki/CityFlow",
    tags: [
      "Android Studio",
      "Kotlin",
      "Jetpack Compose",
      "MVVM Architecture",
      "Repository Pattern",
      "Firebase",
      "Firebase Authentication",
      "Cloud Firestore",
      "Cloud Functions",
      "Firebase Storage",
      "Firebase Cloud Messaging",
      "Google Maps",
      "Geolocation",
      "Push Notifications",
      "Role-Based Access",
      "Material Design"
    ],
    accent: "pastel-mint",
  },
  {
    title: "EcoCity Points",
    category: "Native Android Application / Environmental Management",
    description:
      "Android εφαρμογή για την καταγραφή, οργάνωση και διαχείριση σημείων περιβαλλοντικού ενδιαφέροντος. Η εφαρμογή αναπτύχθηκε με Kotlin και Jetpack Compose, αξιοποιώντας τη βιβλιοθήκη Room και τη βάση δεδομένων SQLite για τοπική αποθήκευση πληροφοριών. Υποστηρίζει πλήρεις CRUD λειτουργίες, αναζήτηση σημείων, κατηγοριοποίηση, αξιολόγηση, διαχείριση κατάστασης και προβολή αναλυτικών πληροφοριών. Περιλαμβάνει καταγραφή γεωγραφικών συντεταγμένων μέσω GPS, επιλογή φωτογραφιών από τη συλλογή της συσκευής, τοπική αποθήκευση εικόνων και προβολή τοποθεσιών μέσω Google Maps. Η πλοήγηση μεταξύ των οθονών υλοποιήθηκε με Navigation Compose, προσφέροντας ένα σύγχρονο και εύχρηστο περιβάλλον χρήστη.",
    video: "/videos/app-screen-record.mp4",
    link: "https://github.com/evita-kartaki/EcoCity-Points",
    tags: [
      "Android Studio",
      "Kotlin",
      "Jetpack Compose",
      "Room Database",
      "SQLite",
      "CRUD Operations",
      "Navigation Compose",
      "GPS",
      "Geolocation",
      "Google Maps",
      "Local Storage",
      "Image Management",
      "Material Design"
    ],
    accent: "pastel-lavender",
  },
];

const AndroidShowcase = () => {
  return (
    <section className="relative bg-secondary/40 py-24 md:py-32">
      <div className="container mx-auto px-6">

        {/* HEADER */}
        <div className="mb-16 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <Reveal variant="left">
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
              — Android / Mobile Application Development
            </p>

            <h1 className="font-display text-4xl font-semibold leading-tight md:text-5xl">
              Android{" "}
              <span className="italic text-accent">
                development
              </span>
            </h1>
          </Reveal>

          <Reveal variant="right" delay={120}>
            <p className="max-w-md text-muted-foreground">
              Συλλογή native Android εφαρμογών με έμφαση
              στο mobile UI, τη διαχείριση δεδομένων,
              τις υπηρεσίες τοποθεσίας και την ανάπτυξη
              λειτουργικών λύσεων για πραγματικές ανάγκες.
            </p>
          </Reveal>
        </div>

        {/* GRID */}
        <div className="grid gap-8 md:grid-cols-2">
          {androidProjects.map((project, index) => (
            <Reveal
              key={project.title}
              variant={index % 2 === 0 ? "left" : "right"}
              delay={(index % 2) * 120}
            >
              <article className="group relative h-full overflow-hidden rounded-3xl border border-border bg-card p-5 shadow-soft transition-all hover:-translate-y-1 hover:shadow-card md:p-6">

                {/* BACKGROUND GLOW */}
                <div
                  className="absolute -right-20 -top-20 h-48 w-48 rounded-full opacity-50 blur-3xl transition-opacity group-hover:opacity-80"
                  style={{
                    backgroundColor: `hsl(var(--${project.accent}))`,
                  }}
                />

                <div className="relative">

                  {/* VIDEO */}
                  <div className="flex items-center justify-center overflow-hidden rounded-2xl border border-border bg-background p-4 md:p-6">
                    <video
                      src={project.video}
                      className="aspect-[9/16] w-full max-w-[380px] rounded-xl object-contain transition-transform duration-500 group-hover:scale-[1.02]"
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

                    {/* GITHUB LINK */}
                    {project.link && (
                      <div className="mt-8 flex flex-wrap gap-4">
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-sm font-medium text-foreground transition-colors hover:text-accent"
                        >
                          GitHub Repository
                          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </a>
                      </div>
                    )}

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

export default AndroidShowcase;