"use client";

import { useId, useRef } from "react";
import Link from "next/link";
import { services } from "./services";

export default function SiteHeader({ backLink }) {
  const menu = useRef(null);
  const menuId = useId();
  const titleId = useId();
  const closeMenu = () => menu.current.close();

  return (
    <header className="site-header">
      <Link href="/" className="site-wordmark" aria-label="Cultre Boat home">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 68" width="60" height="51" aria-hidden="true" className="ship-logo">
  <rect width="80" height="68" rx="13" fill="#10252b"/>
  <g className="ship-roll">
    <path d="M40 43V8M22 43V20M56 42V16" fill="none" stroke="#d5b184" strokeWidth="1.8"/>
    <path d="M40 7q7 3 14 0l-5 5-9-1Z" fill="#fd9156"/>
    <g className="ship-canvas" fill="#f5dfb8">
      <path d="M30 13q8 2 17 0-3 6 1 10-10-2-20 1 4-6 2-11Z"/>
      <path d="M29 26q10-2 20 0-3 7 2 12-13-3-26 1 5-7 4-13Z"/>
      <path d="M15 23q6 1 11 0-3 7-1 12l-13 2q5-8 3-14Z"/>
      <path d="m54 19 11 15-12 2q3-8 1-17Z"/>
    </g>
    <path d="m9 38 12 4 36-2 15-8-9 13-10 6H24q-9-3-15-13Z" fill="#dfa86e"/>
    <path d="m21 44 36-1-5 2-26 2Z" fill="#10252b"/>
  </g>
  <svg x="8" y="51" width="64" height="12" viewBox="0 0 64 12">
    <path className="ship-wake" d="M-16 5q4-4 8 0t8 0t8 0t8 0t8 0t8 0t8 0t8 0t8 0t8 0t8 0t8 0" fill="none" stroke="#8dd7c9" strokeWidth="2.5"/>
  </svg>
</svg>
        <span>Cultre<br />Boat</span>
      </Link>
      {backLink}
      <button className="site-menu-toggle" type="button" aria-haspopup="dialog" aria-controls={menuId} onClick={() => menu.current.showModal()}>
        Menu <span aria-hidden="true" />
      </button>
      <dialog className="site-menu" ref={menu} id={menuId} aria-labelledby={titleId}>
        <div className="site-menu-heading">
          <h2 id={titleId}>Cultre Boat</h2>
          <form method="dialog"><button type="submit" autoFocus>Close <span aria-hidden="true">×</span></button></form>
        </div>
        <nav className="site-menu-primary" aria-label="Main navigation">
          <Link href="/" onClick={closeMenu}>Home</Link>
          <Link href="/work" onClick={closeMenu}>Selected Work</Link>
          <Link href="/explore" onClick={closeMenu}>Explore</Link>
        </nav>
        <nav className="site-menu-studio" aria-label="Studio navigation">
          {services.map(({ title, href }) => <a key={title} href={href} onClick={closeMenu}>{title}</a>)}
          <a href="https://www.cultreboat.com/about-us" onClick={closeMenu}>About</a>
          <a href="https://www.cultreboat.com/contact" onClick={closeMenu}>Contact</a>
        </nav>
      </dialog>
    </header>
  );
}
