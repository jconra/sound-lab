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

  // ════════════════════════════════════════════════════════════════════════════════
  //  DINO — every land group's call and warning (DINO SOUND 2, 2026-12-19). The game's maker: "Yes: every call and warning,
  //  each with the sound I picked" (DS-32). Built as the duck-bills' warning is: the recording as it is, a touch of the
  //  open air's echo under it. The call plays for a male calling on his ground or for females and for a female calling for
  //  a male; the warning when a herd animal notices a hunter. The Dino Lab plays a young or a small species' call faster
  //  (higher and shorter), the biggest a little slower, by `semi`.
  // ════════════════════════════════════════════════════════════════════════════════
  'DINO — BIG HUNTER CALL': { group: 'CALLS', project: 'dino', name: 'Big hunter call', kind: 'perc', dur: 3.2, nodes: [
      { id: 'call', type: 'clip', name: 'call', file: 'dino/bighunter_call.mp3', speed: 1, level: 1, start: 0, delay: 0, x: 0, y: 0 },
      { id: 'air', type: 'send', name: 'air', gain: 0.06, x: 300, y: 120 },
      { id: 'out', type: 'out', name: 'output', gain: 0.9, x: 300, y: 0 },
    ], cables: [
      { from: 'call', to: 'out' },
      { from: 'call', to: 'air' },
    ] },   // (the big hunters (Tyrant, Mid hunter, Fisher): a deep boom, mouth closed; the game's maker's pick DS-1, take A)
  'DINO — BIG HUNTER WARNING': { group: 'CALLS', project: 'dino', name: 'Big hunter warning', kind: 'perc', dur: 2.9, nodes: [
      { id: 'call', type: 'clip', name: 'warning', file: 'dino/bighunter_warning.mp3', speed: 1, level: 1, start: 0, delay: 0, x: 0, y: 0 },
      { id: 'air', type: 'send', name: 'air', gain: 0.06, x: 300, y: 120 },
      { id: 'out', type: 'out', name: 'output', gain: 0.9, x: 300, y: 0 },
    ], cables: [
      { from: 'call', to: 'out' },
      { from: 'call', to: 'air' },
    ] },   // (the big hunters (Tyrant, Mid hunter, Fisher): a low growl; the game's maker's pick DS-2, take C)
  'DINO — RAPTOR CALL': { group: 'CALLS', project: 'dino', name: 'Raptor call', kind: 'perc', dur: 1.6, nodes: [
      { id: 'call', type: 'clip', name: 'call', file: 'dino/raptor_call.mp3', speed: 1, level: 1, start: 0, delay: 0, x: 0, y: 0 },
      { id: 'air', type: 'send', name: 'air', gain: 0.06, x: 300, y: 120 },
      { id: 'out', type: 'out', name: 'output', gain: 0.9, x: 300, y: 0 },
    ], cables: [
      { from: 'call', to: 'out' },
      { from: 'call', to: 'air' },
    ] },   // (the raptors: a sharp bark; the game's maker's pick DS-26, take B of the second try)
  'DINO — RAPTOR WARNING': { group: 'CALLS', project: 'dino', name: 'Raptor warning', kind: 'perc', dur: 2.5, nodes: [
      { id: 'call', type: 'clip', name: 'warning', file: 'dino/raptor_warning.mp3', speed: 1, level: 1, start: 0, delay: 0, x: 0, y: 0 },
      { id: 'air', type: 'send', name: 'air', gain: 0.06, x: 300, y: 120 },
      { id: 'out', type: 'out', name: 'output', gain: 0.9, x: 300, y: 0 },
    ], cables: [
      { from: 'call', to: 'out' },
      { from: 'call', to: 'air' },
    ] },   // (the raptors: a hiss; the game's maker's pick DS-27, take B of the second try)
  'DINO — LITTLE ONE CALL': { group: 'CALLS', project: 'dino', name: 'Little one call', kind: 'perc', dur: 1.3, nodes: [
      { id: 'call', type: 'clip', name: 'call', file: 'dino/little_call.mp3', speed: 1, level: 1, start: 0, delay: 0, x: 0, y: 0 },
      { id: 'air', type: 'send', name: 'air', gain: 0.06, x: 300, y: 120 },
      { id: 'out', type: 'out', name: 'output', gain: 0.9, x: 300, y: 0 },
    ], cables: [
      { from: 'call', to: 'out' },
      { from: 'call', to: 'air' },
    ] },   // (the little ones (Little scavenger, Egg thief, Small mammal): quick chirps; the game's maker's pick DS-7, take B)
  'DINO — LITTLE ONE WARNING': { group: 'CALLS', project: 'dino', name: 'Little one warning', kind: 'perc', dur: 1.6, nodes: [
      { id: 'call', type: 'clip', name: 'warning', file: 'dino/little_warning.mp3', speed: 1, level: 1, start: 0, delay: 0, x: 0, y: 0 },
      { id: 'air', type: 'send', name: 'air', gain: 0.06, x: 300, y: 120 },
      { id: 'out', type: 'out', name: 'output', gain: 0.9, x: 300, y: 0 },
    ], cables: [
      { from: 'call', to: 'out' },
      { from: 'call', to: 'air' },
    ] },   // (the little ones (Little scavenger, Egg thief, Small mammal): a chatter; the game's maker's pick DS-8, take C)
  'DINO — DUCK-BILL CALL': { group: 'CALLS', project: 'dino', name: 'Duck-bill call', kind: 'perc', dur: 3.6, nodes: [
      { id: 'call', type: 'clip', name: 'call', file: 'dino/duckbill_call.mp3', speed: 1, level: 1, start: 0, delay: 0, x: 0, y: 0 },
      { id: 'air', type: 'send', name: 'air', gain: 0.06, x: 300, y: 120 },
      { id: 'out', type: 'out', name: 'output', gain: 0.9, x: 300, y: 0 },
    ], cables: [
      { from: 'call', to: 'out' },
      { from: 'call', to: 'air' },
    ] },   // (the duck-bills: a long honk; the game's maker's pick DS-10, take B)
  'DINO — LONG-NECK CALL': { group: 'CALLS', project: 'dino', name: 'Long-neck call', kind: 'perc', dur: 4.2, nodes: [
      { id: 'call', type: 'clip', name: 'call', file: 'dino/longneck_call.mp3', speed: 1, level: 1, start: 0, delay: 0, x: 0, y: 0 },
      { id: 'air', type: 'send', name: 'air', gain: 0.06, x: 300, y: 120 },
      { id: 'out', type: 'out', name: 'output', gain: 0.9, x: 300, y: 0 },
    ], cables: [
      { from: 'call', to: 'out' },
      { from: 'call', to: 'air' },
    ] },   // (the long-necks: a long, very low rumble; the game's maker's pick DS-13, take A)
  'DINO — LONG-NECK WARNING': { group: 'CALLS', project: 'dino', name: 'Long-neck warning', kind: 'perc', dur: 1.8, nodes: [
      { id: 'call', type: 'clip', name: 'warning', file: 'dino/longneck_warning.mp3', speed: 1, level: 1, start: 0, delay: 0, x: 0, y: 0 },
      { id: 'air', type: 'send', name: 'air', gain: 0.06, x: 300, y: 120 },
      { id: 'out', type: 'out', name: 'output', gain: 0.9, x: 300, y: 0 },
    ], cables: [
      { from: 'call', to: 'out' },
      { from: 'call', to: 'air' },
    ] },   // (the long-necks: a deep snort; the game's maker's pick DS-14, take A)
  'DINO — HORNED CALL': { group: 'CALLS', project: 'dino', name: 'Horned and armoured call', kind: 'perc', dur: 1.4, nodes: [
      { id: 'call', type: 'clip', name: 'call', file: 'dino/horned_call.mp3', speed: 1, level: 1, start: 0, delay: 0, x: 0, y: 0 },
      { id: 'air', type: 'send', name: 'air', gain: 0.06, x: 300, y: 120 },
      { id: 'out', type: 'out', name: 'output', gain: 0.9, x: 300, y: 0 },
    ], cables: [
      { from: 'call', to: 'out' },
      { from: 'call', to: 'air' },
    ] },   // (the horned and armoured (Three-horn, Club-tail, Plate-back, Dome-head): a low grunt; the game's maker's pick DS-16, take C)
  'DINO — HORNED WARNING': { group: 'CALLS', project: 'dino', name: 'Horned and armoured warning', kind: 'perc', dur: 2.0, nodes: [
      { id: 'call', type: 'clip', name: 'warning', file: 'dino/horned_warning.mp3', speed: 1, level: 1, start: 0, delay: 0, x: 0, y: 0 },
      { id: 'air', type: 'send', name: 'air', gain: 0.06, x: 300, y: 120 },
      { id: 'out', type: 'out', name: 'output', gain: 0.9, x: 300, y: 0 },
    ], cables: [
      { from: 'call', to: 'out' },
      { from: 'call', to: 'air' },
    ] },   // (the horned and armoured (Three-horn, Club-tail, Plate-back, Dome-head): a snort and a huff; the game's maker's pick DS-17, take A)
  'DINO — RUNNER CALL': { group: 'CALLS', project: 'dino', name: 'Runner call', kind: 'perc', dur: 1.4, nodes: [
      { id: 'call', type: 'clip', name: 'call', file: 'dino/runner_call.mp3', speed: 1, level: 1, start: 0, delay: 0, x: 0, y: 0 },
      { id: 'air', type: 'send', name: 'air', gain: 0.06, x: 300, y: 120 },
      { id: 'out', type: 'out', name: 'output', gain: 0.9, x: 300, y: 0 },
    ], cables: [
      { from: 'call', to: 'out' },
      { from: 'call', to: 'air' },
    ] },   // (the runners: a hoot; the game's maker's pick DS-19, take A)
  'DINO — RUNNER WARNING': { group: 'CALLS', project: 'dino', name: 'Runner warning', kind: 'perc', dur: 1.6, nodes: [
      { id: 'call', type: 'clip', name: 'warning', file: 'dino/runner_warning.mp3', speed: 1, level: 1, start: 0, delay: 0, x: 0, y: 0 },
      { id: 'air', type: 'send', name: 'air', gain: 0.06, x: 300, y: 120 },
      { id: 'out', type: 'out', name: 'output', gain: 0.9, x: 300, y: 0 },
    ], cables: [
      { from: 'call', to: 'out' },
      { from: 'call', to: 'air' },
    ] },   // (the runners: a hiss; the game's maker's pick DS-20, take C)
  'DINO — FLYER CALL': { group: 'CALLS', project: 'dino', name: 'Flyer call', kind: 'perc', dur: 2.3, nodes: [
      { id: 'call', type: 'clip', name: 'call', file: 'dino/flyer_call.mp3', speed: 1, level: 1, start: 0, delay: 0, x: 0, y: 0 },
      { id: 'air', type: 'send', name: 'air', gain: 0.06, x: 300, y: 120 },
      { id: 'out', type: 'out', name: 'output', gain: 0.9, x: 300, y: 0 },
    ], cables: [
      { from: 'call', to: 'out' },
      { from: 'call', to: 'air' },
    ] },   // (the flyers: a screech; the game's maker's pick DS-22, take C)
  'DINO — FLYER WARNING': { group: 'CALLS', project: 'dino', name: 'Flyer warning', kind: 'perc', dur: 1.8, nodes: [
      { id: 'call', type: 'clip', name: 'warning', file: 'dino/flyer_warning.mp3', speed: 1, level: 1, start: 0, delay: 0, x: 0, y: 0 },
      { id: 'air', type: 'send', name: 'air', gain: 0.06, x: 300, y: 120 },
      { id: 'out', type: 'out', name: 'output', gain: 0.9, x: 300, y: 0 },
    ], cables: [
      { from: 'call', to: 'out' },
      { from: 'call', to: 'air' },
    ] },   // (the flyers: a clacking bill; the game's maker's pick DS-23, take A)

  // ════════════════════════════════════════════════════════════════════════════════
  //  DINO — every land group's hurt cry and the sea animals' breath (DINO SOUND 3, 2026-12-20). The game's maker: "Yes: both
  //  next". Built as the calls are: the recording as it is, a touch of the open air's echo under it. A hurt cry plays when an
  //  animal is bitten or struck and lives; the breath when a mosasaur, plesiosaur or giant turtle comes up for air (never the
  //  shark). The Dino Lab pitches each by the animal's weight, as the calls.
  // ════════════════════════════════════════════════════════════════════════════════
  'DINO — BIG HUNTER HURT': { group: 'HURT CRIES', project: 'dino', name: 'Big hunter hurt cry', kind: 'perc', dur: 2.5, nodes: [
      { id: 'call', type: 'clip', name: 'hurt', file: 'dino/bighunter_hurt.mp3', speed: 1, level: 1, start: 0, delay: 0, x: 0, y: 0 },
      { id: 'air', type: 'send', name: 'air', gain: 0.06, x: 300, y: 120 },
      { id: 'out', type: 'out', name: 'output', gain: 0.9, x: 300, y: 0 },
    ], cables: [
      { from: 'call', to: 'out' },
      { from: 'call', to: 'air' },
    ] },   // (the big hunters (Tyrant, Mid hunter, Fisher): a roar of pain; the game's maker's pick DS-3, take A)
  'DINO — RAPTOR HURT': { group: 'HURT CRIES', project: 'dino', name: 'Raptor hurt cry', kind: 'perc', dur: 1.8, nodes: [
      { id: 'call', type: 'clip', name: 'hurt', file: 'dino/raptor_hurt.mp3', speed: 1, level: 1, start: 0, delay: 0, x: 0, y: 0 },
      { id: 'air', type: 'send', name: 'air', gain: 0.06, x: 300, y: 120 },
      { id: 'out', type: 'out', name: 'output', gain: 0.9, x: 300, y: 0 },
    ], cables: [
      { from: 'call', to: 'out' },
      { from: 'call', to: 'air' },
    ] },   // (the raptors: a yelp; the game's maker's pick DS-6, take A)
  'DINO — LITTLE ONE HURT': { group: 'HURT CRIES', project: 'dino', name: 'Little one hurt cry', kind: 'perc', dur: 1.3, nodes: [
      { id: 'call', type: 'clip', name: 'hurt', file: 'dino/little_hurt.mp3', speed: 1, level: 1, start: 0, delay: 0, x: 0, y: 0 },
      { id: 'air', type: 'send', name: 'air', gain: 0.06, x: 300, y: 120 },
      { id: 'out', type: 'out', name: 'output', gain: 0.9, x: 300, y: 0 },
    ], cables: [
      { from: 'call', to: 'out' },
      { from: 'call', to: 'air' },
    ] },   // (the little ones (Little scavenger, Egg thief; the small mammal stays silent): one short, high squeal; the game's maker's pick DS-9, take C)
  'DINO — DUCK-BILL HURT': { group: 'HURT CRIES', project: 'dino', name: 'Duck-bill hurt cry', kind: 'perc', dur: 1.9, nodes: [
      { id: 'call', type: 'clip', name: 'hurt', file: 'dino/duckbill_hurt.mp3', speed: 1, level: 1, start: 0, delay: 0, x: 0, y: 0 },
      { id: 'air', type: 'send', name: 'air', gain: 0.06, x: 300, y: 120 },
      { id: 'out', type: 'out', name: 'output', gain: 0.9, x: 300, y: 0 },
    ], cables: [
      { from: 'call', to: 'out' },
      { from: 'call', to: 'air' },
    ] },   // (the duck-bills: a bawl; the game's maker's pick DS-12, take B)
  'DINO — LONG-NECK HURT': { group: 'HURT CRIES', project: 'dino', name: 'Long-neck hurt cry', kind: 'perc', dur: 3.6, nodes: [
      { id: 'call', type: 'clip', name: 'hurt', file: 'dino/longneck_hurt.mp3', speed: 1, level: 1, start: 0, delay: 0, x: 0, y: 0 },
      { id: 'air', type: 'send', name: 'air', gain: 0.06, x: 300, y: 120 },
      { id: 'out', type: 'out', name: 'output', gain: 0.9, x: 300, y: 0 },
    ], cables: [
      { from: 'call', to: 'out' },
      { from: 'call', to: 'air' },
    ] },   // (the long-necks: a long, deep groan; the game's maker's pick DS-15, take C)
  'DINO — HORNED HURT': { group: 'HURT CRIES', project: 'dino', name: 'Horned and armoured hurt cry', kind: 'perc', dur: 2.6, nodes: [
      { id: 'call', type: 'clip', name: 'hurt', file: 'dino/horned_hurt.mp3', speed: 1, level: 1, start: 0, delay: 0, x: 0, y: 0 },
      { id: 'air', type: 'send', name: 'air', gain: 0.06, x: 300, y: 120 },
      { id: 'out', type: 'out', name: 'output', gain: 0.9, x: 300, y: 0 },
    ], cables: [
      { from: 'call', to: 'out' },
      { from: 'call', to: 'air' },
    ] },   // (the horned and armoured (Three-horn, Club-tail, Plate-back, Dome-head): a rough bellow; the game's maker's pick DS-18, take C)
  'DINO — RUNNER HURT': { group: 'HURT CRIES', project: 'dino', name: 'Runner hurt cry', kind: 'perc', dur: 1.4, nodes: [
      { id: 'call', type: 'clip', name: 'hurt', file: 'dino/runner_hurt.mp3', speed: 1, level: 1, start: 0, delay: 0, x: 0, y: 0 },
      { id: 'air', type: 'send', name: 'air', gain: 0.06, x: 300, y: 120 },
      { id: 'out', type: 'out', name: 'output', gain: 0.9, x: 300, y: 0 },
    ], cables: [
      { from: 'call', to: 'out' },
      { from: 'call', to: 'air' },
    ] },   // (the runners: a squawk; the game's maker's pick DS-21, take B)
  'DINO — FLYER HURT': { group: 'HURT CRIES', project: 'dino', name: 'Flyer hurt cry', kind: 'perc', dur: 1.5, nodes: [
      { id: 'call', type: 'clip', name: 'hurt', file: 'dino/flyer_hurt.mp3', speed: 1, level: 1, start: 0, delay: 0, x: 0, y: 0 },
      { id: 'air', type: 'send', name: 'air', gain: 0.06, x: 300, y: 120 },
      { id: 'out', type: 'out', name: 'output', gain: 0.9, x: 300, y: 0 },
    ], cables: [
      { from: 'call', to: 'out' },
      { from: 'call', to: 'air' },
    ] },   // (the flyers: a cracked shriek; the game's maker's pick DS-24, take C)
  'DINO — SEA BREATH': { group: 'SEA', project: 'dino', name: 'Sea animal breath', kind: 'perc', dur: 1.6, nodes: [
      { id: 'call', type: 'clip', name: 'breath', file: 'dino/sea_breath.mp3', speed: 1, level: 1, start: 0, delay: 0, x: 0, y: 0 },
      { id: 'cut', type: 'env', name: 'one breath', peak: 1, attack: 0, decay: 0.01, sustain: 1, hold: 1.28, release: 0.25, x: 0, y: 160 },
      { id: 'vca', type: 'gain', name: 'one breath', gain: 0, x: 150, y: 0 },
      { id: 'air', type: 'send', name: 'air', gain: 0.04, x: 300, y: 120 },
      { id: 'out', type: 'out', name: 'output', gain: 0.45, x: 300, y: 0 },
    ], cables: [
      { from: 'call', to: 'vca' },
      { from: 'cut', to: 'vca', port: 'gain' },
      { from: 'vca', to: 'out' },
      { from: 'vca', to: 'air' },
    ] },   // (the mosasaur, plesiosaur and giant turtle coming up for air: the game's maker's pick DS-25, take A. Half as loud as the
           // calls (output 0.45, about 6 dB under): a quiet sound, heard near the water. DINO SOUND 4: the take is two bursts, a
           // blow (0 to 1.5 s) and a brighter second one (1.6 to 2.6 s); he heard "2 parts". The envelope `cut` keeps the first,
           // its one clear breath: held 1.28 s, gone by about 1.5 s, before the second begins. The recording itself is unchanged.)
};
