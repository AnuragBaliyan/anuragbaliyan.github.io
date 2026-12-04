import React from "react";
import HeroSection from "../components/HeroSection";
import WorkStories from "../components/WorkStories";
import Stack, { TechList } from "../components/Stack";
import Icon from "../components/Icon";

export default function HomePage({ data }) {
  const { site, hero, caseStudies, experience } = data;
  return (
    <>
      <HeroSection hero={hero} site={site} />
      <Stack />
      <WorkStories projects={caseStudies} />
      <section className="about-section" id="experience">
        <div className="container">
          <p className="kicker mono">
            <span />
            About me
          </p>
          <div className="about-grid">
            <div className="profile">
              <h2>
                Behind the <em>work.</em>
              </h2>
              <div className="profile-line">
                <img
                  src="/images/image.jpeg"
                  alt="Anurag Baliyan"
                  width="68"
                  height="68"
                  loading="lazy"
                />
                <div>
                  <strong>{site.author}</strong>
                  <span>
                    <Icon name="pin" size={14} />
                    {site.location}
                  </span>
                </div>
              </div>
              <p>{experience.summary}</p>
              <p>{experience.careerDirections}</p>
            </div>
            <div className="experience">
              <h3>Experience</h3>
              {experience.timeline.map((role) => (
                <details key={role.title} className="role">
                  <summary>
                    <span>
                      <small className="mono">{role.period}</small>
                      <strong>{role.title}</strong>
                      <span>
                        {role.company} · {role.type}
                      </span>
                    </span>
                    <span className="plus" aria-hidden="true">
                      +
                    </span>
                  </summary>
                  <ul>
                    {role.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                  <TechList items={role.technologies} />
                </details>
              ))}
              <details className="role">
                <summary>
                  <strong>Education &amp; credentials</strong>
                  <span className="plus" aria-hidden="true">
                    +
                  </span>
                </summary>
                {experience.education.map((e) => (
                  <p key={e.degree}>
                    <strong>{e.degree}</strong>
                    <br />
                    {e.institution} · {e.period}
                    {e.grade && <> · {e.grade}</>}
                  </p>
                ))}
                {experience.credentials.map((c) => (
                  <p key={c.name}>
                    <strong>{c.name}</strong>
                    <br />
                    {c.period}
                  </p>
                ))}
                <p><strong>Languages</strong><br />{experience.languages}</p>
              </details>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
