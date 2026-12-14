# MZ.SONIC-LAB / TENSION 08

HARIL • Astra Build Experiment 001 • Directed by MZ.human

Download tension.html and open it in a current desktop browser. Click ARM AUDIO at low volume. If local files cannot load the worklet, serve the folder with python3 -m http.server 8000 and open http://localhost:8000/tension.html. No build step, dependencies, mic access, remote services or production changes.

## First contact

Press 1–8 or sweep sideways over the wires. Hold Shift for a harder keyboard attack. Drag higher to feed more energy. Hold J with a strike for friction, K for a dive, L for a 360 ms memory loop, or semicolon to damp the bridge. Release to return. ESC clears stored energy immediately. Damping leaves reflections and a locked loop audible. REC and END TAKE prepare a stereo PCM WAV. Click the download link before starting another recording. Takes stop after 120 seconds.

To hear the bridge in isolation, set SPACE and GRAIN to zero, BRIDGE to zero, then strike a wire. Raise BRIDGE and strike again. Watch the other seven traces. Higher coupling can shorten a note as differently tuned loops absorb energy. The traces show sampled loop contents, windowed to meet the endpoints. They remain live behind LOCK.

## Implementation and lineage

The Sonic Lab catalog points to mz-instruments for EMBER, CARRIER and SUBSTRATE. This file follows their offline delivery model and adapts EMBER’s midiToFreq helper. CARRIER informed the treatment of memory and decay. The physical split between notes and momentary controls follows the PEDAL brief. WAV is the handoff to a DAW. There is no live DAW, VORTEX, ORGANISM, GULL, BANGER or BINAURAL connection.

The new combination relative to those three documented browser instruments is a shared scattering bridge with per-wire visual readout, energy-driven rerouting and an independent lock on the stereo output. No ecosystem-wide novelty claim. The performer supplies all note events. Noise excites the loops and a seeded wandering control changes timbre or motion.

- Eight 8192-sample fractional delay lines use linear interpolation, a one-pole loss filter and gradual retuning. The delay compensates approximately for filter phase at low frequencies. Each feedback sample blends toward the mean of all eight filtered returns. The mix is convex and the feedback is lossy with soft saturation.
- Three signed patch rows update once per audio block. Depth adds to normalized base values before clamping. Energy tracks recent dry peaks. Touch follows the strongest contact. Sway and wander are bipolar. Drift sets sway speed and pickup motion. BODY restores material and patch defaults while retaining tuning and level.
- Equal-power stereo pickups feed a DC blocker and a 197 ms cross-channel echo. LOCK holds a rolling buffer with a short seam taper and smoothed transition. Output uses tanh and a 0.84 ceiling before PCM conversion. This is stereo panning, without HRTF or head tracking.
- The AudioWorklet owns the sample clock. Only controls, decimated traces, peak meters and recording chunks cross its message port. Recording consumes memory proportional to duration. The main thread packages little-endian 16-bit stereo on typical desktop hardware.

## Verification and open issues

Run node check.cjs with Node 24. It extracts both scripts directly from the HTML. A minimal host supplies the worklet port and UI elements. Initial tests passed at 44.1, 48 and 96 kHz for initial silence, nonzero stereo, sympathetic transfer, bounded eight-wire stress, lock periodicity and immediate kill. Six seconds of stress took 84, 91 and 137 ms respectively in one Node run. These are offline compute measurements, excluding browser scheduling and hardware latency.

Simulated input checks passed for early key release, all four bodies, eight held keys, simultaneous J and K, blur release, a fast pointer sweep and WAV framing with nonzero PCM. The first build could lose a tap while initializing. Queuing strikes by wire fixes this, though multiple startup taps on the same wire merge. A short taper mitigates discontinuities where LOCK wraps.

Browser test pending. The local Chromium launcher lacked its executable, a separate browser could not reach the preview and the display server could not open sockets for WebKit. The optional verify.py uses Playwright Chromium and NumPy from the project folder. It has been syntax checked only. No speaker audition, browser rendering, real touch, long recording, DAW import, physical key rollover, exact tuning or live dropout test has been verified. High sample rates and very low slack pitches can reach the delay limit. Abrupt edits and emergency kill may click. No patch persistence or MIDI input in this branch.
