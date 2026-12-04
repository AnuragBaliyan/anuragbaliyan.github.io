import React from "react";
import ProjectCardVisual from "../components/ProjectCardVisual";
import { TechList } from "../components/Stack";
import RoyalEnfieldDiagram from "../components/RoyalEnfieldDiagram";
import RedingtonWorkflowDiagram from "../components/RedingtonWorkflowDiagram";
import CitroenDiagram from "../components/CitroenDiagram";

const DIAGRAM_COMPONENTS = {
  "royal-enfield": RoyalEnfieldDiagram,
  "redington-online": RedingtonWorkflowDiagram,
  "citroen-india": CitroenDiagram,
};

export default function CaseStudyPage({ caseStudy, prevStudy, nextStudy }) {
  const DiagramComponent = DIAGRAM_COMPONENTS[caseStudy.diagram?.id];

  return (
    <div className="container study-page">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <a className="text-link" href="/#selected-work">
          ← Back to Selected Work
        </a>
      </nav>

      <article>
        <header className="article-header">
          <p className="eyebrow">
            {caseStudy.kind || "Case study"} {caseStudy.number} ·{" "}
            {caseStudy.client}
          </p>
          <h1 className="article-title">{caseStudy.title}</h1>
          <p className="article-summary">{caseStudy.summary}</p>
          <TechList items={caseStudy.technologies} />
          <ProjectCardVisual slug={caseStudy.slug} />
          <div className="article-facts">
            <div>
              <p className="fact-label">Measured or Supported Outcome</p>
              <p className="fact-value">
                {caseStudy.metric.value} — {caseStudy.metric.context}
              </p>
            </div>
            <div>
              <p className="fact-label">Scope &amp; Context</p>
              <p className="fact-value">{caseStudy.roleContext}</p>
            </div>
          </div>
        </header>

        {caseStudy.sections && (
          <div className="article-body">
            <section className="story-section">
              <h2>The Practical Problem</h2>
              {caseStudy.sections.problem.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </section>

            {DiagramComponent && (
              <DiagramComponent
                title={caseStudy.diagram.title}
                caption={caseStudy.diagram.caption}
              />
            )}

            <section className="story-section">
              <h2>My Contribution</h2>
              {caseStudy.sections.contribution.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </section>

            <section className="story-section">
              <h2>Supported Outcome</h2>
              {caseStudy.sections.outcome.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </section>

            <details className="tech-details">
              <summary>{caseStudy.technicalDetails.summary}</summary>
              <dl className="tech-details-list">
                {caseStudy.technicalDetails.items.map((item) => (
                  <div key={item.label} className="tech-details-row">
                    <dt>{item.label}</dt>
                    <dd>{item.detail}</dd>
                  </div>
                ))}
              </dl>
            </details>
          </div>
        )}

        <nav className="case-pager" aria-label="Case study navigation">
          {prevStudy ? (
            <a className="text-link" href={`/work/${prevStudy.slug}/`}>
              ← Previous: {prevStudy.client}
            </a>
          ) : (
            <a className="text-link" href="/#selected-work">
              ← All Selected Work
            </a>
          )}
          {nextStudy ? (
            <a className="text-link" href={`/work/${nextStudy.slug}/`}>
              Next: {nextStudy.client} →
            </a>
          ) : (
            <a className="text-link" href="/#experience">
              Experience →
            </a>
          )}
        </nav>
      </article>
    </div>
  );
}
