"use client";

import { useEffect, useRef } from "react";

import Link from "next/link";
import { homeCampaigns as campaigns } from "./campaigns";
import SiteHeader from "./site-header";

export default function CampaignHomepage() {
  const root = useRef(null);
  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    const page = root.current;
    const track = page.querySelector('.track');
    const cards = Array.from(track.children);
    const campaignTitle = page.querySelector('.featured-title');
    const campaignStory = page.querySelector('.featured-story');
    const campaignCaption = campaignTitle.parentElement;
    const campaignButtons = Array.from(page.querySelectorAll('.campaign-index button'));
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
    const strip = document.createElement('div');
    strip.className = 'motion-strip';
    strip.append(...cards);
    for (const card of cards) {
      const clone = card.cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      strip.append(clone);
    }
    track.append(strip);
    const slides = Array.from(strip.children);
    const videos = slides.map(slide => slide.querySelector('video'));
    let playing = false;
    let activeVideo;

    videos.filter(Boolean).forEach(video => {
      video.muted = true;
      video.addEventListener('playing', () => video.classList.add('video-ready'), { signal });
    });

    function setActiveVideo(video) {
      if (video === activeVideo) return;
      activeVideo?.pause();
      activeVideo = video;
      if (!video) return;
      if (!video.src) video.src = video.dataset.src;
      video.play().catch(() => {
        if (video === activeVideo) video.classList.remove('video-ready');
      });
    }

    let position = 0;
    let destination = 0;
    let period = 0;
    let offsets = [];
    let widths = [];
    let featured = -1;
    let frame = 0;
    let velocity = 0;
    let captionAnimation;
    let drag;
    let lastFrame;
    let lastWheelTime;
    let wheelTarget;
    const wrap = (value, length) => ((value % length) + length) % length;

    function paint() {
      if (!period) return;
      const offset = wrap(position, period);
      strip.style.transform = `translate3d(${-offset}px,0,0)`;
      if (!reducedMotion.matches) {
        slides.forEach((card, number) => {
          const index = number % cards.length;
          const left = offsets[index] + (number >= cards.length ? period : 0) - offset;
          const width = widths[index];
          if (left + width < 0 || left > trackWidth) return;
          const distance = (left + width / 2) / trackWidth - .5;
          card.style.setProperty('--frame-drift', `${distance * width * -.065}px`);
        });
      }
      const viewerPosition = offset + trackWidth * (trackWidth <= 700 ? .3 : .46);
      const probe = wrap(viewerPosition, period);
      const index = offsets.findLastIndex(start => start <= probe);
      const slide = index + (viewerPosition >= period ? cards.length : 0);
      setActiveVideo(playing && !document.hidden && !reducedMotion.matches ? videos[slide] : undefined);
      if (index !== featured) {
        campaignButtons[featured]?.removeAttribute('aria-current');
        campaignButtons[index].setAttribute('aria-current', 'true');
        campaignTitle.textContent = campaigns[index].title;
        campaignStory.textContent = campaigns[index].story;
        if (featured !== -1 && !reducedMotion.matches) {
          captionAnimation?.cancel();
          captionAnimation = campaignCaption.animate(
            [{ opacity: .45, transform: 'translateY(7px)' }, { opacity: 1, transform: 'translateY(0)' }],
            { duration: 360, easing: 'ease-out' }
          );
        }
        featured = index;
      }
    }
    function tick(now) {
      const elapsed = lastFrame === undefined ? .0167 : Math.min(.045, (now - lastFrame) / 1000);
      lastFrame = now;
      // Critically damped spring. Keep velocity between wheel events without overshooting at rest.
      const displacement = position - destination;
      const response = 13;
      const momentum = velocity + response * displacement;
      const decay = Math.exp(-response * elapsed);
      position = destination + (displacement + momentum * elapsed) * decay;
      velocity = (velocity - response * momentum * elapsed) * decay;
      if (Math.abs(position - destination) < .15 && Math.abs(velocity) < 2) {
        position = destination;
        velocity = 0;
      }
      paint();
      if (position !== destination) frame = requestAnimationFrame(tick);
      else { frame = 0; lastFrame = undefined; }
    }
    function moveTo(value) {
      destination = value;
      if (reducedMotion.matches) {
        position = destination;
        paint();
      } else if (!frame) frame = requestAnimationFrame(tick);
    }
    let trackWidth;
    // Where a chosen card settles: right of the caption on desktop, near the left edge on phones.
    const galleryLead = () => trackWidth * (trackWidth <= 700 ? .04 : .38);
    function measure() {
      trackWidth = track.clientWidth;
      offsets = cards.map(card => card.offsetLeft - cards[0].offsetLeft);
      widths = cards.map(card => card.offsetWidth);
      period = strip.children[cards.length].offsetLeft - cards[0].offsetLeft;
      paint();
    }
    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(track);
    measure();
    function step(direction) {
      if (!period) return;
      lastWheelTime = undefined;
      const cycle = Math.floor(destination/period);
      const lead = galleryLead();
      const candidates = [cycle-1,cycle,cycle+1].flatMap(round => offsets.map(offset => round*period+offset-lead));
      const next = direction>0
        ? candidates.find(value => value>destination+2)
        : candidates.findLast(value => value<destination-2);
      if (next !== undefined) moveTo(next);
    }
    page.querySelector('#prev').addEventListener('click', () => step(-1), { signal });
    page.querySelector('#next').addEventListener('click', () => step(1), { signal });
    track.addEventListener('wheel', event => {
      if (event.ctrlKey || !period) return;
      const amount = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
      if (!amount) return;
      event.preventDefault();
      const units = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? track.clientWidth : 1;
      const now = performance.now();
      if (lastWheelTime === undefined || now - lastWheelTime > 210) wheelTarget = destination;
      lastWheelTime = now;
      const travel = Math.max(-trackWidth * .28, Math.min(trackWidth * .28, amount * units));
      wheelTarget = Math.max(position - trackWidth, Math.min(position + trackWidth, wheelTarget + travel));
      moveTo(wheelTarget);
    }, {passive:false,signal});
    track.addEventListener('keydown', event => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      event.preventDefault();
      step(event.key === 'ArrowLeft' ? -1 : 1);
    }, { signal });
    track.addEventListener('pointerdown', event => {
      if (!event.isPrimary || event.button !== 0) return;
      destination = position;
      velocity = 0;
      lastWheelTime = undefined;
      drag = {id:event.pointerId, x:event.clientX, previous:position, time:performance.now(), velocity:0};
      track.setPointerCapture(event.pointerId);
      track.classList.add('dragging');
    }, { signal });
    track.addEventListener('pointermove', event => {
      if (!drag || drag.id !== event.pointerId) return;
      const now = performance.now();
      position -= event.clientX - drag.x;
      destination = position;
      drag.velocity = .55 * drag.velocity + .45 * ((position-drag.previous) / Math.max(8,now-drag.time));
      Object.assign(drag,{x:event.clientX,previous:position,time:now});
      paint();
    }, { signal });
    function finishDrag(event) {
      if (!drag || drag.id !== event.pointerId) return;
      const recent = performance.now() - drag.time < 90;
      const drift = recent && !reducedMotion.matches ? Math.max(-260,Math.min(260,drag.velocity*140)) : 0;
      drag = undefined;
      track.classList.remove('dragging');
      moveTo(position + drift);
    }
    track.addEventListener('pointerup',finishDrag, { signal });
    track.addEventListener('pointercancel',finishDrag, { signal });
    track.addEventListener('lostpointercapture',finishDrag, { signal });

    const viewer = page.querySelector('.project-view');
    const viewerImage = viewer.querySelector('.project-image');
    const viewerTitle = viewer.querySelector('h2');
    const viewerFilm = viewer.querySelector('.project-film');
    const viewerStory = viewer.querySelector('.lookbook-story');
    const viewerEntry = viewer.querySelector('.project-entry');
    const viewerPlate = viewer.querySelector('.project-plate');
    const viewerNumeral = viewer.querySelector('.lookbook-numeral');
    const viewerFigure = viewer.querySelector('.lookbook-figure');
    const viewerInfo = Array.from(viewer.querySelectorAll('.lookbook-info > *'));
    const viewerThumbs = Array.from(viewer.querySelectorAll('.lookbook-thumbs button'));
    const pad = (value) => String(value).padStart(2, '0');
    const stillMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
    let viewerIndex = 0;
    let returnFocus;
    let suppressClickUntil = 0;
    let pointerStartX = 0;
    track.addEventListener('pointerdown', event => {
      pointerStartX = event.clientX;
      suppressClickUntil = 0;
    }, { signal });
    track.addEventListener('pointerup', event => {
      if (Math.abs(event.clientX - pointerStartX) > 8) suppressClickUntil = performance.now() + 250;
    }, { signal });
    function fillEntry(index) {
      const image = cards[index].querySelector('img');
      viewerIndex = index;
      viewerTitle.textContent = campaigns[index].title;
      viewerStory.textContent = campaigns[index].story;
      viewerEntry.textContent = pad(index + 1);
      viewerPlate.textContent = pad(index + 1);
      viewerNumeral.textContent = pad(index + 1);
      viewerImage.src = image.currentSrc || image.src;
      viewerImage.alt = image.alt;
      const film = campaigns[index].film ?? campaigns[index].video;
      viewerFilm.hidden = !film;
      if (film) viewerFilm.href = film;
      viewerThumbs.forEach((thumb, number) => {
        const current = number === index;
        thumb.toggleAttribute('aria-current', current);
        if (current) thumb.scrollIntoView({ block: 'nearest', inline: 'center', behavior: stillMotion() ? 'instant' : 'smooth' });
      });
    }
    // Each look arrives like a runway cut: the photograph wipes up into frame and the copy follows.
    function revealLook(direction = 1) {
      if (stillMotion()) return;
      const ease = 'cubic-bezier(.77,0,.18,1)';
      viewerFigure.animate(
        [{ clipPath: direction > 0 ? 'inset(100% 0 0 0)' : 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0 0)' }],
        { duration: 900, easing: ease });
      viewerImage.animate([{ scale: 1.15 }, { scale: 1 }], { duration: 1400, easing: 'cubic-bezier(.16,1,.3,1)' });
      viewerNumeral.animate([{ opacity: 0, translate: `0 ${direction * 3}rem` }, { opacity: 1, translate: '0 0' }], { duration: 1000, easing: 'cubic-bezier(.16,1,.3,1)' });
      viewerInfo.forEach((item, number) => item.animate(
        [{ opacity: 0, translate: '0 1.4rem' }, { opacity: 1, translate: '0 0' }],
        { duration: 700, delay: 250 + number * 70, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' }));
    }
    function openProject(index, trigger) {
      destination = position;
      lastWheelTime = undefined;
      fillEntry(index);
      returnFocus = trigger;
      viewer.showModal();
      revealLook(1);
    }
    function showLook(index, direction) {
      if (index === viewerIndex) return;
      fillEntry((index + campaigns.length) % campaigns.length);
      revealLook(direction);
    }
    const stepLook = (direction) => showLook(viewerIndex + direction, direction);
    viewer.querySelector('.lookbook-prev').addEventListener('click', () => stepLook(-1), { signal });
    viewer.querySelector('.lookbook-next').addEventListener('click', () => stepLook(1), { signal });
    viewerThumbs.forEach((thumb, number) => thumb.addEventListener('click', () => showLook(number, number > viewerIndex ? 1 : -1), { signal }));
    viewer.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowRight') { event.preventDefault(); stepLook(1); }
      if (event.key === 'ArrowLeft') { event.preventDefault(); stepLook(-1); }
    }, { signal });
    // Clicking outside the lookbook closes it.
    viewer.addEventListener('click', (event) => { if (event.target === viewer) viewer.close(); }, { signal });
    Array.from(strip.children).forEach((card, index) => {
      const project = index % cards.length;
      if (index < cards.length) {
        card.tabIndex = 0;
        card.setAttribute('role', 'button');
        card.setAttribute('aria-label', 'Open ' + campaigns[project].title);
      }
      card.addEventListener('keydown', event => {
        if (event.key !== 'Enter' && event.key !== ' ') return;
        event.preventDefault();
        openProject(project, card);
      }, { signal });
    });
    track.addEventListener('click', event => {
      if (performance.now() < suppressClickUntil) return;
      // Pointer capture can retarget the click to the track after a drag gesture.
      const card = event.target.closest('.card') ??
        document.elementFromPoint(event.clientX, event.clientY)?.closest('.card');
      if (!card || !strip.contains(card)) return;
      const index = Array.from(strip.children).indexOf(card) % cards.length;
      openProject(index, track);
    }, { signal });
    viewer.addEventListener('close', () => returnFocus?.focus({preventScroll:true}), { signal });

    const galleryWindow = page.querySelector('.gallery-window');
    let autoFrame = 0;
    let lastAutoFrame;
    let autoSpeed = 0;
    let hovering = false;
    let resumeTimer = 0;
    function drawAuto(now) {
      if (!playing) return;
      const elapsed = lastAutoFrame === undefined ? 0 : Math.min(50, now - lastAutoFrame);
      lastAutoFrame = now;
      if (period) {
        // Ease to a halt while the mouse rests over the gallery, then glide on when it leaves.
        const cruiseSpeed = hovering ? 0 : Math.max(16, track.clientWidth * .027);
        autoSpeed += (cruiseSpeed - autoSpeed) * (1 - Math.exp(-elapsed / (hovering ? 220 : 650)));
        if (hovering && autoSpeed < .5) autoSpeed = 0;
        position = destination = wrap(position + autoSpeed * elapsed / 1000, period);
        paint();
      }
      autoFrame = requestAnimationFrame(drawAuto);
    }
    // The gallery always plays: any interaction only pauses it, and it picks up again on its own.
    function scheduleResume(delay = 2600) {
      clearTimeout(resumeTimer);
      resumeTimer = setTimeout(() => {
        if (drag || viewer.open || frame) scheduleResume(800);
        else startAuto();
      }, delay);
    }
    function pauseAuto() {
      playing = false;
      setActiveVideo(undefined);
      if (autoFrame) cancelAnimationFrame(autoFrame);
      autoFrame = 0;
      scheduleResume();
    }
    function startAuto() {
      if (playing || reducedMotion.matches) return;
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      lastFrame = undefined;
      velocity = 0;
      lastAutoFrame = undefined;
      autoSpeed = 0;
      playing = true;
      autoFrame = requestAnimationFrame(drawAuto);
    }
    document.addEventListener('visibilitychange', paint, { signal });
    track.addEventListener('wheel', event => { if (!event.ctrlKey) pauseAuto(); }, {capture:true,passive:true,signal});
    galleryWindow.addEventListener('pointerdown', pauseAuto, {capture:true,signal});
    galleryWindow.addEventListener('pointerenter', event => { if (event.pointerType === 'mouse') hovering = true; }, {signal});
    galleryWindow.addEventListener('pointerleave', () => { hovering = false; }, {signal});
    track.addEventListener('keydown', event => {
      if (['ArrowLeft', 'ArrowRight', 'Enter', ' '].includes(event.key)) pauseAuto();
    }, {capture:true,signal});
    for (const selector of ['#prev','#next']) page.querySelector(selector).addEventListener('click',pauseAuto,{capture:true,signal});
    viewer.addEventListener('close', () => scheduleResume(1200), { signal });
    campaignButtons.forEach((button, index) => {
      button.addEventListener('click', () => {
        pauseAuto();
        lastWheelTime = undefined;
        const lead = galleryLead();
        const target = offsets[index] - lead;
        const cycle = Math.round((position - target) / period);
        moveTo(target + cycle * period);
      }, { signal });
    });
    function syncMotionPreference() {
      if (reducedMotion.matches) { pauseAuto(); clearTimeout(resumeTimer); }
      else startAuto();
    }
    reducedMotion.addEventListener('change', syncMotionPreference, { signal });
    startAuto();

    return () => {
      controller.abort();
      resizeObserver.disconnect();
      cancelAnimationFrame(frame);
      cancelAnimationFrame(autoFrame);
      clearTimeout(resumeTimer);
      captionAnimation?.cancel();
      setActiveVideo(undefined);
      videos.filter(Boolean).forEach(video => {
        video.removeAttribute('src');
        video.classList.remove('video-ready');
        video.load();
      });
      if (viewer.open) viewer.close();
      track.append(...cards);
      strip.remove();
    };
  }, []);

  return (
    <div id="top" ref={root}>
      <SiteHeader />
      <main>
      <h2 id="work-label" className="visually-hidden">Selected work</h2>
      <section id="work" className="work" aria-labelledby="work-label">
      <div className="stage">

      <div className="gallery-window"><div className="track" tabIndex={0} aria-describedby="gallery-help" aria-label="Campaign covers. Scroll, swipe, or use the left and right arrow keys.">
      {campaigns.map(({ slug, alt, poster, video }) => (
        <article className={`card card--${slug}`} key={slug}>
          <img src={poster ?? `/campaigns/${slug}.webp`} alt={alt} width="360" height="520" draggable={false} />
          {video && <video data-src={video} muted loop playsInline preload="none" aria-hidden="true" />}
        </article>
      ))}
      </div>
      <div className="edge-smoke edge-smoke-left" aria-hidden="true" />
      <div className="edge-smoke edge-smoke-right" aria-hidden="true" />
      <div className="featured">
        <nav className="campaign-index" aria-label="Campaign index">
          {campaigns.map(({ slug, title }, index) => (
            <button type="button" key={slug} aria-label={`Show ${title}`}>{String(index + 1).padStart(2, "0")}</button>
          ))}
        </nav>
        <div className="featured-caption">
          <span>Selected work</span>
          <h2 className="featured-title">{campaigns[1].title}</h2>
          <p className="featured-story">{campaigns[1].story}</p>
        </div>
      </div>
      </div>
      <p id="gallery-help" className="visually-hidden">Scroll or drag across the gallery. Select a campaign to see it larger. Use the arrow keys to browse.</p>
      <div className="gallery-bar">
        <Link className="explore-link" href="/explore">
          <span className="explore-link-label" data-text="Explore chapters"><span>Explore chapters</span></span>
          <span className="explore-link-arrow" aria-hidden="true"><b>↗</b><b>↗</b></span>
        </Link>
        <div className="gallery-controls">
          <button type="button" id="prev" aria-label="Previous campaign"><span aria-hidden="true">←</span></button>
          <button type="button" id="next" aria-label="Next campaign"><span aria-hidden="true">→</span></button>
        </div>
      </div>
      </div>
      </section>
      </main>
      <dialog className="project-view lookbook" aria-labelledby="project-view-title" aria-describedby="project-view-story">
        <header className="lookbook-top">
          <span className="lookbook-brand">Cultre Boat <em>Lookbook</em></span>
          <span className="lookbook-count"><span className="project-entry">01</span> / {String(campaigns.length).padStart(2, "0")}</span>
          <form method="dialog"><button type="submit" className="lookbook-close">Close <span aria-hidden="true">×</span></button></form>
        </header>
        <div className="lookbook-stage">
          <span className="lookbook-numeral" aria-hidden="true">01</span>
          <figure className="lookbook-figure"><img className="project-image" alt="" /></figure>
          <div className="lookbook-info">
            <span className="lookbook-look">Look <span className="project-plate">01</span> · Selected work</span>
            <h2 id="project-view-title" className="lookbook-title"></h2>
            <p id="project-view-story" className="lookbook-story"></p>
            <dl className="lookbook-credits">
              <div><dt>Studio</dt><dd>Cultre Boat</dd></div>
              <div><dt>Discipline</dt><dd>Fashion photography</dd></div>
              <div><dt>Based in</dt><dd>New Delhi</dd></div>
            </dl>
            <a className="project-film lookbook-film" target="_blank" rel="noreferrer" hidden>Watch the film ↗</a>
            <div className="lookbook-nav">
              <button type="button" className="lookbook-prev" aria-label="Previous look"><span aria-hidden="true">←</span></button>
              <button type="button" className="lookbook-next" aria-label="Next look"><span aria-hidden="true">→</span></button>
            </div>
          </div>
        </div>
        <div className="lookbook-thumbs" aria-label="All looks">
          {campaigns.map(({ slug, title, poster }, index) => (
            <button type="button" key={slug} aria-label={`Look ${index + 1}: ${title}`}>
              <img src={poster} alt="" loading="lazy" />
            </button>
          ))}
        </div>
      </dialog>
    </div>
  );
}
