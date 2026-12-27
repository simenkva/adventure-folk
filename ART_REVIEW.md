# Character review

Review one actor at a time in Briar Glen at 1×. Check the same cels at 4× in both palettes. Use the workshop's frame numbers, starting at 1. Record the actor, outfit, action, direction, frame, mood and intensity for each issue. Include the preceding and following cels when a movement looks abrupt.

Before milestone 3, fix problems that affect anatomy, contact, visibility or the meaning of a pose. Revisit small costume, hair and shading details after the new cast has been drawn.

## First pass

The user completed the first cast review. These prompts can guide the next pass.

| Actor | Where to look first |
| --- | --- |
| Rowan | Watch both sleeves at the short cape's edges through all three rear walks. Check the transition from walking to standing. |
| Elin | Follow the braid past the raised sleeve, then check the supporting boot under the hem. |
| Isolde | Check the eyes beneath the tricorn during turns and where the wrist crosses the coat trim. |
| Corvane | Compare the guarded hand with the beard in profile. Watch all three readings from behind with labels hidden. |
| Bram | Check the mouth within the beard in profile, then the shoulders and elbows during a reach. |
| Marta | Watch the hands against the apron during pickup and compare the scarf and gaze in both portraits. |
| Aster | Check mouth shapes in three-quarter and profile views, then the long cape over the skirt during turns. |
| Pip | Check the eyes beneath the cap and how the cuffs meet the hands through the walk loop. |

## Speech findings for milestone 4A

Pixel comparisons against `8b97144` show where to start when refining speech articulation.

| Actor and view | Observation | Follow-up |
| --- | --- | --- |
| Aster, neutral Talk, front-right | Frames 1 and 2 have identical facial pixels from the brow through the chin. The speech sequence calls for a change from closed to slightly open. | Watch the first syllable at 1× and check front-left. If the opening disappears, try one contrasting lip pixel. |
| Bram and Aster, neutral Talk, right | Frames 1 and 5 have identical facial pixels over the same area. The rounded shape reads as the resting mouth in the pixel data. | Check the left profile and whether the rounded sound is lost in motion. |
| All eight workshop portraits | Across all eight Talk frames, the lower face on rows 32–40 is identical for neutral, afraid and angry at matching frames. The brows already change. | Milestone 4A covers expressive articulation. Compare the custom Briar Glen portraits separately. |

## Keep under review

Rowan's sleeve previously crossed the cape during the rear walk. Commit `87cd1d5` corrected the drawing order and rear diagonal panel. Keep the short and long cape checks when changing shoulder poses.

In Rowan's neutral back-right walk, the doublet hid most of the right sleeve in frame 3. The sleeve now draws over the doublet at the cape opening. A one-pixel shoulder adjustment keeps it readable through frame 4, and the mirrored walk uses the same pose. The cape still covers the parts of the arms behind its panel.

Elin's hands swung inward across the back of her dress. The back view now keeps each hand beside its hip and varies the wrist height through the stride. In the rear diagonals, the nearer arm makes a smaller sweep across the silhouette.

Elin's back-left and back-right walks used the same near side as the front diagonals. The rear walks and resting poses now place the nearer sleeve and boot on the side the actor faces. Elin's braid starts at the turned nape, with the near ear visible. The room's direction selection matched the controls.

Elin's rear-diagonal talk gestures still crossed her back after the walking fix. All eight actors now use the same near shoulder for talking, walking and resting in these views. The talk arm bends and lifts beside the torso, with the palm visible at the cape's open edge.

The rear-diagonal Reach animation now uses that shoulder too. Shorter elbow and wrist offsets make the arm point away beside the torso. The fully extended fingertips still reach the original contact point.

The straight-on Reach used a profile-style extension to one side. Three shorter sleeve and hand drawings now show the reach coming towards the viewer. The hand rises beside the shoulder and overlaps the cuff.

Back-left and back-right Pick up now use the near shoulder too. The hand lowers beside the body and pauses near the ground while the far sleeve passes behind the torso. The key pickup still fires on frame 4.

The straight-back Pick up now lowers the active arm just outside the hip through the crouch. The other hand stays at its side while the reaching hand pauses near the ground.

The three rear Think views now lift the elbow beside the torso and tuck the hand toward the chin. The head covers the raised hand where it would be hidden from behind. The pose starts with the arm relaxed and lowers it after the hold.

Think now raises the actor's left hand in all eight directions, matching the original front pose. Turning changes which arm is nearer to the viewer. The chin and torso can hide part of the gesture as that left arm passes behind them.

Front-right Think frames 3 and 4 show the fingertips at the chin. The straight-back drawing shows the outer upper sleeve with the forearm hidden by the body. Back-left uses drawn forearm cels that keep the elbow tucked by the ribs and the wrist ahead of it through the lift and return. The head moves one pixel towards the hand during the hold.

Front-left Think now uses a narrower forearm as the left hand crosses the chest. The upper sleeve retains the extra fabric on the dress.

Bram's gold chest trim turned into a square in the front view because widening the torso stretched the trim. Wider builds now add cloth around the seam. The trim stays narrow as Bram turns through the front diagonals.

## Verification before committing

Reviewed poses from all eight directions at game size and enlarged the reach, pickup and Think cels for closer inspection. Checked palette indices and frame dimensions across 10,176 cels for the eight presets and three readings. The neutral atlases match the previous frame names, sizes, pivots and timing in both palettes.

The 37 automated tests passed. The rebuilt HTML ran offline in Chrome at 1380 and 375 pixels wide. At both widths, Elin collected the key and opened the inn, and actor save, reload, pixel edits and sprite exports worked.

The straight-back Reach still extends the hand to the side, as in the previous build. Include that silhouette in the milestone 3 hand-contact review. The mouth-shape findings above carry into milestone 4A.
