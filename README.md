# mz-instruments

Self-contained, single-file browser instruments built with the Web Audio API. No build step, no
dependencies — open any `.html` file directly in a browser (or serve the folder) and play.

## Instruments

- **[ember.html](ember.html)** — a polyphonic subtractive synth. Two oscillators + sub + noise into a
  resonant filter with its own envelope, an LFO (pitch or filter), an arpeggiator, a drive/chorus/delay/
  reverb chain, five presets, and a stereo-field XY pad with five motion modes (including a recordable,
  drawn path) for placing and animating the sound in space. Playable by mouse, touch, or computer
  keyboard (A–L row, Z/X for octave).
- **[carrier.html](carrier.html)** — a tuner-based generative instrument. Three independent "reels," each
  searching across six named stations (SIGNAL, PULSE, MOTIF, DRIFT, DRONE, RADIO) between static. Lock a
  reel onto whatever's nearest and it starts feeding its own tape-style feedback loop, which darkens,
  hisses, and wobbles the longer it runs — Rewind flushes it without fully releasing it.
- **[substrate.html](substrate.html)** — a generative drum-machine/sequencer with genre macros (House,
  Techno, Dub, Drone), a 16-step grid, and a "randomize but keep it in key" generator across a chosen
  root/scale.

## Running locally

No install needed — just open a file:

```bash
open ember.html
```

Or serve the folder so relative paths and browser autoplay policies behave consistently:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000/ember.html
```

## Notes

Everything is synthesized live in the Web Audio API — nothing is recorded or fetched from an external
service, so each file works fully offline once loaded.
