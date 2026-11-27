import Navbar from "./components/Navbar";
import ScrollTools from "./components/ScrollTools";
import Home from "./pages/Home";
import About from "./pages/About";
import Skills from "./pages/Skills";
import Projects from "./pages/Projects";
import Experience from "./pages/Experience";
import Contact from "./pages/Contact";
import Footer from "./components/Footer";
import AmbientSpotlight from "./components/AmbientSpotlight";

export default function App() {
  return (
    <>
      <Navbar />
      <AmbientSpotlight />
      <ScrollTools />
      <Home />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Contact />
      <Footer />
    </>
  );
}
