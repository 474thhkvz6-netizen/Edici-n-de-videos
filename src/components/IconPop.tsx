import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FPS } from "../data/transcript";

type Props = {
  atSeconds: number;
  emoji: string;
  holdSeconds?: number;
  x?: number;
  y?: number;
  size?: number;
  rotateDeg?: number;
};

export const IconPop: React.FC<Props> = ({
  atSeconds,
  emoji,
  holdSeconds = 0.7,
  x = 50,
  y = 34,
  size = 110,
  rotateDeg = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const startFrame = Math.round(atSeconds * FPS);
  const local = frame - startFrame;

  if (local < 0) return null;

  const pop = spring({ frame: local, fps, config: { damping: 10, stiffness: 140, mass: 0.6 } });
  const holdFrames = Math.round(holdSeconds * FPS);
  const fadeOut = interpolate(local, [holdFrames, holdFrames + 12], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  if (fadeOut <= 0) return null;

  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          left: `${x}%`,
          top: `${y}%`,
          transform: `translate(-50%, -50%) rotate(${rotateDeg}deg) scale(${pop})`,
          opacity: fadeOut,
          fontSize: size,
          filter: "drop-shadow(0 8px 16px rgba(0,0,0,0.5))",
        }}
      >
        {emoji}
      </div>
    </AbsoluteFill>
  );
};
