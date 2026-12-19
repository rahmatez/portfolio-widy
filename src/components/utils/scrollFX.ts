import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const reducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// The cover drifts and fades as it scrolls away.
function setLandingScroll() {
  gsap
    .timeline({
      scrollTrigger: {
        trigger: ".landing-section",
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    })
    .to(".landing-container", { y: "25%", opacity: 0, ease: "none" }, 0)
    .to(".landing-photo img", { yPercent: 12, ease: "none" }, 0);
}

// Elements marked .reveal rise into place the first time they scroll in.
function setReveal() {
  gsap.utils.toArray<HTMLElement>(".reveal").forEach((element) => {
    gsap.fromTo(
      element,
      { autoAlpha: 0, y: 50 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: { trigger: element, start: "top 88%" },
      }
    );
  });
}

// The fixed social icons sit near the bottom-left of the screen: turn them
// cream while the cover photo or a maroon band is behind them.
function setBandIcons() {
  gsap.utils.toArray<HTMLElement>(".landing-section, .band").forEach((band) => {
    ScrollTrigger.create({
      trigger: band,
      start: "top 85%",
      end: "bottom 85%",
      toggleClass: { targets: ".icons-section", className: "icons-on-band" },
    });
  });
}

export function setScrollFX() {
  setBandIcons();
  if (reducedMotion()) return;
  setLandingScroll();
  setReveal();
}
