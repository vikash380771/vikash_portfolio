import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Coding from "./components/Coding";
import Education from "./components/Education";
import Contact from "./components/Contact";
import RevealObserver from "./components/RevealObserver";

export default function Home() {
  return (
    <>
      <RevealObserver />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Coding />
        <Education />
        <Contact />
      </main>
    </>
  );
}
