import Navbar from "./components/Navbar";
import Hero from "./components/Hero"
import Projects from "./components/Projects";
import Footer from "./components/Footer";
import Skills from "./components/Skills";
import Exper from "./components/Exper";
import Contact from "./components/Contact";
function App() {
  return (
    <h1 className="text-5xl text-blue-500 text-center mt-10">
      <Hero/>
      <Navbar/>
      <Projects/>
      <Skills/>
      <Exper/>
      <Contact/>
      <Footer/>
    </h1>
  );
}

export default App;