import About from "./components/home/About";
import Connect from "./components/home/Connect";
import Currently from "./components/home/Currently";
import Hero from "./components/home/Hero";
import Projects from "./components/home/Projects";
import TechStack from "./components/home/TechStack";
import WhatIDo from "./components/home/WhatIDo";

import Footer from "./components/layout/Footer";
import Navbar from "./components/layout/Navbar";

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <Currently />
        <WhatIDo />
        <Projects />
        <TechStack />
        <About />
        <Connect />
      </main>

      <Footer />
    </>
  );
}

export default App;