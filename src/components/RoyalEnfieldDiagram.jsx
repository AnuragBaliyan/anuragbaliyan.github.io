import React, { useState } from "react";
import { motion } from "motion/react";

const MODES = {
  compare: {
    label: "Compare Both",
    text: "Comparing both paths: before optimization, every burst fell through to unindexed MySQL reads; after optimization, Redis and Elasticsearch absorb hot and filtered reads ahead of tuned MySQL.",
    active: ["after-api", "redis", "es", "after-mysql"],
    flows: ["after-flow"],
    dim: [],
  },
  before: {
    label: "Before: Origin DB",
    text: "Before: incoming festival bursts hit the API and fell straight through to unindexed MySQL reads, saturating database connections.",
    active: ["before-traffic", "before-api", "before-mysql"],
    flows: ["before-flow"],
    dim: ["after-group", "after-traffic", "after-api", "redis", "es", "after-mysql", "after-flow"],
  },
  after: {
    label: "After: Tuned Path",
    text: "After: the Festival Offers API routes hot payloads through Redis and filtered lookups through Elasticsearch, keeping MySQL for tuned cache-miss reads at 20,000+ req/s.",
    active: ["after-traffic", "after-api", "redis", "es", "after-mysql"],
    flows: ["after-flow"],
    dim: ["before-group", "before-traffic", "before-api", "before-mysql", "before-flow"],
  },
  redis: {
    label: "Redis Cache",
    text: "Redis Cache: serves active festival offer payloads directly from memory on cache hits.",
    active: ["after-traffic", "after-api", "redis"],
    flows: ["after-flow"],
    dim: ["before-group", "before-traffic", "before-api", "before-mysql", "before-flow"],
  },
  es: {
    label: "Elasticsearch",
    text: "Elasticsearch: handles indexed offer and filtered catalog lookups without loading MySQL.",
    active: ["after-traffic", "after-api", "es"],
    flows: ["after-flow"],
    dim: ["before-group", "before-traffic", "before-api", "before-mysql", "before-flow"],
  },
  mysql: {
    label: "MySQL",
    text: "MySQL (Indexed & Tuned): targeted indexes and rewritten queries keep cache-miss and origin reads predictable.",
    active: ["after-traffic", "after-api", "after-mysql"],
    flows: ["after-flow"],
    dim: ["before-group", "before-traffic", "before-api", "before-mysql", "before-flow"],
  },
};

