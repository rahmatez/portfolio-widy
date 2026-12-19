import { useEffect } from "react";
import HoverLinks from "./HoverLinks";
import ThemeToggle from "./ThemeToggle";
import Lenis from "lenis";
import "./styles/Navbar.css";
import { config } from "../config";

export let lenis: Lenis | null = null;

const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
  if (window.innerWidth <= 1024 || !lenis) return;
  const section = e.currentTarget.getAttribute("data-href");
  const target = section && document.querySelector<HTMLElement>(section);
  if (!target) return;
  e.preventDefault();
  lenis.scrollTo(target, { offset: 0, duration: 1.5 });
};

const Navbar = () => {
  useEffect(() => {
    const instance = new Lenis({
      duration: 1.7,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1.7,
      touchMultiplier: 2,
      infinite: false,
    });
    lenis = instance;

    // Paused until the intro animation starts it.
    instance.stop();

    let frame = requestAnimationFrame(function raf(time: number) {
      instance.raf(time);
      frame = requestAnimationFrame(raf);
    });

    const onResize = () => instance.resize();
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", onResize);
      instance.destroy();
      if (lenis === instance) lenis = null;
    };
  }, []);

  return (
    <>
      <div className="header">
        <a href="/#" className="navbar-title" data-cursor="disable">
          TNW
        </a>
        <a
          href={`mailto:${config.contact.email}`}
          className="navbar-connect"
          data-cursor="disable"
        >
          {config.contact.email}
        </a>
        <ul>
          <li>
            <a data-href="#about" href="#about" onClick={handleNavClick}>
              <HoverLinks text="ABOUT" />
            </a>
          </li>
          <li>
            <a data-href="#experience" href="#experience" onClick={handleNavClick}>
              <HoverLinks text="EXPERIENCE" />
            </a>
          </li>
          <li>
            <a data-href="#contact" href="#contact" onClick={handleNavClick}>
              <HoverLinks text="CONTACT" />
            </a>
          </li>
        </ul>
        <ThemeToggle />
      </div>

      <div className="landing-circle1"></div>
      <div className="landing-circle2"></div>
      <div className="nav-fade"></div>
    </>
  );
};

export default Navbar;
