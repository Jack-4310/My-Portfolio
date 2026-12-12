import "./App.css";
import Navbar from "./Navbar";
import Hero from "./Hero";
import About from "./About.jsx";
import TechStack from "./TechStack";
import Skills from "./Skills";
import Projects from "./Projects";
import Services from "./Services";
import Contact from "./Contact";

function App() {
  return (
    <div className="wrap" id="home">
      <Navbar />
      <Hero />
      <About />
      <TechStack />
      <Skills />
      <Projects />
      <Services />
      <Contact />
    </div>
  );
}
export default App;
