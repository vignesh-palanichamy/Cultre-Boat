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
    ...services[0], id: "design", mark: "D", cover: "/shoots/agave-spirit-still-life.webp",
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
    ...services[1], id: "pr", mark: "PR", cover: "/shoots/peach-lehenga-twirl.webp",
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
    ...services[2], id: "social", mark: "S", cover: "/shoots/printed-shirts-skate.webp",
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

// Width of each cover letter in em, so the full-screen cover can size it to fit the left columns.
const glyphWidths = { D: .74, PR: 1.02, S: .58 };
const OV_EASE = "cubic-bezier(.625,.05,0,1)";
const OV_OPEN_MS = 900;
const desktopMotion = () => matchMedia("(min-width: 768px) and (hover: hover) and (prefers-reduced-motion: no-preference)").matches;

const chapterNumber = (index) => String(index + 1).padStart(2, "0");

// The full-screen chapter cover. The index cards hold this same stage at viewport size and scale it down,
// so a card can grow into the cover without swapping its content.
function CoverStage({ chapter, index, hero = false, headingRef, onRead }) {
  const Box = hero ? "div" : "span";
  const Title = hero ? "h1" : "span";
  const Copy = hero ? "p" : "span";
  return (
    <Box className="ov-stage" style={{ "--w": glyphWidths[chapter.mark] ?? .7 }}>
      <span className="ov-glyph" aria-hidden="true">{chapter.mark}</span>
      <Box className="ov-meaning" aria-hidden={hero ? undefined : "true"}>
        <span className="ov-kicker">{chapter.intro}</span>
        <Title className="ov-title" id={hero ? "chapter-title" : undefined} tabIndex={hero ? -1 : undefined} ref={hero ? headingRef : undefined}>{chapter.title}</Title>
        <Copy className="ov-desc">{chapter.description}</Copy>
        {hero
          ? <button type="button" className="ov-cta" onClick={onRead}><span>Read the chapter</span><span aria-hidden="true">→</span></button>
          : <span className="ov-cta"><span>Read the chapter</span><span aria-hidden="true">→</span></span>}
      </Box>
      <span className="ov-bar" aria-hidden="true">
        <span className="ov-divider" />
        <span className="ov-index">({chapterNumber(index)})</span>
        <span className="ov-name"><span>{chapter.title}</span></span>
        <span className="ov-place">New Delhi</span>
        <span className="ov-next">↗</span>
      </span>
    </Box>
  );
}
const chapterFromLocation = () => chapters.findIndex(({ id }) => window.location.hash === `#${id}`);

