import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { FPS, Word } from "../data/transcript";

type Props = {
  words: Word[];
  segmentStartSeconds: number;
};

const MAX_WORDS_PER_LINE = 6;

const chunkWords = (words: Word[]): Word[][] => {
  const chunks: Word[][] = [];
  let current: Word[] = [];
  for (const word of words) {
    current.push(word);
    const endsSentence = /[.,]$/.test(word.text);
    if ((endsSentence && current.length >= 3) || current.length >= MAX_WORDS_PER_LINE) {
      chunks.push(current);
      current = [];
    }
  }
  if (current.length) chunks.push(current);
  return chunks;
};

export const Captions: React.FC<Props> = ({ words, segmentStartSeconds }) => {
  const frame = useCurrentFrame();
  const t = segmentStartSeconds + frame / FPS;

  const chunks = chunkWords(words);
  const activeChunk = chunks.find(
    (chunk) => t >= chunk[0].start - 0.05 && t < chunk[chunk.length - 1].end + 0.45,
  );

  if (!activeChunk) return null;

  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center" }}>
      <div
        style={{
          marginBottom: 300,
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "0 14px",
          maxWidth: "90%",
        }}
      >
        {activeChunk.map((word, i) => {
          const appearProgress = interpolate(t, [word.start - 0.08, word.start + 0.08], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          const isActive = t >= word.start && t < word.end + 0.2;

          return (
            <span
              key={`${word.start}-${i}`}
              style={{
                fontFamily: "Arial, Helvetica, sans-serif",
                fontSize: 58,
                fontWeight: 800,
                lineHeight: 1.25,
                color: isActive ? "#FFD400" : "#FFFFFF",
                textShadow: "0 4px 18px rgba(0,0,0,0.85), 0 0 2px rgba(0,0,0,0.9)",
                opacity: appearProgress,
                transform: `translateY(${(1 - appearProgress) * 18}px) scale(${isActive ? 1.06 : 1})`,
              }}
            >
              {word.text}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
