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

  // ════════════════════════════════════════════════════════════════════════════════
  //  DINO — THE PEOPLE (SLICE 1, 2026-12-24): your partner's three lines in the opening, in both voices. Recordings: the
  //  chosen take of each line in the people's line bank (the game's maker heard both whole lists: "All fine"), made ready as
  //  the animals' calls are (rigs/slice-1/sound/make_voice.sh: silence off, -20 LUFS as the calls, so a voice beside you is as
  //  loud as a call from 25 m). As recorded: never turned up or down in pitch (no `semi`). Hardly any of the open air's echo
  //  (half a call's): the first two are said indoors.
  // ════════════════════════════════════════════════════════════════════════════════
  'DINO — MAN LETS GO': { group: 'PEOPLE', project: 'dino', name: 'Man: "Let\'s go."', kind: 'perc', dur: 0.71, nodes: [
      { id: 'call', type: 'clip', name: 'voice', file: 'dino/man_lets_go.mp3', speed: 1, level: 1, start: 0, delay: 0, x: 0, y: 0 },
      { id: 'air', type: 'send', name: 'air', gain: 0.03, x: 300, y: 120 },
      { id: 'out', type: 'out', name: 'output', gain: 0.9, x: 300, y: 0 },
    ], cables: [
      { from: 'call', to: 'out' },
      { from: 'call', to: 'air' },
    ] },
  'DINO — MAN WHAT WAS THAT': { group: 'PEOPLE', project: 'dino', name: 'Man: "What was that?"', kind: 'perc', dur: 1.07, nodes: [
      { id: 'call', type: 'clip', name: 'voice', file: 'dino/man_what_was_that.mp3', speed: 1, level: 1, start: 0, delay: 0, x: 0, y: 0 },
      { id: 'air', type: 'send', name: 'air', gain: 0.03, x: 300, y: 120 },
      { id: 'out', type: 'out', name: 'output', gain: 0.9, x: 300, y: 0 },
    ], cables: [
      { from: 'call', to: 'out' },
      { from: 'call', to: 'air' },
    ] },
  'DINO — MAN LOOK AT THAT': { group: 'PEOPLE', project: 'dino', name: 'Man: "Look at that."', kind: 'perc', dur: 1.27, nodes: [
      { id: 'call', type: 'clip', name: 'voice', file: 'dino/man_look_at_that.mp3', speed: 1, level: 1, start: 0, delay: 0, x: 0, y: 0 },
      { id: 'air', type: 'send', name: 'air', gain: 0.03, x: 300, y: 120 },
      { id: 'out', type: 'out', name: 'output', gain: 0.9, x: 300, y: 0 },
    ], cables: [
      { from: 'call', to: 'out' },
      { from: 'call', to: 'air' },
    ] },
  'DINO — WOMAN LETS GO': { group: 'PEOPLE', project: 'dino', name: 'Woman: "Let\'s go."', kind: 'perc', dur: 0.65, nodes: [
      { id: 'call', type: 'clip', name: 'voice', file: 'dino/woman_lets_go.mp3', speed: 1, level: 1, start: 0, delay: 0, x: 0, y: 0 },
      { id: 'air', type: 'send', name: 'air', gain: 0.03, x: 300, y: 120 },
      { id: 'out', type: 'out', name: 'output', gain: 0.9, x: 300, y: 0 },
    ], cables: [
      { from: 'call', to: 'out' },
      { from: 'call', to: 'air' },
    ] },
  'DINO — WOMAN WHAT WAS THAT': { group: 'PEOPLE', project: 'dino', name: 'Woman: "What was that?"', kind: 'perc', dur: 0.76, nodes: [
      { id: 'call', type: 'clip', name: 'voice', file: 'dino/woman_what_was_that.mp3', speed: 1, level: 1, start: 0, delay: 0, x: 0, y: 0 },
      { id: 'air', type: 'send', name: 'air', gain: 0.03, x: 300, y: 120 },
      { id: 'out', type: 'out', name: 'output', gain: 0.9, x: 300, y: 0 },
    ], cables: [
      { from: 'call', to: 'out' },
      { from: 'call', to: 'air' },
    ] },
  'DINO — WOMAN LOOK AT THAT': { group: 'PEOPLE', project: 'dino', name: 'Woman: "Look at that."', kind: 'perc', dur: 2.0, nodes: [
      { id: 'call', type: 'clip', name: 'voice', file: 'dino/woman_look_at_that.mp3', speed: 1, level: 1, start: 0, delay: 0, x: 0, y: 0 },
      { id: 'air', type: 'send', name: 'air', gain: 0.03, x: 300, y: 120 },
      { id: 'out', type: 'out', name: 'output', gain: 0.9, x: 300, y: 0 },
    ], cables: [
      { from: 'call', to: 'out' },
      { from: 'call', to: 'air' },
    ] },
  // ════════════════════════════════════════════════════════════════════════════════
  //  DINO — FOOTSTEPS (SLICE 1): Pi Nebula's own (sounds/pi-nebula.js 'STEP — ...', heard and kept by the game's maker), node for
  //  node, under the island's names: FLOOR is its METAL (the station's deck; here the lab's floor), EARTH its DIRT, GRASS, SAND, and
  //  WADING its SPLASH. One step each, a foot landing: played once for each foot as it lands, walking or running (a run
  //  1.25 times as loud). `tone` (-1 .. 1) is turned a little at random for every step (Pi Nebula: up to 0.6 either way) and
  //  each is played 0.8 to 1.05 as loud, so no two steps are the same. A change here is a change there: keep the two alike.
  // ════════════════════════════════════════════════════════════════════════════════
  'DINO — STEP FLOOR': { group: 'STEPS', project: 'dino', name: 'Step: the lab\'s floor (metal deck)', kind: 'perc', dur: 0.3, nodes: [
    { id: 'tone', type: 'value', name: 'tone', value: 0 },
    { id: 'n', type: 'noise', name: 'noise', freq: 600, steps: 256, loopLen: 1, rate: 1, level: 1 },
    { id: 'th-f', type: 'filter', name: 'thump', ftype: 'lowpass', freq: 170, Q: 0.9 },
    { id: 'th-g', type: 'gain', name: 'thump', gain: 0 },
    { id: 'th-e', type: 'env', name: 'heel', peak: 1.3, attack: 0.002, decay: 0.07, sustain: 0 },
    { id: 'kn-f', type: 'filter', name: 'knock', ftype: 'bandpass', freq: 650, Q: 1.2 },
    { id: 'kn-g', type: 'gain', name: 'knock', gain: 0 },
    { id: 'kn-e', type: 'env', name: 'heel knock', peak: 0.6, attack: 0.001, decay: 0.04, sustain: 0 },
    { id: 'k2-e', type: 'env', name: 'toe knock', peak: 0.3, attack: 0.001, decay: 0.035, sustain: 0, delay: 0.055 },
    { id: 'ri-f', type: 'filter', name: 'ring', ftype: 'bandpass', freq: 1400, Q: 4 },
    { id: 'ri-g', type: 'gain', name: 'ring', gain: 0 },
    { id: 'ri-e', type: 'env', name: 'ring', peak: 0.15, attack: 0.001, decay: 0.07, sustain: 0 },
    { id: 'muffle', type: 'filter', name: 'muffle', ftype: 'lowpass', freq: 1500, Q: 0.6 },
    { id: 't-kn', type: 'math', name: 'tone→knock', mul: 100 },
    { id: 't-ri', type: 'math', name: 'tone→ring', mul: 150 },
    { id: 'out', type: 'out', name: 'output', gain: 1.2 },
  ], cables: [
    { from: 'tone', to: 't-kn' }, { from: 't-kn', to: 'kn-f', port: 'freq' }, { from: 'tone', to: 't-ri' }, { from: 't-ri', to: 'ri-f', port: 'freq' },
    { from: 'n', to: 'th-f' }, { from: 'th-f', to: 'th-g' }, { from: 'th-e', to: 'th-g', port: 'gain' }, { from: 'th-g', to: 'muffle' },
    { from: 'n', to: 'kn-f' }, { from: 'kn-f', to: 'kn-g' }, { from: 'kn-e', to: 'kn-g', port: 'gain' }, { from: 'k2-e', to: 'kn-g', port: 'gain' }, { from: 'kn-g', to: 'muffle' },
    { from: 'n', to: 'ri-f' }, { from: 'ri-f', to: 'ri-g' }, { from: 'ri-e', to: 'ri-g', port: 'gain' }, { from: 'ri-g', to: 'muffle' },
    { from: 'muffle', to: 'out' },
  ] },
  'DINO — STEP EARTH': { group: 'STEPS', project: 'dino', name: 'Step: earth', kind: 'perc', dur: 0.25, nodes: [
    { id: 'tone', type: 'value', name: 'tone', value: 0 },
    { id: 'n', type: 'noise', name: 'noise', freq: 600, steps: 256, loopLen: 1, rate: 1, level: 1 },
    { id: 'th-f', type: 'filter', name: 'thump', ftype: 'lowpass', freq: 240, Q: 0.8 },
    { id: 'th-g', type: 'gain', name: 'thump', gain: 0 },
    { id: 'th-e', type: 'env', name: 'heel', peak: 1, attack: 0.002, decay: 0.06, sustain: 0 },
    { id: 't2-e', type: 'env', name: 'toe', peak: 0.45, attack: 0.002, decay: 0.05, sustain: 0, delay: 0.05 },
    { id: 'kn-f', type: 'filter', name: 'knock', ftype: 'bandpass', freq: 1000, Q: 1.1 },
    { id: 'kn-g', type: 'gain', name: 'knock', gain: 0 },
    { id: 'kn-e', type: 'env', name: 'knock', peak: 0.35, attack: 0.001, decay: 0.03, sustain: 0 },
    { id: 'gt-f', type: 'filter', name: 'grit', ftype: 'highpass', freq: 2800, Q: 0.7 },
    { id: 'gt-g', type: 'gain', name: 'grit', gain: 0 },
    { id: 'gt-e', type: 'env', name: 'grit', peak: 0.12, attack: 0.001, decay: 0.04, sustain: 0, delay: 0.004 },
    { id: 't-kn', type: 'math', name: 'tone→knock', mul: 150 },
    { id: 'muffle', type: 'filter', name: 'muffle', ftype: 'lowpass', freq: 1700, Q: 0.6 },
    { id: 'out', type: 'out', name: 'output', gain: 0.87 },
  ], cables: [
    { from: 'tone', to: 't-kn' }, { from: 't-kn', to: 'kn-f', port: 'freq' },
    { from: 'n', to: 'th-f' }, { from: 'th-f', to: 'th-g' }, { from: 'th-e', to: 'th-g', port: 'gain' }, { from: 't2-e', to: 'th-g', port: 'gain' }, { from: 'th-g', to: 'muffle' },
    { from: 'n', to: 'kn-f' }, { from: 'kn-f', to: 'kn-g' }, { from: 'kn-e', to: 'kn-g', port: 'gain' }, { from: 'kn-g', to: 'muffle' },
    { from: 'n', to: 'gt-f' }, { from: 'gt-f', to: 'gt-g' }, { from: 'gt-e', to: 'gt-g', port: 'gain' }, { from: 'gt-g', to: 'muffle' },
    { from: 'muffle', to: 'out' },
  ] },
  'DINO — STEP GRASS': { group: 'STEPS', project: 'dino', name: 'Step: grass', kind: 'perc', dur: 0.3, nodes: [
    { id: 'tone', type: 'value', name: 'tone', value: 0 },
    { id: 'n', type: 'noise', name: 'noise', freq: 600, steps: 256, loopLen: 1, rate: 1, level: 1 },
    { id: 'sw-f', type: 'filter', name: 'swish', ftype: 'bandpass', freq: 2400, Q: 0.5 },
    { id: 'sw-g', type: 'gain', name: 'swish', gain: 0 },
    { id: 'sw-e', type: 'env', name: 'swish', peak: 0.5, attack: 0.025, attackCurve: 'lin', decay: 0.16, sustain: 0 },
    { id: 'ru', type: 'noise', name: 'rustle', freq: 90, steps: 1, loopLen: 1, rate: 1, level: 0.35 },
    { id: 'ru-g', type: 'gain', name: 'rustle', gain: 0.65 },
    { id: 'th-f', type: 'filter', name: 'thump', ftype: 'lowpass', freq: 160, Q: 0.7 },
    { id: 'th-g', type: 'gain', name: 'thump', gain: 0 },
    { id: 'th-e', type: 'env', name: 'thump', peak: 0.8, attack: 0.004, decay: 0.06, sustain: 0 },
    { id: 't-sw', type: 'math', name: 'tone→swish', mul: 400 },
    { id: 'muffle', type: 'filter', name: 'muffle', ftype: 'lowpass', freq: 1700, Q: 0.6 },
    { id: 'out', type: 'out', name: 'output', gain: 0.57 },
  ], cables: [
    { from: 'tone', to: 't-sw' }, { from: 't-sw', to: 'sw-f', port: 'freq' },
    { from: 'n', to: 'sw-f' }, { from: 'sw-f', to: 'sw-g' }, { from: 'sw-e', to: 'sw-g', port: 'gain' }, { from: 'sw-g', to: 'ru-g' }, { from: 'ru', to: 'ru-g', port: 'gain' }, { from: 'ru-g', to: 'muffle' },
    { from: 'n', to: 'th-f' }, { from: 'th-f', to: 'th-g' }, { from: 'th-e', to: 'th-g', port: 'gain' }, { from: 'th-g', to: 'muffle' },
    { from: 'muffle', to: 'out' },
  ] },
  'DINO — STEP SAND': { group: 'STEPS', project: 'dino', name: 'Step: sand', kind: 'perc', dur: 0.3, nodes: [
    { id: 'tone', type: 'value', name: 'tone', value: 0 },
    { id: 'n', type: 'noise', name: 'noise', freq: 600, steps: 256, loopLen: 1, rate: 1, level: 1 },
    { id: 'cr-f', type: 'filter', name: 'crunch', ftype: 'bandpass', freq: 1600, Q: 0.6 },
    { id: 'cr-g', type: 'gain', name: 'crunch', gain: 0 },
    { id: 'cr-e', type: 'env', name: 'crunch', peak: 0.7, attack: 0.012, decay: 0.13, sustain: 0 },
    { id: 'gr', type: 'noise', name: 'grains', freq: 180, steps: 1, loopLen: 1, rate: 1, level: 0.3 },
    { id: 'gr-g', type: 'gain', name: 'grains', gain: 0.7 },
    { id: 'th-f', type: 'filter', name: 'thump', ftype: 'lowpass', freq: 180, Q: 0.7 },
    { id: 'th-g', type: 'gain', name: 'thump', gain: 0 },
    { id: 'th-e', type: 'env', name: 'thump', peak: 0.7, attack: 0.006, decay: 0.07, sustain: 0 },
    { id: 't-cr', type: 'math', name: 'tone→crunch', mul: 300 },
    { id: 'muffle', type: 'filter', name: 'muffle', ftype: 'lowpass', freq: 1700, Q: 0.6 },
    { id: 'out', type: 'out', name: 'output', gain: 0.66 },
  ], cables: [
    { from: 'tone', to: 't-cr' }, { from: 't-cr', to: 'cr-f', port: 'freq' },
    { from: 'n', to: 'cr-f' }, { from: 'cr-f', to: 'cr-g' }, { from: 'cr-e', to: 'cr-g', port: 'gain' }, { from: 'cr-g', to: 'gr-g' }, { from: 'gr', to: 'gr-g', port: 'gain' }, { from: 'gr-g', to: 'muffle' },
    { from: 'n', to: 'th-f' }, { from: 'th-f', to: 'th-g' }, { from: 'th-e', to: 'th-g', port: 'gain' }, { from: 'th-g', to: 'muffle' },
    { from: 'muffle', to: 'out' },
  ] },
  'DINO — STEP WADING': { group: 'STEPS', project: 'dino', name: 'Step: wading in shallow water', kind: 'perc', dur: 0.4, nodes: [
    { id: 'tone', type: 'value', name: 'tone', value: 0 },
    { id: 'n', type: 'noise', name: 'noise', freq: 600, steps: 256, loopLen: 1, rate: 1, level: 1 },
    { id: 'sl-f', type: 'filter', name: 'slap', ftype: 'bandpass', freq: 650, Q: 0.8 },
    { id: 'sl-g', type: 'gain', name: 'slap', gain: 0 },
    { id: 'sl-e', type: 'env', name: 'slap', peak: 0.8, attack: 0.004, decay: 0.08, sustain: 0 },
    { id: 'sp-f', type: 'filter', name: 'spray', ftype: 'bandpass', freq: 2500, Q: 0.6 },
    { id: 'sp-g', type: 'gain', name: 'spray', gain: 0 },
    { id: 'sp-e', type: 'env', name: 'spray', peak: 0.4, attack: 0.015, decay: 0.22, sustain: 0, delay: 0.01 },
    { id: 'pl-f', type: 'filter', name: 'plop', ftype: 'lowpass', freq: 300, Q: 0.9 },
    { id: 'pl-g', type: 'gain', name: 'plop', gain: 0 },
    { id: 'pl-e', type: 'env', name: 'plop', peak: 0.5, attack: 0.003, decay: 0.07, sustain: 0 },
    { id: 't-sl', type: 'math', name: 'tone→slap', mul: 120 },
    { id: 't-sp', type: 'math', name: 'tone→spray', mul: 500 },
    { id: 'out', type: 'out', name: 'output', gain: 0.68 },
  ], cables: [
    { from: 'tone', to: 't-sl' }, { from: 't-sl', to: 'sl-f', port: 'freq' }, { from: 'tone', to: 't-sp' }, { from: 't-sp', to: 'sp-f', port: 'freq' },
    { from: 'n', to: 'sl-f' }, { from: 'sl-f', to: 'sl-g' }, { from: 'sl-e', to: 'sl-g', port: 'gain' }, { from: 'sl-g', to: 'out' },
    { from: 'n', to: 'sp-f' }, { from: 'sp-f', to: 'sp-g' }, { from: 'sp-e', to: 'sp-g', port: 'gain' }, { from: 'sp-g', to: 'out' },
    { from: 'n', to: 'pl-f' }, { from: 'pl-f', to: 'pl-g' }, { from: 'pl-e', to: 'pl-g', port: 'gain' }, { from: 'pl-g', to: 'out' },
  ] },
  // ════════════════════════════════════════════════════════════════════════════════
  //  DINO — THE LAB'S DOORS (SLICE 1). SLIDES is Pi Nebula's 'DOOR — AIR' node for node (the game's maker's "chhhuuhhh"): with the
  //  power on, once as a door starts to open and once as it starts to shut. The other two are new: the same door with the
  //  power out, a heavy panel pushed along its track by hand. No motor and no tone, noise only: a RUMBLE (rollers under a heavy
  //  panel, bumping over the track), a SCRAPE (the panel's edge dragging, its chatter uneven), a soft STOP (a thump and a dull
  //  knock). PUSHED OPEN: it sticks and gives (a dull knock at once), gets going over 0.35 s, slows from 1.3 s and is stopped at
  //  1.5 s. PULLED SHUT: quicker, stopped at 1.25 s, its stop lower and a little heavier (the panel home in its frame).
  // ════════════════════════════════════════════════════════════════════════════════
  'DINO — DOOR SLIDES': { group: 'DOORS', project: 'dino', name: 'Door slides open or shut (power on)', kind: 'perc', dur: 0.8, nodes: [
    { id: 'n', type: 'noise', name: 'air', freq: 600, steps: 256, loopLen: 1, rate: 1, level: 1 },
    { id: 'ch-f', type: 'filter', name: 'ch', ftype: 'highpass', freq: 3500, Q: 0.7 },
    { id: 'ch-g', type: 'gain', name: 'ch', gain: 0 },
    { id: 'ch-e', type: 'env', name: 'ch', peak: 0.35, attack: 0.004, decay: 0.15, sustain: 0 },
    { id: 'hiss-f', type: 'filter', name: 'hiss', ftype: 'bandpass', freq: 2600, freqEnd: 500, glide: 0.7, Q: 1.1 },
    { id: 'hiss-g', type: 'gain', name: 'hiss', gain: 0 },
    { id: 'hiss-e', type: 'env', name: 'swell', peak: 1, attack: 0.07, attackCurve: 'lin', decay: 0.65, sustain: 0 },
    { id: 'puff-f', type: 'filter', name: 'breath', ftype: 'lowpass', freq: 900, Q: 0.6 },
    { id: 'puff-g', type: 'gain', name: 'breath', gain: 0 },
    { id: 'puff-e', type: 'env', name: 'breath', peak: 1, attack: 0.12, attackCurve: 'lin', decay: 0.6, sustain: 0 },
    { id: 'out', type: 'out', name: 'output', gain: 0.5 },
  ], cables: [
    { from: 'n', to: 'ch-f' }, { from: 'ch-f', to: 'ch-g' }, { from: 'ch-e', to: 'ch-g', port: 'gain' }, { from: 'ch-g', to: 'out' },
    { from: 'n', to: 'hiss-f' }, { from: 'hiss-f', to: 'hiss-g' }, { from: 'hiss-e', to: 'hiss-g', port: 'gain' }, { from: 'hiss-g', to: 'out' },
    { from: 'n', to: 'puff-f' }, { from: 'puff-f', to: 'puff-g' }, { from: 'puff-e', to: 'puff-g', port: 'gain' }, { from: 'puff-g', to: 'out' },
  ] },
  'DINO — DOOR PUSHED OPEN': { group: 'DOORS', project: 'dino', name: 'Door pushed open by hand (no power)', kind: 'perc', dur: 1.9, nodes: [
    { id: 'n', type: 'noise', name: 'noise', freq: 600, steps: 256, loopLen: 2.3, rate: 1, level: 1 },
    { id: 'ru-f', type: 'filter', name: 'rumble', ftype: 'bandpass', freq: 95, Q: 0.7 },
    { id: 'ru-g', type: 'gain', name: 'rumble', gain: 0 },
    { id: 'ru-e', type: 'env', name: 'panel rolling', peak: 1.5, attack: 0.35, attackCurve: 'lin', decay: 0.01, sustain: 1, hold: 1, release: 0.3 },
    { id: 'bump', type: 'noise', name: 'track bumps', freq: 17, steps: 1, loopLen: 2.4, rate: 1, level: 0.45 },
    { id: 'bump-f', type: 'filter', name: 'bumps rounded', ftype: 'lowpass', freq: 30, Q: 0.5 },
    { id: 'bump-g', type: 'gain', name: 'bumps', gain: 0.6 },
    { id: 'sc-f', type: 'filter', name: 'scrape', ftype: 'bandpass', freq: 620, freqPeak: 1150, attack: 0.6, freqEnd: 560, dur: 1.5, Q: 0.9 },
    { id: 'sc-g', type: 'gain', name: 'scrape', gain: 0 },
    { id: 'sc-e', type: 'env', name: 'edge dragging', peak: 0.34, attack: 0.28, attackCurve: 'lin', decay: 0.01, sustain: 1, hold: 1.06, release: 0.27 },
    { id: 'chat', type: 'noise', name: 'chatter', freq: 46, steps: 1, loopLen: 2.1, rate: 1, level: 0.5 },
    { id: 'chat-g', type: 'gain', name: 'chatter', gain: 0.5 },
    { id: 'st-f', type: 'filter', name: 'thump', ftype: 'lowpass', freq: 150, Q: 0.8 },
    { id: 'st-g', type: 'gain', name: 'thump', gain: 0 },
    { id: 'give', type: 'env', name: 'it gives', peak: 1.1, attack: 0.003, decay: 0.12, sustain: 0 },
    { id: 'stop', type: 'env', name: 'soft stop', peak: 3.8, attack: 0.006, decay: 0.2, sustain: 0, delay: 1.5 },
    { id: 'kn-f', type: 'filter', name: 'knock', ftype: 'bandpass', freq: 420, Q: 0.9 },
    { id: 'kn-g', type: 'gain', name: 'knock', gain: 0 },
    { id: 'give2', type: 'env', name: 'it gives', peak: 0.5, attack: 0.002, decay: 0.05, sustain: 0 },
    { id: 'stop2', type: 'env', name: 'soft stop', peak: 1.1, attack: 0.004, decay: 0.09, sustain: 0, delay: 1.5 },
    { id: 'dull', type: 'filter', name: 'heavy, dull', ftype: 'lowpass', freq: 2200, Q: 0.6 },
    { id: 'air', type: 'send', name: 'air', gain: 0.08 },
    { id: 'out', type: 'out', name: 'output', gain: 0.85 },
  ], cables: [
    { from: 'n', to: 'ru-f' }, { from: 'ru-f', to: 'ru-g' }, { from: 'ru-e', to: 'ru-g', port: 'gain' }, { from: 'ru-g', to: 'bump-g' }, { from: 'bump', to: 'bump-f' }, { from: 'bump-f', to: 'bump-g', port: 'gain' }, { from: 'bump-g', to: 'dull' },
    { from: 'n', to: 'sc-f' }, { from: 'sc-f', to: 'sc-g' }, { from: 'sc-e', to: 'sc-g', port: 'gain' }, { from: 'sc-g', to: 'chat-g' }, { from: 'chat', to: 'chat-g', port: 'gain' }, { from: 'chat-g', to: 'dull' },
    { from: 'n', to: 'st-f' }, { from: 'st-f', to: 'st-g' }, { from: 'give', to: 'st-g', port: 'gain' }, { from: 'stop', to: 'st-g', port: 'gain' }, { from: 'st-g', to: 'dull' },
    { from: 'n', to: 'kn-f' }, { from: 'kn-f', to: 'kn-g' }, { from: 'give2', to: 'kn-g', port: 'gain' }, { from: 'stop2', to: 'kn-g', port: 'gain' }, { from: 'kn-g', to: 'dull' },
    { from: 'dull', to: 'out' }, { from: 'dull', to: 'air' },
  ] },
  'DINO — DOOR PULLED SHUT': { group: 'DOORS', project: 'dino', name: 'Door pulled shut by hand (no power)', kind: 'perc', dur: 1.7, nodes: [
    { id: 'n', type: 'noise', name: 'noise', freq: 600, steps: 256, loopLen: 2.3, rate: 1, level: 1 },
    { id: 'ru-f', type: 'filter', name: 'rumble', ftype: 'bandpass', freq: 95, Q: 0.7 },
    { id: 'ru-g', type: 'gain', name: 'rumble', gain: 0 },
    { id: 'ru-e', type: 'env', name: 'panel rolling', peak: 1.6, attack: 0.25, attackCurve: 'lin', decay: 0.01, sustain: 1, hold: 0.87, release: 0.27 },
    { id: 'bump', type: 'noise', name: 'track bumps', freq: 20, steps: 1, loopLen: 2.4, rate: 1, level: 0.45 },
    { id: 'bump-f', type: 'filter', name: 'bumps rounded', ftype: 'lowpass', freq: 34, Q: 0.5 },
    { id: 'bump-g', type: 'gain', name: 'bumps', gain: 0.6 },
    { id: 'sc-f', type: 'filter', name: 'scrape', ftype: 'bandpass', freq: 700, freqPeak: 1250, attack: 0.5, freqEnd: 760, dur: 1.25, Q: 0.9 },
    { id: 'sc-g', type: 'gain', name: 'scrape', gain: 0 },
    { id: 'sc-e', type: 'env', name: 'edge dragging', peak: 0.34, attack: 0.2, attackCurve: 'lin', decay: 0.01, sustain: 1, hold: 0.92, release: 0.24 },
    { id: 'chat', type: 'noise', name: 'chatter', freq: 53, steps: 1, loopLen: 2.1, rate: 1, level: 0.5 },
    { id: 'chat-g', type: 'gain', name: 'chatter', gain: 0.5 },
    { id: 'st-f', type: 'filter', name: 'thump', ftype: 'lowpass', freq: 125, Q: 0.8 },
    { id: 'st-g', type: 'gain', name: 'thump', gain: 0 },
    { id: 'give', type: 'env', name: 'it gives', peak: 0.7, attack: 0.004, decay: 0.1, sustain: 0 },
    { id: 'stop', type: 'env', name: 'soft stop', peak: 5, attack: 0.005, decay: 0.26, sustain: 0, delay: 1.25 },
    { id: 'kn-f', type: 'filter', name: 'knock', ftype: 'bandpass', freq: 340, Q: 0.9 },
    { id: 'kn-g', type: 'gain', name: 'knock', gain: 0 },
    { id: 'give2', type: 'env', name: 'it gives', peak: 0.35, attack: 0.002, decay: 0.05, sustain: 0 },
    { id: 'stop2', type: 'env', name: 'soft stop', peak: 1.4, attack: 0.003, decay: 0.11, sustain: 0, delay: 1.25 },
    { id: 'dull', type: 'filter', name: 'heavy, dull', ftype: 'lowpass', freq: 2200, Q: 0.6 },
    { id: 'air', type: 'send', name: 'air', gain: 0.08 },
    { id: 'out', type: 'out', name: 'output', gain: 0.85 },
  ], cables: [
    { from: 'n', to: 'ru-f' }, { from: 'ru-f', to: 'ru-g' }, { from: 'ru-e', to: 'ru-g', port: 'gain' }, { from: 'ru-g', to: 'bump-g' }, { from: 'bump', to: 'bump-f' }, { from: 'bump-f', to: 'bump-g', port: 'gain' }, { from: 'bump-g', to: 'dull' },
    { from: 'n', to: 'sc-f' }, { from: 'sc-f', to: 'sc-g' }, { from: 'sc-e', to: 'sc-g', port: 'gain' }, { from: 'sc-g', to: 'chat-g' }, { from: 'chat', to: 'chat-g', port: 'gain' }, { from: 'chat-g', to: 'dull' },
    { from: 'n', to: 'st-f' }, { from: 'st-f', to: 'st-g' }, { from: 'give', to: 'st-g', port: 'gain' }, { from: 'stop', to: 'st-g', port: 'gain' }, { from: 'st-g', to: 'dull' },
    { from: 'n', to: 'kn-f' }, { from: 'kn-f', to: 'kn-g' }, { from: 'give2', to: 'kn-g', port: 'gain' }, { from: 'stop2', to: 'kn-g', port: 'gain' }, { from: 'kn-g', to: 'dull' },
    { from: 'dull', to: 'out' }, { from: 'dull', to: 'air' },
  ] },

  // ════════════════════════════════════════════════════════════════════════════════
  //  DINO — THE EXPERIMENT (SLICE 1), heard at the control room's window. Three patches, each started on its own frame:
  //  CHARGE  the machine charging up: an electrical hum climbing an octave and thickening (a second and a third layer come in, the
  //          filter opens, its throb quickens from 5 to 26 a second), with rushing air rising over it. It climbs for 5 s, the
  //          lab's own wait at the window (labs/wormhole/plan.js `look`), then holds at the top until the game stops it (at the
  //          flash: stop(0.005), gone in a few hundredths of a second), so a flash that comes a little late leaves no hole. `dur`
  //          is only its last guard.
  //  FLASH   one hard crack of noise and a deep thump under it, everything shut off dead a third of a second in. No echo.
  //  POWER FAILS   the breaker lets go at once, everything that hummed runs down and stops (the hum falling and dulling over
  //          2.4 s, a heavier wheel slowing under it for 3.2, the air sinking away), four more relays letting go as it does;
  //          quiet by 3.5 s, inside the 5 s the walk waits in the dark.
  // ════════════════════════════════════════════════════════════════════════════════
  'DINO — EXPERIMENT CHARGE': { group: 'EXPERIMENT', project: 'dino', name: 'Experiment: the machine charges up', kind: 'mech', dur: 12, nodes: [
    { id: 'rise', type: 'env', name: 'the climb (5 s)', peak: 1, attack: 5, attackCurve: 'lin', decay: 0.01, sustain: 1, release: 0.02 },
    { id: 'a-osc', type: 'osc', name: 'hum', wave: 'sawtooth', freq: 55, freqMod: 57, level: 1 },
    { id: 'a-g', type: 'gain', name: 'hum', gain: 0 },
    { id: 'a-e', type: 'env', name: 'hum, at once', peak: 0.42, floor: 0.06, attack: 5, decay: 0.01, sustain: 1, release: 0.02 },
    { id: 'b-osc', type: 'osc', name: 'second layer', wave: 'sawtooth', freq: 110.6, freqMod: 115, voices: 2, detune: 9, level: 0.6 },
    { id: 'b-g', type: 'gain', name: 'second layer', gain: 0 },
    { id: 'b-e', type: 'env', name: 'comes in from 1 s', peak: 0.42, floor: 0.01, attack: 4, decay: 0.01, sustain: 1, delay: 1, release: 0.02 },
    { id: 'c-osc', type: 'osc', name: 'buzz', wave: 'square', freq: 166, freqMod: 172, voices: 2, detune: 14, level: 0.6 },
    { id: 'c-g', type: 'gain', name: 'buzz', gain: 0 },
    { id: 'c-e', type: 'env', name: 'comes in from 2.5 s', peak: 0.3, floor: 0.01, attack: 2.5, decay: 0.01, sustain: 1, delay: 2.5, release: 0.02 },
    { id: 'th-osc', type: 'osc', name: 'throb', wave: 'sine', freq: 5, freqMod: 21, level: 0.28 },
    { id: 'throb', type: 'gain', name: 'throb', gain: 0.72 },
    { id: 'thick', type: 'shaper', name: 'thickens', grit: 0.25 },
    { id: 'op-m', type: 'math', name: 'climb→filter', mul: 2700 },
    { id: 'open', type: 'filter', name: 'opens', ftype: 'lowpass', freq: 450, Q: 0.8 },
    { id: 'n', type: 'noise', name: 'air', freq: 600, steps: 256, loopLen: 2.5, rate: 1, level: 1 },
    { id: 'air-m', type: 'math', name: 'climb→air', mul: 2500 },
    { id: 'air-f', type: 'filter', name: 'air', ftype: 'bandpass', freq: 450, Q: 0.8 },
    { id: 'air-g', type: 'gain', name: 'air', gain: 0 },
    { id: 'air-e', type: 'env', name: 'air, at once', peak: 0.26, floor: 0.025, attack: 5, decay: 0.01, sustain: 1, release: 0.02 },
    { id: 'hi-f', type: 'filter', name: 'fizz', ftype: 'highpass', freq: 4500, Q: 0.6 },
    { id: 'hi-g', type: 'gain', name: 'fizz', gain: 0 },
    { id: 'hi-e', type: 'env', name: 'the last 2 s', peak: 0.06, floor: 0.003, attack: 2, decay: 0.01, sustain: 1, delay: 3, release: 0.02 },
    { id: 'out', type: 'out', name: 'output', gain: 0.9 },
  ], cables: [
    { from: 'rise', to: 'a-osc', port: 'freq' }, { from: 'rise', to: 'b-osc', port: 'freq' }, { from: 'rise', to: 'c-osc', port: 'freq' }, { from: 'rise', to: 'th-osc', port: 'freq' },
    { from: 'a-osc', to: 'a-g' }, { from: 'a-e', to: 'a-g', port: 'gain' }, { from: 'a-g', to: 'thick' },
    { from: 'b-osc', to: 'b-g' }, { from: 'b-e', to: 'b-g', port: 'gain' }, { from: 'b-g', to: 'thick' },
    { from: 'c-osc', to: 'c-g' }, { from: 'c-e', to: 'c-g', port: 'gain' }, { from: 'c-g', to: 'thick' },
    { from: 'thick', to: 'open' }, { from: 'rise', to: 'op-m' }, { from: 'op-m', to: 'open', port: 'freq' }, { from: 'open', to: 'throb' }, { from: 'th-osc', to: 'throb', port: 'gain' }, { from: 'throb', to: 'out' },
    { from: 'n', to: 'air-f' }, { from: 'rise', to: 'air-m' }, { from: 'air-m', to: 'air-f', port: 'freq' }, { from: 'air-f', to: 'air-g' }, { from: 'air-e', to: 'air-g', port: 'gain' }, { from: 'air-g', to: 'out' },
    { from: 'n', to: 'hi-f' }, { from: 'hi-f', to: 'hi-g' }, { from: 'hi-e', to: 'hi-g', port: 'gain' }, { from: 'hi-g', to: 'out' },
  ] },
  'DINO — EXPERIMENT FLASH': { group: 'EXPERIMENT', project: 'dino', name: 'Experiment: the flash (crack and thump, cut dead)', kind: 'perc', dur: 0.4, nodes: [
    { id: 'n', type: 'noise', name: 'crack', freq: 600, steps: 256, loopLen: 1, rate: 1, level: 1 },
    { id: 'cr-f', type: 'filter', name: 'crack', ftype: 'highpass', freq: 500, Q: 0.7 },
    { id: 'cr-g', type: 'gain', name: 'crack', gain: 0 },
    { id: 'cr-e', type: 'env', name: 'hard crack', peak: 1.6, floor: 0.003, attack: 0, decay: 0.24, sustain: 0 },
    { id: 'hard', type: 'shaper', name: 'hard', grit: 0.6 },
    { id: 'cr-l', type: 'gain', name: 'crack, how much', gain: 1.9 },
    { id: 'ln', type: 'noise', name: 'deep noise', freq: 110, steps: 2, loopLen: 1, rate: 1, level: 1 },
    { id: 'th-f', type: 'filter', name: 'deep thump', ftype: 'lowpass', freq: 90, Q: 1.1 },
    { id: 'th-g', type: 'gain', name: 'deep thump', gain: 0 },
    { id: 'th-e', type: 'env', name: 'deep thump', peak: 0.62, floor: 0.05, attack: 0.004, decay: 0.45, sustain: 0 },
    { id: 'cut', type: 'env', name: 'cut dead at 0.33 s', peak: 1, attack: 0, decay: 0.002, sustain: 1, hold: 0.33, release: 0.002 },
    { id: 'gate', type: 'gain', name: 'cut dead', gain: 0 },
    { id: 'out', type: 'out', name: 'output', gain: 0.68 },
  ], cables: [
    { from: 'n', to: 'cr-f' }, { from: 'cr-f', to: 'cr-g' }, { from: 'cr-e', to: 'cr-g', port: 'gain' }, { from: 'cr-g', to: 'hard' }, { from: 'hard', to: 'cr-l' }, { from: 'cr-l', to: 'gate' },
    { from: 'ln', to: 'th-f' }, { from: 'th-f', to: 'th-g' }, { from: 'th-e', to: 'th-g', port: 'gain' }, { from: 'th-g', to: 'gate' },
    { from: 'cut', to: 'gate', port: 'gain' }, { from: 'gate', to: 'out' },
  ] },
  'DINO — EXPERIMENT POWER FAILS': { group: 'EXPERIMENT', project: 'dino', name: 'Experiment: the power fails', kind: 'mech', dur: 3.5, nodes: [
    { id: 'down', type: 'env', name: 'running down (2.4 s)', peak: 1, attack: 2.4, attackCurve: 'lin', decay: 0.01, sustain: 1, hold: 0.2, release: 0.1 },
    { id: 'a-osc', type: 'osc', name: 'hum', wave: 'sawtooth', freq: 112, freqMod: -84, voices: 2, detune: 8, level: 0.5 },
    { id: 'b-osc', type: 'osc', name: 'its second layer', wave: 'sawtooth', freq: 225, freqMod: -170, level: 0.35 },
    { id: 'a-g', type: 'gain', name: 'hum', gain: 0 },
    { id: 'a-e', type: 'env', name: 'hum dies', peak: 0.95, attack: 0, decay: 2.4, sustain: 0, floor: 0.008 },
    { id: 'a-f', type: 'filter', name: 'dulls', ftype: 'lowpass', freq: 2000, freqEnd: 130, glide: 2.2, Q: 0.7 },
    { id: 'slow', type: 'env', name: 'wheel slowing (3.2 s)', peak: 1, attack: 3.2, attackCurve: 'lin', decay: 0.01, sustain: 1, hold: 0.05, release: 0.1 },
    { id: 'w-osc', type: 'osc', name: 'heavy wheel', wave: 'triangle', freq: 84, freqMod: -56, voices: 2, detune: 10, level: 0.5 },
    { id: 'w-lfo', type: 'osc', name: 'its turning', wave: 'sine', freq: 17, freqMod: -14.5, level: 0.45 },
    { id: 'w-n', type: 'noise', name: 'its bearing', freq: 90, steps: 8, loopLen: 2.3, rate: 1, level: 0.35 },
    { id: 'w-f', type: 'filter', name: 'wheel', ftype: 'lowpass', freq: 520, freqEnd: 170, glide: 3, Q: 0.7 },
    { id: 'w-t', type: 'gain', name: 'its turning', gain: 0.55 },
    { id: 'w-g', type: 'gain', name: 'wheel', gain: 0 },
    { id: 'w-e', type: 'env', name: 'wheel dies', peak: 0.5, attack: 0, decay: 3.3, sustain: 0, floor: 0.01 },
    { id: 'n', type: 'noise', name: 'noise', freq: 600, steps: 256, loopLen: 2.5, rate: 1, level: 1 },
    { id: 'air-f', type: 'filter', name: 'air sinks', ftype: 'bandpass', freq: 2600, freqEnd: 200, glide: 2.6, Q: 0.8 },
    { id: 'air-g', type: 'gain', name: 'air', gain: 0 },
    { id: 'air-e', type: 'env', name: 'air dies', peak: 0.26, attack: 0, decay: 2.9, sustain: 0, floor: 0.004 },
    { id: 'ck-f', type: 'filter', name: 'relay clack', ftype: 'bandpass', freq: 1500, Q: 0.9 },
    { id: 'ck-g', type: 'gain', name: 'relay clack', gain: 0 },
    { id: 'r1', type: 'env', name: 'the breaker', peak: 2.2, attack: 0.001, decay: 0.05, sustain: 0 },
    { id: 'r2', type: 'env', name: 'relay 2', peak: 1.7, attack: 0.001, decay: 0.03, sustain: 0, delay: 0.42 },
    { id: 'r3', type: 'env', name: 'relay 3', peak: 1.2, attack: 0.001, decay: 0.025, sustain: 0, delay: 0.55 },
    { id: 'r4', type: 'env', name: 'relay 4', peak: 1.1, attack: 0.001, decay: 0.03, sustain: 0, delay: 1.38 },
    { id: 'r5', type: 'env', name: 'the last relay', peak: 1.1, attack: 0.001, decay: 0.035, sustain: 0, delay: 2.75 },
    { id: 'tk-f', type: 'filter', name: 'relay thunk', ftype: 'lowpass', freq: 240, Q: 0.9 },
    { id: 'tk-g', type: 'gain', name: 'relay thunk', gain: 0 },
    { id: 't1', type: 'env', name: 'the breaker', peak: 1.5, attack: 0.002, decay: 0.14, sustain: 0 },
    { id: 't2', type: 'env', name: 'relay 2', peak: 1.6, attack: 0.002, decay: 0.06, sustain: 0, delay: 0.42 },
    { id: 't4', type: 'env', name: 'relay 4', peak: 1.2, attack: 0.002, decay: 0.07, sustain: 0, delay: 1.38 },
    { id: 't5', type: 'env', name: 'the last relay', peak: 1.6, attack: 0.002, decay: 0.09, sustain: 0, delay: 2.75 },
    { id: 'air', type: 'send', name: 'air', gain: 0.05 },
    { id: 'sum', type: 'gain', name: 'all of it', gain: 1 },
    { id: 'out', type: 'out', name: 'output', gain: 0.42 },
  ], cables: [
    { from: 'down', to: 'a-osc', port: 'freq' }, { from: 'down', to: 'b-osc', port: 'freq' }, { from: 'a-osc', to: 'a-g' }, { from: 'b-osc', to: 'a-g' }, { from: 'a-e', to: 'a-g', port: 'gain' }, { from: 'a-g', to: 'a-f' }, { from: 'a-f', to: 'sum' },
    { from: 'slow', to: 'w-osc', port: 'freq' }, { from: 'slow', to: 'w-lfo', port: 'freq' }, { from: 'w-osc', to: 'w-f' }, { from: 'w-n', to: 'w-f' }, { from: 'w-f', to: 'w-t' }, { from: 'w-lfo', to: 'w-t', port: 'gain' }, { from: 'w-t', to: 'w-g' }, { from: 'w-e', to: 'w-g', port: 'gain' }, { from: 'w-g', to: 'sum' },
    { from: 'n', to: 'air-f' }, { from: 'air-f', to: 'air-g' }, { from: 'air-e', to: 'air-g', port: 'gain' }, { from: 'air-g', to: 'sum' },
    { from: 'n', to: 'ck-f' }, { from: 'ck-f', to: 'ck-g' }, { from: 'r1', to: 'ck-g', port: 'gain' }, { from: 'r2', to: 'ck-g', port: 'gain' }, { from: 'r3', to: 'ck-g', port: 'gain' }, { from: 'r4', to: 'ck-g', port: 'gain' }, { from: 'r5', to: 'ck-g', port: 'gain' }, { from: 'ck-g', to: 'sum' },
    { from: 'n', to: 'tk-f' }, { from: 'tk-f', to: 'tk-g' }, { from: 't1', to: 'tk-g', port: 'gain' }, { from: 't2', to: 'tk-g', port: 'gain' }, { from: 't4', to: 'tk-g', port: 'gain' }, { from: 't5', to: 'tk-g', port: 'gain' }, { from: 'tk-g', to: 'sum' },
    { from: 'sum', to: 'out' }, { from: 'sum', to: 'air' },
  ] },
  // ════════════════════════════════════════════════════════════════════════════════
  //  DINO — THE ISLAND'S AIR (SLICE 1): two quiet beds that play until the game stops them (no envelope: a drone, as the
  //  engines). No birds, no music, no note: everything is filtered noise.
  //    DAY    wind in leaves (a low body, and the leaves' rustle over it, both rising and falling with slow gusts, the leaves
  //           shivering), and three far-off banks of insects, each swelling and fading on its own
  //    NIGHT  a little wind (the same, lower and duller), and night insects: a far, even trill under everything, two crickets
  //           that chirp each at its own wandering pace, a dry rasp now and then
  //  WITHOUT A HEARD LOOP: the noise comes from two long rolls (11.3 and 7.9 s) whose speed drifts a few hundredths up and down,
  //  so a roll never comes round at the same moment twice; the leaves' shiver is one roll's slow part times the other's, which
  //  repeats with neither; every swell is two or three slow waves of unlike lengths (14 to 60 s)
  //  added together, which do not line up again for hours. The chirps' pace is itself moved by slow waves: never in step.
  //  How a swell is made: slow oscs (level = how deep) into a gain's plug, over the gain's own middle. How a chirp is cut: the
  //  same slow osc opens and shuts three or four gains in a row (more of them: shorter chirps, longer gaps), soft-edged.
  // ════════════════════════════════════════════════════════════════════════════════
  'DINO — AIR DAY': { group: 'ISLAND AIR', project: 'dino', name: 'Island air, day (wind in leaves, insects)', kind: 'engine', dur: 20, nodes: [
    { id: 'n1', type: 'noise', name: 'roll one', freq: 200, steps: 256, loopLen: 11.3, rate: 1, level: 1 },
    { id: 'n2', type: 'noise', name: 'roll two', freq: 200, steps: 256, loopLen: 7.9, rate: 1, level: 1 },
    { id: 'd1', type: 'osc', name: 'drift one', wave: 'sine', freq: 0.071, level: 0.03 },
    { id: 'd2', type: 'osc', name: 'drift two', wave: 'sine', freq: 0.053, level: 0.04 },
    // the gusts
    { id: 'g1', type: 'osc', name: 'gust, slow', wave: 'sine', freq: 0.041, level: 0.32 },
    { id: 'g2', type: 'osc', name: 'gust, middling', wave: 'sine', freq: 0.067, level: -0.22 },
    { id: 'g3', type: 'osc', name: 'gust, quick', wave: 'sine', freq: 0.139, freqMod: 0.1, level: 0.16 },
    { id: 'gust', type: 'math', name: 'gusts', mul: 1 },
    // the wind's low body
    { id: 'wb-f', type: 'filter', name: 'wind body', ftype: 'lowpass', freq: 380, Q: 0.3 },
    { id: 'wb-h', type: 'filter', name: 'no rumble', ftype: 'highpass', freq: 110, Q: 0.5 },
    { id: 'wb-g', type: 'gain', name: 'wind body', gain: 1 },
    { id: 'wb-l', type: 'gain', name: 'how much', gain: 0.55 },
    // the leaves
    { id: 'lv-f', type: 'filter', name: 'leaves', ftype: 'bandpass', freq: 900, Q: 0.3 },
    { id: 'lv-g', type: 'gain', name: 'leaves', gain: 1 },
    { id: 'fl-f', type: 'filter', name: 'shiver, from roll one', ftype: 'lowpass', freq: 5, Q: 0.5 },
    { id: 'fl-m', type: 'math', name: 'shiver', mul: 45 },
    { id: 'fk-f', type: 'filter', name: 'shiver, from roll two', ftype: 'lowpass', freq: 5, Q: 0.5 },
    { id: 'fk-m', type: 'math', name: 'shiver', mul: 45 },
    { id: 'fl-x', type: 'gain', name: 'one times the other', gain: 0 },
    { id: 'lv-s', type: 'gain', name: 'shivering', gain: 0.8 },
    { id: 'lv-l', type: 'gain', name: 'how much', gain: 0.26 },
    { id: 'lb-f', type: 'filter', name: 'leaves, bright', ftype: 'bandpass', freq: 3300, Q: 0.5 },
    { id: 'lb-g', type: 'gain', name: 'bright, at a gust', gain: 0.55 },
    { id: 'lb-l', type: 'gain', name: 'how much', gain: 0.16 },
    // insects one: a far bank, a dry buzz
    { id: 'i1-f', type: 'filter', name: 'insects one', ftype: 'bandpass', freq: 4900, Q: 3.5 },
    { id: 'i1-b', type: 'osc', name: 'its buzz', wave: 'sawtooth', freq: 87, freqMod: 6, level: 0.5 },
    { id: 'i1-a', type: 'gain', name: 'buzzing', gain: 0.5 },
    { id: 'i1-s1', type: 'osc', name: 'swell', wave: 'sine', freq: 0.031, level: 0.4 },
    { id: 'i1-s2', type: 'osc', name: 'swell', wave: 'sine', freq: 0.083, level: 0.22 },
    { id: 'i1-g', type: 'gain', name: 'swelling', gain: 0.66 },
    { id: 'i1-l', type: 'gain', name: 'how much', gain: 0.5 },
    // insects two: higher, a quick even pulse
    { id: 'i2-f', type: 'filter', name: 'insects two', ftype: 'bandpass', freq: 6900, Q: 4 },
    { id: 'i2-b', type: 'osc', name: 'its pulse', wave: 'triangle', freq: 14.3, freqMod: 1.6, level: 0.5 },
    { id: 'i2-a', type: 'gain', name: 'pulsing', gain: 0.5 },
    { id: 'i2-s1', type: 'osc', name: 'swell', wave: 'sine', freq: 0.023, level: -0.45 },
    { id: 'i2-s2', type: 'osc', name: 'swell', wave: 'sine', freq: 0.059, level: 0.3 },
    { id: 'i2-g', type: 'gain', name: 'swelling', gain: 0.76 },
    { id: 'i2-l', type: 'gain', name: 'how much', gain: 0.42 },
    // insects three: nearer, a short dry buzz every second or two
    { id: 'i3-f', type: 'filter', name: 'insects three', ftype: 'bandpass', freq: 4100, Q: 2.4 },
    { id: 'i3-b', type: 'osc', name: 'its rasp', wave: 'sawtooth', freq: 43, level: 0.6 },
    { id: 'i3-a', type: 'gain', name: 'rasping', gain: 0.4 },
    { id: 'i3-c', type: 'osc', name: 'its pace', wave: 'sine', freq: 0.62, freqMod: 0.5, level: 0.5 },
    { id: 'i3-o1', type: 'gain', name: 'buzz, then not', gain: 0.5 },
    { id: 'i3-o2', type: 'gain', name: 'buzz, then not (x2)', gain: 0.5 },
    { id: 'i3-o3', type: 'gain', name: 'buzz, then not (x3)', gain: 0.5 },
    { id: 'i3-p', type: 'osc', name: 'a few together', wave: 'sine', freq: 0.097, level: 0.5 },
    { id: 'i3-p1', type: 'gain', name: 'a few, then a rest', gain: 0.5 },
    { id: 'i3-p2', type: 'gain', name: 'a few, then a rest (x2)', gain: 0.5 },
    { id: 'i3-s1', type: 'osc', name: 'swell', wave: 'sine', freq: 0.019, level: 0.5 },
    { id: 'i3-g', type: 'gain', name: 'swelling', gain: 0.5 },
    { id: 'i3-l', type: 'gain', name: 'how much', gain: 0.62 },
    { id: 'air', type: 'send', name: 'air', gain: 0.015 },
    { id: 'sum', type: 'gain', name: 'all of it', gain: 1 },
    { id: 'out', type: 'out', name: 'output', gain: 0.05 },
  ], cables: [
    { from: 'd1', to: 'n1', port: 'rate' }, { from: 'd2', to: 'n2', port: 'rate' },
    { from: 'g1', to: 'gust' }, { from: 'g2', to: 'gust' }, { from: 'g3', to: 'gust' }, { from: 'g1', to: 'g3', port: 'freq' },
    { from: 'n1', to: 'wb-f' }, { from: 'wb-f', to: 'wb-h' }, { from: 'wb-h', to: 'wb-g' }, { from: 'gust', to: 'wb-g', port: 'gain' }, { from: 'wb-g', to: 'wb-l' }, { from: 'wb-l', to: 'sum' },
    { from: 'n2', to: 'lv-f' }, { from: 'lv-f', to: 'lv-g' }, { from: 'gust', to: 'lv-g', port: 'gain' }, { from: 'n1', to: 'fl-f' }, { from: 'fl-f', to: 'fl-m' }, { from: 'fl-m', to: 'fl-x' }, { from: 'n2', to: 'fk-f' }, { from: 'fk-f', to: 'fk-m' }, { from: 'fk-m', to: 'fl-x', port: 'gain' }, { from: 'fl-x', to: 'lv-s', port: 'gain' }, { from: 'lv-g', to: 'lv-s' }, { from: 'lv-s', to: 'lv-l' }, { from: 'lv-l', to: 'sum' },
    { from: 'n2', to: 'lb-f' }, { from: 'lb-f', to: 'lb-g' }, { from: 'gust', to: 'lb-g', port: 'gain' }, { from: 'lb-g', to: 'lb-l' }, { from: 'lb-l', to: 'lv-s' },
    { from: 'n1', to: 'i1-f' }, { from: 'i1-f', to: 'i1-a' }, { from: 'i1-s2', to: 'i1-b', port: 'freq' }, { from: 'i1-b', to: 'i1-a', port: 'gain' }, { from: 'i1-a', to: 'i1-g' }, { from: 'i1-s1', to: 'i1-g', port: 'gain' }, { from: 'i1-s2', to: 'i1-g', port: 'gain' }, { from: 'i1-g', to: 'i1-l' }, { from: 'i1-l', to: 'sum' },
    { from: 'n2', to: 'i2-f' }, { from: 'i2-f', to: 'i2-a' }, { from: 'i2-s2', to: 'i2-b', port: 'freq' }, { from: 'i2-b', to: 'i2-a', port: 'gain' }, { from: 'i2-a', to: 'i2-g' }, { from: 'i2-s1', to: 'i2-g', port: 'gain' }, { from: 'i2-s2', to: 'i2-g', port: 'gain' }, { from: 'i2-g', to: 'i2-l' }, { from: 'i2-l', to: 'sum' },
    { from: 'n1', to: 'i3-f' }, { from: 'i3-f', to: 'i3-a' }, { from: 'i3-b', to: 'i3-a', port: 'gain' }, { from: 'g3', to: 'i3-c', port: 'freq' }, { from: 'i3-c', to: 'i3-o1', port: 'gain' }, { from: 'i3-c', to: 'i3-o2', port: 'gain' }, { from: 'i3-c', to: 'i3-o3', port: 'gain' }, { from: 'i3-a', to: 'i3-o1' }, { from: 'i3-o1', to: 'i3-o2' }, { from: 'i3-o2', to: 'i3-o3' }, { from: 'i3-o3', to: 'i3-p1' }, { from: 'i3-p', to: 'i3-p1', port: 'gain' }, { from: 'i3-p1', to: 'i3-p2' }, { from: 'i3-p', to: 'i3-p2', port: 'gain' }, { from: 'i3-p2', to: 'i3-g' }, { from: 'i3-s1', to: 'i3-g', port: 'gain' }, { from: 'i3-g', to: 'i3-l' }, { from: 'i3-l', to: 'sum' },
    { from: 'sum', to: 'out' }, { from: 'sum', to: 'air' },
  ] },
  'DINO — AIR NIGHT': { group: 'ISLAND AIR', project: 'dino', name: 'Island air, night (night insects, a little wind)', kind: 'engine', dur: 20, nodes: [
    { id: 'n1', type: 'noise', name: 'roll one', freq: 200, steps: 256, loopLen: 11.3, rate: 1, level: 1 },
    { id: 'n2', type: 'noise', name: 'roll two', freq: 200, steps: 256, loopLen: 7.9, rate: 1, level: 1 },
    { id: 'd1', type: 'osc', name: 'drift one', wave: 'sine', freq: 0.061, level: 0.03 },
    { id: 'd2', type: 'osc', name: 'drift two', wave: 'sine', freq: 0.047, level: 0.04 },
    // a little wind
    { id: 'g1', type: 'osc', name: 'gust, slow', wave: 'sine', freq: 0.033, level: 0.32 },
    { id: 'g2', type: 'osc', name: 'gust, middling', wave: 'sine', freq: 0.057, level: -0.24 },
    { id: 'g3', type: 'osc', name: 'gust, quick', wave: 'sine', freq: 0.113, level: 0.16 },
    { id: 'gust', type: 'math', name: 'gusts', mul: 1 },
    { id: 'wb-f', type: 'filter', name: 'wind body', ftype: 'lowpass', freq: 300, Q: 0.3 },
    { id: 'wb-h', type: 'filter', name: 'no rumble', ftype: 'highpass', freq: 110, Q: 0.5 },
    { id: 'wb-g', type: 'gain', name: 'wind body', gain: 1 },
    { id: 'wb-l', type: 'gain', name: 'how much', gain: 0.38 },
    { id: 'lv-f', type: 'filter', name: 'leaves', ftype: 'bandpass', freq: 1500, Q: 0.4 },
    { id: 'lv-g', type: 'gain', name: 'leaves', gain: 1 },
    { id: 'lv-l', type: 'gain', name: 'how much', gain: 0.08 },
    // the far trill, under everything
    { id: 't-f', type: 'filter', name: 'far trill', ftype: 'bandpass', freq: 4700, Q: 4 },
    { id: 't-b', type: 'osc', name: 'its pulse', wave: 'triangle', freq: 41, freqMod: 5, level: 0.4 },
    { id: 't-a', type: 'gain', name: 'pulsing', gain: 0.6 },
    { id: 't-s', type: 'osc', name: 'swell', wave: 'sine', freq: 0.043, level: 0.25 },
    { id: 't-g', type: 'gain', name: 'swelling', gain: 0.75 },
    { id: 't-l', type: 'gain', name: 'how much', gain: 0.34 },
    // cricket one
    { id: 'c1-f', type: 'filter', name: 'cricket one', ftype: 'bandpass', freq: 4150, Q: 6 },
    { id: 'c1-b', type: 'osc', name: 'its strokes', wave: 'triangle', freq: 29, level: 0.55 },
    { id: 'c1-a', type: 'gain', name: 'strokes', gain: 0.45 },
    { id: 'c1-w', type: 'osc', name: 'its pace wanders', wave: 'sine', freq: 0.21, freqMod: 0.3, level: 0.34 },
    { id: 'c1-c', type: 'osc', name: 'its chirps', wave: 'sine', freq: 1.9, freqMod: 1, level: 0.5 },
    { id: 'c1-o1', type: 'gain', name: 'chirp, then not', gain: 0.5 },
    { id: 'c1-o2', type: 'gain', name: 'chirp, then not (x2)', gain: 0.5 },
    { id: 'c1-o3', type: 'gain', name: 'chirp, then not (x3)', gain: 0.5 },
    { id: 'c1-s1', type: 'osc', name: 'swell', wave: 'sine', freq: 0.027, level: 0.42 },
    { id: 'c1-s2', type: 'osc', name: 'swell', wave: 'sine', freq: 0.071, level: 0.2 },
    { id: 'c1-g', type: 'gain', name: 'swelling', gain: 0.62 },
    { id: 'c1-l', type: 'gain', name: 'how much', gain: 0.95 },
    // cricket two: lower, slower, further
    { id: 'c2-f', type: 'filter', name: 'cricket two', ftype: 'bandpass', freq: 3350, Q: 6 },
    { id: 'c2-b', type: 'osc', name: 'its strokes', wave: 'triangle', freq: 23, level: 0.55 },
    { id: 'c2-a', type: 'gain', name: 'strokes', gain: 0.45 },
    { id: 'c2-w', type: 'osc', name: 'its pace wanders', wave: 'sine', freq: 0.17, freqMod: 0.25, level: -0.3 },
    { id: 'c2-c', type: 'osc', name: 'its chirps', wave: 'sine', freq: 1.27, freqMod: 1, level: -0.5 },
    { id: 'c2-o1', type: 'gain', name: 'chirp, then not', gain: 0.5 },
    { id: 'c2-o2', type: 'gain', name: 'chirp, then not (x2)', gain: 0.5 },
    { id: 'c2-o3', type: 'gain', name: 'chirp, then not (x3)', gain: 0.5 },
    { id: 'c2-s1', type: 'osc', name: 'swell', wave: 'sine', freq: 0.021, level: -0.4 },
    { id: 'c2-s2', type: 'osc', name: 'swell', wave: 'sine', freq: 0.063, level: 0.22 },
    { id: 'c2-g', type: 'gain', name: 'swelling', gain: 0.62 },
    { id: 'c2-l', type: 'gain', name: 'how much', gain: 0.75 },
    // the dry rasp, now and then
    { id: 'r-f', type: 'filter', name: 'dry rasp', ftype: 'bandpass', freq: 6600, Q: 1.8 },
    { id: 'r-b', type: 'osc', name: 'its teeth', wave: 'sawtooth', freq: 58, level: 0.55 },
    { id: 'r-a', type: 'gain', name: 'teeth', gain: 0.45 },
    { id: 'r-c', type: 'osc', name: 'its pace', wave: 'sine', freq: 0.83, freqMod: 0.6, level: 0.5 },
    { id: 'r-o1', type: 'gain', name: 'rasp, then not', gain: 0.5 },
    { id: 'r-o2', type: 'gain', name: 'rasp, then not (x2)', gain: 0.5 },
    { id: 'r-o3', type: 'gain', name: 'rasp, then not (x3)', gain: 0.5 },
    { id: 'r-o4', type: 'gain', name: 'rasp, then not (x4)', gain: 0.5 },
    { id: 'r-p', type: 'osc', name: 'a few together', wave: 'sine', freq: 0.077, level: 0.5 },
    { id: 'r-p1', type: 'gain', name: 'a few, then a rest', gain: 0.5 },
    { id: 'r-p2', type: 'gain', name: 'a few, then a rest (x2)', gain: 0.5 },
    { id: 'r-s1', type: 'osc', name: 'swell', wave: 'sine', freq: 0.017, level: 0.5 },
    { id: 'r-g', type: 'gain', name: 'swelling', gain: 0.5 },
    { id: 'r-l', type: 'gain', name: 'how much', gain: 0.5 },
    { id: 'air', type: 'send', name: 'air', gain: 0.025 },
    { id: 'sum', type: 'gain', name: 'all of it', gain: 1 },
    { id: 'out', type: 'out', name: 'output', gain: 0.07 },
  ], cables: [
    { from: 'd1', to: 'n1', port: 'rate' }, { from: 'd2', to: 'n2', port: 'rate' },
    { from: 'g1', to: 'gust' }, { from: 'g2', to: 'gust' }, { from: 'g3', to: 'gust' },
    { from: 'n1', to: 'wb-f' }, { from: 'wb-f', to: 'wb-h' }, { from: 'wb-h', to: 'wb-g' }, { from: 'gust', to: 'wb-g', port: 'gain' }, { from: 'wb-g', to: 'wb-l' }, { from: 'wb-l', to: 'sum' },
    { from: 'n2', to: 'lv-f' }, { from: 'lv-f', to: 'lv-g' }, { from: 'gust', to: 'lv-g', port: 'gain' }, { from: 'lv-g', to: 'lv-l' }, { from: 'lv-l', to: 'sum' },
    { from: 'n2', to: 't-f' }, { from: 't-f', to: 't-a' }, { from: 't-s', to: 't-b', port: 'freq' }, { from: 't-b', to: 't-a', port: 'gain' }, { from: 't-a', to: 't-g' }, { from: 't-s', to: 't-g', port: 'gain' }, { from: 't-g', to: 't-l' }, { from: 't-l', to: 'sum' },
    { from: 'n1', to: 'c1-f' }, { from: 'c1-f', to: 'c1-a' }, { from: 'c1-b', to: 'c1-a', port: 'gain' }, { from: 'c1-w', to: 'c1-c', port: 'freq' }, { from: 'c1-s2', to: 'c1-w', port: 'freq' }, { from: 'g2', to: 'c1-c', port: 'freq' }, { from: 'c1-c', to: 'c1-o1', port: 'gain' }, { from: 'c1-c', to: 'c1-o2', port: 'gain' }, { from: 'c1-c', to: 'c1-o3', port: 'gain' }, { from: 'c1-a', to: 'c1-o1' }, { from: 'c1-o1', to: 'c1-o2' }, { from: 'c1-o2', to: 'c1-o3' }, { from: 'c1-o3', to: 'c1-g' }, { from: 'c1-s1', to: 'c1-g', port: 'gain' }, { from: 'c1-s2', to: 'c1-g', port: 'gain' }, { from: 'c1-g', to: 'c1-l' }, { from: 'c1-l', to: 'sum' },
    { from: 'n2', to: 'c2-f' }, { from: 'c2-f', to: 'c2-a' }, { from: 'c2-b', to: 'c2-a', port: 'gain' }, { from: 'c2-w', to: 'c2-c', port: 'freq' }, { from: 'c2-s2', to: 'c2-w', port: 'freq' }, { from: 'g1', to: 'c2-c', port: 'freq' }, { from: 'c2-c', to: 'c2-o1', port: 'gain' }, { from: 'c2-c', to: 'c2-o2', port: 'gain' }, { from: 'c2-c', to: 'c2-o3', port: 'gain' }, { from: 'c2-a', to: 'c2-o1' }, { from: 'c2-o1', to: 'c2-o2' }, { from: 'c2-o2', to: 'c2-o3' }, { from: 'c2-o3', to: 'c2-g' }, { from: 'c2-s1', to: 'c2-g', port: 'gain' }, { from: 'c2-s2', to: 'c2-g', port: 'gain' }, { from: 'c2-g', to: 'c2-l' }, { from: 'c2-l', to: 'sum' },
    { from: 'n1', to: 'r-f' }, { from: 'r-f', to: 'r-a' }, { from: 'r-b', to: 'r-a', port: 'gain' }, { from: 'g3', to: 'r-c', port: 'freq' }, { from: 'r-c', to: 'r-o1', port: 'gain' }, { from: 'r-c', to: 'r-o2', port: 'gain' }, { from: 'r-c', to: 'r-o3', port: 'gain' }, { from: 'r-c', to: 'r-o4', port: 'gain' }, { from: 'r-a', to: 'r-o1' }, { from: 'r-o1', to: 'r-o2' }, { from: 'r-o2', to: 'r-o3' }, { from: 'r-o3', to: 'r-o4' }, { from: 'r-o4', to: 'r-p1' }, { from: 'r-p', to: 'r-p1', port: 'gain' }, { from: 'r-p1', to: 'r-p2' }, { from: 'r-p', to: 'r-p2', port: 'gain' }, { from: 'r-p2', to: 'r-g' }, { from: 'r-s1', to: 'r-g', port: 'gain' }, { from: 'r-g', to: 'r-l' }, { from: 'r-l', to: 'sum' },
    { from: 'sum', to: 'out' }, { from: 'sum', to: 'air' },
  ] },
};
