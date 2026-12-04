import React, { useEffect, useRef, useState } from "react";
import Icon from "./Icon";
import ProjectCardVisual from "./ProjectCardVisual";
import { TechList } from "./Stack";

function StoryCover({ project }) {
  return (
    <div className="story-frame">
      <ProjectCardVisual slug={project.slug} />
      <div className="story-outcome">
        <strong>{project.chapter.result}</strong>
        <span>{project.chapter.caption}</span>
      </div>
    </div>
  );
}

export default function WorkStories({ projects }) {
  const [active, setActive] = useState(0);
  const [enhanced, setEnhanced] = useState(false);
  const reader = useRef(null);

  useEffect(() => {
    const chapters = [...reader.current.querySelectorAll(".work-chapter")];
    setEnhanced(true);
    // Use the same reading line in both directions, including after an anchor jump.
    let frame = 0;
    function measure() {
      frame = 0;
      const readingLine = window.innerHeight * 0.48;
      let index = 0;
      chapters.forEach((chapter, i) => {
        if (chapter.getBoundingClientRect().top <= readingLine) index = i;
      });
      setActive(index);
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(measure);
    }
    const resize = new ResizeObserver(schedule);
    resize.observe(reader.current);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    schedule();
    return () => {
      resize.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  const current = projects[active];
  const target = (project) => "#project-" + project.slug;
  return (
    <section
      id="selected-work"
      className={"work-section container" + (enhanced ? " story-ready" : "")}
      aria-labelledby="selected-title"
    >
      <div className="section-heading">
        <h2 id="selected-title">
          Selected <em>work.</em>
        </h2>
        <span className="section-count mono">{projects.length} projects</span>
      </div>
      <nav className="project-index" aria-label="Jump to a project">
        {projects.map((project, i) => (
          <a
            key={project.slug}
            href={target(project)}
            aria-current={enhanced && i === active ? "location" : undefined}
          >
            <span className="mono">{project.number}</span>
            {project.client}
          </a>
        ))}
      </nav>
      <div className="story-reader" ref={reader}>
        <div className="story-copy">
          {projects.map((project, i) => (
            <article
              key={project.slug}
              id={target(project).slice(1)}
              className="work-chapter"
              aria-labelledby={"title-" + project.slug}
            >
              {project.slug === "hincol" && (
                <span id="more-work" aria-hidden="true" />
              )}
              <div className="inline-cover">
                <StoryCover project={project} />
              </div>
              <div className="chapter-text">
                <p className="kicker mono">
                  <span />
                  {project.number} / {project.chapter.discipline}
                </p>
                <h3 id={"title-" + project.slug}>{project.client}</h3>
                <h4>{project.title}</h4>
                <p>{project.chapter.contribution}</p>
                <p className="chapter-accessible-result">
                  {project.chapter.result} {project.chapter.caption}
                </p>
                <TechList items={project.technologies} />
                <a
                  href={"/work/" + project.slug + "/"}
                  className="chapter-link"
                >
                  {project.kind ? "Read project brief" : "Read case study"}{" "}
                  <Icon name="upRight" size={16} />
                </a>
              </div>
            </article>
          ))}
        </div>
        <div className="story-stage">
          <div className="story-screen" aria-hidden="true">
            {projects.map((project, i) => (
              <div
                key={project.slug}
                className={"story-slide" + (i === active ? " is-current" : "")}
              >
                <StoryCover project={project} />
              </div>
            ))}
          </div>
          <div className="stage-caption">
            <span>
              <b className="mono">
                {current.number} / {projects.at(-1).number}
              </b>
              {current.client}
            </span>
            <nav aria-label="Step through projects">
              {[-1, 1].map((offset) => {
                const next = projects[active + offset];
                const icon = (
                  <Icon name={offset < 0 ? "left" : "right"} size={15} />
                );
                return next ? (
                  <a
                    key={offset}
                    href={target(next)}
                    aria-label={
                      (offset < 0 ? "Previous" : "Next") +
                      " project, " +
                      next.client
                    }
                  >
                    {icon}
                  </a>
                ) : (
                  <span
                    key={offset}
                    className="inactive-step"
                    aria-hidden="true"
                  >
                    {icon}
                  </span>
                );
              })}
            </nav>
          </div>
        </div>
      </div>
    </section>
  );
}
