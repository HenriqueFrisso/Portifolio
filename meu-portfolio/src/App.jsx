import Header from "./components/Header";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";
import Achievements from "./pages/Achievements";
import FloatingShapes from "./components/FloatingShapes";

import "./styles/main.css";

export default function App() {
  return (
    <>
      <FloatingShapes /> 
      <Header />

      <main>
        <Home />
        <About />
        <Projects />
        <Achievements />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
