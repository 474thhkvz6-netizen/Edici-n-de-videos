import { AbsoluteFill, Audio, Composition, Sequence, staticFile } from "remotion";
import { DURATION_IN_FRAMES, FPS, SEGMENTS, WORDS } from "./data/transcript";
import { TalkingHeadSegment } from "./components/TalkingHeadSegment";
import { TechnicalMotionGraphics } from "./components/TechnicalMotionGraphics";

const [hookSegment, technicalSegment, ctaSegment] = SEGMENTS;

const hookWords = WORDS.filter((w) => w.start < 21.56);
const ctaWords = WORDS.filter((w) => w.start >= 34.88);

export const MyComposition = () => {
  return (
    <Composition
      id="MyComp"
      component={MyComponent}
      durationInFrames={DURATION_IN_FRAMES}
      fps={FPS}
      width={1080}
      height={1920}
    />
  );
};

export const MyComponent: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: "#000000" }}>
      <Audio src={staticFile("audio/0803.m4a")} />

      <Sequence from={hookSegment.from} durationInFrames={hookSegment.durationInFrames}>
        <TalkingHeadSegment
          trimBeforeFrame={hookSegment.from}
          words={hookWords}
          segmentStartSeconds={0}
          lowerThird={{ title: "Cirugía robótica", subtitle: "¿Quién opera de verdad?", icon: "🤖" }}
          showWallText
          icons={[
            { atSeconds: 8.88, emoji: "❌", x: 74, y: 26 },
            // "no es este robot" — sticker rides on the hand he raises
            { atSeconds: 10.1, emoji: "🤖", x: 49, y: 70, size: 92, rotateDeg: -10, holdSeconds: 0.85 },
            { atSeconds: 20.94, emoji: "🚫", x: 72, y: 26 },
          ]}
          daVinciEvents={[
            // "es este robot" — reveal the real surgical robot
            { atSeconds: 11.35, holdSeconds: 1.45, x: 84, y: 20 },
          ]}
        />
      </Sequence>

      <Sequence from={technicalSegment.from} durationInFrames={technicalSegment.durationInFrames}>
        <TechnicalMotionGraphics />
      </Sequence>

      <Sequence from={ctaSegment.from} durationInFrames={ctaSegment.durationInFrames}>
        <TalkingHeadSegment
          trimBeforeFrame={ctaSegment.from}
          words={ctaWords}
          segmentStartSeconds={34.88}
          lowerThird={{ title: "Cirugía robótica", subtitle: "Sigue viendo", icon: "▶️" }}
          icons={[
            { atSeconds: 35.3 - 34.88, emoji: "▶️", x: 76, y: 26 },
            { atSeconds: 37.86 - 34.88, emoji: "🤖", x: 74, y: 28 },
          ]}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
