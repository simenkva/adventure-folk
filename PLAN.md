# Adventure Folk development plan

The first milestone is a better neutral cast. The longer test is a short scene at the inn door. Can we tell that Corvane is frightened and trying to hide it, even when we see him from behind?

Use the current source in `src/` as the baseline. Keep the 320 × 200 scene, both 16-color palettes, hand-drawn 2D cels and eight directions. Each step should leave the workshop and Briar Glen playable offline.

## 1. Draw the neutral cast

- [x] Capture all eight standing turns for each preset in both palettes. Compare Rowan, Elin, Corvane and Marta walking and talking at game size and 4×.
- [x] Draw a relaxed shoulder, narrower upper arm and clear elbow. Keep a small puff on the dress. Compare the six cuts on Fine, Medium and Broad builds.
- [x] Check the relaxed hand and wrist, then the bent-arm drawings for speech, thought, reaching and picking up. Preserve fingertip contact when the sleeve changes.
- [x] Refine the neutral cheek, chin and mouth in a separate pass. Check gaze, hairline and facial landmarks through front, three-quarter and profile turns. Compare the workshop portraits and the custom Briar Glen portraits with their figures.

The first pass keeps the existing portraits and walk timing. The offline build was checked in Chrome at 1380 and 375 pixels wide, including dialogue, wardrobe, pixel edits, actor reload and exports. All eight preset atlases retained their frame names, positions, pivots and timing.

**Review** — At game size each actor should have a distinct outline and a clear direction of attention. Check the full turn and walk loop for sudden changes in arm width, hidden eyes, detached hands and clothing overlaps. Review the sleeve and face changes separately.

## 2. Give Corvane three readings

- [x] Compare neutral, afraid and angry versions of Corvane standing, walking and speaking. Hold his proud, reserved bearing fixed. Fear raises his shoulders and shortens his stride. Anger sets his jaw and brings his weight forward.
- [x] Compose the pose inside `src/actors/`, independent of the workshop. Keep identity in the recipe, persistent temperament separate from transient state and intensity, and the action responsible for contact points. Give existing recipes a default temperament. At zero intensity reproduce the approved neutral performance for that temperament.
- [x] Select authored variations and holds with intensity from 0 to 1. Test foot planting against distance traveled in `src/engine/room.js`. If a stride shortens, adjust travel with it. Check opposing arms, delayed cloth and hair, and the last-to-first frame.
- [x] Add a small synchronized comparison in the workshop. Let the artist freeze action, direction and frame and change only state or intensity. Preserve the existing cel keys and apply manual pixel edits last.

**Review** — Hide the labels and watch the three readings at 1×, including a rear view. If they are hard to distinguish, revisit posture and timing before adding states.

The Acting view pairs native cels with 3× previews. Corvane's strong fearful walk covers 20 pixels per cycle at 7 frames per second. His usual stride covers 28 pixels at 9 frames per second. The angry gesture still follows the talk cycle until the dialogue work in milestone 4B.

## 2.5. Review the current cast [Complete]

- [x] Review the eight presets and record the reported issues in the [character review log](ART_REVIEW.md).
- [x] Correct the reported cape overlaps, rear-diagonal perspective, arm placement, pickup and reach poses, and chest trim. Check the adjacent cels and mirrored views.
- [x] Recheck the cast after changes to shared drawings. Carry deferred costume, hair and shading refinements into the second pass after milestone 3.

The cast review is complete. The speech mouth shapes flagged during the review are scheduled for milestone 4A.

## 3. Establish height and test personality across three settings

### Establish actor height and room depth

- [ ] Add standing height to actor recipes, measured from sole to crown before hair or headwear. Keep it independent of build, posture and costume. Start with short, average and tall proportions drawn on the pixel grid. Give older recipes the current standing height.
- [ ] Add a depth setting to scenes that maps the actor's foot position and physical height to an apparent pixel height. Prototype near, middle and far sizes in Briar Glen. Author the smaller cels where eyes, hands or feet need different pixel placement. Give existing scenes a default depth that reproduces their current sprite size.
- [ ] Add separate Height and preview Depth controls to the workshop. Compare two actors at the same depth, then preview one actor at several depths. Keep legacy atlas dimensions, frame keys and recipe retouches usable.
- [ ] Check all eight directions at game size. Verify the ground pivot and stride as an actor moves into the distance. Have actors of different heights reach the same inn latch. Check pickup and reach at both near and far positions.

### Compare personalities across settings

