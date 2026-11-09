import { useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import About from "./About";
import Awards from "./Awards";
import CallToAction from "./CallToAction";
import Career from "./Career";
import Contact from "./Contact";
import Cursor from "./Cursor";
import HeroPortrait from "./HeroPortrait";
import Landing from "./Landing";
import Navbar from "./Navbar";
import SocialIcons from "./SocialIcons";
import WhatIDo from "./WhatIDo";
import Work from "./Work";
import { setAllTimeline } from "./utils/GsapScroll";
import setSplitText from "./utils/splitText";

const MainContainer = () => {
  const [isDesktopView, setIsDesktopView] = useState<boolean>(
    window.innerWidth > 1024
  );

  useEffect(() => {
    const resizeHandler = () => {
      setSplitText();
      setIsDesktopView(window.innerWidth > 1024);
    };
    resizeHandler();
    window.addEventListener("resize", resizeHandler);

    // Line splitting depends on the final font metrics.
    let active = true;
    document.fonts?.ready.then(() => {
      if (!active) return;
      setSplitText();
      ScrollTrigger.refresh();
    });

    return () => {
      active = false;
      window.removeEventListener("resize", resizeHandler);
    };
  }, []);

  useEffect(() => {
    const context = gsap.context(setAllTimeline);
    return () => context.revert();
  }, []);

  return (
    <div className="container-main">
      <Cursor />
      <Navbar />
      <SocialIcons />
      {isDesktopView && <HeroPortrait />}
      <div className="container-main">
        <Landing />
        <About />
        <WhatIDo />
        <Career />
        <Work />
        <Awards />
        <CallToAction />
        <Contact />
      </div>
    </div>
  );
};

export default MainContainer;
