import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Courses from "./components/Courses";
import WhyJoin from "./components/WhyJoin";
import Toppers from "./components/Toppers";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Courses />
      <WhyJoin />
      <Toppers />
      <Contact />
      <Footer />
    </>
  );
}

export default App;
