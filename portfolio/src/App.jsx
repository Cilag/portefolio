import NavBar from "./components/NavBar";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import About from "./components/About";
import Experience from "./components/Experience";
import Contact from "./components/Contact";

const App = () => (
  <div className="overflow-x-hidden">
    <NavBar />
    <main className="mx-auto max-w-[1600px] px-4 md:px-10">
      <Hero />
      <Projects />
      <Skills />
      <About />
      <Experience />
      <Contact />
    </main>
  </div>
);

export default App;
