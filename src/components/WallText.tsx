import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

// The camera looks at the right-hand wall of the room roughly from
// 0.5s to 8s of the hook segment before the presenter steps up to camera.
// These frame markers stagger each word's entrance and fade everything out
// right before he gets close (~7.6s).
const WORD_IN = [24, 45, 66, 90];
const FADE_OUT_START = 220;
const FADE_OUT_END = 246;

type WordSpec = {
  text: string;
  fontFamily: string;
  fontSize: number;
  color: string;
  rotate: number;
  translateX: number;
  fontStyle?: string;
  letterSpacing?: number;
  stroke?: boolean;
};

const WORDS: WordSpec[] = [
  {
    text: "EL",
    fontFamily: "'Arial Black', Arial, sans-serif",
    fontSize: 64,
    color: "#FFFFFF",
    rotate: -7,
    translateX: -10,
  },
  {
    text: "ROBOT",
    fontFamily: "Impact, Haettenschweiler, 'Arial Narrow Bold', sans-serif",
    fontSize: 104,
    color: "#FFD400",
    rotate: 4,
    translateX: 10,
    letterSpacing: 2,
  },
  {
    text: "OPERA",
    fontFamily: "Georgia, 'Times New Roman', serif",
    fontSize: 58,
    color: "#FFFFFF",
    rotate: -4,
    translateX: -6,
    fontStyle: "italic",
  },
  {
    text: "SOLO",
    fontFamily: "'Courier New', monospace",
    fontSize: 88,
    color: "#FF3B30",
    rotate: 6,
    translateX: 4,
    letterSpacing: 4,
    stroke: true,
  },
];

export const WallText: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const globalFade = interpolate(frame, [FADE_OUT_START, FADE_OUT_END], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  if (globalFade <= 0 && frame > FADE_OUT_START) return null;

  return (
    <div
      style={{
        position: "absolute",
        left: "53%",
        top: "27%",
        width: "45%",
        height: "50%",
        perspective: 900,
        perspectiveOrigin: "100% 40%",
      }}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          transformStyle: "preserve-3d",
          transform: "rotateY(-24deg) rotateX(3deg) skewY(1.5deg)",
          transformOrigin: "100% 30%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 6,
          opacity: globalFade,
        }}
      >
        {WORDS.map((word, i) => {
          const enter = spring({
            frame: frame - WORD_IN[i],
            fps,
            config: { damping: 12, stiffness: 120, mass: 0.7 },
          });
          if (frame < WORD_IN[i]) return null;

          return (
            <div
              key={word.text}
              style={{
                fontFamily: word.fontFamily,
                fontSize: word.fontSize,
                fontStyle: word.fontStyle,
                fontWeight: 900,
                letterSpacing: word.letterSpacing,
                color: word.stroke ? "transparent" : word.color,
                WebkitTextStroke: word.stroke ? `3px ${word.color}` : undefined,
                textShadow: word.stroke
                  ? undefined
                  : "0 6px 22px rgba(0,0,0,0.55), 0 0 3px rgba(0,0,0,0.4)",
                transform: `translateX(${word.translateX}%) rotate(${word.rotate}deg) scale(${enter})`,
                opacity: enter,
                whiteSpace: "nowrap",
              }}
            >
              {word.text}
            </div>
          );
        })}
      </div>
    </div>
  );
};
