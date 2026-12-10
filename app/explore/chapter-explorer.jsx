"use client";

import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import Link from "next/link";
import { services } from "../services";
import { campaigns } from "../campaigns";
import SiteHeader from "../site-header";
import socialProjects from "./social-projects.json";

const pernia = campaigns.find(({ slug }) => slug === "fashionably-pernia");
const asset = (path) => `https://www.cultreboat.com${path}`;
const socialCategories = ["Fashion", "Accessories", "Lifestyle", "Beauty", "Food", "Decor/Home", "Creators"];
const chapters = [
  {
    ...services[0], id: "design", mark: "D",
    headline: "Decoding branding",
    intro: "Brand Identity Design · Tone Of Voice",
    narrative: "A brand’s identity starts with how it looks and speaks. Follow that language from campaign photography into print, layouts, and the details that hold it together.",
    image: "/campaigns/fashion-editorial.webp",
    work: [
      { title: "Brand Identity Design", image: "/campaigns/gur-organics.webp", copy: "Gurorganic Campaign · Fashion Photography", images: [["/campaigns/fashion-photography.webp", "Fashion Photography"]] },
      { title: "Creative Direction and Strategy", image: "/campaigns/kalki-fashion.webp", copy: "Brand Positioning · Kalki Fashion", images: [["/campaigns/product-photography.webp", "Product Photography"]], film: campaigns.find(({ slug }) => slug === "kalki-fashion").film },
      { title: "Visual Vocabulary", image: asset("/Design/webp/D_img1.webp"), copy: "Exhibition Guidelines", images: [[asset("/Design/webp/D_img2.webp"), "Visual Vocabulary Design 2"]] },
      { title: "Print and Digital Design", image: asset("/Design/webp/print_1.webp"), copy: "Collaterals", images: [[asset("/Design/webp/print_2.webp"), "Print Design 2"]] },
      { title: "Layouts", image: asset("/layout/img1.png"), images: ["1", "4", "6", "2", "5", "7", "Group"].map((name, index) => [asset(`/Mailer/webp/${name}.webp`), `Portfolio item ${index + 1}`]) },
      { title: "Brand identities", image: asset("/brands/png/1.png"), logos: true, images: Array.from({ length: 13 }, (_, index) => {
        const number = index + 2;
        return [asset(`/brands/png/${number}.png`), `Logo ${number}`];
      }) },
    ],
  },
  {
    ...services[1], id: "pr", mark: "PR",
    headline: "Decoding impact",
    intro: "Editorial Calendar · Collaborations",
    narrative: "Follow a campaign from its editorial calendar to the people who carry it into public view, including collaborators, stylists, and the media.",
    work: [
      { title: "Collaborations", image: asset("/PR-images/PR-first.webp"), images: [[asset("/PR-images/PR_2.webp"), "Press coverage"]] },
      { title: "Celebrity Sourcing", image: asset("/Vamika-janvi/web/vamika2.jpeg"), copy: "Vamika · Janvi Kapoor", images: [[asset("/Vamika-janvi/web/janvikapoor1.jpeg"), "Janvi Kapoor"]] },
      { title: "Media & Stylists", image: asset("/PR-images/webp/PR-section2-img1.webp"), copy: "Coverage & Placements", images: [[asset("/PR-images/webp/PR-section2-img2.webp"), "Stylist placement"]] },
      { title: "Portfolio", image: asset("/PR-images/webp/1.webp"), images: ["2", "16-1", ...Array.from({ length: 13 }, (_, i) => String(i + 3)), "17", "18", "19", "20"].map((name, index) => [asset(`/PR-images/webp/${name}.webp`), `Fashion ${index + 2}`]) },
      { title: "Creative Consultancy", image: asset("/third/webp/PR4_1.webp"), copy: "Impactful PR Approach", images: [3, 2, 1, 5, 6, 7, 8, 9, 11, 12].map((number, index) => [asset(`/third/webp/PR${number}_1.webp`), `Creative consultancy portfolio item ${index + 2}`]) },
      { title: "Influencers", image: asset("/Influencers/webp/img1.webp"), images: ["2", "3", "n11", "4", "5", "6", "7", "8", "9", "10"].map((number, index) => [asset(`/Influencers/webp/img${number}.webp`), `Influencer portfolio item ${index + 2}`]) },
      { title: "Stylists", image: asset("/stylist/webp/img1.webp"), images: [2, 3, 4, 5, 6].map((number) => [asset(`/stylist/webp/img${number}.webp`), `Stylist ${number}`]) },
    ],
  },
  {
    ...services[2], id: "social", mark: "S",
    headline: "Social portfolio",
    intro: "Fashion · Accessories · Lifestyle · Beauty · Food · Decor/Home · Creators",
    narrative: "Begin with Fashionably Pernia’s reel, then see how the studio tells different stories for fashion labels, beauty brands, restaurants, and creators.",
    work: [
      { title: pernia.title, image: pernia.poster, film: pernia.video },
      ...socialCategories.map((title) => {
        const projects = socialProjects.filter(({ category }) => category === title.toUpperCase());
        const lead = projects.find(({ image }) => image);
        const rest = projects.filter((project) => project !== lead);
        return { title, image: lead.image, imageAlt: lead.title, images: rest.map(({ image, title: name }) => [image, name]) };
      }),
    ],
  },
];

