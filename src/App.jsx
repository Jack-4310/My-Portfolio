import "./App.css";
import Navbar from "./Navbar";
import Hero from "./Hero";
import About from "./About.jsx";
import Skills from "./Skills.jsx";


function App() {
  return (
    <div className="wrap" id="home">
      <Navbar />
        <Hero />
        <About />
        <Skills />
    </div>
  );
}
export default App;
