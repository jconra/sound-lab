// sounds/dino.js — the dinosaur island's sounds (the Dino Lab, math-games/labs/dino/, and the dinosaur game after it).
// Plain data (nodes and cables) for the engine in engine.js; every patch says whose it is (project) and what it is
// (group). Tune a sound in the lab, write it here, and sync it to the game: node tools/sync.mjs dino <the game's file>.
//
// The animals' calls are RECORDINGS (the game's maker's picks of the ElevenLabs takes, one a sound for each group of
// animals), each prepared (trimmed, levelled to -20 LUFS, short fades, one channel, mp3) into clips/dino/ and played by a
// CLIP node. A group's call is one recording for every kind in the group: a small animal or a baby plays it faster
// (higher and shorter), a big one slower, by the CLIP's speed (a game sets it per call with voicePatch's `semi`).
export const DINO_PATCHES = {

  // ════════════════════════════════════════════════════════════════════════════════
  //  DINO — the duck-bills (2026-12-18). The warning call a duck-bill gives when it notices a hunter, its herd running
  //  with it: the game's maker's pick (DS-28, take B of the second try). The recording as it is, only a touch of the
  //  open air's echo under it.
  // ════════════════════════════════════════════════════════════════════════════════
  'DINO — DUCK-BILL WARNING': { group: 'CALLS', project: 'dino', name: 'Duck-bill warning', kind: 'perc', dur: 3.6, nodes: [
      { id: 'call', type: 'clip', name: 'warning', file: 'dino/duckbill_warning.mp3', speed: 1, level: 1, start: 0, delay: 0, x: 0, y: 0 },
      { id: 'air', type: 'send', name: 'air', gain: 0.06, x: 300, y: 120 },
      { id: 'out', type: 'out', name: 'output', gain: 0.9, x: 300, y: 0 },
    ], cables: [
      { from: 'call', to: 'out' },
      { from: 'call', to: 'air' },
    ] },
};
