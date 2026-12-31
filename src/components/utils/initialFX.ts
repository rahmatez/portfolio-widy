import { TextSplitter } from "../../utils/textSplitter";
import gsap from "gsap";
import { lenis } from "../Navbar";

export function initialFX() {
  document.body.style.overflowY = "auto";
  lenis?.start();
  document.getElementsByTagName("main")[0].classList.add("main-active");

  const selectors = [
    ".landing-hello",
    ".landing-intro h1 .name-line",
  ];
  const elements = selectors.flatMap((selector) =>
    Array.from(document.querySelectorAll(selector))
  );
  const landingText = new TextSplitter(elements, {
    type: "chars,lines",
    linesClass: "split-line",
  });
  // The role is long enough to wrap, so keep each word whole.
  const roleText = new TextSplitter(".landing-role-text", {
    type: "chars,words",
  });
  gsap.fromTo(
    [...landingText.chars, ...roleText.chars],
    { opacity: 0, y: 80, filter: "blur(5px)" },
    {
      opacity: 1,
      duration: 1.2,
      filter: "blur(0px)",
      ease: "power3.inOut",
      y: 0,
      stagger: 0.025,
      delay: 0.3,
    }
  );

  gsap.fromTo(
    ".landing-photo img",
    { scale: 1.08 },
    { scale: 1, duration: 2.4, ease: "power2.out" }
  );

  gsap.fromTo(
    [".header", ".icons-section", ".nav-fade"],
    { opacity: 0 },
    {
      opacity: 1,
      duration: 1.2,
      ease: "power1.inOut",
      delay: 0.1,
    }
  );
}
