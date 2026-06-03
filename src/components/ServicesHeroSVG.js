import React, { useState, useEffect } from "react";
import "./ServicesHeroSVG.css";

const steps = [
  { icon: "📱", text: "Mobile & Web Apps..." },
  { icon: "🤖", text: "AI & ML Integration..." },
  { icon: "☁️", text: "Cloud Infrastructure..." },
  { icon: "🎨", text: "UI/UX Design..." },
  { icon: "✅", text: "Delivered & Deployed!" },
];

// Service icons orbiting the central dashboard
const SERVICE_ICONS = [
  { emoji: "📱", label: "Mobile", color: "#6366f1" },
  { emoji: "🌐", label: "Web",    color: "#8b5cf6" },
  { emoji: "🤖", label: "AI",     color: "#ec4899" },
  { emoji: "☁️", label: "Cloud",  color: "#06b6d4" },
  { emoji: "🎨", label: "Design", color: "#f59e0b" },
  { emoji: "🔗", label: "Web3",   color: "#4ade80" },
];

export default function ServicesHeroSVG() {
  const [phase, setPhase]         = useState("idle");
  const [stepIndex, setStepIndex] = useState(-1);
  const [orbitAngle, setOrbitAngle] = useState(0);
  const [pulse, setPulse]           = useState(false);

  // Step animation loop
  useEffect(() => {
    const TOTAL = 2800 + steps.length * 1100 + 2000;
    const run = () => {
      setPhase("idle"); setStepIndex(-1); setPulse(false);
      setTimeout(() => { setPhase("active"); setPulse(true); }, 600);
      steps.forEach((_, i) =>
        setTimeout(() => {
          setPhase(i === steps.length - 1 ? "done" : "active");
          setStepIndex(i);
        }, 2800 + i * 1100)
      );
    };
    run();
    const id = setInterval(run, TOTAL);
    return () => clearInterval(id);
  }, []);

  // Orbit rotation
  useEffect(() => {
    let rafId;
    const loop = () => {
      setOrbitAngle(a => (a + 0.3) % 360);
      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const isDone = phase === "done";

  // Compute orbit positions for 6 icons
  const orbitItems = SERVICE_ICONS.map((svc, i) => {
    const base  = (360 / SERVICE_ICONS.length) * i;
    const angle = ((base + orbitAngle) * Math.PI) / 180;
    const rx    = 118; // horizontal radius
    const ry    = 72;  // vertical radius (ellipse)
    return {
      ...svc,
      x: 350 + rx * Math.cos(angle),
      y: 185 + ry * Math.sin(angle),
      // z-depth for layering feel
      scale: 0.75 + 0.25 * ((Math.sin(angle) + 1) / 2),
    };
  });

  // Sort by y so "farther" icons render behind
  const sorted = [...orbitItems].sort((a, b) => a.y - b.y);

  return (
    <div className="svh-root">
      <div className="svh-scene">
        <svg viewBox="0 0 700 380" className="svh-svg">
          <defs>
            {/* main purple gradient */}
            <linearGradient id="svhGP" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%"   stopColor="#6366f1" />
              <stop offset="100%" stopColor="#8b5cf6" />
            </linearGradient>
            {/* dashboard screen gradient */}
            <linearGradient id="svhScreen" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%"   stopColor="#0f0f2e" />
              <stop offset="100%" stopColor="#050510" />
            </linearGradient>
            {/* orbit ring gradient */}
            <linearGradient id="svhOrbit" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%"   stopColor="#6366f1" stopOpacity="0.15" />
              <stop offset="50%"  stopColor="#8b5cf6" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#ec4899" stopOpacity="0.15" />
            </linearGradient>
            {/* glow filter */}
            <filter id="svhGlow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="4" result="b" />
              <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
            {/* soft shadow for dashboard */}
            <filter id="svhShadow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="6" stdDeviation="10"
                floodColor="#6366f1" floodOpacity="0.25" />
            </filter>
          </defs>

          {/* ── FLOOR LINE ── */}
          <rect x="30" y="310" width="640" height="6" rx="3"
            fill="url(#svhGP)" opacity="0.6" />

          {/* ══════════════════════════════════════
              ORBIT ELLIPSE RING
          ══════════════════════════════════════ */}
          <ellipse cx="350" cy="185" rx="122" ry="76"
            fill="none" stroke="url(#svhOrbit)" strokeWidth="1.5"
            strokeDasharray="6 4" />

          {/* ══════════════════════════════════════
              LEFT — MOBILE PHONE MOCKUP
          ══════════════════════════════════════ */}
          {/* Phone body */}
          <rect x="42" y="120" width="78" height="140" rx="12"
            fill="#12121e" stroke="url(#svhGP)" strokeWidth="1.8"
            filter="url(#svhShadow)" />
          {/* Screen */}
          <rect x="50" y="132" width="62" height="110" rx="6"
            fill="url(#svhScreen)" />
          {/* Screen content — app UI bars */}
          {/* top nav bar */}
          <rect x="54" y="136" width="54" height="8" rx="3" fill="#6366f1" opacity="0.5" />
          {/* image placeholder */}
          <rect x="54" y="149" width="54" height="28" rx="4" fill="#1e1e40" />
          <rect x="60" y="155" width="30" height="3" rx="1.5" fill="#8b5cf6" opacity="0.6" />
          <rect x="60" y="162" width="20" height="3" rx="1.5" fill="#8b5cf6" opacity="0.4" />
          {/* card rows */}
          <rect x="54" y="182" width="24" height="20" rx="4" fill="#1e1e40" />
          <rect x="54" y="185" width="10" height="3" rx="1" fill="#ec4899" opacity="0.7" />
          <rect x="54" y="191" width="14" height="3" rx="1" fill="#ec4899" opacity="0.4" />
          <rect x="82" y="182" width="26" height="20" rx="4" fill="#1e1e40" />
          <rect x="84" y="185" width="12" height="3" rx="1" fill="#4ade80" opacity="0.7" />
          <rect x="84" y="191" width="16" height="3" rx="1" fill="#4ade80" opacity="0.4" />
          {/* bottom tab bar */}
          <rect x="54" y="207" width="54" height="10" rx="3" fill="#1a1535" />
          <circle cx="63"  cy="212" r="3" fill="#6366f1" opacity="0.8" />
          <circle cx="75"  cy="212" r="3" fill="#3a3060" opacity="0.6" />
          <circle cx="87"  cy="212" r="3" fill="#3a3060" opacity="0.6" />
          <circle cx="99"  cy="212" r="3" fill="#3a3060" opacity="0.6" />
          {/* Home button */}
          <rect x="73" y="224" width="14" height="5" rx="2.5" fill="#2a2040" />
          {/* notch */}
          <rect x="68" y="126" width="24" height="5" rx="2.5" fill="#1e1e30" />

          {/* ══════════════════════════════════════
              CENTER — DASHBOARD SCREEN
          ══════════════════════════════════════ */}
          {/* Monitor bezel */}
          <rect x="230" y="78" width="240" height="162" rx="14"
            fill="#12121e" stroke="url(#svhGP)" strokeWidth="2"
            filter="url(#svhShadow)" />
          {/* Screen inner */}
          <rect x="240" y="87" width="220" height="143" rx="8"
            fill="url(#svhScreen)" />

          {/* Dashboard header bar */}
          <rect x="240" y="87" width="220" height="22" rx="8"
            fill="#1a1535" />
          <circle cx="253" cy="98" r="4" fill="#ec4899" opacity="0.8" />
          <circle cx="265" cy="98" r="4" fill="#f59e0b" opacity="0.8" />
          <circle cx="277" cy="98" r="4" fill="#4ade80" opacity="0.8" />
          <rect x="292" y="94" width="60" height="7" rx="3" fill="#6366f1" opacity="0.3" />

          {/* Dashboard content rows */}
          {/* Stat cards row */}
          <rect x="248" y="116" width="46" height="34" rx="5" fill="#1a1a40" />
          <rect x="252" y="120" width="20" height="3" rx="1" fill="#6366f1" opacity="0.6" />
          <rect x="252" y="127" width="30" height="6" rx="2" fill="#6366f1" opacity="0.8" />
          <rect x="252" y="136" width="24" height="3" rx="1" fill="#6366f1" opacity="0.4" />

          <rect x="300" y="116" width="46" height="34" rx="5" fill="#1a1a40" />
          <rect x="304" y="120" width="20" height="3" rx="1" fill="#ec4899" opacity="0.6" />
          <rect x="304" y="127" width="30" height="6" rx="2" fill="#ec4899" opacity="0.8" />
          <rect x="304" y="136" width="24" height="3" rx="1" fill="#ec4899" opacity="0.4" />

          <rect x="352" y="116" width="46" height="34" rx="5" fill="#1a1a40" />
          <rect x="356" y="120" width="20" height="3" rx="1" fill="#4ade80" opacity="0.6" />
          <rect x="356" y="127" width="30" height="6" rx="2" fill="#4ade80" opacity="0.8" />
          <rect x="356" y="136" width="24" height="3" rx="1" fill="#4ade80" opacity="0.4" />

          <rect x="404" y="116" width="46" height="34" rx="5" fill="#1a1a40" />
          <rect x="408" y="120" width="20" height="3" rx="1" fill="#f59e0b" opacity="0.6" />
          <rect x="408" y="127" width="30" height="6" rx="2" fill="#f59e0b" opacity="0.8" />
          <rect x="408" y="136" width="24" height="3" rx="1" fill="#f59e0b" opacity="0.4" />

          {/* Chart area */}
          <rect x="248" y="156" width="110" height="60" rx="5" fill="#0d0d25" />
          <polyline
            points="255,204 268,188 282,196 296,175 310,183 324,168 338,178 350,162"
            fill="none" stroke="#6366f1" strokeWidth="2" strokeLinecap="round" />
          <polyline
            points="255,204 268,188 282,196 296,175 310,183 324,168 338,178 350,162"
            fill="url(#svhGP)" opacity="0.08"
            strokeWidth="0" />

          {/* Activity list */}
          <rect x="364" y="156" width="86" height="60" rx="5" fill="#0d0d25" />
          {[0,1,2,3].map(i => (
            <g key={i}>
              <circle cx="374" cy={168 + i * 13} r="3"
                fill={["#6366f1","#ec4899","#4ade80","#f59e0b"][i]} opacity="0.9" />
              <rect x="381" cy={165 + i * 13} y={165 + i * 13}
                width={[36,28,42,24][i]} height="4" rx="2"
                fill={["#6366f1","#ec4899","#4ade80","#f59e0b"][i]} opacity="0.4" />
            </g>
          ))}

          {/* Monitor stand */}
          <rect x="345" y="240" width="10" height="30" rx="3" fill="#2a2040" />
          <rect x="328" y="268" width="44" height="7" rx="3" fill="#2a2040" />

          {/* Pulse ring on monitor when active */}
          {pulse && (
            <ellipse cx="350" cy="159" rx="124" ry="86"
              fill="none" stroke="#6366f1" strokeWidth="1.2"
              opacity="0.25" className="svh-pulse" />
          )}

          {/* ══════════════════════════════════════
              RIGHT — CLOUD / SERVER STACK
          ══════════════════════════════════════ */}
          {/* Server rack */}
          <rect x="578" y="130" width="88" height="130" rx="10"
            fill="#0d0d1e" stroke="url(#svhGP)" strokeWidth="1.5"
            filter="url(#svhShadow)" />
          {/* Server units */}
          {[0,1,2,3,4].map(i => (
            <g key={i}>
              <rect x="584" y={138 + i * 23} width="76" height="16" rx="4"
                fill="#1a1535" stroke="#2a2050" strokeWidth="0.8" />
              {/* LED indicator */}
              <circle cx="594" cy={146 + i * 23} r="3"
                fill={i < (stepIndex >= 0 ? stepIndex + 1 : 1) ? "#4ade80" : "#1e1e30"}
                className={i < (stepIndex >= 0 ? stepIndex + 1 : 1) ? "svh-led-on" : ""} />
              {/* Activity bars */}
              <rect x="602" cy={141 + i * 23} y={141 + i * 23}
                width={[40,28,36,20,32][i]} height="3" rx="1"
                fill="#6366f1" opacity="0.35" />
              <rect x="602" y={147 + i * 23}
                width={[22,38,18,30,25][i]} height="3" rx="1"
                fill="#8b5cf6" opacity="0.25" />
            </g>
          ))}
          {/* Cloud icon above server */}
          <text x="608" y="120" fontSize="22" opacity="0.75"
            className="svh-float svf1">☁️</text>

          {/* Connection lines from dashboard to server */}
          <line x1="470" y1="159" x2="578" y2="180"
            stroke="#6366f1" strokeWidth="1" strokeDasharray="5 4"
            opacity="0.35" className="svh-dash" />
          <line x1="470" y1="175" x2="578" y2="210"
            stroke="#8b5cf6" strokeWidth="1" strokeDasharray="5 4"
            opacity="0.25" className="svh-dash" />

          {/* Connection lines from phone to dashboard */}
          <line x1="120" y1="180" x2="230" y2="165"
            stroke="#6366f1" strokeWidth="1" strokeDasharray="5 4"
            opacity="0.3" className="svh-dash" />

          {/* ══════════════════════════════════════
              ORBITING SERVICE ICONS
          ══════════════════════════════════════ */}
          {sorted.map((item, i) => (
            <g key={i}
              style={{ transform: `scale(${item.scale})`,
                       transformOrigin: `${item.x}px ${item.y}px` }}>
              {/* glow halo */}
              <circle cx={item.x} cy={item.y} r={18}
                fill={item.color} opacity="0.12"
                filter="url(#svhGlow)" />
              {/* badge bg */}
              <circle cx={item.x} cy={item.y} r={14}
                fill="#0d0d1e" stroke={item.color}
                strokeWidth="1.5" opacity="0.9" />
              {/* icon */}
              <text x={item.x} y={item.y + 5}
                fontSize="13" textAnchor="middle">{item.emoji}</text>
            </g>
          ))}

          {/* ── Floating decorative icons ── */}
          <text x="54"  y="108" fontSize="16" opacity="0.55"
            className="svh-float svf2">✨</text>
          <text x="635" y="108" fontSize="14" opacity="0.5"
            className="svh-float svf3">🚀</text>
          <text x="185" y="78"  fontSize="13" opacity="0.45"
            className="svh-float svf1">⚡</text>

        </svg>
      </div>

      {/* ── ANIMATED STEPS ── */}
      <div className="svh-steps-wrap">
        {stepIndex >= 0 && (
          <div key={stepIndex} className="svh-step">
            <div className="svh-connector">
              <div className={`svh-dot ${isDone ? "svh-dot-done" : "svh-dot-active"}`}>
                {isDone ? "✓" : <span className="svh-spin" />}
              </div>
            </div>
            <div className={`svh-pill ${isDone ? "svh-pill-done" : "svh-pill-active"}`}>
              <span className="svh-step-icon">{steps[stepIndex].icon}</span>
              <span className="svh-step-text">{steps[stepIndex].text}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
