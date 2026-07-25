
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/AboutMe";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Education from "@/components/Education";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <Navbar />
      <Hero />
      <About />
      <Projects />  
      <Experience />
      <Skills />
      <Education />
      <Contact />

    </main>
  );
}