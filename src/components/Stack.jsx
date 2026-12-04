import React from "react";
const logos = {
  PHP: "/images/logos/php-original.svg",
  Laravel: "/images/logos/laravel-original.svg",
  Go: "/images/logos/go-original-wordmark.svg",
  Redis: "/images/logos/redis-original.svg",
  PostgreSQL: "/images/logos/postgresql-original.svg",
  RabbitMQ: "/images/logos/rabbitmq-original.svg",
  MySQL: "/images/logos/mysql-original.svg",
  Elasticsearch: "/images/logos/elasticsearch-original.svg",
};
const coreStack = ["PHP", "Laravel", "Go", "Redis", "PostgreSQL", "RabbitMQ"];

export function TechList({ items }) {
  return (
    <ul className="tech-list" aria-label="Technologies used">
      {items.map((name) => (
        <li className="tech-tag" key={name}>
          {logos[name] && (
            <img src={logos[name]} alt="" width="16" height="16" />
          )}
          {name}
        </li>
      ))}
    </ul>
  );
}

export default function Stack() {
  return (
    <section id="stack" className="stack-band" aria-labelledby="stack-heading">
      <div className="container stack-inner">
        <h2 className="mono" id="stack-heading">
          Core stack
        </h2>
        <ul>
          {coreStack.map((name) => (
            <li key={name}>
              <img src={logos[name]} alt="" width="28" height="28" />
              {name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
