import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/Reveal";

const fullStackProjects = [

  {
    title: "Book Rooms Management System",
    category: "Full Stack Web Application / Room Booking System",
    description:
      "Full stack εφαρμογή για τη διαχείριση και κράτηση αιθουσών σε πανεπιστημιακά ή εταιρικά περιβάλλοντα. Το σύστημα υλοποιεί REST API με Django REST Framework και MySQL, προσφέροντας λειτουργίες διαχείρισης χρηστών, ρόλων και χώρων. Υποστηρίζει κρατήσεις σε πραγματικό χρόνο μέσω ημερολογίου, καταγραφή εισόδου επισκεπτών με QR code, καθώς και guest booking χωρίς σύνδεση. Περιλαμβάνει authentication με JWT και Google OAuth, αποστολή email ειδοποιήσεων και σύγχρονο frontend με React, Vite και Bootstrap για δυναμικό και responsive περιβάλλον χρήστη.",
    video: "/videos/bookrooms.mp4",
    link: "https://preeminent-hummingbird-28eaf5.netlify.app",
    github: "https://github.com/evita-kartaki/book-rooms",
    tags: [
      "Full Stack",
      "Python",
      "Django",
      "Django REST Framework",
      "MySQL",
      "JWT Authentication",
      "Google OAuth",
      "React",
      "Vite",
      "Bootstrap",
      "REST API",
      "Room Booking",
      "QR Code",
      "Calendar Integration"
    ],
    accent: "pastel-pink",
  },
  {
    title: "Hogwarts Magic Management",
    category: "Full Stack REST API / CRUD Application",
    description:
      "Full stack εφαρμογή για τη διαχείριση μαγικών αντικειμένων του Hogwarts, με βασικές κατηγορίες τα Ξόρκια και τα Φίλτρα. Το project υλοποιεί REST API με Express.js, MongoDB Atlas και Mongoose, ακολουθώντας MVC αρχιτεκτονική. Υποστηρίζει CRUD λειτουργίες για προσθήκη, ανάκτηση, ενημέρωση και διαγραφή αντικειμένων, αναζητήσεις με φίλτρα, αλλαγή κατάστασης, αναβάθμιση δύναμης και σύνδεση frontend με live backend μέσω Render.",
    video: "/videos/hogwarts.mp4",
    link: "https://scintillating-cuchufli-8354b2.netlify.app",
    github: "https://github.com/evita-kartaki/Hogwarts-Magic-Management",
    tags: [
      "Full Stack",
      "JavaScript",
      "Node.js",
      "Express.js",
      "MongoDB Atlas",
      "Mongoose",
      "REST API",
      "CRUD",
      "MVC Architecture",
      "Postman Testing",
      "Render",
      "Netlify",
    ],
    accent: "pastel-lavender",
  },


{
  title: "NEXORA – Personalized E-Commerce Platform",
  category: "Full Stack Web Application / Personalized Recommendation System",
  description:
    "Full stack εφαρμογή ηλεκτρονικού εμπορίου με ενσωματωμένο σύστημα εξατομικευμένων προτάσεων προϊόντων. Η πλατφόρμα αναπτύχθηκε με Python, Flask και SQLite, προσφέροντας λειτουργίες εγγραφής και σύνδεσης χρηστών, προβολής προϊόντων ανά κατηγορία, διαχείρισης καλαθιού αγορών και ολοκλήρωσης δοκιμαστικών παραγγελιών. Διαθέτει μηχανισμό εξατομίκευσης που αναλύει τις προτιμήσεις των χρηστών, το ιστορικό προβολών και τις αγορές τους, υπολογίζοντας δυναμικά βαθμολογίες ενδιαφέροντος για κάθε κατηγορία προϊόντων. Με βάση τη συμπεριφορά του χρήστη, δημιουργεί προσωποποιημένες προτάσεις και προσαρμόζει το περιεχόμενο της αρχικής σελίδας. Περιλαμβάνει επίσης δυναμικά προφίλ ενδιαφερόντων, κατηγοριοποίηση χρηστών μέσω stereotypes και ενότητα My Preferences για την παρακολούθηση των προτιμήσεων. Το frontend υλοποιήθηκε με HTML, CSS, JavaScript και Jinja2, προσφέροντας σύγχρονο και responsive περιβάλλον χρήστη.",
  video: "/videos/Application-Presentation-Video.mp4",
  link: "https://nexora-o5o6.onrender.com",
  github: "https://github.com/evita-kartaki/Nexora",
  tags: [
    "Full Stack",
    "Python",
    "Flask",
    "SQLite",
    "HTML",
    "CSS",
    "JavaScript",
    "Jinja2",
    "E-Commerce",
    "Personalization Engine",
    "Recommendation System",
    "User Profiling",
    "Behavioral Analysis",
    "Interest Scoring",
    "User Stereotypes",
    "Session Authentication",
    "Responsive Design"
  ],
  accent: "pastel-pink",
},


];

const FullStackShowcase = () => {
  return (
    <section className="relative bg-secondary/40 py-24 md:py-32">
      <div className="container mx-auto px-6">
        {/* HEADER */}
        <div className="mb-16 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <Reveal variant="left">
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
              — Full Stack / REST API Project
            </p>

            <h1 className="font-display text-4xl font-semibold leading-tight md:text-5xl">
              Full Stack{" "}
              <span className="italic text-accent"> projects</span>
            </h1>
          </Reveal>

          <Reveal variant="right" delay={120}>
            <p className="max-w-md text-muted-foreground">
              Project που συνδυάζει frontend εφαρμογή, backend REST API,
              MongoDB αποθήκευση δεδομένων και πλήρες online deployment.
            </p>
          </Reveal>
        </div>

        {/* GRID */}
        <div className="grid gap-8 md:grid-cols-2">
          {fullStackProjects.map((project, index) => (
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
                  <div className="overflow-hidden rounded-2xl border border-border bg-background aspect-[1.85/1]">
                    <video
                        src={project.video}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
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

export default FullStackShowcase;