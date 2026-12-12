"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

// The site's own palette, layered in order: paper, grey, accent orange, then ink for the title.
const bands = ["#F7ECE6", "#CBCDD1", "#FD9156", "#000000"];
const letters = "Cultre Boat".split("");

// The opening title card. It plays once, when the site is first loaded on the home page:
// not on other pages, and not when coming back to the home page from inside the site.
export default function PageIntro() {
  const pathname = usePathname();
  // Decided on the first render only; the layout keeps this component mounted across pages.
  const [show, setShow] = useState(() => pathname === "/");

  useEffect(() => {
    if (!show) return;
    const skip = (event) => { if (event.key === "Escape") setShow(false); };
    window.addEventListener("keydown", skip);
    return () => window.removeEventListener("keydown", skip);
  }, [show]);

  // Leaving the home page before the intro ends should not carry it onto the next page.
  useEffect(() => { if (pathname !== "/") setShow(false); }, [pathname]);

  if (!show) return null;
  return (
    <div
      className="page-intro"
      aria-hidden="true"
      onPointerDown={() => setShow(false)}
      onAnimationEnd={(event) => { if (event.animationName === "page-intro-end") setShow(false); }}
    >
      {bands.map((color, i) => (
        <span className="page-intro-band" key={color} style={{ "--i": i, "--band": color }} />
      ))}
      <div className="page-intro-card">
        <span className="page-intro-name">
          {letters.map((letter, i) => (
            <span className="page-intro-letter" key={i} style={{ "--i": i }}>{letter === " " ? " " : letter}</span>
          ))}
        </span>
        <span className="page-intro-slate">Reel 01 <i /> Selected Work</span>
      </div>
    </div>
  );
}
