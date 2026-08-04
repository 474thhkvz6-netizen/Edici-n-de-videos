export const FPS = 30;

export const VIDEO_DURATION_SECONDS = 39.402993;
export const DURATION_IN_FRAMES = Math.ceil(VIDEO_DURATION_SECONDS * FPS);

export type Word = {
  start: number;
  end: number;
  text: string;
};

// Word-level timings from the Whisper transcription of public/audio/0803.m4a.
export const WORDS: Word[] = [
  { start: 8.36, end: 8.88, text: "Y" },
  { start: 8.88, end: 9.4, text: "no," },
  { start: 9.7, end: 9.96, text: "no" },
  { start: 9.96, end: 10.16, text: "es" },
  { start: 10.16, end: 10.48, text: "este" },
  { start: 10.48, end: 10.84, text: "robot," },
  { start: 11.3, end: 11.38, text: "es" },
  { start: 11.38, end: 11.92, text: "este" },
  { start: 11.92, end: 12.6, text: "robot." },
  { start: 12.88, end: 12.98, text: "Y" },
  { start: 12.98, end: 13.14, text: "muchas" },
  { start: 13.14, end: 13.52, text: "personas" },
  { start: 13.52, end: 13.68, text: "se" },
  { start: 13.68, end: 14.14, text: "preguntan" },
  { start: 14.14, end: 14.84, text: "si" },
  { start: 14.84, end: 15.02, text: "el" },
  { start: 15.02, end: 15.24, text: "robot" },
  { start: 15.24, end: 15.38, text: "toma" },
  { start: 15.38, end: 16.04, text: "decisiones" },
  { start: 16.04, end: 16.2, text: "o" },
  { start: 16.2, end: 16.34, text: "si" },
  { start: 16.34, end: 16.48, text: "el" },
  { start: 16.48, end: 16.7, text: "robot" },
  { start: 16.7, end: 16.84, text: "en" },
  { start: 16.84, end: 17.1, text: "realidad" },
  { start: 17.1, end: 17.24, text: "es" },
  { start: 17.24, end: 17.38, text: "el" },
  { start: 17.38, end: 17.44, text: "que" },
  { start: 17.44, end: 17.62, text: "los" },
  { start: 17.62, end: 17.86, text: "está" },
  { start: 17.86, end: 18.38, text: "operando" },
  { start: 18.38, end: 18.6, text: "sin" },
  { start: 18.6, end: 19.12, text: "intervención" },
  { start: 19.12, end: 19.3, text: "de" },
  { start: 19.3, end: 19.44, text: "un" },
  { start: 19.44, end: 19.72, text: "humano." },
  { start: 20.16, end: 20.22, text: "La" },
  { start: 20.22, end: 20.68, text: "respuesta" },
  { start: 20.68, end: 20.94, text: "es" },
  { start: 20.94, end: 21.56, text: "no." },
  { start: 22.1, end: 22.1, text: "El" },
  { start: 22.1, end: 22.38, text: "robot" },
  { start: 22.38, end: 22.5, text: "es" },
  { start: 22.5, end: 22.64, text: "una" },
  { start: 22.64, end: 23.06, text: "extensión" },
  { start: 23.06, end: 23.32, text: "del" },
  { start: 23.32, end: 23.76, text: "cirujano," },
  { start: 24.06, end: 24.12, text: "el" },
  { start: 24.12, end: 24.2, text: "cual" },
  { start: 24.2, end: 24.44, text: "está" },
  { start: 24.44, end: 24.68, text: "sentado" },
  { start: 24.68, end: 24.86, text: "en" },
  { start: 24.86, end: 24.98, text: "una" },
  { start: 24.98, end: 25.36, text: "consola" },
  { start: 25.36, end: 25.78, text: "y" },
  { start: 25.78, end: 26.06, text: "transmite" },
  { start: 26.06, end: 26.28, text: "esos" },
  { start: 26.28, end: 26.82, text: "movimientos" },
  { start: 26.82, end: 27.02, text: "al" },
  { start: 27.02, end: 27.46, text: "paciente" },
  { start: 27.46, end: 27.7, text: "por" },
  { start: 27.7, end: 27.94, text: "medio" },
  { start: 27.94, end: 28.16, text: "del" },
  { start: 28.16, end: 28.5, text: "robot," },
  { start: 29.1, end: 29.1, text: "el" },
  { start: 29.1, end: 29.36, text: "cual" },
  { start: 29.36, end: 29.6, text: "hace" },
  { start: 29.6, end: 29.7, text: "los" },
  { start: 29.7, end: 30.0, text: "movimientos" },
  { start: 30.0, end: 30.32, text: "mucho" },
  { start: 30.32, end: 30.54, text: "más" },
  { start: 30.54, end: 31.54, text: "precisos" },
  { start: 31.54, end: 32.28, text: "y" },
  { start: 32.28, end: 32.78, text: "conlleva" },
  { start: 32.78, end: 32.96, text: "a" },
  { start: 32.96, end: 33.1, text: "una" },
  { start: 33.1, end: 33.34, text: "mejor" },
  { start: 33.34, end: 33.82, text: "recuperación" },
  { start: 33.82, end: 33.96, text: "para" },
  { start: 33.96, end: 34.14, text: "el" },
  { start: 34.14, end: 34.54, text: "paciente." },
  { start: 34.88, end: 34.9, text: "En" },
  { start: 34.9, end: 35.0, text: "el" },
  { start: 35.0, end: 35.3, text: "siguiente" },
  { start: 35.3, end: 35.66, text: "video" },
  { start: 35.66, end: 35.78, text: "te" },
  { start: 35.78, end: 36.3, text: "explico" },
  { start: 36.3, end: 36.76, text: "por" },
  { start: 36.76, end: 36.9, text: "qué" },
  { start: 36.9, end: 37.22, text: "cuesta" },
  { start: 37.22, end: 37.48, text: "tanto" },
  { start: 37.48, end: 37.64, text: "en" },
  { start: 37.64, end: 37.86, text: "un" },
  { start: 37.86, end: 38.04, text: "robot." },
];

