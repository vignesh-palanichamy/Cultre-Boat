import { Fragment } from "react";
import { Anton, Yellowtail } from "next/font/google";
import SiteHeader from "../site-header";
import {
  aboutWordmark,
  whoWeAre,
  ourStudio,
  behindTheScenes,
  ourPeople,
  stats,
  howWeWork,
  socials,
} from "./about-content";

const poster = Anton({ weight: "400", subsets: ["latin"], variable: "--font-poster" });
const script = Yellowtail({ weight: "400", subsets: ["latin"], variable: "--font-script" });

export const metadata = {
  title: "About | Cultre Boat",
  description: "About Cultre Boat, a creative studio for brand strategy and digital creation in New Delhi.",
};

// Sets one word of a sentence in the script accent font.
function Accented({ text, accent }) {
  const at = accent ? text.toLowerCase().indexOf(accent.toLowerCase()) : -1;
  if (at < 0) return text;
  return (
    <>
      {text.slice(0, at)}
      <em className="about-accent">{text.slice(at, at + accent.length)}</em>
      {text.slice(at + accent.length)}
    </>
  );
}

function SocialPill({ label, href }) {
  return href ? (
    <a className="about-pill" href={href} target="_blank" rel="noreferrer">{label}</a>
  ) : (
    <span className="about-pill">{label}</span>
  );
}

export default function AboutPage() {
  return (
    <div className={`about-theme ${poster.variable} ${script.variable}`}>
      <SiteHeader />
      <main className="about-page">
        <section className="about-hero" aria-label="Culture Boat">
          <h1 className="about-wordmark">
            {/* SVG so the word always fills the full width, letters set tight like a poster. */}
            <svg viewBox="0 -156 1000 160" role="img" aria-label={aboutWordmark}>
              <text x="0" y="0" textLength="1000" lengthAdjust="spacingAndGlyphs">{aboutWordmark}</text>
            </svg>
          </h1>
          <div className="about-caption">
            <span>(Est. New Delhi)</span>
            <span>Brand strategy &amp; digital creation</span>
            <span>Scroll ↓</span>
          </div>
        </section>

        <div className="about-marquee" aria-hidden="true">
          <div className="about-marquee-track">
            {[0, 1].map((copy) => (
              <span key={copy} className="about-marquee-group">
                {[...ourPeople.roles, ...ourPeople.roles].map((role, i) => (
                  <span key={i} className="about-marquee-item">{role}</span>
                ))}
              </span>
            ))}
          </div>
        </div>

        <section className="about-intro">
          <p className="about-kicker">({whoWeAre.kicker})</p>
          <h2 className="about-headline">
            <Accented text={whoWeAre.headline} accent={whoWeAre.accent} />
          </h2>
          <div className="about-intro-aside">
            <div className="about-studio">
              <p className="about-kicker">({ourStudio.kicker})</p>
              <p>{ourStudio.body}</p>
            </div>
            <dl className="about-stats">
              {stats.map(({ value, label }) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="about-bts" aria-labelledby="about-bts-title">
          <div className="about-section-head">
            <h2 className="about-kicker" id="about-bts-title">({behindTheScenes.kicker})</h2>
            <span className="about-script">on set</span>
          </div>
          <div className="about-bts-grid">
            {behindTheScenes.images.map(({ src, alt }, i) =>
              src ? (
                <figure key={i} className="about-bts-frame" style={{ "--i": i }}>
                  <img src={src} alt={alt} loading="lazy" />
                </figure>
              ) : null,
            )}
          </div>
        </section>

        <section className="about-people" aria-labelledby="about-people-title">
          <p className="about-kicker" id="about-people-title">({ourPeople.kicker})</p>
          <ul className="about-roles">
            {ourPeople.roles.map((role, i) => (
              <li key={role}>
                <span className="about-role-index">0{i + 1}</span>
                {role}
              </li>
            ))}
          </ul>
          <p className="about-people-body">{ourPeople.body}</p>
        </section>

        <section className="about-steps" aria-labelledby="about-steps-title">
          <div className="about-section-head">
            <h2 className="about-kicker" id="about-steps-title">({howWeWork.kicker})</h2>
            <span className="about-script">step by step</span>
          </div>
          <ol className="about-steps-list">
            {howWeWork.steps.map(({ number, title, body }) => (
              <li key={number} className="about-step">
                <span className="about-step-number">{number}</span>
                <h3>{title}</h3>
                <p>{body}</p>
              </li>
            ))}
          </ol>
        </section>

        <footer className="about-footer">
          <div className="about-socials">
            {socials.map((social, i) => (
              <Fragment key={social.label}>
                {i > 0 && <span className="about-follow" aria-hidden="true">Follow Us!</span>}
                <SocialPill {...social} />
              </Fragment>
            ))}
          </div>
          <p className="about-credits">All Content ©2026 Culture Boat</p>
        </footer>
      </main>
    </div>
  );
}
