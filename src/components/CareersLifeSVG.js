import React, { useEffect, useState } from "react";
import "./CareersLifeSVG.css";

const INTEGRATION_NODES = [
  { angle: 0, color: "#6366f1", label: "API" },
  { angle: 60, color: "#8b5cf6", label: "CRM" },
  { angle: 120, color: "#06b6d4", label: "Cloud" },
  { angle: 180, color: "#ec4899", label: "Design" },
  { angle: 240, color: "#f59e0b", label: "Data" },
  { angle: 300, color: "#4ade80", label: "Chat" },
];

function IntegrationSVG({ orbitAngle }) {
  const cx = 250;
  const cy = 130;
  const r = 88;

  const nodes = INTEGRATION_NODES.map((n) => {
    const rad = ((n.angle + orbitAngle) * Math.PI) / 180;
    return {
      ...n,
      x: cx + r * Math.cos(rad),
      y: cy + r * Math.sin(rad),
    };
  });

  return (
    <svg viewBox="0 0 500 260" className="cls-svg" aria-hidden="true">
      <defs>
        <linearGradient id="clsGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#6366f1" />
          <stop offset="100%" stopColor="#8b5cf6" />
        </linearGradient>
        <filter id="clsGlow">
          <feGaussianBlur stdDeviation="2" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <rect x="0" y="0" width="500" height="260" fill="transparent" />

      {/* connection lines */}
      {nodes.map((n, i) => (
        <line
          key={i}
          x1={cx}
          y1={cy}
          x2={n.x}
          y2={n.y}
          stroke="url(#clsGrad)"
          strokeWidth="1.5"
          opacity="0.45"
          className="cls-flow"
        />
      ))}

      {/* hub pulse */}
      <circle
        cx={cx}
        cy={cy}
        r="42"
        fill="none"
        stroke="#6366f1"
        strokeWidth="1"
        opacity="0.35"
        className="cls-hub-pulse"
      />

      {/* central hub */}
      <circle cx={cx} cy={cy} r="32" fill="#12121e" stroke="url(#clsGrad)" strokeWidth="2" filter="url(#clsGlow)" />
      <circle cx={cx} cy={cy} r="22" fill="#0d0d1a" stroke="rgba(99,102,241,0.4)" strokeWidth="1" />
      {/* hub grid — integration symbol */}
      <rect x={cx - 14} y={cy - 14} width="12" height="12" rx="3" fill="#6366f1" opacity="0.85" />
      <rect x={cx + 2} y={cy - 14} width="12" height="12" rx="3" fill="#8b5cf6" opacity="0.75" />
      <rect x={cx - 14} y={cy + 2} width="12" height="12" rx="3" fill="#06b6d4" opacity="0.7" />
      <rect x={cx + 2} y={cy + 2} width="12" height="12" rx="3" fill="#ec4899" opacity="0.65" />

      {/* satellite nodes */}
      {nodes.map((n, i) => (
        <g key={i} className="cls-node-pulse" style={{ transformOrigin: `${n.x}px ${n.y}px` }}>
          <circle cx={n.x} cy={n.y} r="22" fill="#12121e" stroke={n.color} strokeWidth="1.5" />
          <rect
            x={n.x - 8}
            y={n.y - 6}
            width="16"
            height="12"
            rx="3"
            fill={n.color}
            opacity="0.55"
          />
          <text
            x={n.x}
            y={n.y + 34}
            textAnchor="middle"
            fontSize="9"
            className="cls-node-label"
            fontFamily="system-ui, sans-serif"
          >
            {n.label}
          </text>
        </g>
      ))}

      {/* data packets along orbit */}
      {[0, 120, 240].map((offset, i) => {
        const a = ((offset + orbitAngle * 2) * Math.PI) / 180;
        const px = cx + (r * 0.55) * Math.cos(a);
        const py = cy + (r * 0.55) * Math.sin(a);
        return (
          <circle
            key={i}
            cx={px}
            cy={py}
            r="4"
            fill="#6366f1"
            filter="url(#clsGlow)"
            className={`cls-packet cls-packet-${i + 1}`}
          />
        );
      })}
    </svg>
  );
}