export default function ChapterExplorer({ indexHref = "/explore", showFooter = true }) {
  const [selected, setSelected] = useState(-1);
  const [readingChapter, setReadingChapter] = useState(null);
  const swipeStart = useRef(null);
  const [railIndex, setRailIndex] = useState(0);
  const heading = useRef(null);
  const storyPanel = useRef(null);
  const filmProgress = useRef(null);
  const imageDialog = useRef(null);
  const [preview, setPreview] = useState(null);
  const navigated = useRef(false);
  const chapter = chapters[selected];
  const reading = chapter?.id === readingChapter;
  const next = chapters[selected + 1];
  const page = useRef(null);
  const rail = useRef(null);
  const glyphBases = useRef([]);
  const animating = useRef(false);
  const [instantCover, setInstantCover] = useState(false);

  const railTiles = () => [...(rail.current?.querySelectorAll(".chapter-tile") ?? [])];

  // Scale a card's stage so its letter fills ~76% of the card height (or ~84% of its width, whichever is smaller),
  // centred, with the bar pinned to the card bottom.
  function fitTile(tile, index, width, height) {
    const base = glyphBases.current[index];
    if (!base) return;
    const stageWidth = document.documentElement.clientWidth;
    const stageHeight = window.innerHeight;
    const scale = Math.min(height * .76 / base.height, width * .84 / base.width);
    const x = (width - base.width * scale) / 2 - base.left - width * .02;
    const y = (height - base.height * scale) / 2 - base.top + height * .015;
    const bar = tile.querySelector(".ov-bar");
    const margin = parseFloat(getComputedStyle(bar).paddingLeft) || 0;
    tile.querySelector(".ov-glyph").style.transform = `translate(${x}px, ${y}px) scale(${scale})`;
    bar.style.transform = `translateY(${height - stageHeight}px)`;
    tile.querySelector(".ov-divider").style.transform = `scaleX(${Math.max(0, width - margin * 2) / Math.max(1, stageWidth - margin * 2)})`;
    tile.querySelector(".ov-next").style.transform = `translateX(${width - stageWidth}px)`;
  }

  function openStageParts(tile) {
    for (const selector of [".ov-glyph", ".ov-bar", ".ov-divider", ".ov-next"]) {
      tile.querySelector(selector).style.transform = selector === ".ov-glyph" ? "translate(0px, 0px) scale(1)" : "none";
    }
  }

  function setStageTransitions(tile, value) {
    for (const selector of [".ov-glyph", ".ov-bar", ".ov-divider", ".ov-next"]) {
      tile.querySelector(selector).style.transition = value;
    }
  }

  // Measure each letter at full-screen size, then fit every card to its current size.
  function measureTiles() {
    const tiles = railTiles();
    if (!tiles.length || animating.current) return;
    tiles.forEach((tile, index) => {
      setStageTransitions(tile, "none");
      const glyph = tile.querySelector(".ov-glyph");
      glyph.style.transform = "none";
      const stage = tile.querySelector(".ov-stage").getBoundingClientRect();
      const box = glyph.getBoundingClientRect();
      glyphBases.current[index] = { left: box.left - stage.left, top: box.top - stage.top, width: box.width, height: box.height };
    });
    tiles.forEach((tile, index) => {
      const { width, height } = tile.getBoundingClientRect();
      fitTile(tile, index, width, height);
    });
    tiles[0].offsetWidth;
    tiles.forEach((tile) => setStageTransitions(tile, ""));
  }

  // Hover: the card widens until its letter fits, turns black, and the others share the remaining width.
  function hoverTile(active) {
    if (animating.current || !desktopMotion() || !rail.current) return;
    const tiles = railTiles();
    const style = getComputedStyle(rail.current);
    const gap = parseFloat(style.columnGap) || 0;
    const inner = rail.current.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight) - gap * (tiles.length - 1);
    const height = tiles[0].getBoundingClientRect().height;
    let grow = 1;
    if (active >= 0 && glyphBases.current[active]) {
      const base = glyphBases.current[active];
      const needed = base.width * (height * .76 / base.height) / (1 - 2 * .02);
      grow = needed >= inner ? 3 : Math.min(3, Math.max(1.6, needed * (tiles.length - 1) / (inner - needed)));
    }
    const total = active >= 0 ? grow + tiles.length - 1 : tiles.length;
    tiles.forEach((tile, index) => {
      const share = index === active ? grow : 1;
      tile.style.flexGrow = share;
      tile.classList.toggle("is-hovered", index === active);
      fitTile(tile, index, inner * share / total, height);
    });
  }

  function pinTiles(tiles, rects, active) {
    tiles.forEach((tile, index) => {
      const rect = rects[index];
      Object.assign(tile.style, {
        position: "fixed", top: `${rect.top}px`, left: `${rect.left}px`, width: `${rect.width}px`, height: `${rect.height}px`,
        margin: "0", zIndex: index === active ? "30" : "20", animation: "none",
      });
    });
  }

  // Click: the card grows to fill the screen while the other cards slide off either side.
  async function expandTile(index) {
    const tiles = railTiles();
    const tile = tiles[index];
    animating.current = true;
    const rects = tiles.map((item) => item.getBoundingClientRect());
    const rect = rects[index];
    const width = document.documentElement.clientWidth;
    const height = window.innerHeight;
    const options = { duration: OV_OPEN_MS, easing: OV_EASE, fill: "forwards" };
    pinTiles(tiles, rects, index);
    page.current.classList.add("is-expanding");
    tile.classList.add("is-open");
    tile.classList.remove("is-hovered");
    setStageTransitions(tile, `transform ${OV_OPEN_MS}ms ${OV_EASE}`);
    openStageParts(tile);
    const runs = [
      tile.animate([
        { top: `${rect.top}px`, left: `${rect.left}px`, width: `${rect.width}px`, height: `${rect.height}px`, borderRadius: ".5rem", backgroundColor: getComputedStyle(tile).backgroundColor },
        { top: "0px", left: "0px", width: `${width}px`, height: `${height}px`, borderRadius: "0px", backgroundColor: "#000" },
      ], options),
      ...tiles.map((item, position) => position === index ? null : item.animate([
        { transform: "none" },
        { transform: `translateX(${position < index ? -rect.left : width - rect.right}px)` },
      ], options)).filter(Boolean),
    ];
    await Promise.all(runs.map((run) => run.finished)).catch(() => {});
    window.scrollTo(0, 0);
    flushSync(() => {
      setInstantCover(true);
      setSelected(index);
      setReadingChapter(null);
    });
    page.current?.classList.remove("is-expanding");
    animating.current = false;
  }

  // Exit: the cover shrinks back into its card and the other cards slide back in.
  async function collapseCover(from) {
    flushSync(() => {
      setInstantCover(false);
      setSelected(-1);
      setReadingChapter(null);
    });
    const tiles = railTiles();
    const tile = tiles[from];
    if (!tile) return;
    measureTiles();
    animating.current = true;
    const rects = tiles.map((item) => item.getBoundingClientRect());
    const rect = rects[from];
    const width = document.documentElement.clientWidth;
    const height = window.innerHeight;
    pinTiles(tiles, rects, from);
    page.current.classList.add("is-expanding");
    setStageTransitions(tile, "none");
    tile.classList.add("is-open", "is-instant");
    openStageParts(tile);
    tile.offsetWidth;
    tile.classList.remove("is-open", "is-instant");
    setStageTransitions(tile, `transform ${OV_OPEN_MS}ms ${OV_EASE}`);
    fitTile(tile, from, rect.width, rect.height);
    const options = { duration: OV_OPEN_MS, easing: OV_EASE };
    const runs = [
      tile.animate([
        { top: "0px", left: "0px", width: `${width}px`, height: `${height}px`, borderRadius: "0px", backgroundColor: "#000" },
        { top: `${rect.top}px`, left: `${rect.left}px`, width: `${rect.width}px`, height: `${rect.height}px`, borderRadius: ".5rem", backgroundColor: getComputedStyle(tile).backgroundColor },
      ], options),
      ...tiles.map((item, position) => position === from ? null : item.animate([
        { transform: `translateX(${position < from ? -rect.left : width - rect.right}px)` },
        { transform: "none" },
      ], options)).filter(Boolean),
    ];
    setTimeout(() => page.current?.classList.remove("is-expanding"), OV_OPEN_MS * .55);
    await Promise.all(runs.map((run) => run.finished)).catch(() => {});
    tiles.forEach((item) => {
      for (const property of ["position", "top", "left", "width", "height", "margin", "z-index"]) item.style.removeProperty(property);
    });
    animating.current = false;
    measureTiles();
    heading.current?.focus({ preventScroll: true });
  }

  // Phones: the chapters sit in a swipeable row. Track which one is centred for the pager,
  // and nudge the row once on arrival so the cards waiting at the side are noticed.
  useEffect(() => {
    const row = rail.current;
    if (chapter || !row) return;
    const centred = () => {
      const middle = row.scrollLeft + row.clientWidth / 2;
      const tiles = railTiles();
      let best = 0;
      tiles.forEach((tile, i) => {
        if (Math.abs(tile.offsetLeft + tile.offsetWidth / 2 - middle) < Math.abs(tiles[best].offsetLeft + tiles[best].offsetWidth / 2 - middle)) best = i;
      });
      setRailIndex(best);
    };
    row.addEventListener("scroll", centred, { passive: true });
    // The row snaps, so scrolling it a little would snap straight back: slide the cards instead.
    const swipeable = row.scrollWidth > row.clientWidth + 4;
    const nudges = swipeable && row.scrollLeft < 4 && !matchMedia("(prefers-reduced-motion: reduce)").matches
      ? railTiles().map((tile) => tile.animate(
        [{ translate: "0 0" }, { translate: `${-row.clientWidth * .2}px 0`, offset: .45 }, { translate: "0 0" }],
        { duration: 1300, delay: 1200, easing: "cubic-bezier(.65, 0, .35, 1)" }))
      : [];
    const stopNudge = () => nudges.forEach((animation) => animation.cancel());
    row.addEventListener("pointerdown", stopNudge, { once: true });
    return () => { stopNudge(); row.removeEventListener("scroll", centred); row.removeEventListener("pointerdown", stopNudge); };
  }, [chapter]);

  function showRailTile(index) {
    railTiles()[index]?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "nearest", inline: "center" });
  }

  useEffect(() => {
    const root = document.documentElement;
    let frame = 0;
    const sync = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        root.style.setProperty("--stage-w", `${root.clientWidth}px`);
        root.style.setProperty("--stage-h", `${window.innerHeight}px`);
        measureTiles();
      });
    };
    sync();
    document.fonts?.ready.then(sync);
    window.addEventListener("resize", sync);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", sync);
    };
  }, [selected]);

  useEffect(() => {
    if (!chapter) return;
    const onKey = (event) => {
      if (event.key === "Escape" && !document.querySelector("dialog[open]")) collapse(event);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  function collapse(event) {
    if (animating.current) return;
    if (!desktopMotion()) {
      navigate(event, -1);
      return;
    }
    event.preventDefault();
    window.history.pushState(null, "", indexHref);
    navigated.current = true;
    collapseCover(selected);
  }

  useEffect(() => {
    const syncChapter = () => {
      setSelected(chapterFromLocation());
      setReadingChapter(null);
      setInstantCover(false);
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
    if (animating.current) return;
    navigated.current = true;
    window.history.pushState(null, "", index < 0 ? indexHref : `#${chapters[index].id}`);
    const openChapter = () => {
      window.scrollTo(0, 0);
      setInstantCover(false);
      setSelected(index);
      setReadingChapter(null);
    };
    const tile = event.currentTarget;
    const fromTile = tile?.classList?.contains("chapter-tile");
    if (fromTile && desktopMotion()) {
      expandTile(index);
    } else if (fromTile && document.startViewTransition &&
        !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      tile.style.viewTransitionName = "chapter-cover";
      tile.querySelector(".ov-glyph").style.viewTransitionName = "chapter-letter";
      document.startViewTransition(() => flushSync(openChapter));
    } else {
      openChapter();
    }
    if (index === selected) heading.current?.focus({ preventScroll: true });
  }

  function moveTileFocus(event) {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
    if (!step) return;
    const tiles = [...event.currentTarget.querySelectorAll(".chapter-tile")];
    const current = tiles.indexOf(document.activeElement);
    if (current < 0) return;
    event.preventDefault();
    const target = tiles[(current + step + tiles.length) % tiles.length];
    target.focus();
    target.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
  }

  function openImage(src, title) {
    flushSync(() => setPreview({ src, title }));
    imageDialog.current.showModal();
  }

  useEffect(() => {
    if (chapter || navigated.current) heading.current?.focus({ preventScroll: true });
  }, [chapter]);

  useEffect(() => {
    if (reading) storyPanel.current?.focus({ preventScroll: true });
  }, [reading]);

  // Film strip: the wheel glides the story sideways with easing (no snapping), scenes play in as they
  // reach the screen, lead frames drift against the motion, and a thin line shows how far along you are.
  useEffect(() => {
    const track = storyPanel.current;
    const progress = filmProgress.current;
    if (!track || !progress) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const sideways = () => matchMedia("(min-width: 768px)").matches;
    const drifting = [...track.querySelectorAll(".scene-frame img")];
    const acts = [...track.querySelectorAll(".scene-card")];
    const ticks = progress.parentElement.querySelectorAll(".film-tick");
    let actStarts = [];
    // Where each act begins, as a share of the reel, so the timeline markers sit under their act.
    function measureActs() {
      const across = sideways();
      const max = Math.max(1, across ? track.scrollWidth - track.clientWidth : track.scrollHeight - track.clientHeight);
      actStarts = acts.map((card) => {
        const scene = card.closest(".scene");
        const start = across ? scene.offsetLeft - track.clientWidth * .15 : scene.offsetTop - track.clientHeight * .2;
        return Math.min(1, Math.max(0, start / max));
      });
      ticks.forEach((tick, index) => {
        const at = actStarts[index] ?? 0;
        tick.style.left = `${at * 100}%`;
        // Keep the preview card on screen near either end of the timeline.
        tick.dataset.edge = at < .12 ? "start" : at > .88 ? "end" : "";
      });
    }
    let target = track.scrollLeft;
    let glideFrame = 0;
    let paintFrame = 0;
    function paint() {
      paintFrame = 0;
      const across = sideways();
      const max = across ? track.scrollWidth - track.clientWidth : track.scrollHeight - track.clientHeight;
      const position = across ? track.scrollLeft : track.scrollTop;
      const share = max > 0 ? position / max : 0;
      progress.style.transform = `scaleX(${share})`;
      const current = actStarts.findLastIndex((start) => start <= share + .001);
      ticks.forEach((tick, index) => tick.classList.toggle("is-passed", index <= current));
      track.parentElement.classList.toggle("has-started", position > 40);
      if (reduce || !across) return;
      const width = track.clientWidth;
      for (const image of drifting) {
        const box = image.parentElement.getBoundingClientRect();
        if (box.right < -200 || box.left > width + 200) continue;
        image.style.translate = `${((box.left + box.width / 2 - width / 2) / width) * -9}% 0`;
      }
    }
    const schedulePaint = () => { if (!paintFrame) paintFrame = requestAnimationFrame(paint); };
    const remeasure = () => { measureActs(); schedulePaint(); };
    function jumpToAct(event) {
      const index = [...ticks].indexOf(event.currentTarget);
      const scene = acts[index]?.closest(".scene");
      if (!scene) return;
      if (sideways()) glide(scene.offsetLeft - track.clientWidth * .08 - track.scrollLeft);
      else track.scrollTo({ top: scene.offsetTop - 80, behavior: reduce ? "instant" : "smooth" });
    }
    ticks.forEach((tick) => tick.addEventListener("click", jumpToAct));
    const layout = new ResizeObserver(remeasure);
    layout.observe(track);
    track.querySelectorAll("img").forEach((image) => { if (!image.complete) image.addEventListener("load", remeasure, { once: true }); });
    function step() {
      const distance = target - track.scrollLeft;
      if (Math.abs(distance) < .5) {
        track.scrollLeft = target;
        glideFrame = 0;
        return;
      }
      track.scrollLeft += distance * .085;
      glideFrame = requestAnimationFrame(step);
    }
    function glide(delta) {
      const max = track.scrollWidth - track.clientWidth;
      target = Math.max(0, Math.min(max, (glideFrame ? target : track.scrollLeft) + delta));
      if (reduce) {
        track.scrollLeft = target;
      } else if (!glideFrame) {
        glideFrame = requestAnimationFrame(step);
      }
    }
    function stopGlide() {
      cancelAnimationFrame(glideFrame);
      glideFrame = 0;
    }
    function onWheel(event) {
      if (!sideways() || event.ctrlKey) return;
      if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) {
        stopGlide();
        return;
      }
      event.preventDefault();
      if (track.scrollLeft <= 0 && !glideFrame && event.deltaY < -30) {
        setReadingChapter(null);
        return;
      }
      const unit = event.deltaMode === 1 ? 32 : event.deltaMode === 2 ? track.clientWidth : 1;
      glide(event.deltaY * unit * 1.15);
    }
    function onKey(event) {
      if (!sideways()) return;
      const page = track.clientWidth * .6;
      const moves = { ArrowRight: page, ArrowDown: page, PageDown: page, " ": page, ArrowLeft: -page, ArrowUp: -page, PageUp: -page, Home: -Infinity, End: Infinity };
      if (!(event.key in moves) || event.target.closest?.("a, button") && event.key === " ") return;
      event.preventDefault();
      const move = moves[event.key];
      glide(Number.isFinite(move) ? move : Math.sign(move) * track.scrollWidth);
    }
    const reveal = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          reveal.unobserve(entry.target);
        }
      }
    }, { root: track, threshold: .15 });
    track.querySelectorAll(".scene-copy, .scene-card, .scene-frame, .scene-still, .scene-logos, .scene-end").forEach((item) => reveal.observe(item));
    track.addEventListener("wheel", onWheel, { passive: false });
    track.addEventListener("keydown", onKey);
    track.addEventListener("scroll", schedulePaint, { passive: true });
    track.addEventListener("pointerdown", stopGlide, { passive: true });
    window.addEventListener("resize", schedulePaint);
    measureActs();
    paint();
    return () => {
      stopGlide();
      cancelAnimationFrame(paintFrame);
      reveal.disconnect();
      track.removeEventListener("wheel", onWheel);
      track.removeEventListener("keydown", onKey);
      track.removeEventListener("scroll", schedulePaint);
      track.removeEventListener("pointerdown", stopGlide);
      window.removeEventListener("resize", schedulePaint);
      ticks.forEach((tick) => tick.removeEventListener("click", jumpToAct));
      layout.disconnect();
    };
  }, [chapter]);

  return (
    <div ref={page} className={`explore-page${chapter ? " is-chapter-cover" : ""}`}>
      <SiteHeader backLink={chapter
        ? <a className="site-header-back" href={indexHref} onClick={collapse}>← Chapter index</a>
        : <Link className="site-header-back" href="/">Campaign gallery ↗</Link>} />

      <main>
        {chapter ? (
          <div className="chapter-open" key={chapter.id}>
            <div className={`chapter-entry-track${reading ? " is-reading" : ""}`}>
            <section className={`chapter-hero ov-cover${instantCover ? " is-instant" : ""}`} inert={reading} aria-labelledby="chapter-title"
              onWheel={(event) => { if (event.deltaY > 24 && !reading) setReadingChapter(chapter.id); }}
              onTouchStart={(event) => { swipeStart.current = event.touches[0].clientY; }}
              onTouchEnd={(event) => {
                // A swipe up on a phone rolls the film, like the scroll wheel on desktop.
                const travel = swipeStart.current - event.changedTouches[0].clientY;
                swipeStart.current = null;
                if (travel > 60 && !reading) setReadingChapter(chapter.id);
              }}>
              <img className="ov-photo" src={chapter.cover} alt="" />
              <CoverStage chapter={chapter} index={selected} hero headingRef={heading} onRead={() => setReadingChapter(chapter.id)} />
              <a className="ov-exit" href={indexHref} onClick={collapse}><span aria-hidden="true">←</span> Exit chapter</a>
            </section>
            <div className={`film${reading ? " is-playing" : ""}`} id="chapter-story" inert={!reading}>
              <div className="film-track" ref={storyPanel} tabIndex={0} role="region" aria-label={`${chapter.title}: the story`}>
                <section className="scene scene-open" aria-labelledby="chapter-headline">
                  <div className="scene-copy">
                    <span className="scene-kicker">Chapter {chapterNumber(selected)} · {chapter.title}</span>
                    <h2 id="chapter-headline">{chapter.headline}</h2>
                    <p>{chapter.narrative}</p>
                    <p className="scene-topics">{chapter.intro}</p>
                    <a href={chapter.href}>Explore the full {chapter.title} portfolio ↗</a>
                  </div>
                  <figure className="scene-frame scene-frame-wide"><img src={chapter.image} alt="" /></figure>
                </section>
                {chapter.work.map(({ title, image, imageAlt, images = [], copy, film, logos }, index) => {
                  const stills = images.filter(([src]) => src);
                  const names = images.filter(([src]) => !src);
                  return (
                    <section className="scene" key={title} aria-labelledby={`act-${chapter.id}-${index}`}>
                      <div className="scene-card">
                        <span className="scene-kicker">Act {chapterNumber(index)}</span>
                        <h3 id={`act-${chapter.id}-${index}`}>{title}</h3>
                        {copy && <p>{copy}</p>}
                        {film && <a href={film} target="_blank" rel="noreferrer">Watch the film ↗</a>}
                      </div>
                      <figure className={`scene-frame${logos ? " scene-frame-logo" : ""}`}>
                        <img src={image} alt={imageAlt ?? title} loading="lazy" />
                        <figcaption className="scene-subtitle">{imageAlt ?? title}</figcaption>
                      </figure>
                      {logos ? (
                        <div className="scene-logos">
                          {stills.map(([src, label], logoIndex) => (
                            <button type="button" className="scene-logo" key={label} style={{ "--n": logoIndex }} onClick={() => openImage(src, label)} aria-label={`Enlarge ${label}`}>
                              <img src={src} alt="" loading="lazy" />
                            </button>
                          ))}
                        </div>
                      ) : stills.map(([src, label]) => (
                        <button type="button" className="scene-still" key={label} onClick={() => openImage(src, label)} aria-label={`Enlarge ${label}`}>
                          <img src={src} alt="" loading="lazy" />
                          <span className="scene-subtitle">{label}</span>
                        </button>
                      ))}
                      {names.length > 0 && <ul className="scene-names">{names.map(([, label]) => <li key={label}>{label}</li>)}</ul>}
                    </section>
                  );
                })}
                <section className="scene scene-end" aria-label="End of chapter">
                  {next ? (
                    <a href={`#${next.id}`} onClick={(event) => navigate(event, selected + 1)}><span className="scene-kicker">Up next</span><strong>{next.title}</strong><span aria-hidden="true">→</span></a>
                  ) : (
                    <a href={indexHref} onClick={collapse}><span className="scene-kicker">The end</span><strong>All chapters</strong><span aria-hidden="true">↗</span></a>
                  )}
                </section>
              </div>
              <div className="film-progress" aria-hidden="true">
                <span className="film-progress-fill" ref={filmProgress} />
                {chapter.work.map(({ title, image }, index) => (
                  <button type="button" className="film-tick" key={title} tabIndex={-1}>
                    <span className="film-tick-card">
                      <img src={image} alt="" loading="lazy" />
                      <span className="film-tick-label"><span>Act {chapterNumber(index)}</span>{title}</span>
                    </span>
                  </button>
                ))}
              </div>
              <p className="film-hint" aria-hidden="true">Scroll to play</p>
              <a className="film-exit" href={indexHref} onClick={collapse}><span aria-hidden="true">←</span> Exit chapter</a>
            </div>
            </div>
          </div>
        ) : (
          <div className="chapter-index">
            <div className="explore-intro">
              <h1 className="visually-hidden" tabIndex={-1} ref={heading}>Cultre Boat</h1>
              <p className="ov-lede">A New Delhi creative studio shaping how brands look, speak, and show up in culture.</p>
            </div>
            <nav className="chapter-rail" ref={rail} aria-label="Explore chapters" onKeyDown={moveTileFocus} onPointerLeave={() => hoverTile(-1)}>
              {chapters.map((item, index) => (
                <a className="chapter-tile" key={item.id} href={`#${item.id}`} style={{ "--i": index }}
                  aria-label={`Open chapter ${chapterNumber(index)}: ${item.title}. ${item.description}`}
                  onClick={(event) => navigate(event, index)}
                  onPointerEnter={() => hoverTile(index)} onFocus={() => hoverTile(index)}>
                  <span className="ov-tag" aria-hidden="true"><span className="ov-tag-icon">↗</span><span className="ov-tag-text"><span>{item.description}</span></span></span>
                  <img className="ov-photo" src={item.cover} alt="" draggable={false} />
                  <CoverStage chapter={item} index={index} />
                </a>
              ))}
            </nav>
            <p className="chapter-hint" aria-hidden="true"><span>← →</span> Move · Click to expand</p>
            <div className="chapter-pager">
              {chapters.map((item, index) => (
                <button type="button" key={item.id} aria-label={`Show chapter ${chapterNumber(index)}: ${item.title}`}
                  aria-current={railIndex === index ? "true" : undefined} onClick={() => showRailTile(index)}>
                  <i aria-hidden="true">{item.mark}</i>{item.title !== item.mark && <span>{item.title}</span>}
                </button>
              ))}
              <span className="chapter-pager-hint" aria-hidden="true">Swipe <b>→</b></span>
            </div>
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
