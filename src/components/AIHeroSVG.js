import React, { useState, useEffect } from "react";
import "./AIHeroSVG.css";

const steps = [
  { icon: "🔍", text: "Analyzing requirements..." },
  { icon: "🏗️", text: "Designing architecture..." },
  { icon: "⚡", text: "Building solution..." },
  { icon: "🚀", text: "Deploying & testing..." },
  { icon: "✅", text: "Done! Ready to launch." },
];

export default function AIHeroSVG() {
  const [phase, setPhase] = useState("idle");
  const [stepIndex, setStepIndex] = useState(-1);
  const [virusAngle, setVirusAngle] = useState(0);

  useEffect(() => {
    const TOTAL = 3200 + steps.length * 1200 + 2500;
    const run = () => {
      setPhase("idle"); setStepIndex(-1);
      setTimeout(() => setPhase("user-sent"), 700);
      setTimeout(() => setPhase("thinking"), 1900);
      steps.forEach((_, i) =>
        setTimeout(() => {
          setPhase(i === steps.length - 1 ? "done" : "responding");
          setStepIndex(i);
        }, 3200 + i * 1200)
      );
    };
    run();
    const id = setInterval(run, TOTAL);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    let rafId;
    const loop = () => {
      setVirusAngle(a => (a + 0.4) % 360);
      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const isThinking = phase === "thinking" || phase === "responding";
  const showBubble = phase !== "idle";

  // virus particles around InoTexel monitor (right side, cx≈580)
  const virusParticles = [0, 72, 144, 216, 288].map((base, i) => {
    const angle = ((base + virusAngle) * Math.PI) / 180;
    const r = 26 + (i % 2) * 10;
    return {
      x: 582 + r * Math.cos(angle),
      y: 178 + r * Math.sin(angle),
      size: i % 2 === 0 ? 4 : 3,
      color: i % 3 === 0 ? "#ec4899" : i % 3 === 1 ? "#6366f1" : "#f59e0b",
    };
  });

  return (
    <div className="aih-root">
      <div className="aih-scene">
        <svg viewBox="0 0 700 370" className="aih-svg">
          <defs>
            <linearGradient id="gP" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#6366f1" />
              <stop offset="100%" stopColor="#8b5cf6" />
            </linearGradient>
            <linearGradient id="gScreen" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#1a1a3e" />
              <stop offset="100%" stopColor="#0a0a1a" />
            </linearGradient>
            <linearGradient id="gMonitor" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#1e1e3a" />
              <stop offset="100%" stopColor="#0d0d20" />
            </linearGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="3" result="b" />
              <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
            <filter id="fGray">
              <feColorMatrix type="saturate" values="0.2" />
            </filter>
          </defs>

          {/* ── FLOOR LINE ── */}
          <rect x="30" y="295" width="640" height="8" rx="4"
            fill="url(#gP)" opacity="0.7" />

          {/* ══════════════════════════════════════
              LEFT — USER (face turned RIGHT toward center)
          ══════════════════════════════════════ */}

          {/* Chat bubble — from user, pointing RIGHT toward center */}
          <g className={`chat-bubble ${showBubble ? "bubble-vis" : ""}`}>
            {/* bubble box */}
            <rect x="60" y="38" width="160" height="62" rx="14"
              fill="url(#gP)" opacity="0.95" />
            {/* tail pointing right-down toward center */}
            <polygon points="220,78 236,90 220,90" fill="#6366f1" />
            {/* lines */}
            <rect x="76" y="52" width="90" height="5" rx="2.5" fill="white" opacity="0.9" />
            <rect x="76" y="63" width="68" height="5" rx="2.5" fill="white" opacity="0.7" />
            <rect x="76" y="74" width="78" height="5" rx="2.5" fill="white" opacity="0.5" />
          </g>

          {/* ── DESK (left) ── */}
          <rect x="30" y="255" width="210" height="12" rx="4"
            fill="#2a2040" stroke="#6366f1" strokeWidth="1" />
          <rect x="40" y="267" width="8" height="30" rx="3" fill="#2a2040" />
          <rect x="222" y="267" width="8" height="30" rx="3" fill="#2a2040" />

          {/* ── MONITOR (left, user's screen) ── */}
          <rect x="38" y="148" width="150" height="108" rx="10"
            fill="#1a1530" stroke="url(#gP)" strokeWidth="1.8" />
          <rect x="46" y="156" width="134" height="92" rx="7"
            fill="url(#gMonitor)" />
          {/* code lines on screen */}
          <rect x="54" y="164" width="50" height="3.5" rx="1.5" fill="#6366f1" opacity="0.7" />
          <rect x="54" y="172" width="85" height="3.5" rx="1.5" fill="#8b5cf6" opacity="0.55" />
          <rect x="54" y="180" width="65" height="3.5" rx="1.5" fill="#ec4899" opacity="0.5" />
          <rect x="54" y="188" width="100" height="3.5" rx="1.5" fill="#6366f1" opacity="0.45" />
          <rect x="54" y="196" width="55" height="3.5" rx="1.5" fill="#4ade80" opacity="0.5" />
          <rect x="54" y="204" width="75" height="3.5" rx="1.5" fill="#8b5cf6" opacity="0.4" />
          <rect x="54" y="212" width="90" height="3.5" rx="1.5" fill="#6366f1" opacity="0.35" />
          <rect x="54" y="220" width="50" height="3.5" rx="1.5" fill="#ec4899" opacity="0.4" />
          {/* monitor stand */}
          <rect x="106" y="248" width="10" height="28" rx="3" fill="#3a3060" />
          <rect x="93" y="252" width="36" height="6" rx="3" fill="#3a3060" />

          {/* ── CHAIR (left) ── */}
          <rect x="128" y="268" width="52" height="46" rx="8"
            fill="#2d2550" stroke="#6366f1" strokeWidth="1" />
          <rect x="120" y="306" width="68" height="13" rx="6"
            fill="#3a3070" stroke="#6366f1" strokeWidth="1" />
          <line x1="130" y1="319" x2="118" y2="348" stroke="#3a3070" strokeWidth="5" strokeLinecap="round" />
          <line x1="178" y1="319" x2="190" y2="348" stroke="#3a3070" strokeWidth="5" strokeLinecap="round" />
          <line x1="130" y1="319" x2="130" y2="348" stroke="#3a3070" strokeWidth="4" strokeLinecap="round" />
          <line x1="178" y1="319" x2="178" y2="348" stroke="#3a3070" strokeWidth="4" strokeLinecap="round" />
          <circle cx="118" cy="350" r="5" fill="#4a4080" />
          <circle cx="190" cy="350" r="5" fill="#4a4080" />
          <circle cx="154" cy="352" r="5" fill="#4a4080" />
          {/* armrests */}
          <rect x="114" y="278" width="14" height="26" rx="5" fill="#3a3070" />
          <rect x="180" y="278" width="14" height="26" rx="5" fill="#3a3070" />

          {/* ── PERSON — face turned RIGHT (mirrored) ── */}
          {/* body / suit */}
          <rect x="132" y="248" width="48" height="44" rx="6" fill="#1e3a5f" />
          {/* jacket lapels — mirrored (face right) */}
          <polygon points="156,248 180,260 176,278" fill="#162d4f" />
          <polygon points="156,248 132,260 136,278" fill="#162d4f" />
          {/* shirt + tie */}
          <polygon points="156,248 150,262 156,268 162,262" fill="#e2e8f0" />
          <rect x="154" y="262" width="4" height="14" rx="2" fill="#6366f1" />
          {/* arms */}
          <rect x="114" y="252" width="20" height="34" rx="8" fill="#1e3a5f" />
          <rect x="178" y="252" width="20" height="34" rx="8" fill="#1e3a5f" />
          {/* hands */}
          <ellipse cx="122" cy="290" rx="10" ry="7" fill="#f5cba7" />
          <ellipse cx="190" cy="290" rx="10" ry="7" fill="#f5cba7" />
          {/* neck */}
          <rect x="149" y="232" width="14" height="18" rx="5" fill="#f5cba7" />
          {/* head — shifted right so face looks toward center */}
          <ellipse cx="162" cy="218" rx="22" ry="24" fill="#f5cba7" />
          {/* hair */}
          <ellipse cx="162" cy="198" rx="22" ry="12" fill="#1a1a2e" />
          <rect x="140" y="198" width="44" height="10" rx="0" fill="#1a1a2e" />
          {/* eyes — looking right */}
          <ellipse cx="158" cy="216" rx="4" ry="4.5" fill="white" />
          <ellipse cx="172" cy="216" rx="4" ry="4.5" fill="white" />
          {/* pupils shifted right */}
          <circle cx="160" cy="217" r="2.5" fill="#1e293b" />
          <circle cx="174" cy="217" r="2.5" fill="#1e293b" />
          {/* eyebrows */}
          <path d="M 154,210 Q 159,207 163,210" stroke="#1a1a2e" strokeWidth="2"
            fill="none" strokeLinecap="round" />
          <path d="M 168,210 Q 173,207 177,210" stroke="#1a1a2e" strokeWidth="2"
            fill="none" strokeLinecap="round" />
          {/* nose */}
          <path d="M 162,220 Q 159,226 162,228 Q 165,226 162,220"
            stroke="#d4a574" strokeWidth="1.2" fill="none" />
          {/* mouth — slight smile */}
          <path d="M 156,232 Q 162,236 168,232"
            stroke="#c4956a" strokeWidth="1.8" fill="none" strokeLinecap="round" />
          {/* glasses */}
          <rect x="152" y="212" width="10" height="8" rx="3"
            fill="none" stroke="#475569" strokeWidth="1.5" />
          <rect x="166" y="212" width="10" height="8" rx="3"
            fill="none" stroke="#475569" strokeWidth="1.5" />
          <line x1="162" y1="216" x2="166" y2="216"
            stroke="#475569" strokeWidth="1.5" />
          <line x1="152" y1="216" x2="148" y2="215"
            stroke="#475569" strokeWidth="1.5" />
          <line x1="176" y1="216" x2="180" y2="215"
            stroke="#475569" strokeWidth="1.5" />

          {/* dashed arc left */}
          <path d="M 60,295 Q 130,185 200,295"
            stroke="#6366f1" strokeWidth="1.5"
            strokeDasharray="7 5" fill="none" opacity="0.4"
            className="arc-left" />

          {/* ══════════════════════════════════════
              CENTER — Gears
          ══════════════════════════════════════ */}
          {/* Gear large */}
          <g className="gear g-lg" style={{ transformOrigin: "350px 215px" }}>
            <circle cx="350" cy="215" r="36" fill="none"
              stroke="url(#gP)" strokeWidth="10" />
            <circle cx="350" cy="215" r="16" fill="#0d0d1a"
              stroke="url(#gP)" strokeWidth="2" />
            {[0, 45, 90, 135, 180, 225, 270, 315].map((a, i) => {
              const rad = (a * Math.PI) / 180;
              return <line key={i}
                x1={350 + 30 * Math.cos(rad)} y1={215 + 30 * Math.sin(rad)}
                x2={350 + 43 * Math.cos(rad)} y2={215 + 43 * Math.sin(rad)}
                stroke="url(#gP)" strokeWidth="9" strokeLinecap="round" />;
            })}
          </g>
          {/* Gear small-left */}
          <g className="gear g-sl" style={{ transformOrigin: "296px 241px" }}>
            <circle cx="296" cy="241" r="22" fill="none"
              stroke="#ec4899" strokeWidth="6" />
            <circle cx="296" cy="241" r="10" fill="#0d0d1a"
              stroke="#ec4899" strokeWidth="1.5" />
            {[0, 60, 120, 180, 240, 300].map((a, i) => {
              const rad = (a * Math.PI) / 180;
              return <line key={i}
                x1={296 + 18 * Math.cos(rad)} y1={241 + 18 * Math.sin(rad)}
                x2={296 + 26 * Math.cos(rad)} y2={241 + 26 * Math.sin(rad)}
                stroke="#ec4899" strokeWidth="6" strokeLinecap="round" />;
            })}
          </g>
          {/* Gear small-right */}
          <g className="gear g-sr" style={{ transformOrigin: "404px 241px" }}>
            <circle cx="404" cy="241" r="22" fill="none"
              stroke="#8b5cf6" strokeWidth="6" />
            <circle cx="404" cy="241" r="10" fill="#0d0d1a"
              stroke="#8b5cf6" strokeWidth="1.5" />
            {[0, 60, 120, 180, 240, 300].map((a, i) => {
              const rad = (a * Math.PI) / 180;
              return <line key={i}
                x1={404 + 18 * Math.cos(rad)} y1={241 + 18 * Math.sin(rad)}
                x2={404 + 26 * Math.cos(rad)} y2={241 + 26 * Math.sin(rad)}
                stroke="#8b5cf6" strokeWidth="6" strokeLinecap="round" />;
            })}
          </g>

          {/* ══════════════════════════════════════
              RIGHT — InoTexel Logo + Laptop
          ══════════════════════════════════════ */}

          {/* dashed arc right */}
          <path d="M 500,295 Q 570,185 640,295"
            stroke="#8b5cf6" strokeWidth="1.5"
            strokeDasharray="7 5" fill="none" opacity="0.4"
            className="arc-right" />

          {/* InoTexel logo — above laptop, well clear */}
          <g
            className={`it-logo-g ${isThinking ? "logo-thinking" : ""}`}
            filter={isThinking ? "url(#fGray)" : undefined}
          >
            <image
              href="/images/logo (2).png"
              x="500" y="88"
              width="115" height="115"
            />
          </g>

          {/* thinking dots */}
          {isThinking && (
            <g>
              <circle cx="530" cy="80" r="5" fill="#8b5cf6" className="td td1" />
              <circle cx="555" cy="74" r="5" fill="#8b5cf6" className="td td2" />
              <circle cx="580" cy="80" r="5" fill="#8b5cf6" className="td td3" />
            </g>
          )}

          {/* Laptop body */}
          <rect x="480" y="228" width="180" height="68" rx="8"
            fill="#12121e" stroke="#6366f1" strokeWidth="1.5" />
          <rect x="488" y="235" width="164" height="52" rx="5"
            fill="url(#gScreen)" />
          <rect x="498" y="244" width="80" height="4" rx="2" fill="#6366f1" opacity="0.6" />
          <rect x="498" y="253" width="55" height="4" rx="2" fill="#8b5cf6" opacity="0.45" />
          <rect x="498" y="262" width="70" height="4" rx="2" fill="#6366f1" opacity="0.35" />
          <rect x="498" y="271" width="40" height="4" rx="2" fill="#ec4899" opacity="0.3" />
          <rect x="468" y="296" width="204" height="7" rx="3.5" fill="#1e1e30" />

          {/* virus particles around InoTexel laptop */}
          {virusParticles.map((p, i) => (
            <g key={i}>
              <circle cx={p.x} cy={p.y} r={p.size}
                fill={p.color} filter="url(#glow)" opacity="0.85" />
              <circle cx={p.x} cy={p.y} r={p.size * 2.5}
                fill={p.color} opacity="0.12" />
            </g>
          ))}
          <text x="630" y="148" fontSize="14" opacity="0.7" className="virus-float vf1">🔑</text>
          <text x="648" y="168" fontSize="12" opacity="0.6" className="virus-float vf2">🔓</text>
          <text x="618" y="132" fontSize="18" opacity="0.5" className="virus-float vf3">⚙️</text>

        </svg>
      </div>

      {/* ── STEPS ── */}
      <div className="aih-steps-wrap">
        {stepIndex >= 0 && (
          <div key={stepIndex} className="aih-step">
            <div className="aih-connector">
              <div className={`aih-dot ${stepIndex === steps.length - 1 ? "dot-done" : "dot-active"}`}>
                {stepIndex === steps.length - 1 ? "✓" : <span className="aih-spin" />}
              </div>
            </div>
            <div className={`aih-pill ${stepIndex === steps.length - 1 ? "pill-done" : "pill-active"}`}>
              <span className="aih-step-icon">{steps[stepIndex].icon}</span>
              <span className="aih-step-text">{steps[stepIndex].text}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
