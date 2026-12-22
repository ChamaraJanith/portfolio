import React from "react";
import {
  Navbar,
  Hero,
  About,
  Tech,
  Experience,
  Works,
  Contact,
  CosmicGridCanvas,
  Footer,
  CustomCursor,
  BootSequence,
  ScrollTelemetryHUD,
} from "./components";

const App = () => {
  return (
    <div
      style={{
        position: "relative",
        zIndex: 0,
        backgroundColor: "var(--bg-obsidian)",
        minHeight: "100vh",
      }}
    >
      <BootSequence />
      <div className="film-grain" aria-hidden="true" />
      <CosmicGridCanvas />
      <CustomCursor />
      <ScrollTelemetryHUD />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Works />
        <Tech />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default App;
