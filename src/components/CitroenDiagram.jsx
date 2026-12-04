import React, { useState } from "react";
import { motion } from "motion/react";

const MODES = {
  coordinated: {
    label: "Coordinated Release",
    text: "Coordinated release: Drupal content updates and Magento inventory/booking updates pass shared dependency checks before a sequenced cutover (~50% less release downtime, team result).",
    active: ["drupal", "magento", "coord", "live"],
    dim: [],
  },
  drupal: {
    label: "Drupal Track",
    text: "Drupal track: manages editorial, vehicle, and campaign pages that connect directly into Magento booking flows.",
    active: ["drupal", "coord"],
    dim: ["magento"],
  },
  magento: {
    label: "Magento Track",
    text: "Magento track: manages inventory, orders, and vehicle bookings; backend features were delivered alongside Royal Enfield commitments.",
    active: ["magento", "coord"],
    dim: ["drupal"],
  },
};

export default function CitroenDiagram({ title, caption }) {
  const [mode, setMode] = useState("coordinated");
  const cur = MODES[mode];

  const nodeCls = (id) => {
    if (cur.dim.includes(id)) return "svg-dimmed";
    if (cur.active.includes(id)) return "svg-highlighted";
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

      <svg className="diagram-svg diagram-desktop" viewBox="0 0 760 235" role="img" aria-labelledby="cit-desk-title cit-desk-desc">
        <title id="cit-desk-title">{title}</title>
        <desc id="cit-desk-desc">Diagram showing Drupal content management and Magento inventory, order, and booking services aligned through coordinated release checks before joint deployment, contributing to an approximately 50% reduction in release downtime.</desc>
        <defs>
          <marker id="arrow-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#1b4965" />
          </marker>
        </defs>
        <text x="20" y="24" fontFamily="ui-monospace, Menlo, monospace" fontSize="12" fontWeight="700" fill="#1b4965">
          COORDINATED DUAL-PLATFORM RELEASE FLOW
        </text>
        <g className={nodeCls("drupal")}>
          <rect x="20" y="42" width="224" height="68" rx="6" fill="#ffffff" stroke="#c9bfb0" strokeWidth="1.5" />
          <text x="132" y="70" textAnchor="middle" fontFamily="-apple-system, sans-serif" fontSize="14.5" fontWeight="600" fill="#17191c">Drupal</text>
          <text x="132" y="90" textAnchor="middle" fontFamily="-apple-system, sans-serif" fontSize="12" fill="#5d646f">Content &amp; campaign pages</text>
        </g>
        <g className={nodeCls("magento")}>
          <rect x="20" y="138" width="224" height="68" rx="6" fill="#ffffff" stroke="#c9bfb0" strokeWidth="1.5" />
          <text x="132" y="166" textAnchor="middle" fontFamily="-apple-system, sans-serif" fontSize="14.5" fontWeight="600" fill="#17191c">Magento</text>
          <text x="132" y="186" textAnchor="middle" fontFamily="-apple-system, sans-serif" fontSize="12" fill="#5d646f">Inventory, orders &amp; bookings</text>
        </g>
        <path className="svg-flowing" d="M 244 76 L 282 76 L 282 110 L 310 110" fill="none" stroke="#1b4965" strokeWidth="1.5" markerEnd="url(#arrow-accent)" />
        <path className="svg-flowing" d="M 244 172 L 282 172 L 282 138 L 310 138" fill="none" stroke="#1b4965" strokeWidth="1.5" markerEnd="url(#arrow-accent)" />
        <g className={nodeCls("coord")}>
          <rect x="316" y="66" width="218" height="116" rx="6" fill="#eaf1f6" stroke="#1b4965" strokeWidth="1.75" />
          <text x="425" y="96" textAnchor="middle" fontFamily="-apple-system, sans-serif" fontSize="14.5" fontWeight="600" fill="#17191c">Coordinated Release</text>
          <text x="425" y="118" textAnchor="middle" fontFamily="-apple-system, sans-serif" fontSize="12" fill="#434952">Cross-app dependency checks</text>
          <text x="425" y="138" textAnchor="middle" fontFamily="-apple-system, sans-serif" fontSize="12" fill="#434952">Sequenced deployment steps</text>
          <text x="425" y="158" textAnchor="middle" fontFamily="-apple-system, sans-serif" fontSize="12" fill="#1b4965">Backend &amp; release alignment</text>
        </g>
        <line className="svg-flowing" x1="534" y1="124" x2="572" y2="124" stroke="#1b4965" strokeWidth="1.75" markerEnd="url(#arrow-accent)" />
        <g className={nodeCls("live")}>
          <rect x="578" y="66" width="162" height="116" rx="6" fill="#f2ece1" stroke="#1b4965" strokeWidth="1.5" />
          <text x="659" y="98" textAnchor="middle" fontFamily="-apple-system, sans-serif" fontSize="14" fontWeight="600" fill="#17191c">Live Production</text>
          <text x="659" y="123" textAnchor="middle" fontFamily="ui-monospace, Menlo, monospace" fontSize="13" fontWeight="700" fill="#1b4965">~50% less</text>
          <text x="659" y="141" textAnchor="middle" fontFamily="ui-monospace, Menlo, monospace" fontSize="13" fontWeight="700" fill="#1b4965">downtime</text>
          <text x="659" y="164" textAnchor="middle" fontFamily="-apple-system, sans-serif" fontSize="11.5" fill="#5d646f">Team release result</text>
        </g>
      </svg>

      <svg className="diagram-svg diagram-mobile" viewBox="0 0 360 358" role="img" aria-labelledby="cit-mob-title cit-mob-desc">
        <title id="cit-mob-title">{title}</title>
        <desc id="cit-mob-desc">Mobile diagram showing Drupal and Magento converging into coordinated release checks before joint live deployment.</desc>
        <text x="16" y="22" fontFamily="ui-monospace, Menlo, monospace" fontSize="11.5" fontWeight="700" fill="#1b4965">COORDINATED DUAL-PLATFORM RELEASE</text>
        <g className={nodeCls("drupal")}>
          <rect x="16" y="38" width="156" height="70" rx="6" fill="#ffffff" stroke="#c9bfb0" strokeWidth="1.5" />
          <text x="94" y="64" textAnchor="middle" fontFamily="-apple-system, sans-serif" fontSize="14" fontWeight="600" fill="#17191c">Drupal</text>
          <text x="94" y="84" textAnchor="middle" fontFamily="-apple-system, sans-serif" fontSize="11.5" fill="#5d646f">Content &amp; pages</text>
        </g>
        <g className={nodeCls("magento")}>
          <rect x="188" y="38" width="156" height="70" rx="6" fill="#ffffff" stroke="#c9bfb0" strokeWidth="1.5" />
          <text x="266" y="64" textAnchor="middle" fontFamily="-apple-system, sans-serif" fontSize="14" fontWeight="600" fill="#17191c">Magento</text>
          <text x="266" y="84" textAnchor="middle" fontFamily="-apple-system, sans-serif" fontSize="11.5" fill="#5d646f">Orders &amp; bookings</text>
        </g>
        <path className="svg-flowing" d="M 94 108 L 94 130 L 160 130 L 160 146" fill="none" stroke="#1b4965" strokeWidth="1.5" markerEnd="url(#arrow-accent)" />
        <path className="svg-flowing" d="M 266 108 L 266 130 L 200 130 L 200 146" fill="none" stroke="#1b4965" strokeWidth="1.5" markerEnd="url(#arrow-accent)" />
        <g className={nodeCls("coord")}>
          <rect x="16" y="152" width="328" height="74" rx="6" fill="#eaf1f6" stroke="#1b4965" strokeWidth="1.75" />
          <text x="180" y="177" textAnchor="middle" fontFamily="-apple-system, sans-serif" fontSize="14" fontWeight="600" fill="#17191c">Coordinated Release Sequence</text>
          <text x="180" y="197" textAnchor="middle" fontFamily="-apple-system, sans-serif" fontSize="12" fill="#434952">Dependency checks &amp; aligned cutover</text>
          <text x="180" y="214" textAnchor="middle" fontFamily="-apple-system, sans-serif" fontSize="11.5" fill="#1b4965">Backend delivery + cross-team coordination</text>
        </g>
        <line className="svg-flowing" x1="180" y1="226" x2="180" y2="254" stroke="#1b4965" strokeWidth="1.75" markerEnd="url(#arrow-accent)" />
        <g className={nodeCls("live")}>
          <rect x="16" y="260" width="328" height="82" rx="6" fill="#f2ece1" stroke="#1b4965" strokeWidth="1.5" />
          <text x="180" y="285" textAnchor="middle" fontFamily="-apple-system, sans-serif" fontSize="14" fontWeight="600" fill="#17191c">Joint Production Deployment</text>
          <text x="180" y="307" textAnchor="middle" fontFamily="ui-monospace, Menlo, monospace" fontSize="12.5" fontWeight="700" fill="#1b4965">~50% less release downtime</text>
          <text x="180" y="326" textAnchor="middle" fontFamily="-apple-system, sans-serif" fontSize="11.5" fill="#5d646f">Team release result</text>
        </g>
      </svg>

      <div className="diagram-inspector" aria-live="polite">
        <p className="diagram-inspector-text">{cur.text}</p>
      </div>
      <figcaption className="diagram-caption">{caption}</figcaption>
    </motion.figure>
  );
}
