# PLEASE SEE THE CHANNEL

A 1:54.9 animated deadpan explainer, built in Remotion (React + TypeScript). Every UI is recreated in code. It uses no screenshots, no stock footage and no samples.

## Deliverables (`out/`)

| File | What |
|---|---|
| `please-see-the-channel.mp4` | 1920×1080, 30fps, H.264/AAC, no burned-in captions |
| `please-see-the-channel-captioned.mp4` | Same cut with VO captions burned in (lower third, clear of the counters) |
| `please-see-the-channel-vertical.mp4` | 1080×1920 cutdown of Scenes 0, 5, 7, 9 (41s) with captions |
| `captions.srt` | Full script as timed cues: narrator lines and every on-screen quote |

## Rebuild

```bash
npm install
pip install kokoro-onnx soundfile            # offline TTS for the narrator
# put kokoro-v1.0.int8.onnx + voices-v1.0.bin (github.com/thewh1teagle/kokoro-onnx releases) in .kokoro/
npm run audio:vo     # public/audio/vo/*.wav + src/vo.json (durations drive caption timing)
npm run audio:sfx    # synthesizes every sound: key clicks, thunk, pop, whooshes, clock, sting, muzak
npm run check        # frame-by-frame counter acceptance check (LOE == 0 on every frame)
npm run srt          # out/captions.srt
npm run render all   # the three MP4s
npm run studio       # live preview / scrubbing
```

## Where things live

- `src/script.ts`: **locked dialogue.** All quotes, verbatim from the production script. Nothing else in the code contains dialogue.
- `src/timeline.ts`: scene boundaries, every event frame, VO placement and the counter state machine.
- `src/scenes/*`: one component per scene. `src/components/*`: Slack-style frame, email client, signup form, counters, captions, figures.

## Notes on the spec

- **Runtime is 1:54.9.** The spec asks for 90–105s, but it also says "under 1:55", and the scene list runs to 1:58. The locked quotes and Scene 8 can't be read in 105s, so the cut uses the 1:55 ceiling.
- **Scene 8 is silent on-screen text.** No synthetic voice speaks for John. This follows the "total silence under Scene 8" sound rule. To voice it yourself, drop a WAV into `public/audio/vo/` and add a `<Sequence>` in `src/Film.tsx`.
- **Days counter:** Nov 25 = day 1, so the Scene 4 calendar lands on **Dec 2 = day 8** (as the Scene 4 text says), and **Dec 3 = day 9** at Scene 7. The acceptance note "9 by Scene 4" conflicts with Scene 4's own text, so the code follows the calendar.
- **Typing:** long messages type fast in the composer or land whole after an "is typing…" indicator, the way Slack shows other people's messages. Steve's reply types word by word after the 3-second empty pause, as specified.
- Timestamps are shown only where the script gives them (9:06, 9:19, 9:26, 2:35, 2:41). No times are invented.
- The company name appears only inside the locked quotes and the `#eng-primebites` channel name.
