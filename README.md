# Sound Lab

The modular synth (index.html), and under `sequencer/` the earlier audio experiments that were the audio-sequencer app: a periodic-wave synth and sequencer, a Fourier-series wave builder, a drum machine and a random-waveform oscillator. All static, no build.

## Where things are

- `engine.js` — the patch engine (playPatch, voicePatch and the rest). No sounds in it.
- `sounds/` — every sound, as plain data (nodes and cables), one file per project: `rmrf.js`, `mathwood.js`, `pi-nebula.js`, `dino.js` (the dinosaur island), and `shared.js` (the lab's own demos). Each patch says whose it is (`project`) and what it is (`group`: GUNS, ENGINES, MUSIC...).
- `clips/` — the recordings a CLIP node plays (animal calls, voices), by project (`clips/dino/duckbill_warning.mp3`), and `clips/list.json`, the list the lab's page offers (`node tools/sync.mjs --list` writes it).
- `patch.js` — puts the engine and all the sounds together for the lab's own pages. Nothing is written in it.
- `tools/sync.mjs` — makes a game's copy (below).

## Using the engine in a game

A game never has sound code of its own. It carries one file made here, its copy of the engine with its own sounds in it, and plays those sounds through it.

**Taking the engine and the sounds.** From the Sound Lab folder:

    node tools/sync.mjs <project> <the game's file>

for example `node tools/sync.mjs mathwood ../math-games/mathwood-valley/src/audio/patch.js`. That writes the engine exactly as it is here, then that project's sounds (`sounds/<project>.js`), plus any shared sounds the game plays (named in `SHARED_FOR` at the top of `tools/sync.mjs`), and copies every recording those sounds name into a `clips/` folder beside the game's file (same path as here under `clips/`). Its first line says it was made here and at which commit. Never edit that file in the game: the next sync writes over it. A new project gets a file in `sounds/` and a line in `SOUNDS`, `SHARED_FOR` and `COPIES` at the top of `tools/sync.mjs`.

`node tools/sync.mjs --check` looks at every game's copy on this machine and says whether it is what a sync would write now. If not, it says what differs: engine lines, a sound changed (and how), a sound missing, a sound only the game has, a recording missing or not the same file. It also says if `clips/list.json` is not what is in `clips/`.

**Playing a sound once.** Make one audio context with one noise buffer and one reverb, then play a patch by its name:

    import { playPatch, makeNoiseBuffer, makeImpulse, PATCH_PRESETS } from './patch.js';
    const ctx = new AudioContext();
    const noise = makeNoiseBuffer(ctx, 2);
    const reverb = ctx.createConvolver(); reverb.buffer = makeImpulse(ctx, 2.4, 2.2); reverb.connect(ctx.destination);
    const reverbIn = ctx.createGain(); reverbIn.connect(reverb);
    const voice = playPatch(ctx, noise, ctx.destination, reverbIn, PATCH_PRESETS['MINE — EXPLOSION']);

A sound with an envelope ends by itself. One without (an engine's drone) plays until `voice.stop()`. `voice.setValue(id, v)` turns one of its knobs (a `value` node) while it plays, as a vehicle's engine does with its revs.

**Playing a sound as a note.** `voicePatch` makes a copy of a patch at another pitch, length and loudness. Play that copy, scheduled for the exact time:

    const note = voicePatch(PATCH_PRESETS['TECHNO — WARM BASS'], { semi: 7, len: 0.5, gain: 0.8 });
    playPatch(ctx, noise, out, reverbIn, note, null, { at: ctx.currentTime + 0.1 });

`semi` is semitones from the pitch the patch is written at (each project's file says which, usually a C), `len` is seconds held, `gain` is how loud.

**Playing a recording.** A CLIP node plays a recording as a source: cable it like an oscillator or the noise (into filters, gains, envelopes, the reverb send, out). The patch only names the file (`file: 'dino/duckbill_warning.mp3'`, a path under `clips/`); its other numbers are `speed` (1 as recorded; 2 an octave up in half the time, a small animal or a baby; 0.5 an octave down, twice as long, a big one; its plug takes CV like the noise's `rate`), `level`, `start` (seconds into the recording) and `delay`. `voicePatch(patch, { semi })` turns a clip's speed with the pitch, as a tape. A recording must be fetched and decoded before it can sound, so a game does that when its sound starts up:

    import { loadPatchClips } from './patch.js';
    await loadPatchClips(ctx, PATCH_PRESETS['DINO — DUCK-BILL WARNING']);   // fetched once, decoded by the browser off the page's thread

The engine finds a recording in the `clips/` folder beside its own file (here the lab's `clips/`; in a game the one sync made beside its copy); `loadClip(ctx, file, url)` takes another place, `setClip(file, audioBuffer)` one already decoded (an offline render rig). A patch played before its recording is in plays silently that once (nothing throws) and starts the fetch, so it sounds the next time; a file that cannot be had is said once on the console. `patchAutoStopTime` counts a clip's length at its speed, so a patch of a clip alone ends when its recording does.

**A new recording, start to end** (the next of the dinosaur sounds, say): prepare it into `clips/<project>/` (trimmed, levelled, short fades, one channel, mp3: the Dino Lab's are made by `~/pw/space-math/rigs/dino-sound-1/make_clip.sh <key>`), run `node tools/sync.mjs --list`, build its patch here with a CLIP node (EXPORT), paste it into `sounds/<project>.js`, commit, and sync the game. The game then plays it by its name like any other patch.

**Writing a new sound.** Here, in the lab: build it and tune it by ear, EXPORT it, and paste it into that project's file in `sounds/` with its `project` and `group`. Then sync it to the game. To change a sound, do the same: change it here, then sync.

**The one rule:** no sound is wired by hand in a game. Every sound is a patch written in this lab's `sounds/` and reaches the game only through `tools/sync.mjs`.

## A change reaches the browser

`index.html` imports `patch.js?v=<date>`, and `patch.js` passes that same tag on to `engine.js` and every file in `sounds/`. After changing any of them, change the tag in index.html and a reload picks it all up.