function GoalsSVG({ progress }) {
  const cx = 165;
  const cy = 130;
  const circumference = 2 * Math.PI * 52;

  return (
    <svg viewBox="0 0 500 260" className="cls-svg" aria-hidden="true">
      <defs>
        <linearGradient id="clsGoalGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#6366f1" />
          <stop offset="100%" stopColor="#4ade80" />
        </linearGradient>
        <linearGradient id="clsBarGrad" x1="0%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="#6366f1" />
          <stop offset="100%" stopColor="#8b5cf6" />
        </linearGradient>
      </defs>

      {/* progress ring */}
      <circle cx={cx} cy={cy} r="58" fill="none" stroke="rgba(99,102,241,0.15)" strokeWidth="10" />
      <circle
        cx={cx}
        cy={cy}
        r="52"
        fill="none"
        stroke="url(#clsGoalGrad)"
        strokeWidth="8"
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={circumference * (1 - progress)}
        transform={`rotate(-90 ${cx} ${cy})`}
        className="cls-ring-fill"
      />
      <text
        x={cx}
        y={cy - 6}
        textAnchor="middle"
        fontSize="22"
        fontWeight="700"
        className="cls-percent"
        fontFamily="system-ui, sans-serif"
      >
        {Math.round(progress * 100)}%
      </text>
      <text
        x={cx}
        y={cy + 14}
        textAnchor="middle"
        fontSize="10"
        fill="#8b8fa8"
        fontFamily="system-ui, sans-serif"
      >
        Q2 Goals
      </text>

      {/* target rings */}
      {[28, 20, 12].map((r, i) => (
        <circle
          key={i}
          cx={cx}
          cy={cy}
          r={r}
          fill="none"
          stroke="#ec4899"
          strokeWidth="1"
          opacity="0.4"
          className={`cls-target-ring cls-target-ring-${i + 1}`}
          style={{ transformOrigin: `${cx}px ${cy}px` }}
        />
      ))}
      <circle cx={cx} cy={cy} r="4" fill="#ec4899" />

      {/* milestone timeline */}
      <line x1="48" y1="210" x2="280" y2="210" stroke="rgba(99,102,241,0.25)" strokeWidth="2" className="cls-milestone-line" />
      {[
        { x: 70, done: true },
        { x: 130, done: true },
        { x: 190, done: progress > 0.5 },
        { x: 250, done: progress > 0.75 },
      ].map((m, i) => (
        <g key={i}>
          <circle cx={m.x} cy={210} r="10" fill={m.done ? "#4ade80" : "#1e1e30"} stroke={m.done ? "#4ade80" : "#6366f1"} strokeWidth="1.5" />
          {m.done && (
            <path
              d={`M ${m.x - 4} 210 L ${m.x - 1} 213 L ${m.x + 5} 206`}
              stroke="white"
              strokeWidth="1.8"
              fill="none"
              strokeLinecap="round"
              className={`cls-check cls-check-${i + 1}`}
            />
          )}
        </g>
      ))}

      {/* bar chart — growth tracking */}
      <g transform="translate(310, 50)">
        <rect x="0" y="0" width="160" height="160" rx="14" fill="#12121e" stroke="rgba(99,102,241,0.25)" strokeWidth="1" />
        <text x="80" y="22" textAnchor="middle" fontSize="10" fill="#8b8fa8" fontFamily="system-ui, sans-serif">
          Progress
        </text>
        {[
          { x: 24, h: 70, cls: "cls-bar-1" },
          { x: 52, h: 95, cls: "cls-bar-2" },
          { x: 80, h: 55, cls: "cls-bar-3" },
          { x: 108, h: 110, cls: "cls-bar-4" },
        ].map((bar) => (
          <rect
            key={bar.x}
            x={bar.x}
            y={150 - bar.h}
            width="20"
            height={bar.h}
            rx="4"
            fill="url(#clsBarGrad)"
            className={`cls-bar ${bar.cls}`}
          />
        ))}
        <line x1="16" y1="150" x2="144" y2="150" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
      </g>
    </svg>
  );
}

export default function CareersLifeSVG({ variant = "integration" }) {
  const [orbitAngle, setOrbitAngle] = useState(0);
  const [progress, setProgress] = useState(0.62);

  useEffect(() => {
    let rafId;
    const loop = () => {
      setOrbitAngle((a) => (a + 0.25) % 360);
      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, []);

  useEffect(() => {
    if (variant !== "goals") return undefined;
    const id = setInterval(() => {
      setProgress((p) => {
        if (p >= 0.88) return 0.45;
        return p + 0.08;
      });
    }, 1200);
    return () => clearInterval(id);
  }, [variant]);

  return (
    <div className="cls-root" role="img" aria-label={variant === "goals" ? "Goal tracking animation" : "Integration ecosystem animation"}>
      <div className="cls-scene">
        {variant === "goals" ? (
          <GoalsSVG progress={progress} />
        ) : (
          <IntegrationSVG orbitAngle={orbitAngle} />
        )}
      </div>
    </div>
  );
}