- [ ] Give Corvane a timid reading of the same fearful approach. Keep his clothing, action, state and intensity unchanged. Then put Marta through the same comparison, first matching his temperament and then trying a more direct one.
- [ ] Extend the workshop comparison to lock any three of identity, personality, state and action. Keep direction, frame and playback synchronized. Support comparing one actor across moods and several actors in the same mood.
- [ ] Stage the approach, pause and reach at the Briar Glen inn door. Check anticipation, contact and recovery. Let the actors hesitate for different lengths of time and still touch the same latch. Preserve the key puzzle and its cancellation behavior.

- [ ] Start with a weary engineer and a reserved detective. Rehearse the door exercise in the workshop with an airlock control and an apartment door. Compare the same actor in a tunic, a work uniform and a jacket with trousers. Check shoulder shape, wrist placement and foot contact as the clothing changes.
- [ ] Add an overconfident pilot, a meticulous science officer, a nervous witness and a charming suspect. Swap temperaments between actors while holding the action and state fixed.

**Review** — Change just one control at a time. The actor should remain recognizable and the action should still succeed. Check the result from behind before relying on a facial cue. Can all three settings use the same acting controls?

- [ ] Revisit the character review log with the expanded cast. Resolve deferred details and check how the new costumes affect the original poses.

## 4A. Carry emotion through speech

- [ ] Start with Corvane and Marta. Keep the line, timing and head movement fixed. Draw the same sounds with neutral, afraid and angry mouths. Match the lips, jaw and gaze in the scene, workshop portrait and custom Briar Glen portrait.
- [ ] Add happy, sad and surprised readings. Compare a smile and a tight jaw on the same open vowel. Keep each expression readable between words and when speech ends. At zero intensity, recover the actor's usual articulation.
- [ ] Check beards, skin tones and profile views in both palettes. Preserve existing talk frame keys, retouches and uncued lines.

**Review** — Hide the labels and hold the gesture still. Can a viewer follow the emotion through an entire sentence, including the pauses? Do the two scales agree on when the mouth opens and closes?

## 4B. Time gestures and listener reactions

- [ ] Keep mouth cels, emphasis and acting on separate timelines. The current talk arm repeats with the mouth cycle in `figure.js`. Let a cued performance hold the arm still through several cycles and land a single gesture on a word or pause. Preserve playback of existing uncued lines.
- [ ] Use one clock for the figure, portrait and listener. Add word and pause markers to the workshop and preview both actors together.
- [ ] Stage “I **said** it was safe.” with a one-pixel dip and held gaze. For “I said it **was** safe.” lift the chin, glance at the latch and let Marta slowly withdraw her hand. Keep the words and mouth frames identical.

- [ ] Stage a short interview. The detective asks “Were you alone?” The witness answers “Yes.” Try a glance toward the door just before the answer, then just after it. Keep the detective still until the witness finishes.

**Review** — Play both wizard readings silently with plain, identical text. Can a viewer identify the stressed word? Does moving the glance change how credible the witness seems? Check that the head settles between accents and the neck, beard and hat stay connected.

## 5. Play one room in each setting

Keep each scene to one room, two or three actors and a simple interaction. Use the same renderer, palettes and workshop for all three. Give each cast deliberate height differences and set the room's depth to suit its staging.

- [ ] **Briar Glen** — Replay the missing-key puzzle and the approach to the inn door.
- [ ] **Orbital Station** — Have the engineer check a faulty airlock while the pilot urges her to hurry. Check that the gaze finds the gauge and the hand meets the control.
- [ ] **The Last Appointment** — Question the witness in a dim office. Check that the glance toward the door is visible against the scenery and that the detective's reaction leaves the witness time to answer.

- [ ] Extend the six states across the cast and remaining actions in small batches. Add further states when a scene calls for them.
- [ ] Keep a small set of contact sheets and short comparisons for future reviews. Include the neutral cast, the rear-view mood test and both dialogue readings.

Consider a historical adventure once these three rooms work well at game size.

## Checks for every increment

- Run `npm test`. Add checks as each feature lands for cel bounds, palette indices, pivots, timing, foot and hand contact, zero intensity and old recipe round trips. Preserve retouches, sprite-sheet frame names, order and geometry. Review intended pixel changes before updating golden hashes.
- Run `npm run build` and open `dist/AdventureFolk-2D.html` offline in a browser. At desktop and narrow widths, exercise the scene, dialogue, wardrobe, pixel edits, save/reload and sheet export. Confirm the build contains the local changes.
- Watch the scene at native size, then inspect the same frames at integer zoom. Record what was visually checked and any remaining issues.
