import React from "react";
import {
  AbsoluteFill,
  interpolate,
  OffthreadVideo,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

// Local-frame triggers derived from the word timings of the technical
// segment ("El robot es una extensión del cirujano, ... consola ...
// transmite ... paciente ... robot ... precisos ... recuperación ...
// paciente."), offset to the start of this segment (21.56s in the source
// video, 30fps):
//   cirujano ~1.8s -> frame 53   |  consola ~3.4s -> frame 103
//   transmite ~4.2s -> frame 127 |  robot(2) ~6.6s -> frame 198
//   precisos ~9.0s -> frame 269  |  recuperación ~11.8s -> frame 353
const TITLE_IN = 0;
const NODE_A_IN = 53;
const SIGNAL_A_START = 127;
const SIGNAL_A_END = 190;
const NODE_B_IN = 198;
const SIGNAL_B_START = 269;
const SIGNAL_B_END = 320;
const NODE_C_IN = 300;
const BADGE_IN = 353;

// Real b-roll cut into the animation as its background: the first clip is
// the surgeon at the console (raw footage 1s-6.6s), the second is the
// robotic arms operating on the patient (raw footage 16s onward). The cut
// lands right as the diagram's connector finishes animating toward the
// "Brazo robótico" node, so the real arms appear just as that node reveals.
const BROLL_CUT = 155;
const BROLL_CROSSFADE = 12;
const BROLL_CLIP_A_TRIM = 30;
const BROLL_CLIP_B_TRIM = 480;

const Broll: React.FC = () => {
  const frame = useCurrentFrame();
  const fadeOutA = interpolate(frame, [BROLL_CUT - BROLL_CROSSFADE, BROLL_CUT], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <Sequence durationInFrames={BROLL_CUT}>
        <AbsoluteFill style={{ opacity: fadeOutA }}>
          <OffthreadVideo
            src={staticFile("video/technical-broll.mp4")}
            trimBefore={BROLL_CLIP_A_TRIM}
            muted
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        </AbsoluteFill>
      </Sequence>
      <Sequence from={BROLL_CUT - BROLL_CROSSFADE}>
        <FadeInVideo trimBefore={BROLL_CLIP_B_TRIM} fadeFrames={BROLL_CROSSFADE} />
      </Sequence>
      <AbsoluteFill
        style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.55), rgba(0,0,0,0.25) 30%, rgba(0,0,0,0.6))" }}
      />
    </AbsoluteFill>
  );
};

const FadeInVideo: React.FC<{ trimBefore: number; fadeFrames: number }> = ({ trimBefore, fadeFrames }) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, fadeFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <AbsoluteFill style={{ opacity }}>
      <OffthreadVideo
        src={staticFile("video/technical-broll.mp4")}
        trimBefore={trimBefore}
        muted
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
      />
    </AbsoluteFill>
  );
};

const useEnter = (triggerFrame: number, damping = 14) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - triggerFrame;
  if (local < 0) return 0;
  return spring({ frame: local, fps, config: { damping, stiffness: 120, mass: 0.7 } });
};

const Node: React.FC<{
  triggerFrame: number;
  emoji: string;
  title: string;
  subtitle: string;
  pulseAt?: number;
}> = ({ triggerFrame, emoji, title, subtitle, pulseAt }) => {
  const scale = useEnter(triggerFrame);
  const frame = useCurrentFrame();

  let pulse = 1;
  if (pulseAt !== undefined) {
    const localPulse = frame - pulseAt;
    if (localPulse >= 0 && localPulse < 24) {
      pulse = 1 + Math.sin((localPulse / 24) * Math.PI) * 0.12;
    }
  }

  if (scale <= 0) return null;

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        transform: `scale(${scale * pulse})`,
        opacity: Math.min(scale * 2, 1),
      }}
    >
      <div
        style={{
          width: 220,
          height: 220,
          borderRadius: "50%",
          background: "linear-gradient(160deg, #1c1c1c, #050505)",
          border: "4px solid #FFD400",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 96,
          boxShadow: "0 12px 34px rgba(0,0,0,0.55)",
        }}
      >
        {emoji}
      </div>
      <div
        style={{
          marginTop: 18,
          fontFamily: "Arial, Helvetica, sans-serif",
          color: "#FFFFFF",
          fontSize: 34,
          fontWeight: 800,
          textAlign: "center",
        }}
      >
        {title}
      </div>
      <div
        style={{
          fontFamily: "Arial, Helvetica, sans-serif",
          color: "#FFD400",
          fontSize: 22,
          fontWeight: 600,
          textAlign: "center",
        }}
      >
        {subtitle}
      </div>
    </div>
  );
};

