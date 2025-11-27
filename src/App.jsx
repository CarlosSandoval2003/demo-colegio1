import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Levels from "./pages/Levels";
import About from "./pages/About";
import Methodology from "./pages/Methodology";
import Values from "./pages/Values";
import Contact from "./pages/Contact";

const App = () => {
  return (
    <>
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/niveles" element={<Levels />} />
          <Route path="/sobre-nosotros" element={<About />} />
          <Route path="/metodologia" element={<Methodology />} />
          <Route path="/valores" element={<Values />} />
          <Route path="/contacto" element={<Contact />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
};

export default App;
