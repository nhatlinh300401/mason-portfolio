import About from "@/components/About";
import Contact from "@/components/Contact";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Projects from "@/components/Projects";
import ScrollProgress from "@/components/ScrollProgress";
import TechStack from "@/components/TechStack";

export default function Home() {
  return (
    <main>
      <ScrollProgress />
      <Navbar />

      <Hero />
      <Projects />
      <TechStack />
      <About />
      <Contact />
    </main>
  );
}