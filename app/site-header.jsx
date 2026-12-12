"use client";

import { useId, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { services } from "./services";

export default function SiteHeader({ backLink }) {
  const menu = useRef(null);
  const menuId = useId();
  const titleId = useId();
  const closeMenu = () => menu.current.close();
  // On the About page the About button becomes a way back home.
  const onAbout = usePathname() === "/about";

  return (
    <header className="site-header">
      <div className="site-header-start">
        <Link href={onAbout ? "/" : "/about"} className="site-about">{onAbout ? "Home" : "About"}</Link>
        {backLink}
      </div>
      <Link href="/" className="site-wordmark" aria-label="Cultre Boat home">
        <span className="site-wordmark-name">Cultre Boat</span>
        <span className="site-wordmark-tagline">Brand strategy &amp; digital creation · New Delhi</span>
      </Link>
      <button className="site-menu-toggle" type="button" aria-haspopup="dialog" aria-controls={menuId} onClick={() => menu.current.showModal()}>
        <span className="site-menu-label">Menu</span> <span className="site-menu-icon" aria-hidden="true" />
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
          <Link href="/about" onClick={closeMenu}>About</Link>
          <a href="https://www.cultreboat.com/contact" onClick={closeMenu}>Contact</a>
        </nav>
      </dialog>
    </header>
  );
}
