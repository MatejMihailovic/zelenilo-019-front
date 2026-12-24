import { useEffect } from "react";
import About from "../components/About.jsx";
import Abroad from "../components/Abroad.jsx";
import Contact from "../components/Contact.jsx";
import Footer from "../components/Footer.jsx";
import Header from "../components/Header.jsx";
import Hero from "../components/Hero.jsx";
import MobileCallButton from "../components/MobileCallButton.jsx";
import Process from "../components/Process.jsx";
import Projects from "../components/Projects.jsx";
import Services from "../components/Services.jsx";

export default function HomePage() {
  // The page renders after the browser has tried to jump to a #section in the URL,
  // so scroll to it ourselves (also covers redirects from the old /gallery and /contact pages).
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return;
    requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ block: "start" }));
  }, []);

  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <Services />
        <Projects />
        <Abroad />
        <About />
        <Process />
        <Contact />
      </main>
      <Footer />
      <MobileCallButton />
    </>
  );
}