export type Segment = {
  kind: "talking" | "technical";
  from: number;
  durationInFrames: number;
  label: string;
};

const toFrame = (seconds: number) => Math.round(seconds * FPS);

// Cut points chosen from the transcript: the explanation of *how* the robot
// works (console -> signal -> robotic arm -> patient) is the technical block
// that gets pure motion graphics; the hook and the CTA stay on-camera.
const CUTS = [0, 21.56, 34.88, VIDEO_DURATION_SECONDS];

export const SEGMENTS: Segment[] = [
  {
    kind: "talking",
    from: toFrame(CUTS[0]),
    durationInFrames: toFrame(CUTS[1]) - toFrame(CUTS[0]),
    label: "hook",
  },
  {
    kind: "technical",
    from: toFrame(CUTS[1]),
    durationInFrames: toFrame(CUTS[2]) - toFrame(CUTS[1]),
    label: "como-funciona",
  },
  {
    kind: "talking",
    from: toFrame(CUTS[2]),
    durationInFrames: DURATION_IN_FRAMES - toFrame(CUTS[2]),
    label: "cta",
  },
];

// Hand-traced position (percent of frame width/height) sampled every ~0.2s
// straight off the source footage, so the stickers ride along with the
// actual raised hand instead of sitting at a fixed spot.
//
// "no es este robot," (first mention) — left hand rises then opens/drops.
export const HAND_PATH_FIRST_ROBOT = [
  { t: 9.9, x: 52, y: 68 },
  { t: 10.1, x: 54, y: 64 },
  { t: 10.3, x: 52, y: 66 },
  { t: 10.5, x: 44, y: 70 },
  { t: 10.7, x: 43, y: 70 },
  { t: 10.9, x: 40, y: 73 },
];

// "es este robot." (second mention) — the da Vinci sticker rides the
// opposite (right) hand from the generic robot emoji, which stays on the
// left hand. Right hand is raised/open before both hands come together,
// so the path stops just before they clasp.
export const HAND_PATH_SECOND_ROBOT = [
  { t: 11.3, x: 78, y: 68 },
  { t: 11.5, x: 86, y: 74 },
  { t: 11.7, x: 86, y: 73 },
  { t: 11.9, x: 85, y: 72 },
  { t: 12.1, x: 82, y: 70 },
];
