import "./App.css";
import Navbar from "./Navbar";
import Hero from "./Hero";
import About from "./About.jsx";


function App() {
  return (
    <div className="wrap" id="home">
      <Navbar />
        <Hero />
        <About />
      
    </div>
  );
}
export default App;
