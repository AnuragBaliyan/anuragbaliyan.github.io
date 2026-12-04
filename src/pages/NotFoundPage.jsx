import React from "react";

export default function NotFoundPage() {
  return (
    <section className="not-found">
      <div className="container">
        <p className="eyebrow">404 · Page Not Found</p>
        <h1 className="hero-title">That page is not here.</h1>
        <p>
          The link may have moved when the portfolio was updated. You can return to the homepage or jump directly to the case studies below.
        </p>
        <div className="hero-actions">
          <a className="btn-primary" href="/">
            Return to homepage
          </a>
          <a className="btn-secondary" href="/#selected-work">
            View Selected Work
          </a>
        </div>
      </div>
    </section>
  );
}