export default function RoyalEnfieldDiagram({ title, caption }) {
  const [mode, setMode] = useState("compare");
  const cur = MODES[mode];

  const nodeCls = (id) => {
    if (cur.dim.includes(id)) return "svg-dimmed";
    if (cur.active.includes(id)) return "svg-highlighted";
    return undefined;
  };
  const flowCls = (id) => {
    if (cur.dim.includes(id)) return "svg-dimmed";
    if (cur.flows.includes(id)) return "svg-flowing";
    return undefined;
  };

  return (
    <motion.figure
      className="diagram-figure motion-reveal"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="diagram-header-row">
        <p className="diagram-kind-label">Architecture diagram</p>
      </div>
      <div className="diagram-toolbar" role="group" aria-label="Diagram controls">
        {Object.entries(MODES).map(([key, cfg]) => (
          <button
            key={key}
            type="button"
            className={`diagram-btn${mode === key ? " is-active" : ""}`}
            aria-pressed={mode === key}
            onClick={() => setMode(key)}
          >
            {cfg.label}
          </button>
        ))}
      </div>

      <svg className="diagram-svg diagram-desktop" viewBox="0 0 760 325" role="img" aria-labelledby="re-desk-title re-desk-desc">
        <title id="re-desk-title">{title}</title>
        <desc id="re-desk-desc">Comparison showing the Festival Offers API moving from unindexed direct MySQL reads to an optimized path using Redis cache, indexed Elasticsearch lookups, and tuned MySQL queries supporting 20,000+ requests per second.</desc>
        <defs>
          <marker id="arrow-ink" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#434952" />
          </marker>
          <marker id="arrow-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#1b4965" />
          </marker>
        </defs>
        <g className={nodeCls("before-group")}>
          <text x="20" y="28" fontFamily="ui-monospace, Menlo, monospace" fontSize="12" fontWeight="700" fill="#5d646f">BEFORE — DIRECT ORIGIN READS</text>
        </g>
        <g className={nodeCls("before-traffic")}>
          <rect x="20" y="42" width="175" height="60" rx="6" fill="#ffffff" stroke="#c9bfb0" strokeWidth="1.5" />
          <text x="107" y="68" textAnchor="middle" fontFamily="-apple-system, sans-serif" fontSize="14" fontWeight="600" fill="#17191c">Rider Traffic</text>
          <text x="107" y="88" textAnchor="middle" fontFamily="-apple-system, sans-serif" fontSize="12" fill="#5d646f">Festival campaign burst</text>
        </g>
        <line className={flowCls("before-flow")} x1="195" y1="72" x2="238" y2="72" stroke="#434952" strokeWidth="1.5" markerEnd="url(#arrow-ink)" />
        <g className={nodeCls("before-api")}>
          <rect x="244" y="42" width="188" height="60" rx="6" fill="#ffffff" stroke="#c9bfb0" strokeWidth="1.5" />
          <text x="338" y="68" textAnchor="middle" fontFamily="-apple-system, sans-serif" fontSize="14" fontWeight="600" fill="#17191c">Festival Offers API</text>
          <text x="338" y="88" textAnchor="middle" fontFamily="-apple-system, sans-serif" fontSize="12" fill="#5d646f">Every request hits DB</text>
        </g>
        <line className={flowCls("before-flow")} x1="432" y1="72" x2="476" y2="72" stroke="#434952" strokeWidth="1.5" markerEnd="url(#arrow-ink)" />
        <g className={nodeCls("before-mysql")}>
          <rect x="482" y="42" width="258" height="60" rx="6" fill="#f2ece1" stroke="#c9bfb0" strokeWidth="1.5" strokeDasharray="5 4" />
          <text x="611" y="68" textAnchor="middle" fontFamily="-apple-system, sans-serif" fontSize="14" fontWeight="600" fill="#17191c">MySQL Database</text>
          <text x="611" y="88" textAnchor="middle" fontFamily="-apple-system, sans-serif" fontSize="12" fill="#5d646f">Unindexed reads · bottleneck</text>
        </g>

        <line x1="20" y1="124" x2="740" y2="124" stroke="#e2dad0" strokeWidth="1" />

        <g className={nodeCls("after-group")}>
          <text x="20" y="152" fontFamily="ui-monospace, Menlo, monospace" fontSize="12" fontWeight="700" fill="#1b4965">AFTER — TUNED REQUEST PATH (20,000+ REQ/S IN PRODUCTION)</text>
        </g>
        <g className={nodeCls("after-traffic")}>
          <rect x="20" y="206" width="175" height="64" rx="6" fill="#ffffff" stroke="#1b4965" strokeWidth="1.75" />
          <text x="107" y="233" textAnchor="middle" fontFamily="-apple-system, sans-serif" fontSize="14" fontWeight="600" fill="#17191c">Rider Traffic</text>
          <text x="107" y="253" textAnchor="middle" fontFamily="ui-monospace, Menlo, monospace" fontSize="12" fontWeight="700" fill="#1b4965">20,000+ req/s</text>
        </g>
        <line className={flowCls("after-flow")} x1="195" y1="238" x2="238" y2="238" stroke="#1b4965" strokeWidth="1.75" markerEnd="url(#arrow-accent)" />
        <g className={nodeCls("after-api")}>
          <rect x="244" y="206" width="188" height="64" rx="6" fill="#eaf1f6" stroke="#1b4965" strokeWidth="1.75" />
          <text x="338" y="233" textAnchor="middle" fontFamily="-apple-system, sans-serif" fontSize="14" fontWeight="600" fill="#17191c">Festival Offers API</text>
          <text x="338" y="253" textAnchor="middle" fontFamily="-apple-system, sans-serif" fontSize="12" fill="#434952">Cache-first routing</text>
        </g>
        <path className={flowCls("after-flow")} d="M 432 224 L 460 224 L 460 185 L 490 185" fill="none" stroke="#1b4965" strokeWidth="1.5" markerEnd="url(#arrow-accent)" />
        <line className={flowCls("after-flow")} x1="432" y1="238" x2="490" y2="238" stroke="#1b4965" strokeWidth="1.5" markerEnd="url(#arrow-accent)" />
        <path className={flowCls("after-flow")} d="M 432 252 L 460 252 L 460 291 L 490 291" fill="none" stroke="#434952" strokeWidth="1.5" markerEnd="url(#arrow-ink)" />
        <g className={nodeCls("redis")}>
          <rect x="496" y="162" width="244" height="46" rx="6" fill="#eaf1f6" stroke="#1b4965" strokeWidth="1.5" />
          <text x="512" y="182" fontFamily="-apple-system, sans-serif" fontSize="13.5" fontWeight="600" fill="#17191c">Redis Cache</text>
          <text x="512" y="199" fontFamily="-apple-system, sans-serif" fontSize="12" fill="#434952">Hot festival offer payloads</text>
        </g>
        <g className={nodeCls("es")}>
          <rect x="496" y="215" width="244" height="46" rx="6" fill="#eaf1f6" stroke="#1b4965" strokeWidth="1.5" />
          <text x="512" y="235" fontFamily="-apple-system, sans-serif" fontSize="13.5" fontWeight="600" fill="#17191c">Elasticsearch</text>
          <text x="512" y="252" fontFamily="-apple-system, sans-serif" fontSize="12" fill="#434952">Indexed offer &amp; filter lookups</text>
        </g>
        <g className={nodeCls("after-mysql")}>
          <rect x="496" y="268" width="244" height="46" rx="6" fill="#ffffff" stroke="#c9bfb0" strokeWidth="1.5" />
          <text x="512" y="288" fontFamily="-apple-system, sans-serif" fontSize="13.5" fontWeight="600" fill="#17191c">MySQL (Indexed &amp; Tuned)</text>
          <text x="512" y="305" fontFamily="-apple-system, sans-serif" fontSize="12" fill="#5d646f">Cache misses &amp; origin reads</text>
        </g>
      </svg>

      <svg className="diagram-svg diagram-mobile" viewBox="0 0 360 475" role="img" aria-labelledby="re-mob-title re-mob-desc">
        <title id="re-mob-title">{title}</title>
        <desc id="re-mob-desc">Mobile vertical diagram comparing the original direct MySQL path with the optimized Redis, Elasticsearch, and tuned MySQL request path.</desc>
        <g className={nodeCls("before-group")}>
          <text x="16" y="22" fontFamily="ui-monospace, Menlo, monospace" fontSize="11.5" fontWeight="700" fill="#5d646f">BEFORE — DIRECT ORIGIN READS</text>
        </g>
        <g className={nodeCls("before-api")}>
          <rect x="16" y="34" width="328" height="48" rx="6" fill="#ffffff" stroke="#c9bfb0" strokeWidth="1.5" />
          <text x="180" y="55" textAnchor="middle" fontFamily="-apple-system, sans-serif" fontSize="13.5" fontWeight="600" fill="#17191c">Rider Traffic → Festival Offers API</text>
          <text x="180" y="72" textAnchor="middle" fontFamily="-apple-system, sans-serif" fontSize="12" fill="#5d646f">Every burst hits MySQL directly</text>
        </g>
        <line className={flowCls("before-flow")} x1="180" y1="82" x2="180" y2="104" stroke="#434952" strokeWidth="1.5" markerEnd="url(#arrow-ink)" />
        <g className={nodeCls("before-mysql")}>
          <rect x="16" y="110" width="328" height="46" rx="6" fill="#f2ece1" stroke="#c9bfb0" strokeWidth="1.5" strokeDasharray="5 4" />
          <text x="180" y="131" textAnchor="middle" fontFamily="-apple-system, sans-serif" fontSize="13.5" fontWeight="600" fill="#17191c">MySQL (Unindexed Reads)</text>
          <text x="180" y="147" textAnchor="middle" fontFamily="-apple-system, sans-serif" fontSize="12" fill="#5d646f">Bottleneck under high concurrency</text>
        </g>
        <line x1="16" y1="176" x2="344" y2="176" stroke="#e2dad0" strokeWidth="1" />
        <g className={nodeCls("after-group")}>
          <text x="16" y="200" fontFamily="ui-monospace, Menlo, monospace" fontSize="11.5" fontWeight="700" fill="#1b4965">AFTER — TUNED REQUEST PATH</text>
        </g>
        <g className={nodeCls("after-api")}>
          <rect x="16" y="214" width="328" height="52" rx="6" fill="#eaf1f6" stroke="#1b4965" strokeWidth="1.75" />
          <text x="180" y="236" textAnchor="middle" fontFamily="-apple-system, sans-serif" fontSize="14" fontWeight="600" fill="#17191c">Festival Offers API · 20,000+ req/s</text>
          <text x="180" y="255" textAnchor="middle" fontFamily="-apple-system, sans-serif" fontSize="12" fill="#434952">Cache-first routing in production</text>
        </g>
        <line className={flowCls("after-flow")} x1="180" y1="266" x2="180" y2="288" stroke="#1b4965" strokeWidth="1.5" markerEnd="url(#arrow-accent)" />
        <g className={nodeCls("redis")}>
          <rect x="16" y="294" width="328" height="48" rx="6" fill="#eaf1f6" stroke="#1b4965" strokeWidth="1.5" />
          <text x="32" y="315" fontFamily="-apple-system, sans-serif" fontSize="13.5" fontWeight="600" fill="#17191c">1. Redis Cache</text>
          <text x="32" y="333" fontFamily="-apple-system, sans-serif" fontSize="12" fill="#434952">Serves hot festival offer payloads in memory</text>
        </g>
        <g className={nodeCls("es")}>
          <rect x="16" y="352" width="328" height="48" rx="6" fill="#eaf1f6" stroke="#1b4965" strokeWidth="1.5" />
          <text x="32" y="373" fontFamily="-apple-system, sans-serif" fontSize="13.5" fontWeight="600" fill="#17191c">2. Elasticsearch</text>
          <text x="32" y="391" fontFamily="-apple-system, sans-serif" fontSize="12" fill="#434952">Handles indexed offer &amp; filtered lookups</text>
        </g>
        <g className={nodeCls("after-mysql")}>
          <rect x="16" y="410" width="328" height="48" rx="6" fill="#ffffff" stroke="#c9bfb0" strokeWidth="1.5" />
          <text x="32" y="431" fontFamily="-apple-system, sans-serif" fontSize="13.5" fontWeight="600" fill="#17191c">3. MySQL (Indexed &amp; Tuned)</text>
          <text x="32" y="449" fontFamily="-apple-system, sans-serif" fontSize="12" fill="#5d646f">Predictable origin reads on cache misses</text>
        </g>
      </svg>

      <div className="diagram-inspector" aria-live="polite">
        <p className="diagram-inspector-text">{cur.text}</p>
      </div>
      <figcaption className="diagram-caption">{caption}</figcaption>
    </motion.figure>
  );
}
