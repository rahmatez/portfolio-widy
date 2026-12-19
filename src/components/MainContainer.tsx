import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import About from "./About";
import Achievement from "./Achievement";
import Awards from "./Awards";
import Contact from "./Contact";
import Cursor from "./Cursor";
import Education from "./Education";
import Experience from "./Experience";
import Internship from "./Internship";
import Landing from "./Landing";
import Navbar from "./Navbar";
import Organization from "./Organization";
import Skills from "./Skills";
import SocialIcons from "./SocialIcons";
import { setScrollFX } from "./utils/scrollFX";
import setSplitText from "./utils/splitText";

// Sections follow the order of the Canva portfolio.
const MainContainer = () => {
  useEffect(() => {
    setSplitText();
    window.addEventListener("resize", setSplitText);

    // Line splitting depends on the final font metrics.
    let active = true;
    document.fonts?.ready.then(() => {
      if (!active) return;
      setSplitText();
      ScrollTrigger.refresh();
    });

    return () => {
      active = false;
      window.removeEventListener("resize", setSplitText);
    };
  }, []);

  useEffect(() => {
    const context = gsap.context(setScrollFX);
    // Lazy images change the page height as they load.
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    return () => {
      window.removeEventListener("load", refresh);
      context.revert();
    };
  }, []);

  return (
    <div className="container-main">
      <Cursor />
      <Navbar />
      <SocialIcons />
      <Landing />
      <About />
      <Education />
      <Skills />
      <Experience />
      <Internship />
      <Organization />
      <Achievement />
      <Awards />
      <Contact />
    </div>
  );
};

export default MainContainer;
