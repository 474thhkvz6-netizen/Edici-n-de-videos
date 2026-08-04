import React from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { FPS } from "../data/transcript";

export type PathPoint = { t: number; x: number; y: number };

type Props = {
  path: PathPoint[];
  segmentStartSeconds?: number;
  emoji?: string;
  imageSrc?: string;
  size?: number;
  tailSeconds?: number;
};

// Follows a hand-traced path of {time, x%, y%} keyframes so the sticker
// rides along with the real hand movement instead of sitting at one spot.
export const TrackedSticker: React.FC<Props> = ({
  path,
  segmentStartSeconds = 0,
  emoji,
  imageSrc,
  size = 100,
  tailSeconds = 0.35,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = segmentStartSeconds + frame / FPS;

  const firstT = path[0].t;
  const lastT = path[path.length - 1].t;
  const startFrame = Math.round((firstT - segmentStartSeconds) * FPS);
  const endFrame = Math.round((lastT - segmentStartSeconds) * FPS);
  const tailFrames = Math.round(tailSeconds * FPS);

  if (frame < startFrame - 6 || frame > endFrame + tailFrames) return null;

  const times = path.map((p) => p.t);
  const xs = path.map((p) => p.x);
  const ys = path.map((p) => p.y);

  const x = interpolate(t, times, xs, { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const y = interpolate(t, times, ys, { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const enter = spring({ frame: frame - startFrame, fps, config: { damping: 11, stiffness: 150, mass: 0.55 } });
  const exit = interpolate(frame, [endFrame, endFrame + tailFrames], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const scale = Math.min(enter, 1) * exit;

  if (scale <= 0) return null;

  return (
    <div
      style={{
        position: "absolute",
        left: `${x}%`,
        top: `${y}%`,
        transform: `translate(-50%, -50%) scale(${scale})`,
        filter: "drop-shadow(0 8px 16px rgba(0,0,0,0.5))",
      }}
    >
      {imageSrc ? (
        <Img src={staticFile(imageSrc)} style={{ width: size, height: size, objectFit: "contain" }} />
      ) : (
        <div style={{ fontSize: size }}>{emoji}</div>
      )}
    </div>
  );
};
