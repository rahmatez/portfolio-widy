import { useEffect, useRef } from "react";
import "./styles/Cursor.css";
import gsap from "gsap";

const cursorTarget = (node: EventTarget | null) =>
  node instanceof Element
    ? node.closest<HTMLElement>("[data-cursor]")
    : null;

const Cursor = () => {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    let hover = false;
    const mousePos = { x: 0, y: 0 };
    const cursorPos = { x: 0, y: 0 };
    const moveX = gsap.quickTo(cursor, "x", { duration: 0.1 });
    const moveY = gsap.quickTo(cursor, "y", { duration: 0.1 });

    let frame = requestAnimationFrame(function loop() {
      if (!hover) {
        const delay = 6;
        cursorPos.x += (mousePos.x - cursorPos.x) / delay;
        cursorPos.y += (mousePos.y - cursorPos.y) / delay;
        moveX(cursorPos.x);
        moveY(cursorPos.y);
      }
      frame = requestAnimationFrame(loop);
    });

    const onMouseMove = (e: MouseEvent) => {
      mousePos.x = e.clientX;
      mousePos.y = e.clientY;
      cursor.classList.add("cursor-ready");
    };

    // Delegated, so elements rendered later (such as the certificate
    // viewer) get the same cursor behaviour as those present at mount.
    const onMouseOver = (e: MouseEvent) => {
      const target = cursorTarget(e.target);
      if (!target) return;
      if (target.dataset.cursor === "icons") {
        const rect = target.getBoundingClientRect();
        cursor.classList.add("cursor-icons");
        moveX(rect.left);
        moveY(rect.top);
        cursor.style.setProperty("--cursorH", `${rect.height}px`);
        hover = true;
      }
      if (target.dataset.cursor === "disable") {
        cursor.classList.add("cursor-disable");
      }
    };

    const onMouseOut = (e: MouseEvent) => {
      const from = cursorTarget(e.target);
      if (!from || cursorTarget(e.relatedTarget) === from) return;
      cursor.classList.remove("cursor-disable", "cursor-icons");
      hover = false;
    };

    document.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseover", onMouseOver);
    document.addEventListener("mouseout", onMouseOut);

    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseover", onMouseOver);
      document.removeEventListener("mouseout", onMouseOut);
    };
  }, []);

  return <div className="cursor-main" ref={cursorRef}></div>;
};

export default Cursor;
