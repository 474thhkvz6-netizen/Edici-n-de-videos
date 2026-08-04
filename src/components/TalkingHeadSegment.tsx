import React from "react";
import { AbsoluteFill, OffthreadVideo, staticFile } from "remotion";
import { Word } from "../data/transcript";
import { Captions } from "./Captions";
import { LowerThird } from "./LowerThird";
import { IconPop } from "./IconPop";
import { PathPoint, TrackedSticker } from "./TrackedSticker";

type IconEvent = {
  atSeconds: number;
  emoji: string;
  x?: number;
  y?: number;
  holdSeconds?: number;
  size?: number;
  rotateDeg?: number;
};

type TrackedStickerEvent = {
  path: PathPoint[];
  emoji?: string;
  imageSrc?: string;
  size?: number;
};

type Props = {
  trimBeforeFrame: number;
  words: Word[];
  segmentStartSeconds: number;
  lowerThird: { title: string; subtitle: string; icon: string };
  icons?: IconEvent[];
  trackedStickers?: TrackedStickerEvent[];
};

export const TalkingHeadSegment: React.FC<Props> = ({
  trimBeforeFrame,
  words,
  segmentStartSeconds,
  lowerThird,
  icons = [],
  trackedStickers = [],
}) => {
  return (
    <AbsoluteFill style={{ background: "#000000" }}>
      <OffthreadVideo
        src={staticFile("video/0803.mp4")}
        trimBefore={trimBeforeFrame}
        muted
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
      />
      <Captions words={words} segmentStartSeconds={segmentStartSeconds} />
      <LowerThird {...lowerThird} />
      {icons.map((icon, i) => (
        <IconPop key={i} {...icon} />
      ))}
      {trackedStickers.map((sticker, i) => (
        <TrackedSticker key={i} segmentStartSeconds={segmentStartSeconds} {...sticker} />
      ))}
    </AbsoluteFill>
  );
};
