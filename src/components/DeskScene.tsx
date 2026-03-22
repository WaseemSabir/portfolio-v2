"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

const STROKE = "#c8c8e0";
const DESK_FILL = "#2a2a48";
const MONITOR_BODY = "#1e1e3a";
const SCREEN_BG = "#0a0e1a";
const WARM_LIGHT = "#fde68a";
const BULB_ON = "#fef3c7";
const BULB_OFF = "#4a4a6a";
const LAMP_METAL = "#9898b8";
const LAMP_SHADE_FILL = "#4a4568";

// Natural warm-up: off → barely visible → warming → brief dip → building → slight settle → full
const flickerKeyframes = [0, 0.06, 0.25, 0.08, 0.45, 0.65, 0.5, 0.85, 1];
const flickerBulb = [
  BULB_OFF,
  "#55556e",
  "#8a7a5a",
  "#55556e",
  "#b09860",
  "#d4c080",
  "#c0a870",
  "#e8d8a0",
  BULB_ON,
];

export default function DeskScene() {
  const [lampOn, setLampOn] = useState(true);
  const [flickering, setFlickering] = useState(false);

  const toggleLamp = useCallback(() => {
    if (flickering) return;
    if (!lampOn) {
      setFlickering(true);
      setTimeout(() => {
        setLampOn(true);
        setFlickering(false);
      }, 850);
    } else {
      setLampOn(false);
    }
  }, [lampOn, flickering]);

  const showLight = lampOn && !flickering;

  return (
    <div className="relative flex h-full w-full items-center justify-center select-none">
      <svg
        viewBox="0 0 440 400"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-auto w-full max-w-[460px]"
      >
        <defs>
          {/* Gradient for natural light cone — bright near shade, fading toward desk */}
          <linearGradient id="coneGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={WARM_LIGHT} stopOpacity="0.2" />
            <stop offset="100%" stopColor={WARM_LIGHT} stopOpacity="0.03" />
          </linearGradient>
          {/* Subtle edge softening (not heavy blob blur) */}
          <filter
            id="softEdge"
            x="-15%"
            y="-15%"
            width="130%"
            height="130%"
          >
            <feGaussianBlur stdDeviation="6" />
          </filter>
          {/* Light pool on desk surface */}
          <radialGradient id="deskPool" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={WARM_LIGHT} stopOpacity="0.2" />
            <stop offset="55%" stopColor={WARM_LIGHT} stopOpacity="0.06" />
            <stop offset="100%" stopColor={WARM_LIGHT} stopOpacity="0" />
          </radialGradient>
          {/* Tight glow around bulb */}
          <radialGradient id="bulbGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={WARM_LIGHT} stopOpacity="0.5" />
            <stop offset="50%" stopColor={WARM_LIGHT} stopOpacity="0.1" />
            <stop offset="100%" stopColor={WARM_LIGHT} stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* ── Ambient room glow ── */}
        <motion.ellipse
          cx="200"
          cy="260"
          rx="180"
          ry="140"
          fill={WARM_LIGHT}
          animate={{ opacity: showLight ? 0.04 : 0 }}
          transition={{ duration: 0.6 }}
        />

        {/* ── Stars (when lamp off) ── */}
        <AnimatePresence>
          {!lampOn && !flickering && (
            <>
              {[
                { cx: 60, cy: 50, r: 2.5, color: "#fde68a", delay: 0 },
                { cx: 390, cy: 35, r: 2, color: "#c4b5fd", delay: 0.3 },
                { cx: 170, cy: 30, r: 1.8, color: "#7dd3fc", delay: 0.5 },
                { cx: 310, cy: 55, r: 2.5, color: "#fb7185", delay: 0.8 },
                { cx: 40, cy: 120, r: 1.5, color: "#6ee7b7", delay: 1 },
                { cx: 420, cy: 100, r: 2, color: "#fde68a", delay: 0.2 },
              ].map((star, i) => (
                <motion.circle
                  key={i}
                  cx={star.cx}
                  cy={star.cy}
                  r={star.r}
                  fill={star.color}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: [0.2, 0.9, 0.2], scale: 1 }}
                  exit={{ opacity: 0, scale: 0 }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: star.delay,
                  }}
                />
              ))}
            </>
          )}
        </AnimatePresence>

        {/* ── Light effects (behind desk items) ── */}

        {/* Natural light cone — straight trapezoid from shade opening to desk surface */}
        <motion.path
          d="M 48 192 L 88 192 L 120 320 L 16 320 Z"
          fill="url(#coneGrad)"
          filter="url(#softEdge)"
          animate={{
            opacity: flickering ? flickerKeyframes : lampOn ? 1 : 0,
          }}
          transition={{
            duration: flickering ? 0.85 : 0.4,
            ease: flickering ? "easeInOut" : "easeOut",
          }}
          style={{ pointerEvents: "none" }}
        />

        {/* Light pool on desk surface where cone meets the desk */}
        <motion.ellipse
          cx="68"
          cy="320"
          rx="58"
          ry="8"
          fill="url(#deskPool)"
          animate={{
            opacity: flickering ? flickerKeyframes : lampOn ? 1 : 0,
          }}
          transition={{
            duration: flickering ? 0.85 : 0.4,
            ease: flickering ? "easeInOut" : "easeOut",
          }}
          style={{ pointerEvents: "none" }}
        />

        {/* Bulb halo — small, tight glow at the light source */}
        <motion.circle
          cx="68"
          cy="196"
          r="16"
          fill="url(#bulbGlow)"
          animate={{
            opacity: flickering ? flickerKeyframes : lampOn ? 1 : 0,
          }}
          transition={{
            duration: flickering ? 0.85 : 0.35,
            ease: flickering ? "easeInOut" : "easeOut",
          }}
          style={{ pointerEvents: "none" }}
        />

        {/* ── Desk ── */}
        <rect
          x="20"
          y="320"
          width="390"
          height="12"
          rx="3"
          fill={DESK_FILL}
          stroke={STROKE}
          strokeWidth="2.5"
        />
        <rect x="50" y="332" width="10" height="60" rx="2" fill={DESK_FILL} />
        <rect
          x="372"
          y="332"
          width="10"
          height="60"
          rx="2"
          fill={DESK_FILL}
        />

        {/* ── Monitor ── */}
        <rect
          x="148"
          y="155"
          width="160"
          height="115"
          rx="8"
          fill={MONITOR_BODY}
          stroke={STROKE}
          strokeWidth="2.5"
        />
        <rect
          x="156"
          y="163"
          width="144"
          height="93"
          rx="4"
          fill={SCREEN_BG}
        />

        {/* Webcam dot */}
        <motion.circle
          cx="228"
          cy="159"
          r="2.5"
          animate={{ fill: lampOn ? "#6ee7b7" : "#333344" }}
          transition={{ duration: 0.3 }}
        />

        {/* Code lines (lamp on) */}
        <AnimatePresence>
          {lampOn && (
            <g>
              {[
                { x: 166, y: 176, w: 50, color: "#6ee7b7", delay: 0.1 },
                { x: 166, y: 187, w: 80, color: "#c4b5fd", delay: 0.2 },
                { x: 176, y: 198, w: 60, color: "#7dd3fc", delay: 0.3 },
                { x: 176, y: 209, w: 40, color: "#fb7185", delay: 0.4 },
                { x: 166, y: 220, w: 70, color: "#6ee7b7", delay: 0.5 },
                { x: 166, y: 231, w: 95, color: "#fde68a", delay: 0.6 },
                { x: 176, y: 242, w: 30, color: "#c4b5fd", delay: 0.7 },
              ].map((line, i) => (
                <motion.rect
                  key={i}
                  x={line.x}
                  y={line.y}
                  height="4"
                  rx="2"
                  fill={line.color}
                  opacity={0.7}
                  initial={{ width: 0 }}
                  animate={{ width: line.w }}
                  exit={{ width: 0 }}
                  transition={{ duration: 0.35, delay: line.delay }}
                />
              ))}
              {/* Blinking cursor */}
              <motion.rect
                x="166"
                y="253"
                width="8"
                height="4"
                rx="1"
                fill="#6ee7b7"
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              />
            </g>
          )}
        </AnimatePresence>

        {/* Sleep mode (lamp off) */}
        <AnimatePresence>
          {!lampOn && !flickering && (
            <motion.text
              x="228"
              y="218"
              textAnchor="middle"
              fill="#4a4a6a"
              fontSize="22"
              fontWeight="600"
              fontFamily="monospace"
              initial={{ opacity: 0 }}
              animate={{ opacity: [0.3, 0.7, 0.3] }}
              exit={{ opacity: 0 }}
              transition={{ duration: 2.5, repeat: Infinity }}
            >
              zzz
            </motion.text>
          )}
        </AnimatePresence>

        {/* Monitor stand */}
        <rect
          x="218"
          y="270"
          width="20"
          height="24"
          rx="2"
          fill={DESK_FILL}
          stroke={STROKE}
          strokeWidth="2"
        />
        {/* Monitor base */}
        <rect
          x="198"
          y="293"
          width="60"
          height="8"
          rx="3"
          fill={DESK_FILL}
          stroke={STROKE}
          strokeWidth="2"
        />

        {/* ── Keyboard ── */}
        <rect
          x="176"
          y="306"
          width="104"
          height="12"
          rx="3"
          fill="#363660"
          stroke={STROKE}
          strokeWidth="1.5"
        />
        {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
          <rect
            key={`key-${i}`}
            x={183 + i * 10}
            y={310}
            width="6"
            height="3"
            rx="0.5"
            fill="#4a4a70"
          />
        ))}

        {/* ── Coffee Mug ── */}
        <rect
          x="310"
          y="289"
          width="28"
          height="30"
          rx="4"
          fill="#fb7185"
          stroke={STROKE}
          strokeWidth="2.5"
        />
        {/* Handle */}
        <path
          d="M 338 295 Q 349 295 349 304 Q 349 313 338 313"
          fill="none"
          stroke={STROKE}
          strokeWidth="2.5"
        />

        {/* Steam */}
        <AnimatePresence>
          {lampOn && (
            <>
              {[
                { d: "M 318 284 Q 316 272 320 262", delay: 0 },
                { d: "M 325 284 Q 327 270 323 260", delay: 0.5 },
                { d: "M 332 284 Q 330 274 334 264", delay: 1 },
              ].map((steam, i) => (
                <motion.path
                  key={`steam-${i}`}
                  d={steam.d}
                  stroke="#8888aa"
                  strokeWidth="2"
                  strokeLinecap="round"
                  fill="none"
                  initial={{ opacity: 0, y: 5 }}
                  animate={{
                    opacity: [0, 0.5, 0],
                    y: [5, -8, -20],
                  }}
                  exit={{ opacity: 0 }}
                  transition={{
                    duration: 2.2,
                    repeat: Infinity,
                    delay: steam.delay,
                  }}
                />
              ))}
            </>
          )}
        </AnimatePresence>

        {/* ── Plant (between lamp and monitor) ── */}
        <path
          d="M 104 320 L 100 295 L 124 295 L 120 320 Z"
          fill="#c4b5fd"
          stroke={STROKE}
          strokeWidth="2"
        />
        <rect
          x="97"
          y="291"
          width="30"
          height="5"
          rx="2"
          fill="#c4b5fd"
          stroke={STROKE}
          strokeWidth="1.5"
        />
        {/* Leaves */}
        <motion.g
          animate={{ rotate: lampOn ? [0, 2, 0] : [0, -1, 0] }}
          transition={{
            duration: lampOn ? 3 : 5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{ transformOrigin: "112px 291px" }}
        >
          <ellipse
            cx="106"
            cy="273"
            rx="6"
            ry="14"
            fill="#6ee7b7"
            stroke={STROKE}
            strokeWidth="1.5"
            transform="rotate(-20, 106, 273)"
          />
          <ellipse
            cx="118"
            cy="268"
            rx="5"
            ry="16"
            fill="#34d399"
            stroke={STROKE}
            strokeWidth="1.5"
            transform="rotate(12, 118, 268)"
          />
          <ellipse
            cx="112"
            cy="264"
            rx="4.5"
            ry="13"
            fill="#6ee7b7"
            stroke={STROKE}
            strokeWidth="1.5"
            transform="rotate(-5, 112, 264)"
          />
        </motion.g>

        {/* ── Desk Lamp (articulated, left side) ── */}
        <motion.g
          onClick={toggleLamp}
          className="cursor-pointer outline-none"
          style={{ outline: "none" }}
          role="button"
          aria-label={lampOn ? "Turn lamp off" : "Turn lamp on"}
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              toggleLamp();
            }
          }}
          whileHover={{ y: -2 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
        >
          {/* Lamp base */}
          <ellipse
            cx="42"
            cy="318"
            rx="20"
            ry="5"
            fill="#3a3a5e"
            stroke={STROKE}
            strokeWidth="2.5"
          />
          <ellipse cx="42" cy="316" rx="12" ry="3" fill="#444470" />

          {/* Lower arm */}
          <line
            x1="42"
            y1="312"
            x2="50"
            y2="248"
            stroke={LAMP_METAL}
            strokeWidth="4"
            strokeLinecap="round"
          />
          <line
            x1="44"
            y1="295"
            x2="48"
            y2="268"
            stroke="#7878a0"
            strokeWidth="1.5"
            strokeDasharray="3 4"
          />

          {/* Joint */}
          <circle
            cx="50"
            cy="248"
            r="5"
            fill="#3a3a5e"
            stroke={STROKE}
            strokeWidth="2"
          />
          <circle cx="50" cy="248" r="2" fill={LAMP_METAL} />

          {/* Upper arm */}
          <line
            x1="50"
            y1="243"
            x2="68"
            y2="178"
            stroke={LAMP_METAL}
            strokeWidth="4"
            strokeLinecap="round"
          />
          <line
            x1="52"
            y1="238"
            x2="64"
            y2="190"
            stroke="#7878a0"
            strokeWidth="1.5"
            strokeDasharray="3 4"
          />

          {/* Swivel */}
          <circle
            cx="68"
            cy="175"
            r="4"
            fill="#3a3a5e"
            stroke={STROKE}
            strokeWidth="2"
          />

          {/* Shade */}
          <path
            d="M 46 192 L 90 192 L 82 170 L 54 170 Z"
            fill={LAMP_SHADE_FILL}
            stroke={STROKE}
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <line
            x1="48"
            y1="192"
            x2="88"
            y2="192"
            stroke="#5a5880"
            strokeWidth="1.5"
          />

          {/* Bulb — always visible, color changes */}
          <motion.ellipse
            cx="68"
            cy="196"
            rx="5.5"
            ry="6"
            stroke="#8080a0"
            strokeWidth="1"
            animate={{
              fill: flickering ? flickerBulb : lampOn ? BULB_ON : BULB_OFF,
            }}
            transition={{ duration: flickering ? 0.85 : 0.3 }}
          />
          {/* Filament detail (visible when off) */}
          <motion.path
            d="M 65 194 Q 68 199 71 194"
            fill="none"
            stroke="#6a6a8a"
            strokeWidth="1"
            animate={{ opacity: lampOn ? 0 : 0.6 }}
            transition={{ duration: 0.3 }}
          />

          {/* Hover hint — shade glows subtly */}
          <motion.path
            d="M 46 192 L 90 192 L 82 170 L 54 170 Z"
            fill="transparent"
            stroke={WARM_LIGHT}
            strokeWidth="1.5"
            animate={{ opacity: [0, 0.4, 0] }}
            transition={{ duration: 2.5, repeat: 3, delay: 2 }}
          />
        </motion.g>

        {/* ── Click hint text ── */}
        <motion.text
          x="42"
          y="350"
          textAnchor="middle"
          fill="#7070a0"
          fontSize="10"
          fontFamily="monospace"
          animate={{ opacity: [0, 0.6, 0] }}
          transition={{ duration: 3, repeat: 2, delay: 2.5 }}
        >
          click the lamp!
        </motion.text>
      </svg>
    </div>
  );
}
