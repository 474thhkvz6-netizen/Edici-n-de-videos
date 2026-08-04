import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FPS } from "../data/transcript";

type Props = {
  atSeconds: number;
  holdSeconds?: number;
  x?: number;
  y?: number;
};

// Original stylized line-art of a multi-arm surgical robot cart (not a
// photo/logo of any real product) — a cart base, a central column and four
// articulated arms ending in instrument tips, in the same yellow monoline
// style used across the edit.
const ARMS: { path: string; joint: [number, number]; tip: [number, number] }[] = [
  { path: "M100,90 L58,58 L34,36", joint: [58, 58], tip: [34, 36] },
  { path: "M100,90 L142,52 L168,30", joint: [142, 52], tip: [168, 30] },
  { path: "M100,90 L100,46 L100,14", joint: [100, 46], tip: [100, 14] },
  { path: "M100,90 L70,40 L48,12", joint: [70, 40], tip: [48, 12] },
];

export const DaVinciRobot: React.FC<Props> = ({ atSeconds, holdSeconds = 1.3, x = 76, y = 40 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const startFrame = Math.round(atSeconds * FPS);
  const local = frame - startFrame;

  if (local < 0) return null;

  const enter = spring({ frame: local, fps, config: { damping: 13, stiffness: 130, mass: 0.7 } });
  const holdFrames = Math.round(holdSeconds * FPS);
  const fadeOut = interpolate(local, [holdFrames, holdFrames + 15], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  if (fadeOut <= 0) return null;

  return (
    <div
      style={{
        position: "absolute",
        left: `${x}%`,
        top: `${y}%`,
        transform: `translate(-50%, -50%) scale(${enter})`,
        opacity: fadeOut,
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 8,
          background: "rgba(8,8,8,0.82)",
          border: "3px solid #FFD400",
          borderRadius: 20,
          padding: "16px 22px 12px",
          boxShadow: "0 14px 34px rgba(0,0,0,0.6)",
        }}
      >
        <svg width="150" height="150" viewBox="0 0 200 200" fill="none">
          <rect x="65" y="150" width="70" height="34" rx="8" stroke="#FFD400" strokeWidth="4" />
          <line x1="100" y1="150" x2="100" y2="98" stroke="#FFD400" strokeWidth="4" />
          <circle cx="100" cy="90" r="9" fill="#FFD400" />
          {ARMS.map((arm, i) => {
            const armIn = spring({
              frame: local - i * 4,
              fps,
              config: { damping: 11, stiffness: 150, mass: 0.5 },
            });
            return (
              <g key={i} style={{ opacity: armIn }}>
                <path d={arm.path} stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" fill="none" />
                <circle cx={arm.joint[0]} cy={arm.joint[1]} r="4.5" fill="#FFFFFF" />
                <circle cx={arm.tip[0]} cy={arm.tip[1]} r="5.5" fill="#FFD400" />
              </g>
            );
          })}
        </svg>
        <div style={{ textAlign: "center", fontFamily: "Arial, Helvetica, sans-serif" }}>
          <div style={{ color: "#FFFFFF", fontSize: 22, fontWeight: 900 }}>Robot Da Vinci</div>
          <div style={{ color: "#FFD400", fontSize: 15, fontWeight: 700 }}>sistema quirúrgico real</div>
        </div>
      </div>
    </div>
  );
};
