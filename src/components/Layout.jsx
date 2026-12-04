import React, { useEffect, useRef, useState } from "react";
import { MotionConfig } from "motion/react";
import { useAnimationControl } from "../context/AnimationContext";
import Icon from "./Icon";

function Brand() {
  return (
    <a className="site-brand" href="/">
      <span className="monogram" aria-hidden="true">
        ab.
      </span>
      Anurag Baliyan
    </a>
  );
}

export default function Layout({ data, activeNav, children }) {
  const { site } = data;
  const { paused, reducedMotion, togglePaused } = useAnimationControl();
  const [open, setOpen] = useState(false);
  const nav = useRef(null);
  const menuButton = useRef(null);
  useEffect(() => {
    if (open) nav.current?.querySelector("a")?.focus();
  }, [open]);
  const prefix = activeNav === "home" ? "" : "/";
  const links = [
    ["Work", "#selected-work"],
    ["Stack", "#stack"],
    ["About", "#experience"],
  ];
  return (
    <MotionConfig reducedMotion={paused ? "always" : "user"}>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <header className="site-header">
        <div className="container header-inner">
          <Brand />
          <nav
            ref={nav}
            className={"site-nav" + (open ? " open" : "")}
            id="primary-nav"
            aria-label="Primary"
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                setOpen(false);
                menuButton.current?.focus();
              }
            }}
          >
            {links.map(([label, hash]) => (
              <a key={hash} href={prefix + hash} onClick={() => setOpen(false)}>
                {label}
              </a>
            ))}
          </nav>
          <div className="header-actions">
            <a
              className="contact-link"
              href="#contact"
              onClick={() => setOpen(false)}
            >
              Let’s talk <Icon name="upRight" size={15} />
            </a>
            <button
              ref={menuButton}
              id="menu-toggle"
              aria-expanded={open}
              aria-controls="primary-nav"
              aria-label={open ? "Close navigation" : "Open navigation"}
              onClick={() => setOpen(!open)}
            >
              <Icon name={open ? "close" : "menu"} />
            </button>
          </div>
        </div>
      </header>
      <main id="main-content">{children}</main>
      <footer id="contact">
        <div className="container">
          <div className="footer-grid">
            <div>
              <p className="mono">
                <span className="tiny-dot" /> Get in touch
              </p>
              <h2>
                Let’s <em>talk.</em>
              </h2>
              <p>
                Have a backend challenge or a role in mind? I’d love to hear
                about it.
              </p>
            </div>
            <div className="footer-links">
              <a
                className="btn-primary"
                href={site.linkedinUrl}
                target="_blank"
                rel="noreferrer"
              >
                Connect on LinkedIn <Icon name="upRight" />
              </a>
              <a href={"/" + site.resumePdf.path} download>
                Download résumé <Icon name="down" size={15} />
              </a>
            </div>
          </div>
          <div className="footer-bottom">
            <Brand />
            <span>
              <Icon name="pin" size={14} />
              {site.location}
            </span>
            <button
              type="button"
              disabled={reducedMotion}
              onClick={togglePaused}
            >
              <Icon name={paused ? "play" : "pause"} size={13} />
              {reducedMotion
                ? "Reduced motion"
                : paused
                  ? "Resume motion"
                  : "Pause motion"}
            </button>
          </div>
        </div>
      </footer>
    </MotionConfig>
  );
}