const chapterNumber = (index) => String(index + 1).padStart(2, "0");
const imagePages = (images) => Array.from({ length: Math.ceil(images.length / 3) }, (_, index) => images.slice(index * 3, index * 3 + 3));
const chapterFromLocation = () => chapters.findIndex(({ id }) => window.location.hash === `#${id}`);

export default function ChapterExplorer({ indexHref = "/explore", showFooter = true }) {
  const [selected, setSelected] = useState(-1);
  const [readingChapter, setReadingChapter] = useState(null);
  const heading = useRef(null);
  const storyPanel = useRef(null);
  const storyPosition = useRef(null);
  const stopStoryWheel = useRef(null);
  const storyArtwork = useRef(null);
  const imageDialog = useRef(null);
  const [preview, setPreview] = useState(null);
  const navigated = useRef(false);
  const chapter = chapters[selected];
  const reading = chapter?.id === readingChapter;
  const next = chapters[selected + 1];

  useEffect(() => {
    const syncChapter = () => {
      setSelected(chapterFromLocation());
      setReadingChapter(null);
    };
    syncChapter();
    window.addEventListener("popstate", syncChapter);
    window.addEventListener("hashchange", syncChapter);
    return () => {
      window.removeEventListener("popstate", syncChapter);
      window.removeEventListener("hashchange", syncChapter);
    };
  }, []);

  function navigate(event, index) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    navigated.current = true;
    window.history.pushState(null, "", index < 0 ? indexHref : `#${chapters[index].id}`);
    const openChapter = () => {
      window.scrollTo(0, 0);
      setSelected(index);
      setReadingChapter(null);
    };
    const tile = event.currentTarget;
    if (tile.classList.contains("chapter-tile") && document.startViewTransition &&
        !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      tile.style.viewTransitionName = "chapter-cover";
      tile.querySelector(".chapter-letter").style.viewTransitionName = "chapter-letter";
      document.startViewTransition(() => flushSync(openChapter));
    } else {
      openChapter();
    }
    if (index === selected) heading.current?.focus({ preventScroll: true });
  }

  function openImage(src, title) {
    flushSync(() => setPreview({ src, title }));
    imageDialog.current.showModal();
  }

  function moveStory(direction) {
    const panel = storyPanel.current;
    if (!panel) return;
    stopStoryWheel.current?.();
    const current = Math.round(panel.scrollLeft / panel.clientWidth);
    panel.scrollTo({
      left: (current + direction) * panel.clientWidth,
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }

  useEffect(() => {
    if (chapter || navigated.current) heading.current?.focus({ preventScroll: true });
  }, [chapter]);

  useEffect(() => {
    if (reading) storyPanel.current?.focus({ preventScroll: true });
  }, [reading]);

  useEffect(() => {
    const panel = storyPanel.current;
    const artwork = storyArtwork.current;
    if (!panel || !artwork) return;
    const frames = [...artwork.children];
    const sections = [...panel.querySelectorAll("[data-frame]")];
    const positionLabel = storyPosition.current;
    let current = frames[0];
    let requested = current;
    let scrollFrame = 0;
    let transition;
    function updateArtwork() {
      scrollFrame = 0;
      const page = Math.round(panel.scrollLeft / panel.clientWidth);
      const count = Math.round(panel.scrollWidth / panel.clientWidth);
      const label = `${chapterNumber(page)} / ${chapterNumber(count - 1)}`;
      if (positionLabel.textContent !== label) positionLabel.textContent = label;
      const probe = panel.getBoundingClientRect().left + panel.clientWidth * .48;
      const activeSection = Math.max(0, sections.findLastIndex((item) => item.getBoundingClientRect().left <= probe));
      const section = sections[activeSection];
      if (activeSection !== primedSection) {
        primedSection = activeSection;
        sections.slice(activeSection, activeSection + 3).forEach((item) => {
          item.querySelectorAll('img[loading="lazy"]').forEach((image) => { image.loading = "eager"; });
        });
      }
      const incoming = frames[Number(section.dataset.frame)];
      if (incoming === requested) return;
      requested = incoming;
      incoming.decode().then(() => {
        if (requested !== incoming || !panel.isConnected || current === incoming) return;
        transition?.cancel();
        const previous = current;
        previous.classList.replace("is-current", "is-outgoing");
        incoming.classList.remove("is-outgoing");
        incoming.classList.add("is-current");
        current = incoming;
        if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
          transition = incoming.animate(
            [{ opacity: 0, transform: "scale(1.025)" }, { opacity: 1, transform: "scale(1)" }],
            { duration: 550, easing: "cubic-bezier(.22,.65,.31,1)" }
          );
          transition.onfinish = () => previous.classList.remove("is-outgoing");
        } else {
          previous.classList.remove("is-outgoing");
        }
        frames.forEach((image) => {
          if (image !== previous && image !== current) image.classList.remove("is-outgoing");
        });
      }).catch(() => {});
    }
    function scheduleArtwork() {
      if (!scrollFrame) scrollFrame = requestAnimationFrame(updateArtwork);
    }
    let primedSection = -1;
    let wheelFrame = 0;
    let lastWheelFrame;
    let settleTimer;
    let gestureStart;
    let target;
    function driveWheel(now) {
      const elapsed = lastWheelFrame === undefined ? 16.7 : Math.min(45, now - lastWheelFrame);
      lastWheelFrame = now;
      const distance = target - panel.scrollLeft;
      const step = distance * (1 - Math.exp(-elapsed / 112));
      if (Math.abs(distance) < 2) {
        panel.scrollLeft = target;
        wheelFrame = 0;
        lastWheelFrame = undefined;
      } else {
        panel.scrollLeft += Math.sign(distance) * Math.max(1, Math.abs(step));
        wheelFrame = requestAnimationFrame(driveWheel);
      }
    }
    function stopWheel() {
      cancelAnimationFrame(wheelFrame);
      clearTimeout(settleTimer);
      wheelFrame = 0;
      lastWheelFrame = undefined;
      gestureStart = undefined;
    }
    function onWheel(event) {
      if (event.ctrlKey || !event.deltaY || Math.abs(event.deltaX) >= Math.abs(event.deltaY)) {
        stopWheel();
        return;
      }
      event.preventDefault();
      const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? panel.clientWidth : 1;
      const start = wheelFrame ? target : panel.scrollLeft;
      target = Math.max(0, Math.min(panel.scrollWidth - panel.clientWidth, start + event.deltaY * unit));
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
        panel.scrollLeft = target;
        return;
      }
      gestureStart ??= Math.round(start / panel.clientWidth);
      clearTimeout(settleTimer);
      settleTimer = setTimeout(() => {
        const travel = target / panel.clientWidth - gestureStart;
        const steps = Math.abs(travel) >= .22 ? Math.sign(travel) * Math.max(1, Math.round(Math.abs(travel))) : 0;
        target = (gestureStart + steps) * panel.clientWidth;
        gestureStart = undefined;
        if (!wheelFrame) wheelFrame = requestAnimationFrame(driveWheel);
      }, 150);
      if (!wheelFrame) wheelFrame = requestAnimationFrame(driveWheel);
    }
    panel.addEventListener("scroll", scheduleArtwork, { passive: true });
    panel.addEventListener("wheel", onWheel, { passive: false });
    panel.addEventListener("pointerdown", stopWheel, { passive: true });
    stopStoryWheel.current = stopWheel;
    const layout = new ResizeObserver(scheduleArtwork);
    layout.observe(panel);
    sections.forEach((section) => layout.observe(section));
    return () => {
      requested = null;
      cancelAnimationFrame(scrollFrame);
      stopWheel();
      stopStoryWheel.current = null;
      transition?.cancel();
      layout.disconnect();
      panel.removeEventListener("scroll", scheduleArtwork);
      panel.removeEventListener("wheel", onWheel);
      panel.removeEventListener("pointerdown", stopWheel);
    };
  }, [chapter]);

  return (
    <div className={`explore-page${chapter && !reading ? " is-chapter-cover" : ""}`}>
      <SiteHeader backLink={chapter
        ? <a className="site-header-back" href={indexHref} onClick={(event) => navigate(event, -1)}>← Chapter index</a>
        : <Link className="site-header-back" href="/work">Campaign gallery ↗</Link>} />

      <main>
        {chapter ? (
          <div className="chapter-open" key={chapter.id}>
            <div className={`chapter-entry-track${reading ? " is-reading" : ""}`}>
            <section className="chapter-hero" inert={reading} aria-labelledby="chapter-title">
              <img className="chapter-cover-art" src={chapter.image} alt="" />
              <div className="chapter-hero-media" aria-hidden="true">
                <span className="chapter-cover-letter" data-wide={chapter.mark.length > 1 ? "" : undefined}>{chapter.mark}</span>
              </div>
              <div className="chapter-hero-copy">
                <span className="chapter-kicker">Chapter {chapterNumber(selected)} / 03</span>
                <h1 id="chapter-title" tabIndex={-1} ref={heading}>{chapter.title}</h1>
                <p>{chapter.description}</p>
                <button type="button" className="chapter-cta" onClick={() => setReadingChapter(chapter.id)}>Read the chapter <span aria-hidden="true">→</span></button>
              </div>
              <div className="chapter-cover-credit" aria-hidden="true">
                <span>{chapterNumber(selected)} / 03</span><span>{chapter.title}</span><span>Cultre Boat</span>
              </div>
            </section>
            <div className="chapter-story-spread" id="chapter-story" inert={!reading}>
              <figure className="chapter-story-image">
                <div className="chapter-story-frames" ref={storyArtwork}>
                  <img className="is-current" src={chapter.image} alt={chapter.title + " portfolio"} />
                  {chapter.work.map(({ image, title, imageAlt, logos }) => <img key={title} className={logos ? "chapter-logo-frame" : undefined} src={image} alt={imageAlt ?? title} loading="lazy" />)}
                </div>
                <figcaption><span>{chapterNumber(selected)} / 03</span><strong>{chapter.title}</strong></figcaption>
              </figure>
              <div className="chapter-story-side">
              <div className="chapter-story-scroll" ref={storyPanel} tabIndex={0} role="region" aria-label={`${chapter.title} horizontal story and selected work`}>
                <section className="chapter-editorial" data-frame={0} aria-labelledby="chapter-headline">
                  <div>
                    <span className="chapter-section-number">01 / Introduction</span>
                    <h2 id="chapter-headline">{chapter.headline}</h2>
                    <p>{chapter.narrative}</p>
                    <p className="chapter-story-topics">{chapter.intro}</p>
                    <a href={chapter.href}>Explore the full {chapter.title} portfolio ↗</a>
                  </div>
                </section>
                <section className="chapter-work" aria-labelledby="selected-projects">
                  <h2 id="selected-projects" className="visually-hidden">{chapter.id === "social" ? "Projects by category" : "Portfolio"}</h2>
                  <div className="chapter-work-grid">
                    {chapter.work.map(({ title, image, imageAlt, images, copy, film, logos }, index) => (
                      <article key={title} className={logos ? "chapter-logo-work" : undefined}>
                        <div className="chapter-project-intro" data-frame={index + 1}>
                          <header className="chapter-panel-heading">
                            <span className="chapter-section-number">Portfolio / {chapterNumber(index)}</span>
                            <h3>{title}</h3>
                            {copy && <p>{copy}</p>}
                            {film && <a href={film} target="_blank" rel="noreferrer">Watch film ↗</a>}
                          </header>
                          <figure className="chapter-project-lead">
                            <img src={image} alt={imageAlt ?? title} width="560" height="640" loading="lazy" />
                            {imageAlt && <figcaption>{imageAlt}</figcaption>}
                          </figure>
                        </div>
                        {images?.length > 0 && (
                          <>
                            {imagePages(images.filter(([src]) => src)).map((page, pageIndex) => (
                              <div className="chapter-project-page" data-frame={index + 1} key={pageIndex}>
                                <header className="chapter-panel-heading">
                                  <span className="chapter-section-number">Gallery / {chapterNumber(pageIndex)}</span>
                                  <h4>{title}</h4>
                                </header>
                                <div className={`chapter-project-images${logos ? "" : " portfolio-image-wall"}`}>
                              {page.map(([src, label], position) => (
                                <button type="button" className="portfolio-image" key={label} onClick={() => openImage(src, label)} aria-label={`Enlarge ${label}`}>
                                  <span className="portfolio-image-caption"><span>{label}</span><span aria-hidden="true">{chapterNumber(pageIndex * 3 + position)}</span></span>
                                  <img src={src} alt="" width="360" height="420" loading="lazy" />
                                </button>
                              ))}
                                </div>
                              </div>
                            ))}
                            {images.some(([src]) => !src) && (
                              <ul className="portfolio-project-names" data-frame={index + 1}>
                                {images.filter(([src]) => !src).map(([, label]) => <li key={label}>{label}</li>)}
                              </ul>
                            )}
                          </>
                        )}
                      </article>
                    ))}
                  </div>
                </section>
                {next ? (
                  <a className="chapter-next" href={`#${next.id}`} onClick={(event) => navigate(event, selected + 1)}><span>Next chapter</span><strong>{next.title}</strong><span aria-hidden="true">→</span></a>
                ) : (
                  <a className="chapter-next" href={indexHref} onClick={(event) => navigate(event, -1)}><span>All chapters</span><strong>Back to the index</strong><span aria-hidden="true">↗</span></a>
                )}
              </div>
              <div className="chapter-story-controls" aria-label="Story panel controls">
                <span className="chapter-story-position" ref={storyPosition} aria-label="Story panel position" />
                <button type="button" aria-label="Previous story panel" onClick={() => moveStory(-1)}>←</button>
                <button type="button" aria-label="Next story panel" onClick={() => moveStory(1)}>→</button>
              </div>
              </div>
            </div>
            </div>
          </div>
        ) : (
          <div className="chapter-index">
            <div className="explore-intro">
              <div className="studio-intro-copy">
                <h1 tabIndex={-1} ref={heading}>Cultre Boat</h1>
                <p>A New Delhi creative studio shaping how brands look, speak, and show up in culture.</p>
              </div>
            </div>
            <nav className="chapter-rail" aria-label="Explore chapters">
              {chapters.map(({ id, title, mark, image, description }, index) => (
                <a className="chapter-tile" key={id} href={`#${id}`} onClick={(event) => navigate(event, index)}>
                  <img src={image} alt="" />
                  <span className="chapter-preview">{description}</span>
                  <span className="chapter-letter" aria-hidden="true">{mark}</span>
                  <span className="chapter-label"><span>{chapterNumber(index)}</span><strong>{title}</strong><span aria-hidden="true">↗</span></span>
                </a>
              ))}
            </nav>
          </div>
        )}
      </main>
      <dialog className="portfolio-image-dialog" ref={imageDialog} aria-labelledby="portfolio-image-title" onClose={() => setPreview(null)}>
        {preview && (
          <>
            <div className="portfolio-dialog-heading">
              <h2 id="portfolio-image-title">{preview.title}</h2>
              <form method="dialog"><button type="submit">Close</button></form>
            </div>
            <img src={preview.src} alt={preview.title} />
          </>
        )}
      </dialog>

      {showFooter && (
        <footer className="explore-footer">
          <div>
            <p>Creative studio for brand strategy and digital creation</p>
            <Link href="/" className="explore-wordmark">Cultre <span>Boat</span></Link>
          </div>
          <nav aria-label="Explore footer">
            {chapters.map(({ id, title }, index) => (
              <a key={id} href={`#${id}`} aria-current={selected === index ? "location" : undefined} onClick={(event) => navigate(event, index)}>{title}</a>
            ))}
            <a href="https://www.cultreboat.com/contact">Contact ↗</a>
          </nav>
        </footer>
      )}
    </div>
  );
}
