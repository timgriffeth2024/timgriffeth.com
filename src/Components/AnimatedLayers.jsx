import React, { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

/**
 * Conveyor variant:
 * Build bottom → middle → top, then loop:
 * 1) Bottom (pos=0) fades out
 * 2) Shift: middle→bottom (1→0), top→middle (2→1)
 * 3) New TOP added (pos=2) and fades in
 * Always three layers on screen after the add.
 */

const T_IN = 0.45;              // fade-in for new top
const T_OUT = 0.45;             // fade-out for bottom
const T_SHIFT = 0.55;           // slide-up shift duration (mid→bot, top→mid)
const HOLD_AFTER_EACH = 0.50;   // hold after each initial add
const HOLD_FULL_STACK = 1.10;   // hold when all three are present (before loop)
const HOLD_BEFORE_ADD = 0.15;   // micro settle after shift, before adding new top
const HOLD_AFTER_ADD = 0.50;    // hold after new top has faded in

export default function AnimatedLayers({
  className = "h-12 w-12",
  gap = 4,
  strokeWidth = 2.2
}) {
  const reduce = useReducedMotion();

  // Static fallback (outline + dark fill, reversed visual order)
  if (reduce) {
    return (
      <svg
        viewBox="0 0 24 24"
        className={className}
        fill="rgb(15,23,42)"
        stroke="white"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        <g transform="translate(0,-2) scale(2)">
          <path d="M12 13 L4 17 L12 21 L20 17 Z" />
          <path d="M12 8 L4 12 L12 16 L20 12 Z" />
          <path d="M12 3 L4 7 L12 11 L20 7 Z" />
        </g>
      </svg>
    );
  }

  // Positions (reversed semantics): 0=bottom, 1=middle, 2=top
  const POS_Y = [gap * 2, gap, 0];

  // Layers: { id, pos: 0|1|2, visible: boolean }
  const [layers, setLayers] = useState([]);
  const idRef = useRef(0);
  const aliveRef = useRef(true);

  useEffect(() => {
    aliveRef.current = true;
    const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

    const addLayer = (pos, visible = false, enterFrom = 0) => {
      const id = idRef.current++;
      setLayers((L) => [...L, { id, pos, visible, enterFrom }]);
      return id;
    };

    const setVisible = (id, visible) => {
      setLayers((L) => L.map((x) => (x.id === id ? { ...x, visible } : x)));
    };

    const fadeOutBottom = () => {
      setLayers((L) =>
        L.map((x) => (x.pos === 0 ? { ...x, visible: false } : x))
      );
    };

    // Shift remaining up: middle→bottom (1→0), top→middle (2→1)
    const shiftUp = () => {
      setLayers((L) =>
        L.map((x) =>
          x.pos === 1 ? { ...x, pos: 0 } :
          x.pos === 2 ? { ...x, pos: 1 } : x
        )
      );
    };

    const pruneInvisible = () => {
      setLayers((L) => L.filter((x) => x.visible));
    };

    (async () => {
      // Initial staging: bottom → middle → top (so we start with a full stack)
      const botId = addLayer(0, false, -5);
      await sleep(30); if (!aliveRef.current) return;
      setVisible(botId, true);
      await sleep((T_IN + HOLD_AFTER_EACH) * 1000); if (!aliveRef.current) return;

      const midId = addLayer(1, false, -5);
      await sleep(30); if (!aliveRef.current) return;
      setVisible(midId, true);
      await sleep((T_IN + HOLD_AFTER_EACH) * 1000); if (!aliveRef.current) return;

      const topId = addLayer(2, false, -5);
      await sleep(30); if (!aliveRef.current) return;
      setVisible(topId, true);
      await sleep(HOLD_FULL_STACK * 1000); if (!aliveRef.current) return;

      // Loop: bottom fades out → shift up → brief settle → new top fades in → hold
      while (aliveRef.current) {
        // 1) Fade out bottom
        fadeOutBottom();
        await sleep(T_OUT * 1000); if (!aliveRef.current) return;

        // Drop it so only two remain
        pruneInvisible();

        // 2) Shift up (mid→bot, top→mid)
        shiftUp();
        await sleep(T_SHIFT * 1000); if (!aliveRef.current) return;

        // Brief settle
        await sleep(HOLD_BEFORE_ADD * 1000); if (!aliveRef.current) return;

        // 3) Add a NEW TOP (pos=2) and fade it in
        const newTop = addLayer(2, false, -5);
        await sleep(30); if (!aliveRef.current) return;
        setVisible(newTop, true);
        await sleep((T_IN + HOLD_AFTER_ADD) * 1000); if (!aliveRef.current) return;
      }
    })();

    return () => { aliveRef.current = false; };
  }, []);

  const yFor = (pos) => POS_Y[pos];

  // Render bottom → middle → top so the top stroke sits above the others
  const ordered = [...layers].sort((a, b) => a.pos - b.pos);

  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="rgb(15,23,42)"   // dark interior
      stroke="white"         // white outline
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {ordered.map((layer) => (
        <motion.g
          key={layer.id}
          transform="translate(0,-2) scale(2)"  // slightly larger, rounded vibe
          initial={{ y: (layer.enterFrom || 0), opacity: 0, scale: 1.3 }}
          animate={{
            y: yFor(layer.pos),
			scale: 1.3,
            opacity: layer.visible ? 1 : 0
          }}
          transition={{
            y: { duration: T_SHIFT, ease: "easeInOut" },
            opacity: { duration: layer.visible ? T_IN : T_OUT, ease: "easeInOut" }
          }}
          style={{ transformBox: "fill-box", transformOrigin: "center" }}
        >
          <path d="M12 3 L4 7 L12 11 L20 7 Z"
			vectorEffect="non-scaling-stroke"		  
			/>
        </motion.g>
      ))}
    </svg>
  );
}
