"use client";

import { motion } from "framer-motion";

const verticals = [
  { label: "Drone", color: "#06b6d4", shape: "circle" },
  { label: "E-Cell", color: "#10b981", shape: "triangle" },
  { label: "URS", color: "#f59e0b", shape: "hexagon" },
  { label: "AI/ML", color: "#8b5cf6", shape: "diamond" },
  { label: "UI/UX", color: "#ec4899", shape: "square" },
  { label: "KPIC", color: "#3b82f6", shape: "star" },
];

const nodes = [
  { x: 20, y: 15 },
  { x: 80, y: 20 },
  { x: 85, y: 70 },
  { x: 15, y: 75 },
  { x: 30, y: 50 },
  { x: 70, y: 45 },
];

function Shape({
  type,
  color,
  size = 20,
}: {
  type: string;
  color: string;
  size?: number;
}) {
  const s = size;
  switch (type) {
    case "circle":
      return (
        <div
          className="rounded-full"
          style={{ width: s, height: s, backgroundColor: color }}
        />
      );
    case "square":
      return (
        <div
          className="rounded-sm"
          style={{ width: s, height: s, backgroundColor: color }}
        />
      );
    case "diamond":
      return (
        <div
          className="rotate-45 rounded-sm"
          style={{ width: s * 0.7, height: s * 0.7, backgroundColor: color }}
        />
      );
    case "triangle":
      return (
        <svg width={s} height={s} viewBox="0 0 20 20">
          <polygon points="10,0 20,20 0,20" fill={color} />
        </svg>
      );
    case "hexagon":
      return (
        <svg width={s} height={s * 0.866} viewBox="0 0 20 17.32">
          <polygon points="10,0 20,5 20,12.32 10,17.32 0,12.32 0,5" fill={color} />
        </svg>
      );
    case "star":
      return (
        <svg width={s} height={s} viewBox="0 0 20 20">
          <polygon
            points="10,0 12.5,7.5 20,7.5 14,12.5 16,20 10,15 4,20 6,12.5 0,7.5 7.5,7.5"
            fill={color}
          />
        </svg>
      );
    default:
      return (
        <div
          className="rounded-full"
          style={{ width: s, height: s, backgroundColor: color }}
        />
      );
  }
}

export default function HeroAnimation() {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <svg className="absolute inset-0 w-full h-full" style={{ filter: "blur(1px)" }}>
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e5e7eb" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>

      <svg className="absolute inset-0 w-full h-full">
        {nodes.map((a, i) =>
          nodes.slice(i + 1).map((b, j) => (
            <motion.line
              key={`${i}-${j + i + 1}`}
              x1={`${a.x}%`}
              y1={`${a.y}%`}
              x2={`${b.x}%`}
              y2={`${b.y}%`}
              stroke={verticals[i].color}
              strokeWidth="0.5"
              strokeOpacity="0.2"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: [0.1, 0.3, 0.1] }}
              transition={{
                duration: 3,
                delay: (i + j) * 0.2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          ))
        )}
      </svg>

      <div className="absolute inset-0 flex items-center justify-center">
        {nodes.map((node, i) => (
          <motion.div
            key={i}
            className="absolute flex flex-col items-center gap-1"
            style={{
              left: `${node.x}%`,
              top: `${node.y}%`,
              transform: "translate(-50%, -50%)",
            }}
            animate={{
              y: [0, -4, 0, 4, 0],
              opacity: [0.6, 1, 0.6],
            }}
            transition={{
              duration: 3 + i * 0.3,
              delay: i * 0.2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <Shape type={verticals[i].shape} color={verticals[i].color} />
            <motion.span
              className="text-[9px] font-semibold whitespace-nowrap tracking-wide"
              style={{ color: verticals[i].color }}
              animate={{ opacity: [0.3, 0.8, 0.3] }}
              transition={{
                duration: 2,
                delay: i * 0.3,
                repeat: Infinity,
              }}
            >
              {verticals[i].label}
            </motion.span>
          </motion.div>
        ))}
      </div>

      <div className="relative z-10">
        <motion.div
          className="w-20 h-20 rounded-2xl bg-gray-900 flex items-center justify-center shadow-lg"
          animate={{ scale: [1, 1.06, 1] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        >
          <span className="text-white font-bold text-sm">IC</span>
        </motion.div>
        <motion.div
          className="absolute -inset-3 rounded-3xl border-2 border-gray-200"
          animate={{ scale: [1, 1.08, 1], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
    </div>
  );
}
