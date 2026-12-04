import React from "react";
import RequestExplorer from "./RequestExplorer";
import Icon from "./Icon";

export default function HeroSection({ hero, site }) {
  return (
    <section className="hero container" aria-labelledby="intro-name">
      <div className="intro-copy">
        <p className="availability mono">
          <span />
          Open to opportunities
        </p>
        <h1 id="intro-name">
          Anurag{" "}
          <em>
            Baliyan<span>.</span>
          </em>
        </h1>
        <div className="intro-role">
          <span aria-hidden="true" />
          Software Engineer
        </div>
        <p className="hero-intro">{hero.intro}</p>
        <div className="hero-actions">
          <a className="btn-primary" href={hero.primaryAction.href}>
            Explore my work <Icon name="down" size={16} />
          </a>
          <a
            className="resume-link"
            href={"/" + site.resumePdf.path}
            target="_blank"
            rel="noreferrer"
          >
            View résumé <Icon name="upRight" size={15} />
          </a>
        </div>
      </div>
      <RequestExplorer />
    </section>
  );
}
