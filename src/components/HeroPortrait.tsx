import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useLoading } from "../context/LoadingProvider";
import { config } from "../config";
import { setProgress } from "./Loading";
import { setPortraitTimeline } from "./utils/GsapScroll";
import "./styles/HeroPortrait.css";

const HeroPortrait = () => {
  const { setLoading } = useLoading();
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let active = true;
    const progress = setProgress(setLoading);

    const image = new Image();
    image.src = config.developer.portrait;
    const finish = () => {
      if (active) progress.loaded();
    };
    image.decode().then(finish, finish);

    const context = gsap.context(setPortraitTimeline);

    const inner = innerRef.current;
    const moveX = gsap.quickTo(inner, "x", { duration: 0.9, ease: "power3" });
    const moveY = gsap.quickTo(inner, "y", { duration: 0.9, ease: "power3" });
    const onMouseMove = (event: MouseEvent) => {
      moveX((event.clientX / window.innerWidth - 0.5) * -24);
      moveY((event.clientY / window.innerHeight - 0.5) * -12);
    };
    document.addEventListener("mousemove", onMouseMove);

    return () => {
      active = false;
      progress.stop();
      context.revert();
      document.removeEventListener("mousemove", onMouseMove);
    };
  }, [setLoading]);

  return (
    <div className="hero-portrait" aria-hidden="true">
      <div className="hero-portrait-in" ref={innerRef}>
        <div className="hero-portrait-glow"></div>
        <img src={config.developer.portrait} alt="" decoding="async" />
      </div>
    </div>
  );
};

export default HeroPortrait;
