import React from "react";
import Navbar from "./sections/Navbar";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Projects from "./sections/Projects";
import Experiences from "./sections/Experiences";
import Testimonial from "./sections/Testimonial";
import Contact from "./sections/Contact";
import Footer from "./sections/Footer";
import Certifications from "./sections/Certifications";
import Achievements from "./sections/Achievements";
import ResumeFab from "./components/ResumeFab";
import Stats from "./components/Stats";
import ScrollProgress from "./components/ScrollProgress";

const App = () => {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <Hero />
      <div className="container mx-auto max-w-7xl">
        <Stats />
      </div>
      <div className="container mx-auto max-w-7xl">
        <About />
        <Projects />
        <Experiences />
        <Testimonial />
        <Achievements />
        <Certifications />
        <Contact />
        <Footer />
      </div>
      <ResumeFab />
    </>
  );
};

export default App;
