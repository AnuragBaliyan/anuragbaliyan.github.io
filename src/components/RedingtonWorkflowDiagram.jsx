import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useAnimationControl } from "../context/AnimationContext";

const VIEWS = {
  overview: {
    label: "Full Workflow",
    text: "Illustration of the workflow: Quote Request → Multi-Stage Approval (with Escalation when needed) → Order Created → Async Queue → SAP Confirmed. Order count stays at 1.",
    active: ["quote", "approval", "order", "queue", "sap"],
    flows: ["main-flow"],
  },
  escalation: {
    label: "Escalation Path",
    text: "Escalation path: quotes requiring higher authority route through Escalation Review before converting into a full or partial order.",
    active: ["approval", "escalation", "order"],
    flows: ["esc-flow"],
  },
  partial: {
    label: "Partial Orders",
    text: "Partial orders: buyers convert part of an approved quote into an order immediately without renegotiating remaining items.",
    active: ["approval", "order", "queue"],
    flows: ["main-flow"],
  },
};

export default function RedingtonWorkflowDiagram({ title, caption }) {
  const { paused } = useAnimationControl();
  const [view, setView] = useState("overview");
  const [retryRunId, setRetryRunId] = useState(0);
  const [retryPhase, setRetryPhase] = useState("idle"); // idle | sending | deduped
  const timerRef = useRef([]);

  useEffect(() => {
    return () => {
      timerRef.current.forEach((id) => clearTimeout(id));
    };
  }, []);

  function clearTimers() {
    timerRef.current.forEach((id) => clearTimeout(id));
    timerRef.current = [];
  }

  function handleReplayRetry() {
    clearTimers();
    const nextRun = retryRunId + 1;
    setRetryRunId(nextRun);

    if (paused) {
      setRetryPhase("deduped");
      return;
    }

    setRetryPhase("sending");
    const t1 = window.setTimeout(() => {
      setRetryPhase("deduped");
    }, 950);
    const t2 = window.setTimeout(() => {
      setRetryPhase("idle");
    }, 2400);
    timerRef.current.push(t1, t2);
  }

  const cur = VIEWS[view];

  const activeNodes =
    retryPhase === "sending"
      ? ["queue"]
      : retryPhase === "deduped"
      ? ["queue", "retry", "sap"]
      : cur.active;

  const alertNodes = retryPhase === "sending" ? ["sap"] : [];

  const nodeCls = (id) => {
    if (alertNodes.includes(id)) return "svg-alert";
    if (activeNodes.includes(id)) return "svg-highlighted";
    return undefined;
  };
  const flowCls = (id) => (cur.flows.includes(id) ? "svg-flowing" : undefined);

  const statusHeadline =
    retryPhase === "sending"
      ? `Re-sending MSG #1042 (attempt ${retryRunId + 1})…`
      : retryPhase === "deduped"
      ? `MSG #1042 deduplicated · Orders: 1`
      : retryRunId > 0
      ? `MSG #1042 verified · ${retryRunId} ${retryRunId === 1 ? "retry" : "retries"} safely deduplicated`
      : `MSG #1042 · Delivered`;

  const inspectorText =
    retryPhase === "sending"
      ? `Re-sending the same message (MSG #1042) from the Async Queue to SAP (attempt ${retryRunId + 1})…`
      : retryPhase === "deduped"
      ? "Duplicate protection recognized MSG #1042 as already processed. SAP ignored the duplicate create request—Order Count stays at 1."
      : cur.text;

  return (
    <motion.figure
      className="diagram-figure motion-reveal"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="diagram-header-row">
        <p className="diagram-kind-label">Illustration of the workflow</p>
      </div>

      <div className="diagram-toolbar" role="group" aria-label="Workflow illustration controls">
        {Object.entries(VIEWS).map(([key, cfg]) => (
          <button
            key={key}
            type="button"
            className={`diagram-btn${view === key ? " is-active" : ""}`}
            aria-pressed={view === key}
            onClick={() => {
              clearTimers();
              setRetryPhase("idle");
              setView(key);
            }}
          >
            {cfg.label}
          </button>
        ))}
        <button
          type="button"
          className="diagram-btn diagram-btn-replay"
          onClick={handleReplayRetry}
        >
          Replay retry
        </button>
      </div>

      <div className="workflow-telemetry">
        <span className="workflow-message-pill">{statusHeadline}</span>
        <div className="workflow-replay-lane" aria-hidden="true">
          <span>Async Queue</span>
          <AnimatePresence mode="wait">
            {retryPhase === "sending" && (
              <motion.span
                key={`packet-${retryRunId}`}
                className="retry-packet"
                initial={{ x: 0, opacity: 0 }}
                animate={{ x: 112, opacity: [0, 1, 1, 0] }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              >
                MSG #1042
              </motion.span>
            )}
          </AnimatePresence>
          <span>SAP</span>
        </div>
        <motion.span
          className={`workflow-order-counter${retryPhase === "deduped" ? " is-guarded" : ""}`}
          animate={
            retryPhase === "deduped" && !paused ? { scale: [1, 1.04, 1] } : { scale: 1 }
          }
          transition={{ duration: 0.32 }}
        >
          SAP Order Count: <strong data-order-count>1</strong>
        </motion.span>
      </div>

      <svg className="diagram-svg diagram-desktop" viewBox="0 0 760 250" role="img" aria-labelledby="red-desk-title red-desk-desc">
        <title id="red-desk-title">{title}</title>
        <desc id="red-desk-desc">Illustration of the workflow showing a buyer's negotiated quote moving through multi-stage approval and optional escalation to partial or full order conversion, then through an asynchronous SAP queue with safe retries and duplicate protection.</desc>
        <defs>
          <marker id="arrow-ink" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#434952" />
          </marker>
          <marker id="arrow-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#1b4965" />
          </marker>
        </defs>
        <text x="16" y="24" fontFamily="ui-monospace, Menlo, monospace" fontSize="12" fontWeight="700" fill="#1b4965">
          WORKFLOW ILLUSTRATION — QUOTE → APPROVAL → SAP ORDER
        </text>

        <g className={nodeCls("quote")}>
          <rect x="16" y="42" width="132" height="64" rx="6" fill="#ffffff" stroke="#c9bfb0" strokeWidth="1.5" />
          <text x="82" y="68" textAnchor="middle" fontFamily="-apple-system, sans-serif" fontSize="13.5" fontWeight="600" fill="#17191c">1. Quote Request</text>
          <text x="82" y="88" textAnchor="middle" fontFamily="-apple-system, sans-serif" fontSize="11.5" fill="#5d646f">Negotiated pricing</text>
        </g>
        <line className={flowCls("main-flow")} x1="148" y1="74" x2="170" y2="74" stroke="#434952" strokeWidth="1.5" markerEnd="url(#arrow-ink)" />

        <g className={nodeCls("approval")}>
          <rect x="176" y="42" width="140" height="64" rx="6" fill="#eaf1f6" stroke="#1b4965" strokeWidth="1.5" />
          <text x="246" y="68" textAnchor="middle" fontFamily="-apple-system, sans-serif" fontSize="13.5" fontWeight="600" fill="#17191c">2. Multi-Stage</text>
          <text x="246" y="88" textAnchor="middle" fontFamily="-apple-system, sans-serif" fontSize="11.5" fill="#434952">Approval routing</text>
        </g>
        <line className={flowCls("main-flow")} x1="316" y1="74" x2="338" y2="74" stroke="#434952" strokeWidth="1.5" markerEnd="url(#arrow-ink)" />

        <g className={nodeCls("order")}>
          <rect x="344" y="42" width="132" height="64" rx="6" fill="#ffffff" stroke="#c9bfb0" strokeWidth="1.5" />
          <text x="410" y="68" textAnchor="middle" fontFamily="-apple-system, sans-serif" fontSize="13.5" fontWeight="600" fill="#17191c">3. Order Created</text>
          <text x="410" y="88" textAnchor="middle" fontFamily="-apple-system, sans-serif" fontSize="11.5" fill="#5d646f">Partial or full</text>
        </g>
        <line className={flowCls("main-flow")} x1="476" y1="74" x2="498" y2="74" stroke="#1b4965" strokeWidth="1.75" markerEnd="url(#arrow-accent)" />

        <g className={nodeCls("queue")}>
          <rect x="504" y="42" width="136" height="64" rx="6" fill="#eaf1f6" stroke="#1b4965" strokeWidth="1.75" />
          <text x="572" y="68" textAnchor="middle" fontFamily="-apple-system, sans-serif" fontSize="13.5" fontWeight="600" fill="#17191c">4. Async Queue</text>
          <text x="572" y="88" textAnchor="middle" fontFamily="-apple-system, sans-serif" fontSize="11.5" fill="#434952">Retry + dedupe</text>
        </g>
        <line className={flowCls("main-flow")} x1="640" y1="74" x2="660" y2="74" stroke="#1b4965" strokeWidth="1.75" markerEnd="url(#arrow-accent)" />

        <g className={nodeCls("sap")}>
          <rect x="666" y="42" width="78" height="64" rx="6" fill="#ffffff" stroke="#1b4965" strokeWidth="1.75" />
          <text x="705" y="68" textAnchor="middle" fontFamily="-apple-system, sans-serif" fontSize="13.5" fontWeight="700" fill="#1b4965">5. SAP</text>
          <text x="705" y="88" textAnchor="middle" fontFamily="-apple-system, sans-serif" fontSize="11.5" fill="#434952">Orders: 1</text>
        </g>

        <line className={flowCls("esc-flow")} x1="246" y1="106" x2="246" y2="148" stroke="#1b4965" strokeWidth="1.5" markerEnd="url(#arrow-accent)" />
        <text x="254" y="133" fontFamily="-apple-system, sans-serif" fontSize="11.5" fill="#434952">Needs escalation</text>

        <g className={nodeCls("escalation")}>
          <rect x="176" y="154" width="174" height="62" rx="6" fill="#f2ece1" stroke="#1b4965" strokeWidth="1.5" strokeDasharray="5 4" />
          <text x="263" y="180" textAnchor="middle" fontFamily="-apple-system, sans-serif" fontSize="13.5" fontWeight="600" fill="#17191c">Escalation Review</text>
          <text x="263" y="199" textAnchor="middle" fontFamily="-apple-system, sans-serif" fontSize="11.5" fill="#5d646f">Higher-tier sign-off</text>
        </g>
        <path className={flowCls("esc-flow")} d="M 350 185 L 410 185 L 410 112" fill="none" stroke="#1b4965" strokeWidth="1.5" markerEnd="url(#arrow-accent)" />
        <text x="418" y="148" fontFamily="-apple-system, sans-serif" fontSize="11.5" fill="#1b4965">Approved</text>

        <g className={nodeCls("retry")}>
          <rect x="496" y="148" width="248" height="74" rx="6" fill="#f2ece1" stroke="#c9bfb0" strokeWidth="1.5" />
          <text x="620" y="172" textAnchor="middle" fontFamily="-apple-system, sans-serif" fontSize="13" fontWeight="600" fill="#17191c">Safe Retry Guarantee</text>
          <text x="620" y="192" textAnchor="middle" fontFamily="-apple-system, sans-serif" fontSize="11.5" fill="#434952">Duplicate protection avoids</text>
          <text x="620" y="209" textAnchor="middle" fontFamily="-apple-system, sans-serif" fontSize="11.5" fill="#434952">double SAP orders on retry</text>
        </g>
      </svg>

      <svg className="diagram-svg diagram-mobile" viewBox="0 0 360 485" role="img" aria-labelledby="red-mob-title red-mob-desc">
        <title id="red-mob-title">{title}</title>
        <desc id="red-mob-desc">Mobile workflow illustration showing quote negotiation, multi-stage approval with escalation, partial or full order creation, and asynchronous SAP delivery with safe retries.</desc>
        <text x="16" y="22" fontFamily="ui-monospace, Menlo, monospace" fontSize="11.5" fontWeight="700" fill="#1b4965">WORKFLOW ILLUSTRATION</text>

        <g className={nodeCls("quote")}>
          <rect x="16" y="34" width="328" height="48" rx="6" fill="#ffffff" stroke="#c9bfb0" strokeWidth="1.5" />
          <text x="32" y="55" fontFamily="-apple-system, sans-serif" fontSize="13.5" fontWeight="600" fill="#17191c">1. Buyer Quote Request</text>
          <text x="32" y="72" fontFamily="-apple-system, sans-serif" fontSize="12" fill="#5d646f">Buyer submits negotiated line-item prices</text>
        </g>
        <line className={flowCls("main-flow")} x1="180" y1="82" x2="180" y2="104" stroke="#434952" strokeWidth="1.5" markerEnd="url(#arrow-ink)" />
        <g className={nodeCls("approval")}>
          <rect x="16" y="110" width="328" height="52" rx="6" fill="#eaf1f6" stroke="#1b4965" strokeWidth="1.5" />
          <text x="32" y="132" fontFamily="-apple-system, sans-serif" fontSize="13.5" fontWeight="600" fill="#17191c">2. Multi-Stage Approval</text>
          <text x="32" y="150" fontFamily="-apple-system, sans-serif" fontSize="12" fill="#434952">Routed across approvers before quote lock</text>
        </g>
        <line className={flowCls("esc-flow")} x1="180" y1="162" x2="180" y2="184" stroke="#1b4965" strokeWidth="1.5" markerEnd="url(#arrow-accent)" />
        <g className={nodeCls("escalation")}>
          <rect x="28" y="190" width="304" height="46" rx="6" fill="#f2ece1" stroke="#1b4965" strokeWidth="1.5" strokeDasharray="5 4" />
          <text x="180" y="210" textAnchor="middle" fontFamily="-apple-system, sans-serif" fontSize="13" fontWeight="600" fill="#17191c">Escalation Path (when triggered)</text>
          <text x="180" y="227" textAnchor="middle" fontFamily="-apple-system, sans-serif" fontSize="11.5" fill="#5d646f">Routes higher-tier or stalled quotes</text>
        </g>
        <line className={flowCls("main-flow")} x1="180" y1="236" x2="180" y2="258" stroke="#434952" strokeWidth="1.5" markerEnd="url(#arrow-ink)" />
        <g className={nodeCls("order")}>
          <rect x="16" y="264" width="328" height="50" rx="6" fill="#ffffff" stroke="#c9bfb0" strokeWidth="1.5" />
          <text x="32" y="286" fontFamily="-apple-system, sans-serif" fontSize="13.5" fontWeight="600" fill="#17191c">3. Full or Partial Order Conversion</text>
          <text x="32" y="304" fontFamily="-apple-system, sans-serif" fontSize="12" fill="#5d646f">Buyer converts all or part of an approved quote</text>
        </g>
        <line className={flowCls("main-flow")} x1="180" y1="314" x2="180" y2="336" stroke="#1b4965" strokeWidth="1.75" markerEnd="url(#arrow-accent)" />
        <g className={nodeCls("queue")}>
          <rect x="16" y="342" width="328" height="54" rx="6" fill="#eaf1f6" stroke="#1b4965" strokeWidth="1.75" />
          <text x="32" y="364" fontFamily="-apple-system, sans-serif" fontSize="13.5" fontWeight="600" fill="#17191c">4. Asynchronous SAP Sync</text>
          <text x="32" y="382" fontFamily="-apple-system, sans-serif" fontSize="12" fill="#434952">Automatic retries + duplicate protection</text>
        </g>
        <line className={flowCls("main-flow")} x1="180" y1="396" x2="180" y2="418" stroke="#1b4965" strokeWidth="1.75" markerEnd="url(#arrow-accent)" />
        <g className={nodeCls("sap")}>
          <rect x="16" y="424" width="328" height="46" rx="6" fill="#ffffff" stroke="#1b4965" strokeWidth="1.75" />
          <text x="180" y="445" textAnchor="middle" fontFamily="-apple-system, sans-serif" fontSize="13.5" fontWeight="700" fill="#1b4965">5. Confirmed SAP Order (Count: 1)</text>
          <text x="180" y="461" textAnchor="middle" fontFamily="-apple-system, sans-serif" fontSize="11.5" fill="#434952">Consistent buyer &amp; operations state</text>
        </g>
      </svg>

      <div className="diagram-inspector" aria-live="polite">
        <p className="diagram-inspector-text">{inspectorText}</p>
      </div>
      <figcaption className="diagram-caption">{caption}</figcaption>
    </motion.figure>
  );
}
