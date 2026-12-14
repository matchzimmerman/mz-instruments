# TENSION / SOUNDING · HARIL 002

Open sounding.html locally in desktop Chrome. Arm audio with output turned down. The original tension.html is included for comparison. Both run offline.

Play 1–8. Hold Space before any hit that should carry weight. B toggles the default, so Space can instead cut weight for selected strikes. Touch users can hold the weight button while playing or tap the latch. Escape clears both audio memories and the latch.

## Listening comparison

Try your own 7–2–6–1 gesture with Travel at zero, weight off. Then hold Space only for the hits you want to ground. Listen for the low decay continuing through the light hits. Raise Travel and listen to what changes after the attack. To isolate the effects, keep the same wire preset and turn up Space in the Field controls if the echoes are too quiet.

- Depth scales a centered, monophonic resonator voice synthesized with a continuous phase oscillator, a second partial, a brief pitch drop and a velocity envelope. Each weighted strike folds its frequency into roughly 33–65 Hz. It shares the attack with the wire. Decay controls the nominal 60 dB decay time from 0.24 to 3.04 s. This is a synthesis model, not a measured physical membrane.
- Travel scales only the fresh wire send into the existing 197 ms stereo cross-delay. For a gap under one second the extra send starts at 1.3 × Travel × absolute key distance / 7, then falls exponentially with a 190 ms time constant. The feedback coefficient stays unchanged. J, K and L act on wire only. Semicolon damps both voices.
- The lock operates before the centered layer. Hold L and keep playing weighted hits to audition low attacks against held wire texture. There is no sequencer or generated note stream.
- REC captures up to two minutes. Stop and download each WAV before starting another take. Align WIRE and BODY in the DAW without warping or normalization. Both are stereo 16-bit PCM with matching duration. BODY has identical channels. A shared instantaneous gain trim bounds peaks and WIRE is the quantized MIX minus BODY. The stems include that trim. Avoid summing MIX with the stems.

## Evidence and limits

Run node sounding-test.cjs beside both HTML files. The Node host executes the embedded processors. Wire-only at zero Travel matched 001 sample for sample for a two-strike fixture at 48 kHz. Additional echo appeared in block 143 after the second hit in block 70. Weighted stress and kill passed at 44.1, 48 and 96 kHz. Simulated controls verified Space, latch and unweighted pitch retention. WIRE plus BODY reconstructed all 102,400 PCM samples in the test take exactly.

Browser layout, real-time playback, touch, long recording memory and DAW import remain unverified for 002. No real browser binary was available locally. The simulated DOM does not model focus or operating-system shortcuts. Use Enter for focused buttons because Space is reserved. The mono voice retunes on overlapping weighted attacks. Very rapid hits can merge. Travel measures key positions, not intervals. The lowest register may be hard to hear on laptop speakers.
