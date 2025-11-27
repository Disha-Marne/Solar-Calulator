import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// Import pages
import Home from "./pages/Home";
import Calculator from "./pages/Calculator";
import Projects from "./pages/Projects";
import GovernmentScheme from "./pages/Government";
import Products from "./pages/Services";
import Contact from "./pages/Contact";
import About from "./pages/About";
import House from "./pages/House";

function App() {
  return (
    <>
      {/* Fixed Navbar */}
      <Navbar />

      {/* Add top padding to prevent overlap with fixed navbar */}
      <main className="pt-[80px]">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/calculator" element={<Calculator />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/scheme" element={<GovernmentScheme />} />
          
          {/* --- THIS IS THE CORRECTED LINE --- */}
          <Route path="/services" element={<Products />} />
          
          <Route path="/contact" element={<Contact />} />
          <Route path="/about" element={<About />} />
          <Route path="/House" element={<House />} />

        </Routes>
      </main>

      {/* Footer */}
      <Footer />
    </>
  );
}

export default App;