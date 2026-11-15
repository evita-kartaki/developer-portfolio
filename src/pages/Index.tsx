import Hero from "@/components/portfolio/Hero";
import Profile from "@/components/portfolio/Profile";
import Experience from "@/components/portfolio/Experience";
import Skills from "@/components/portfolio/Skills";
import Projects from "@/components/portfolio/Projects";
import Education from "@/components/portfolio/Education";
import Contact from "@/components/portfolio/Contact";

const Index = () => {
  return (
    <main className="min-h-screen bg-background">
      <h1 className="sr-only">Portfolio — Front-end Developer & WordPress Specialist</h1>
      <Hero />
      <Profile />
      <Experience />
      <Skills />
      <Projects />
      <Education />
      <Contact />
    </main>
  );
};

export default Index;
