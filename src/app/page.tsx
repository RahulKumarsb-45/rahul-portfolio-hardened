import About from "@/components/About";
import AiAgent from "@/components/AiAgent";
import Certifications from "@/components/Certifications";
import Contact from "@/components/Contact";
import Education from "@/components/Education";
import Experience from "@/components/Experience";
import Extracurricular from "@/components/Extracurricular";
import Footer from "@/components/Footer";
import FutureWork from "@/components/FutureWork";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Experience />
        <Education />
        <Certifications />
        <Extracurricular />
        <AiAgent />
        <FutureWork />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
