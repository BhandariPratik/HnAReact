import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./component/Navbar";
import Home from "./Page/Home";
import Projects from "./component/Project";
// import Portfolio from "./component/Portfolio";
import Team from "./component/Team";
import Contact from "./component/Contact";
import Footer from "./component/Footer";

function App() {
  return (
    <Router>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<Projects />} />
        {/* <Route path="/portfolio" element={<Portfolio />} /> */}
        <Route path="/team" element={<Team />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      <Footer />
    </Router>
  );
}

export default App;