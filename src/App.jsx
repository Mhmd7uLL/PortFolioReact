import { Routes, Route } from "react-router-dom";

import "./App.css";
import Navbar from "./components/Navbar.jsx";
import Home from "./page/Home.jsx";
import About from "./page/About.jsx";
import Projects from "./page/Projects.jsx";
import Contact from "./page/Contact.jsx";
import Footer from "./components/Footer.jsx";
import NavBot from "./components/NavbarBot.jsx";

function App() {
  return (
    <div className="App bg-[#222] min-h-screen relative overflow-hidden">
      <Navbar />
      <NavBot />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      <Footer />
    </div>
  );
}

export default App;
