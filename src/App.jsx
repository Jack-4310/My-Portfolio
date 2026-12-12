import "./App.css";
import Navbar from "./Navbar";
import Hero from "./Hero";
import About from "./About.jsx";
import Skills from "./Skills.jsx";
import Projects from "./Projects.jsx";
import Services from "./Services.jsx";
import TechStack from "./TechStack.jsx";
import Contact from "./Contact.jsx";


function App() {
  return (
    <div className="wrap" id="home">
      <Navbar />
        <Hero />
        <About />
        <TechStack />
        <Skills />
        <Projects />
        <Services/>
        <Contact/>
    </div>
  );
}
export default App;
