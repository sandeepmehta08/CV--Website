"use client";
import { useEffect, useRef } from "react";

const EYES = [
  { x: 60, y: 44, shape: "M17 22 Q12 23 12 29 Q13 89 61 89 Q111 88 110 38 L108 19 Q107 13 101 14Z" },
  { x: 180, y: 44, shape: "M137 20 Q132 21 132 27 Q134 89 181 89 Q231 88 229 36 L228 18 Q227 12 221 13Z" },
];

// Decorative: a pair of sleepy eyes in the corner that watch the pointer.
export default function Eyes() {
  const svg = useRef<SVGSVGElement>(null);
  const pupils = useRef<(SVGCircleElement | null)[]>([]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;

    const look = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const box = svg.current?.getBoundingClientRect();
        if (!box) return;
        const scale = box.width / 240;
        EYES.forEach((eye, i) => {
          const dx = e.clientX - (box.left + eye.x * scale);
          const dy = e.clientY - (box.top + eye.y * scale);
          const distance = Math.hypot(dx, dy) || 1;
          const pull = Math.min(1, distance / 120);
          const x = (dx / distance) * 24 * pull;
          const y = Math.max(-8, (dy / distance) * 24 * pull); // stay under the eyelid
          pupils.current[i]?.style.setProperty("transform", `translate(${x}px, ${y}px)`);
        });
      });
    };

    window.addEventListener("pointermove", look, { passive: true });
    window.addEventListener("pointerdown", look, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", look);
      window.removeEventListener("pointerdown", look);
    };
  }, []);

  return (
    <div className="eyes" aria-hidden="true">
      <svg ref={svg} viewBox="0 0 240 100">
        {EYES.map((eye, i) => (
          <g key={eye.x} className="eye">
            <clipPath id={`eye-${i}`}><path d={eye.shape} /></clipPath>
            <path d={eye.shape} fill="#f3e3cb" stroke="#15110f" strokeWidth="5" />
            <g clipPath={`url(#eye-${i})`}>
              <circle ref={(el) => { pupils.current[i] = el; }} className="pupil" cx={eye.x} cy={eye.y - 12} r="18" fill="#15110f" />
            </g>
          </g>
        ))}
      </svg>
    </div>
  );
}
