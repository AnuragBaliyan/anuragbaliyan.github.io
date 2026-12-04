import React from "react";
import Icon from "./Icon";

const routes = [
  {
    label: "Cache hit",
    steps: ["Offers API", "Redis", "Offer returned"],
    description: "Redis serves the cached offer directly from memory.",
  },
  {
    label: "Cache miss",
    steps: ["Offers API", "Redis miss", "MySQL"],
    description:
      "When the cache has no offer, an indexed MySQL query supplies it.",
  },
  {
    label: "Search",
    steps: ["Offers API", "Elasticsearch", "Matches"],
    description:
      "Elasticsearch resolves filtered lookups against the offer index.",
  },
];

export default function RequestExplorer() {
  return (
    <aside className="request-explorer" aria-labelledby="explorer-title">
      <div className="explorer-cover">
        <img
          className="explorer-photo"
          src="/images/projects/royal-enfield.webp"
          width="1280"
          height="720"
          fetchPriority="high"
          alt="A Royal Enfield motorcycle on a mountain road"
        />
        <div className="explorer-top">
          <img src="/images/logos/royal-enfield.svg" alt="Royal Enfield" />
          <a href="/work/royal-enfield/">
            Case study <Icon name="upRight" size={14} />
          </a>
        </div>
        <h2 id="explorer-title">
          Inside the <em>offers API.</em>
        </h2>
      </div>
      <fieldset className="trace-controls">
        <legend className="mono">Trace a request</legend>
        <div className="trace-routes">
          {routes.map((route, index) => (
            <React.Fragment key={route.label}>
              <input
                type="radio"
                name="request-route"
                id={"route-" + index}
                defaultChecked={index === 0}
                aria-controls={"trace-" + index}
              />
              <label
                htmlFor={"route-" + index}
                style={{ gridColumn: index + 1 }}
              >
                {route.label}
              </label>
              <div id={"trace-" + index} className="trace-result">
                <ol aria-label="Request path">
                  {route.steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
                <p>{route.description}</p>
              </div>
            </React.Fragment>
          ))}
        </div>
      </fieldset>
    </aside>
  );
}