const Connector: React.FC<{ from: number; to: number; label: string }> = ({ from, to, label }) => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [from, to], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  if (frame < from) return null;

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", height: 150 }}>
      <div style={{ position: "relative", width: 6, height: 110, background: "rgba(255,255,255,0.15)" }}>
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: `${progress * 100}%`,
            background: "#FFD400",
            boxShadow: "0 0 14px #FFD400",
          }}
        />
        {progress > 0 && progress < 1 && (
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: `${progress * 100}%`,
              width: 22,
              height: 22,
              borderRadius: "50%",
              background: "#FFD400",
              transform: "translate(-50%, -50%)",
              boxShadow: "0 0 20px #FFD400",
            }}
          />
        )}
      </div>
      <div
        style={{
          marginTop: 8,
          opacity: progress > 0 ? 1 : 0,
          fontFamily: "Arial, Helvetica, sans-serif",
          color: "#FFFFFF",
          fontSize: 20,
          fontWeight: 600,
          textAlign: "center",
          maxWidth: 260,
          background: "rgba(0,0,0,0.45)",
          borderRadius: 10,
          padding: "3px 10px",
        }}
      >
        {label}
      </div>
    </div>
  );
};

export const TechnicalMotionGraphics: React.FC = () => {
  const titleScale = useEnter(TITLE_IN, 18);
  const badgeScale = useEnter(BADGE_IN, 12);

  return (
    <AbsoluteFill style={{ background: "#000000" }}>
      <Broll />

      <AbsoluteFill style={{ alignItems: "center", paddingTop: 110 }}>
        <div
          style={{
            opacity: titleScale,
            transform: `translateY(${(1 - titleScale) * -30}px)`,
            fontFamily: "Arial, Helvetica, sans-serif",
            color: "#FFFFFF",
            fontSize: 44,
            fontWeight: 900,
            textAlign: "center",
            maxWidth: "85%",
            textShadow: "0 4px 18px rgba(0,0,0,0.9), 0 0 8px rgba(0,0,0,0.8)",
          }}
        >
          ¿Cómo funciona el robot?
        </div>
      </AbsoluteFill>

      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", gap: 0 }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <Node
            triggerFrame={NODE_A_IN}
            emoji="🧑‍⚕️"
            title="Cirujano"
            subtitle="en la consola"
          />
          <Connector from={SIGNAL_A_START} to={SIGNAL_A_END} label="transmite los movimientos" />
          <Node
            triggerFrame={NODE_B_IN}
            emoji="🤖"
            title="Brazo robótico"
            subtitle="ejecuta con precisión"
            pulseAt={SIGNAL_B_START}
          />
          <Connector from={SIGNAL_B_START} to={SIGNAL_B_END} label="movimientos mucho más precisos" />
          <Node
            triggerFrame={NODE_C_IN}
            emoji="🛏️"
            title="Paciente"
            subtitle="recibe la cirugía"
          />
        </div>
      </AbsoluteFill>

      <AbsoluteFill style={{ alignItems: "center", justifyContent: "flex-end", paddingBottom: 160 }}>
        <div
          style={{
            opacity: badgeScale,
            transform: `scale(${badgeScale})`,
            display: "flex",
            alignItems: "center",
            gap: 12,
            background: "rgba(255,212,0,0.12)",
            border: "2px solid #FFD400",
            borderRadius: 999,
            padding: "14px 30px",
          }}
        >
          <span style={{ fontSize: 30 }}>✅</span>
          <span
            style={{
              fontFamily: "Arial, Helvetica, sans-serif",
              color: "#FFD400",
              fontSize: 28,
              fontWeight: 800,
            }}
          >
            Mejor recuperación para el paciente
          </span>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
