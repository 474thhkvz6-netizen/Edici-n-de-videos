import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

type Props = {
  title: string;
  subtitle: string;
  icon: string;
};

export const LowerThird: React.FC<Props> = ({ title, subtitle, icon }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const enter = spring({ frame, fps, config: { damping: 200 } });
  const exitStart = durationInFrames - 15;
  const exit = interpolate(frame, [exitStart, durationInFrames], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const slide = Math.min(enter, exit);

  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "flex-start" }}>
      <div
        style={{
          marginLeft: 56,
          marginBottom: 150,
          display: "flex",
          alignItems: "center",
          gap: 16,
          transform: `translateX(${(1 - slide) * -420}px)`,
          opacity: slide,
        }}
      >
        <div
          style={{
            width: 64,
            height: 64,
            borderRadius: 999,
            background: "#FFD400",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 34,
            flexShrink: 0,
            boxShadow: "0 6px 20px rgba(0,0,0,0.4)",
          }}
        >
          {icon}
        </div>
        <div
          style={{
            background: "rgba(10,10,10,0.72)",
            borderLeft: "6px solid #FFD400",
            padding: "10px 22px",
            borderRadius: "0 10px 10px 0",
            fontFamily: "Arial, Helvetica, sans-serif",
          }}
        >
          <div style={{ color: "#FFFFFF", fontSize: 28, fontWeight: 800, letterSpacing: 0.5 }}>
            {title}
          </div>
          <div style={{ color: "#FFD400", fontSize: 18, fontWeight: 600, letterSpacing: 1 }}>
            {subtitle}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
